'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Zap, Flame } from 'lucide-react';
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

export default function AnimatedHeroCarousel() {
  const [slides, setSlides] = useState<CarouselSlide[]>(fallbackSlides);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    fetch('/api/admin/carousel')
      .then((res) => res.json())
      .then((data) => {
        if (data.slides && data.slides.length > 0) {
          setSlides(data.slides);
        }
      })
      .catch(console.error);
  }, []);

  // Strict 5 seconds auto-play interval
  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const activeSlide = slides[currentSlide] || slides[0];

  if (!activeSlide) return null;

  return (
    <div className="relative w-full overflow-hidden shadow-2xl border-b border-cyan-500/30 min-h-[360px] md:min-h-[420px] flex items-center">
      {/* Dynamic Smooth Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-r ${activeSlide.gradient || 'from-purple-950 via-fuchsia-900 to-indigo-950'} transition-all duration-1000 ease-in-out`} />

      {/* Cyber Grid Overlay */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#00f0ff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      {/* Carousel Slide Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Animated Left Text */}
        <div key={`text-${activeSlide.id}`} className="flex-1 text-center md:text-left space-y-3 max-w-xl animate-slideInRight">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-extrabold text-xs md:text-sm px-3 py-1 rounded-full uppercase tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.6)] animate-pulse">
            <Zap className="w-4 h-4 fill-cyan-200" />
            {activeSlide.tag}
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-pink-400 to-fuchsia-200 drop-shadow-[0_0_20px_rgba(236,72,153,0.8)] leading-none">
            {activeSlide.title}
          </h2>

          <p className="text-blue-100 text-sm md:text-base font-medium drop-shadow">
            {activeSlide.subtitle}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <Link
              href={activeSlide.ctaLink || '/buscar'}
              className="bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-slate-950 font-black px-6 py-3 rounded-sm uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(34,211,238,0.7)] transition-transform hover:scale-105 flex items-center gap-2"
            >
              <Flame className="w-4 h-4 fill-amber-400" />
              {activeSlide.ctaText}
            </Link>

            <Link
              href="/buscar"
              className="bg-slate-900/80 hover:bg-slate-800 text-cyan-300 font-bold px-5 py-3 rounded-sm text-sm border border-cyan-500/40 transition-colors"
            >
              Catálogo Completo
            </Link>
          </div>
        </div>

        {/* Animated Right Image Showcase */}
        <div key={`img-${activeSlide.id}`} className="flex-1 w-full max-w-md md:max-w-lg relative animate-fadeInZoom">
          <div className="relative z-10 bg-slate-900/70 p-2 rounded-xl border border-cyan-400/50 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-blur-sm overflow-hidden">
            <img
              src={activeSlide.image}
              alt={activeSlide.title}
              className="w-full h-56 md:h-64 object-cover rounded-lg shadow-inner"
            />
          </div>

          <div className="absolute -bottom-3 -left-3 z-20 bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white font-black text-xs px-4 py-2 rounded-md shadow-xl border border-pink-300 uppercase tracking-widest flex items-center gap-1.5 transform -rotate-3">
            <span className="text-yellow-300 text-base">★</span> {activeSlide.badge}
          </div>
        </div>

      </div>

      {/* Navigation Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-slate-900/80 hover:bg-cyan-500 hover:text-slate-950 text-white p-2 rounded-full border border-cyan-400/50 backdrop-blur transition-all shadow-lg cursor-pointer"
        title="Anterior"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-slate-900/80 hover:bg-cyan-500 hover:text-slate-950 text-white p-2 rounded-full border border-cyan-400/50 backdrop-blur transition-all shadow-lg cursor-pointer"
        title="Siguiente"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-500 cursor-pointer ${
              currentSlide === index
                ? 'bg-cyan-400 w-8 shadow-[0_0_10px_rgba(34,211,238,0.8)]'
                : 'bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
