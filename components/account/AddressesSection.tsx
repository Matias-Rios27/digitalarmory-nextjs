'use client';

import React, { useState } from 'react';
import AddressCard from './AddressCard';
import AddressForm from '@/components/checkout/AddressForm';
import { useAddresses, type AddressValues } from '@/hooks/account/useAddresses';
import type { Notify } from '@/hooks/useNotification';
import { errorMessage } from '@/lib/api';
import type { Address } from '@/lib/db';

export default function AddressesSection({ notify }: { notify: Notify }) {
  const { addresses, loading, saveAddress, setDefault, setActive } = useAddresses();
  const [editing, setEditing] = useState<Address | 'nueva' | null>(null);

  const run = async (action: Promise<unknown>, message: string) => {
    try {
      await action;
      notify(message);
    } catch (err) {
      notify(errorMessage(err), 'error');
    }
  };

  const handleSave = async (values: AddressValues) => {
    await saveAddress(values, editing !== 'nueva' ? editing?.id : undefined);
    setEditing(null);
    notify('Guardamos tu dirección.');
  };

  if (loading) {
    return (
      <div role="status" aria-label="Cargando direcciones" className="grid sm:grid-cols-2 gap-4">
        <div className="skeleton h-40" />
        <div className="skeleton h-40" />
      </div>
    );
  }

  if (editing) {
    return (
      <div className="tinta marco-fino">
        <h2 className="text-2xl leading-none mb-4">{editing === 'nueva' ? 'Nueva dirección' : 'Editar dirección'}</h2>
        <div className="max-w-md">
          <AddressForm initial={editing === 'nueva' ? undefined : editing} onSave={handleSave} onCancel={() => setEditing(null)} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {addresses.length === 0 && <p className="tinta marco-fino">Guarda una dirección y la usaremos en tu próxima compra.</p>}
      <ul className="grid sm:grid-cols-2 gap-4 empty:hidden">
        {addresses.map((a) => (
          <AddressCard
            key={a.id}
            address={a}
            onEdit={() => setEditing(a)}
            onDefault={() => run(setDefault(a.id), `${a.label} es tu dirección principal.`)}
            onToggle={() => run(setActive(a.id, !a.active), a.active ? `Desactivaste ${a.label}.` : `Activaste ${a.label}.`)}
          />
        ))}
      </ul>
      <button type="button" onClick={() => setEditing('nueva')} className="btn btn-primary">Agregar dirección</button>
    </div>
  );
}
