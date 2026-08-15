'use client';

import React from 'react';
import { Zap, Flame } from 'lucide-react';

export default function HeroBanner() {
  return (
    <div className="relative w-full bg-gradient-to-r from-purple-950 via-fuchsia-900 to-indigo-950 text-white overflow-hidden shadow-2xl border-b border-fuchsia-500/30">
      {/* Background Cyber Grid lines & Pattern */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#d946ef_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Side: Neon Cyber Text */}
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-extrabold text-xs md:text-sm px-3 py-1 rounded-full uppercase tracking-wider mb-3 shadow-[0_0_15px_rgba(6,182,212,0.6)] animate-pulse">
            <Zap className="w-4 h-4 fill-cyan-200" />
            ¡NOS ADELANTAMOS AL CYBER!
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-pink-400 to-fuchsia-200 drop-shadow-[0_0_20px_rgba(236,72,153,0.8)] leading-none my-2">
            CYBER<br />CENTRALGAMER
          </h2>

          <p className="text-pink-100 text-sm md:text-base font-medium max-w-lg mt-3 drop-shadow">
            Descuentos exclusivos en periféricos, PCs armadas, teclados mecánicos y hardware de última generación.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <button 
              onClick={() => {
                const el = document.getElementById('ofertas-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-slate-950 font-black px-6 py-3 rounded-sm uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(34,211,238,0.7)] transition-transform hover:scale-105 flex items-center gap-2"
            >
              <Flame className="w-4 h-4 fill-amber-400" />
              Ver Ofertas Cyber
            </button>
          </div>
        </div>

        {/* Right Side: High-End Gamer Hardware Showcases */}
        <div className="flex-1 w-full max-w-md md:max-w-lg relative">
          <div className="relative z-10 bg-slate-900/60 p-2 rounded-xl border border-cyan-400/40 shadow-[0_0_30px_rgba(168,85,247,0.4)] backdrop-blur-sm">
            <img
              src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1000&q=80"
              alt="Cyber Gamer Setup"
              className="w-full h-56 md:h-64 object-cover rounded-lg shadow-inner"
            />
          </div>

          {/* Floating Neon Badge */}
          <div className="absolute -bottom-4 -left-4 z-20 bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white font-black text-xs px-4 py-2 rounded-md shadow-xl border border-pink-300 uppercase tracking-widest flex items-center gap-1.5 transform -rotate-3">
            <span className="text-yellow-300 text-base">★</span> Hasta 40% OFF
          </div>
        </div>

      </div>
    </div>
  );
}
