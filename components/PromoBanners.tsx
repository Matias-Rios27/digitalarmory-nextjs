'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, MonitorCheck, Cpu, Zap, Sparkles } from 'lucide-react';

export default function PromoBanners() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Banner 1: PC ARMADAS (Fully Functional Link Card) */}
        <Link
          href="/pc-armadas"
          className="relative overflow-hidden rounded-sm bg-gradient-to-r from-[#172647] via-[#1c2e54] to-[#121c33] border-2 border-cyan-500/40 shadow-xl group flex items-center h-32 md:h-36 transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] cursor-pointer"
        >
          {/* Left Image Area */}
          <div className="w-1/2 h-full overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80"
              alt="PC Armadas"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#172647]" />
          </div>

          {/* Right Content */}
          <div className="w-1/2 p-4 flex flex-col justify-center items-start text-white space-y-1 z-10">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-cyan-400 tracking-wider">
              <MonitorCheck className="w-3.5 h-3.5" />
              Ensambles Listos
            </span>

            <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              PC ARMADAS
            </h3>

            <div className="mt-2 bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:from-cyan-400 group-hover:to-blue-500 text-slate-950 font-black text-xs px-4 py-1.5 rounded-sm shadow transition-all flex items-center gap-1">
              <span>Ver Modelos</span>
              <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
            </div>
          </div>
        </Link>

        {/* Banner 2: COMPONENTES PARA TU PC (Fully Functional Link Card) */}
        <Link
          href="/componentes"
          className="relative overflow-hidden rounded-sm bg-gradient-to-r from-[#2c172d] via-[#3a1d3c] to-[#1a1120] border-2 border-fuchsia-500/40 shadow-xl group flex items-center h-32 md:h-36 transition-all duration-300 hover:border-fuchsia-400 hover:shadow-[0_0_25px_rgba(217,70,239,0.4)] cursor-pointer"
        >
          {/* Left Image Area */}
          <div className="w-1/2 h-full overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80"
              alt="Componentes Para Tu PC"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#2c172d]" />
          </div>

          {/* Right Content */}
          <div className="w-1/2 p-4 flex flex-col justify-center items-start text-white space-y-1 z-10">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-pink-400 tracking-wider">
              <Cpu className="w-3.5 h-3.5" />
              GPUs, CPUs & RAM
            </span>

            <h3 className="text-base md:text-xl font-black uppercase tracking-tight text-white group-hover:text-pink-300 transition-colors leading-tight">
              COMPONENTES<br />PARA TU PC
            </h3>

            <div className="mt-2 bg-gradient-to-r from-fuchsia-500 to-pink-600 group-hover:from-fuchsia-400 group-hover:to-pink-500 text-white font-black text-xs px-4 py-1.5 rounded-sm shadow transition-all flex items-center gap-1">
              <span>Explorar piezas</span>
              <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
            </div>
          </div>
        </Link>

      </div>
    </div>
  );
}
