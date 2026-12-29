'use client';

import React, { useState, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';
import Link from 'next/link';
import { CarouselSlide } from '@/lib/db';

const fallbackSlides: CarouselSlide[] = [
  {
    id: 's1',
    tag: '¡NOS ADELANTAMOS AL CYBER!',
    title: 'CYBER CENTRALGAMER',
    subtitle: 'Descuentos de hasta 40% en Tarjetas RTX 4070 Ti, Mandos PS5 y Periféricos RGB.',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Ver Ofertas Cyber',
    ctaLink: '/ofertas',
    gradient: 'from-purple-950 via-fuchsia-900 to-indigo-950',
    badge: 'Hasta 40% OFF'
  },
  {
    id: 's2',
    tag: 'RIGS DE ALTO RENDIMIENTO',
    title: 'PC ARMADAS ULTIMATE',
    subtitle: 'Computadores Gamer Ensamblados con RTX 4080 Super, Intel i9 y Refrigeración Líquida.',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Explorar PC Armadas',
    ctaLink: '/pc-armadas',
    gradient: 'from-blue-950 via-cyan-950 to-[#0e172a]',
    badge: 'Garantía 2 Años'
  },
  {
    id: 's3',
    tag: 'HARDWARE & COMPONENTES',
    title: 'COMPONENTES PARA TU PC',
    subtitle: 'Procesadores, Memorias DDR5, SSDs NVMe de 7300MB/s y Fuentes Certificadas.',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Ver Componentes',
    ctaLink: '/componentes',
    gradient: 'from-[#0b192c] via-[#1e3e62] to-[#000000]',
    badge: 'Stock Inmediato'
  }
];

// Paisajes nordicos de fondo (Unsplash)
const backgrounds = ['/img/fiordo.jpg', '/img/cumbre.jpg', '/img/aurora.jpg'];

export default function AnimatedHeroCarousel() {
  const [slides, setSlides] = useState<CarouselSlide[]>(fallbackSlides);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    fetch('/api/admin/carousel')
      .then((res) => res.json())
      .then((data) => {
        if (data.slides) {
          setSlides(data.slides);
        }
      })
      .catch(console.error);
  }, []);

  // Avance automatico, detenido si el usuario lo pausa o esta interactuando
  useEffect(() => {
    if (slides.length === 0 || paused || hovering) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides, paused, hovering]);

  const activeSlide = slides[currentSlide] || slides[0];

  if (!activeSlide) return null;

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Destacados"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
      className="desgarro relative w-full overflow-hidden -mt-3 pb-6"
    >
      <img src={backgrounds[currentSlide % backgrounds.length]} alt="" className="absolute inset-0 w-full h-full object-cover sepia-[.45]" />
      <div className="absolute inset-0 bg-gradient-to-r from-abyss via-abyss/85 to-abyss/40" />

      <div className="relative max-w-7xl mx-auto px-5 pt-8 h-[19rem] md:h-[21rem] flex items-center justify-between gap-10">
        <div key={`text-${activeSlide.id}`} className="flex-1 max-w-2xl space-y-3 animate-fadeInUp">
          <p className="font-bold text-ember-light">{activeSlide.tag}</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-none text-snow">{activeSlide.title}</h1>
          <p className="text-lg text-snow max-w-xl line-clamp-3">{activeSlide.subtitle}</p>
          <Link href={activeSlide.ctaLink || '/buscar'} className="btn btn-primary !px-4">{activeSlide.ctaText}</Link>
        </div>

        <div key={`img-${activeSlide.id}`} className="hidden md:block relative w-64 h-64 shrink-0 animate-fadeInUp">
          <img src={activeSlide.image} alt="" className="absolute inset-[5%] w-[90%] h-[90%] object-cover rounded-full" />
          <img src="/img/vikingo/aro.png" alt="" className="absolute inset-0 w-full h-full" />
          <span className="absolute -bottom-2 -left-10 w-28 h-28 flex items-center justify-center p-4 bg-[url('/img/vikingo/sello.png')] bg-contain font-bold text-base leading-tight text-center text-snow">
            {activeSlide.badge}
          </span>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-2 flex items-center">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Ir al destacado ${index + 1}`}
            aria-current={currentSlide === index}
            className="w-11 h-11 flex items-center justify-center cursor-pointer"
          >
            <span className={`block w-3.5 h-3.5 rotate-45 border-2 ${currentSlide === index ? 'bg-ember border-ember-light' : 'border-snow'}`} />
          </button>
        ))}
        <button
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}
          className="w-11 h-11 flex items-center justify-center cursor-pointer text-snow hover:text-ember-light"
        >
          {paused ? <Play className="w-5 h-5" aria-hidden="true" /> : <Pause className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
