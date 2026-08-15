'use client';

import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  Headphones,
  Mouse,
  Keyboard,
  Monitor,
  Laptop,
  Gamepad2,
  Armchair,
  Tv,
  HardDrive,
  Cpu,
  MonitorCheck,
  Fan
} from 'lucide-react';

interface CategoryBarProps {
  selectedCategory: string;
  onSelectCategory?: (category: string) => void;
}

export default function CategoryBar({ selectedCategory, onSelectCategory }: CategoryBarProps) {
  const router = useRouter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: 'todos', name: 'Todos', color: 'bg-indigo-950 text-white hover:bg-indigo-900', icon: null },
    { id: 'audifonos', name: 'Audífonos', color: 'bg-[#28385a] text-white hover:bg-[#344872]', icon: Headphones },
    { id: 'ratones', name: 'Ratones', color: 'bg-[#cc2b2b] text-white hover:bg-[#e03333]', icon: Mouse },
    { id: 'teclados', name: 'Teclados', color: 'bg-[#0097a7] text-white hover:bg-[#00acc1]', icon: Keyboard },
    { id: 'monitores', name: 'Monitores', color: 'bg-[#d89e00] text-white hover:bg-[#fbc02d]', icon: Monitor },
    { id: 'notebooks', name: 'Notebooks', color: 'bg-[#388e3c] text-white hover:bg-[#4caf50]', icon: Laptop },
    { id: 'mandos', name: 'Mandos', color: 'bg-[#e65100] text-white hover:bg-[#ff6d00]', icon: Gamepad2 },
    { id: 'sillas', name: 'Sillas Gamer', color: 'bg-[#6a1b9a] text-white hover:bg-[#8e24aa]', icon: Armchair },
    { id: 'consolas', name: 'Consolas', color: 'bg-[#1565c0] text-white hover:bg-[#1e88e5]', icon: Tv },
    { id: 'almacenamiento', name: 'Almacenamiento SSD', color: 'bg-[#00838f] text-white hover:bg-[#00acc1]', icon: HardDrive },
    { id: 'componentes', name: 'Componentes PC', color: 'bg-[#c62828] text-white hover:bg-[#e53935]', icon: Cpu },
    { id: 'pc-armadas', name: 'PC Armadas', color: 'bg-[#2e7d32] text-white hover:bg-[#43a047]', icon: MonitorCheck },
    { id: 'refrigeracion', name: 'Refrigeración', color: 'bg-[#0277bd] text-white hover:bg-[#039be5]', icon: Fan }
  ];

  const handleCategoryClick = (catId: string) => {
    if (onSelectCategory) {
      onSelectCategory(catId);
    }
    router.push(`/buscar?category=${encodeURIComponent(catId)}`);
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -250, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 250, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-[#152037] border-b border-blue-900/60 shadow-md relative group">
      <div className="max-w-7xl mx-auto px-8 relative flex items-center">
        
        {/* Left Arrow Button */}
        <button
          onClick={scrollLeft}
          className="absolute left-1 z-10 bg-[#1b2b4e] hover:bg-cyan-500 hover:text-slate-950 text-white p-1 rounded border border-blue-700 transition-colors shadow-lg cursor-pointer"
          title="Desplazar a la izquierda"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Categories Scrollable Container (Hidden Scrollbar) */}
        <div
          ref={scrollContainerRef}
          className="flex items-center space-x-1.5 min-w-full overflow-x-auto py-1.5 scroll-smooth [ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 font-bold text-xs transition-all duration-200 cursor-pointer rounded-sm shrink-0 ${
                  cat.color
                } ${
                  isSelected
                    ? 'ring-2 ring-white scale-[1.03] shadow-lg brightness-110'
                    : 'opacity-95 hover:opacity-100'
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={scrollRight}
          className="absolute right-1 z-10 bg-[#1b2b4e] hover:bg-cyan-500 hover:text-slate-950 text-white p-1 rounded border border-blue-700 transition-colors shadow-lg cursor-pointer"
          title="Desplazar a la derecha"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

      </div>
    </div>
  );
}
