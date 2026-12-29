'use client';

import React, { useId, useState } from 'react';
import Field, { fieldClass } from '@/components/ui/Field';
import type { AddressValues } from '@/hooks/account/useAddresses';
import { errorMessage } from '@/lib/api';
import { regiones } from '@/lib/checkout';

interface AddressFormProps {
  initial?: AddressValues;
  onSave: (values: AddressValues) => Promise<unknown>;
  onCancel?: () => void;
}

const empty: AddressValues = { label: 'Casa', street: '', details: '', comuna: '', region: 'Metropolitana' };

export default function AddressForm({ initial = empty, onSave, onCancel }: AddressFormProps) {
  const regionId = useId();
  const [values, setValues] = useState<AddressValues>(initial);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const bind = (key: keyof AddressValues) => ({
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setValues({ ...values, [key]: e.target.value }),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const { label, street, details, comuna, region } = values;
      await onSave({ label, street, details, comuna, region });
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Field label="Nombre de la dirección" required maxLength={30} placeholder="Casa, trabajo..." {...bind('label')} />
      <Field label="Calle y número" required maxLength={120} autoComplete="address-line1" {...bind('street')} />
      <Field label="Depto o referencia (opcional)" maxLength={120} autoComplete="address-line2" {...bind('details')} />
      <Field label="Comuna" required maxLength={60} autoComplete="address-level2" {...bind('comuna')} />
      <div>
        <label htmlFor={regionId} className="block font-bold mb-1">Región</label>
        <select id={regionId} autoComplete="address-level1" className={fieldClass} {...bind('region')}>
          {regiones.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>

      {error && <p role="alert" className="font-bold text-blood-light">{error}</p>}

      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={saving} className="btn btn-primary">{saving ? 'Guardando...' : 'Guardar dirección'}</button>
        {onCancel && <button type="button" onClick={onCancel} className="btn">Cancelar</button>}
      </div>
    </form>
  );
}
