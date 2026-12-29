'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface SearchFiltersProps {
  minPrice: string;
  maxPrice: string;
  sortBy: string;
  canReset: boolean;
  onSortChange: (value: string) => void;
  onApplyPrice: (minPrice: string, maxPrice: string) => void;
  onReset: () => void;
}

const fieldClass = 'bg-abyss text-snow px-3 border-line';

// Barra de una linea: precio y orden. En celular el precio se despliega
export default function SearchFilters({
  minPrice, maxPrice, sortBy, canReset, onSortChange, onApplyPrice, onReset,
}: SearchFiltersProps) {
  const [min, setMin] = useState(minPrice);
  const [max, setMax] = useState(maxPrice);
  const [open, setOpen] = useState(Boolean(minPrice || maxPrice));

  return (
    <div className="tinta marco-fino flex flex-wrap items-center gap-3">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="filtro-precio" className="btn md:hidden">
        Precio
        <ChevronDown className={`w-4 h-4 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <label className="flex-1 md:flex-none md:order-3 md:ml-auto min-w-0 flex items-center gap-2">
        <span className="hidden sm:inline whitespace-nowrap font-bold">Ordenar por</span>
        <select id="filtro-orden" aria-label="Ordenar por" value={sortBy} onChange={(e) => onSortChange(e.target.value)} className={`${fieldClass} w-full min-w-0`}>
          <option value="default">Recomendados</option>
          <option value="price_asc">Menor precio</option>
          <option value="price_desc">Mayor precio</option>
          <option value="name">Nombre: A - Z</option>
        </select>
      </label>

      <form
        id="filtro-precio"
        onSubmit={(e) => {
          e.preventDefault();
          onApplyPrice(min, max);
        }}
        className={`${open ? 'flex' : 'hidden'} md:flex w-full md:w-auto items-center gap-2`}
      >
        <span className="hidden md:inline font-bold">Precio</span>
        <input type="number" inputMode="numeric" min="0" aria-label="Precio mínimo" placeholder="Mínimo $" value={min} onChange={(e) => setMin(e.target.value)} className={`${fieldClass} w-full md:w-32 min-w-0`} />
        <input type="number" inputMode="numeric" min="0" aria-label="Precio máximo" placeholder="Máximo $" value={max} onChange={(e) => setMax(e.target.value)} className={`${fieldClass} w-full md:w-32 min-w-0`} />
        <button type="submit" className="btn btn-primary">Aplicar</button>
      </form>

      {canReset && (
        <button type="button" onClick={onReset} className="min-h-11 px-2 font-bold underline underline-offset-4 hover:text-ember-light cursor-pointer">
          Desactivar filtros
        </button>
      )}
    </div>
  );
}
