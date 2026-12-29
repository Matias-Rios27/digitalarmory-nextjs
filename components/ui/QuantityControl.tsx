import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantityControlProps {
  value: number;
  onChange: (value: number) => void;
}

const button = 'w-11 h-11 flex items-center justify-center rounded-full cursor-pointer hover:bg-ember hover:text-ink';

// Botones de cantidad con area comoda para el dedo
export default function QuantityControl({ value, onChange }: QuantityControlProps) {
  return (
    <div className="inline-flex items-center rounded-full border-2 border-line">
      <button type="button" aria-label="Restar unidad" onClick={() => onChange(value - 1)} className={button}>
        <Minus className="w-4 h-4" aria-hidden="true" />
      </button>
      <span className="min-w-8 text-center text-lg font-bold" aria-live="polite">{value}</span>
      <button type="button" aria-label="Sumar unidad" onClick={() => onChange(value + 1)} className={button}>
        <Plus className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
