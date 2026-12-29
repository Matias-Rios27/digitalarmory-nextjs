import React from 'react';
import { X, Upload, Save } from 'lucide-react';
import type { CarouselSlide } from '@/lib/db';

interface SlideModalProps {
  slide: Partial<CarouselSlide>;
  onChange: (slide: Partial<CarouselSlide>) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SlideModal({ slide, onChange, onClose, onSubmit, onImageUpload }: SlideModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="madera relative w-full max-w-lg max-h-[95vh] overflow-y-auto space-y-4">
        <div className="rotulo marco-titulo flex items-center justify-between px-2">
          <h3 className="font-display text-2xl uppercase">
            Editar Banner del Carrusel
          </h3>
          <button aria-label="Cerrar" onClick={onClose} className="text-ink hover:text-blood cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-snow uppercase mb-1">Tag Superior</label>
            <input
              type="text"
              required
              value={slide.tag || ''}
              onChange={(e) => onChange({ ...slide, tag: e.target.value })}
              className="w-full bg-abyss text-sm p-2 border-line"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-snow uppercase mb-1">Título Banner</label>
            <input
              type="text"
              required
              value={slide.title || ''}
              onChange={(e) => onChange({ ...slide, title: e.target.value })}
              className="w-full bg-abyss text-sm p-2 border-line font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-snow uppercase mb-1">Subtítulo</label>
            <textarea
              rows={2}
              required
              value={slide.subtitle || ''}
              onChange={(e) => onChange({ ...slide, subtitle: e.target.value })}
              className="w-full bg-abyss text-sm p-2 border-line"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-snow uppercase mb-1">
              Imagen (Subir de Escritorio o pega URL)
            </label>
            <div className="flex gap-2 items-center">
              <label className="bg-abyss border border-line text-ember-light text-sm font-bold px-3 py-2 rounded cursor-pointer flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" />
                <span>Subir de Computadora</span>
                <input type="file" accept="image/*" onChange={onImageUpload} className="hidden" />
              </label>
              <input
                type="text"
                value={slide.image || ''}
                onChange={(e) => onChange({ ...slide, image: e.target.value })}
                className="flex-1 bg-abyss text-sm p-2 border-line"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-snow uppercase mb-1">Texto Botón CTA</label>
              <input
                type="text"
                value={slide.ctaText || ''}
                onChange={(e) => onChange({ ...slide, ctaText: e.target.value })}
                className="w-full bg-abyss text-sm p-2 border-line"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-snow uppercase mb-1">Insignia / Badge</label>
              <input
                type="text"
                value={slide.badge || ''}
                onChange={(e) => onChange({ ...slide, badge: e.target.value })}
                className="w-full bg-abyss text-sm p-2 border-line"
              />
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-bold text-mist">
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary gap-1">
              <Save className="w-3.5 h-3.5" />
              <span>Guardar Banner</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
