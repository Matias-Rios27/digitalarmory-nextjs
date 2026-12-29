'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronDown, Headphones, Mouse, Keyboard, Monitor, Laptop, Gamepad2,
  Armchair, Tv, HardDrive, Cpu, MonitorCheck, Fan, LayoutGrid,
} from 'lucide-react';
import { categories } from '@/lib/categories';

interface CategoryBarProps {
  selectedCategory: string;
  onSelectCategory?: (category: string) => void;
}

const icons = {
  todos: LayoutGrid,
  audifonos: Headphones,
  ratones: Mouse,
  teclados: Keyboard,
  monitores: Monitor,
  notebooks: Laptop,
  mandos: Gamepad2,
  sillas: Armchair,
  consolas: Tv,
  almacenamiento: HardDrive,
  componentes: Cpu,
  'pc-armadas': MonitorCheck,
  refrigeracion: Fan,
};

const options = [{ id: 'todos', name: 'Todos' } as const, ...categories].map((c) => ({ ...c, icon: icons[c.id] }));

// Solo estas se ven directo, el resto queda en "Mas categorias"
const VISIBLE = 6;

export default function CategoryBar({ selectedCategory, onSelectCategory }: CategoryBarProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const selected = options.find((c) => c.id === selectedCategory);
  const main = options.slice(0, VISIBLE);
  const visible = selected && !main.includes(selected) ? [...main, selected] : main;
  const hidden = options.filter((c) => !visible.includes(c));

  const handleCategoryClick = (catId: string) => {
    setOpen(false);
    onSelectCategory?.(catId);
    router.push(`/buscar?category=${encodeURIComponent(catId)}`);
  };

  const itemClass = 'group flex flex-col items-center gap-1 w-24 shrink-0 text-sm font-bold cursor-pointer';
  const shieldClass = (active: boolean) => `escudo ${active ? 'escudo-activo' : ''}`;
  const labelClass = (active: boolean) =>
    `px-2 leading-tight text-center rounded-full ${active ? 'bg-ember text-ink' : 'text-snow group-hover:text-ember-light'}`;

  const item = ({ id, name, icon: Icon }: (typeof options)[number], extra = '') => (
    <button key={id} onClick={() => handleCategoryClick(id)} aria-pressed={selectedCategory === id} className={`${itemClass} ${extra}`}>
      <span className={shieldClass(selectedCategory === id)}>
        <Icon className="w-6 h-6" aria-hidden="true" />
      </span>
      <span className={labelClass(selectedCategory === id)}>{name}</span>
    </button>
  );

  return (
    <div
      role="group"
      aria-label="Categorías"
      className="relative w-full max-w-7xl mx-auto py-3 px-2 flex items-start md:justify-center overflow-x-auto md:overflow-visible"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      {visible.map((option) => item(option))}

      {/* En celular siguen en la misma fila; en escritorio van en el menu */}
      {hidden.map((option) => item(option, 'md:hidden'))}

      <div className="hidden md:block relative">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={itemClass}>
          <span className={shieldClass(false)}>
            <ChevronDown className="w-6 h-6" aria-hidden="true" />
          </span>
          <span className={labelClass(false)}>Más</span>
        </button>
        {open && (
          <div className="tinta marco-fino absolute right-0 mt-1 z-30 w-64">
            {hidden.map(({ id, name, icon: Icon }) => (
              <button key={id} onClick={() => handleCategoryClick(id)} className="w-full min-h-11 text-left px-3 rounded-full hover:bg-fjord flex items-center gap-3 cursor-pointer">
                <Icon className="w-5 h-5 text-ember" aria-hidden="true" />
                {name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
