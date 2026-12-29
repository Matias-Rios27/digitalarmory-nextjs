import { seedCarouselSlides } from './seed';
import type { CarouselSlide } from './types';

const initialCarouselSlides: CarouselSlide[] = [...seedCarouselSlides];

export async function getCarouselSlides(includeInactive = false): Promise<CarouselSlide[]> {
  return initialCarouselSlides.filter(s => includeInactive || s.active !== false);
}

export async function saveCarouselSlide(slideData: Partial<CarouselSlide>): Promise<CarouselSlide> {
  if (slideData.id) {
    const idx = initialCarouselSlides.findIndex(s => s.id === slideData.id);
    if (idx > -1) {
      initialCarouselSlides[idx] = { ...initialCarouselSlides[idx], ...slideData };
      return initialCarouselSlides[idx];
    }
  }
  const newSlide: CarouselSlide = {
    id: 's_' + Date.now(),
    tag: slideData.tag || 'OFERTA DESTACADA',
    title: slideData.title || 'NUEVA PROMO',
    subtitle: slideData.subtitle || 'Descripción de la promoción...',
    image: slideData.image || 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80',
    ctaText: slideData.ctaText || 'Ver Más',
    ctaLink: slideData.ctaLink || '/buscar',
    gradient: slideData.gradient || 'from-purple-950 via-fuchsia-900 to-indigo-950',
    badge: slideData.badge || 'Nuevo'
  };
  initialCarouselSlides.push(newSlide);
  return newSlide;
}
