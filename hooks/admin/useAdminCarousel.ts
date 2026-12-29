'use client';

import React, { useState } from 'react';
import type { CarouselSlide } from '@/lib/db';
import { readLocalFileAsDataUrl } from '@/lib/image-upload';
import { authHeaders } from './authHeaders';
import type { Notify } from '../useNotification';

export function useAdminCarousel(token: string | null, showNotification: Notify) {
  const [slides, setSlides] = useState<CarouselSlide[]>([]);
  const [loadingSlides, setLoadingSlides] = useState(false);
  const [editingSlide, setEditingSlide] = useState<Partial<CarouselSlide> | null>(null);
  const [isSlideModalOpen, setIsSlideModalOpen] = useState(false);

  const fetchCarousel = async () => {
    setLoadingSlides(true);
    try {
      const res = await fetch('/api/admin/carousel?todos=1', { headers: authHeaders(token) });
      const data = await res.json();
      if (data.slides) setSlides(data.slides);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSlides(false);
    }
  };

  const handleCreateSlide = () => {
    setEditingSlide({
      tag: '¡OFERTA EXCLUSIVA!',
      title: 'NUEVO BANNER',
      subtitle: 'Descripción breve de la promoción...',
      image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80',
      ctaText: 'Ver Ofertas',
      ctaLink: '/ofertas',
      gradient: 'from-purple-950 via-fuchsia-900 to-indigo-950',
      badge: 'Cyber 2026'
    });
    setIsSlideModalOpen(true);
  };

  const handleEditSlide = (slide: CarouselSlide) => {
    setEditingSlide(slide);
    setIsSlideModalOpen(true);
  };

  const handleSaveSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide) return;

    try {
      const res = await fetch('/api/admin/carousel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(token),
        },
        body: JSON.stringify(editingSlide),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotification('Slide del carrusel guardado con éxito');
      setIsSlideModalOpen(false);
      fetchCarousel();
    } catch (err: any) {
      showNotification(err.message || 'Error al guardar slide', 'error');
    }
  };

  const handleToggleSlide = async ({ id, active }: CarouselSlide) => {
    const activar = active === false;
    if (!activar && !confirm('¿Desactivar este banner? Dejará de verse en la portada.')) return;

    try {
      const res = await fetch('/api/admin/carousel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders(token) },
        body: JSON.stringify({ id, active: activar }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotification(activar ? 'Banner activado' : 'Banner desactivado');
      fetchCarousel();
    } catch (err) {
      showNotification(err instanceof Error ? err.message : 'Error al actualizar el banner', 'error');
    }
  };

  const handleSlideImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingSlide) {
      try {
        const dataUrl = await readLocalFileAsDataUrl(file);
        setEditingSlide({ ...editingSlide, image: dataUrl });
      } catch {
        showNotification('Error al leer la imagen de tu equipo', 'error');
      }
    }
  };

  const closeSlideModal = () => setIsSlideModalOpen(false);

  return {
    slides, loadingSlides, editingSlide, setEditingSlide, isSlideModalOpen, closeSlideModal,
    fetchCarousel, handleCreateSlide, handleEditSlide, handleSaveSlide, handleToggleSlide, handleSlideImageUpload,
  };
}
