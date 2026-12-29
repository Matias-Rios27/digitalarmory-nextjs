'use client';

import React, { useState } from 'react';
import AddressForm from './AddressForm';
import { optionClass } from './PaymentOptions';
import type { useAddresses } from '@/hooks/account/useAddresses';

interface AddressPickerProps {
  book: ReturnType<typeof useAddresses>;
  value?: string;
  onChange: (id: string) => void;
}

export default function AddressPicker({ book, value, onChange }: AddressPickerProps) {
  const [adding, setAdding] = useState(false);
  const addresses = book.addresses.filter((a) => a.active);

  if (book.loading) return <div role="status" aria-label="Cargando direcciones" className="skeleton h-24" />;

  if (adding || addresses.length === 0) {
    return (
      <div>
        <h3 className="font-bold text-lg mb-2">¿A dónde lo enviamos?</h3>
        <AddressForm
          onSave={async (values) => {
            const known = new Set(book.addresses.map((a) => a.id));
            const created = (await book.saveAddress(values)).find((a) => !known.has(a.id));
            if (created) onChange(created.id);
            setAdding(false);
          }}
          onCancel={addresses.length ? () => setAdding(false) : undefined}
        />
      </div>
    );
  }

  return (
    <fieldset className="space-y-2">
      <legend className="font-bold mb-2">Dirección de envío</legend>
      {addresses.map((a) => (
        <label key={a.id} className={optionClass}>
          <input type="radio" name="direccion" checked={value === a.id} onChange={() => onChange(a.id)} className="mt-1 w-5 h-5 shrink-0 accent-ember scheme-dark outline-none" />
          <span className="min-w-0">
            <span className="block font-bold">{a.label}</span>
            <span className="block text-xs text-mist">{a.street}{a.details && `, ${a.details}`}, {a.comuna}</span>
          </span>
        </label>
      ))}
      <button type="button" onClick={() => setAdding(true)} className="min-h-11 font-bold underline underline-offset-4 hover:text-ember-light cursor-pointer">
        Usar otra dirección
      </button>
    </fieldset>
  );
}
