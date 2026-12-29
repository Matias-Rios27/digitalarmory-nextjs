import React from 'react';
import { mediosDePago } from '@/lib/checkout';
import type { PaymentMethod } from '@/lib/db';

export const optionClass = 'flex items-start gap-3 min-h-11 px-3 py-2 rounded-2xl border-2 border-line cursor-pointer has-checked:border-ember has-checked:bg-fjord/60 has-focus-visible:outline-3 has-focus-visible:outline-ember-light';

interface PaymentOptionsProps {
  value?: PaymentMethod;
  onChange: (value: PaymentMethod) => void;
  legend: string;
}

export default function PaymentOptions({ value, onChange, legend }: PaymentOptionsProps) {
  return (
    <fieldset className="space-y-2">
      <legend className="font-bold mb-2">{legend}</legend>
      {mediosDePago.map((m) => (
        <label key={m.id} className={optionClass}>
          <input type="radio" name="medio-de-pago" checked={value === m.id} onChange={() => onChange(m.id)} className="mt-1 w-5 h-5 accent-ember scheme-dark outline-none" />
          <span>
            <span className="block font-bold">{m.nombre}</span>
            <span className="block text-xs text-mist">{m.detalle}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
