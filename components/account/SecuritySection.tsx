'use client';

import React, { useState } from 'react';
import Field from '@/components/ui/Field';
import { useAuth } from '@/context/AuthContext';
import type { Notify } from '@/hooks/useNotification';
import { api, errorMessage } from '@/lib/api';

const empty = { current: '', next: '', repeat: '' };

export default function SecuritySection({ notify }: { notify: Notify }) {
  const { user, updateToken } = useAuth();
  const [values, setValues] = useState(empty);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const bind = (key: keyof typeof empty) => ({
    type: 'password',
    required: true,
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setValues({ ...values, [key]: e.target.value }),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (values.next !== values.repeat) return setError('Las contraseñas nuevas no coinciden.');
    setSaving(true);
    setError('');
    try {
      const { token } = await api<{ token: string }>('/api/account/password', 'POST', { current: values.current, next: values.next });
      updateToken(token);
      setValues(empty);
      notify('Cambiamos tu contraseña.');
    } catch (err) {
      setError(errorMessage(err));
    }
    setSaving(false);
  };

  return (
    <div className="tinta marco-fino">
      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <input type="email" name="username" autoComplete="username" value={user?.email ?? ''} readOnly hidden />
        <Field label="Contraseña actual" autoComplete="current-password" {...bind('current')} />
        <Field label="Contraseña nueva" autoComplete="new-password" minLength={8} maxLength={72} hint="Usa al menos 8 caracteres." {...bind('next')} />
        <Field label="Repite la contraseña nueva" autoComplete="new-password" {...bind('repeat')} />
        {error && <p role="alert" className="font-bold text-blood-light">{error}</p>}
        <button type="submit" disabled={saving} className="btn btn-primary">{saving ? 'Guardando...' : 'Cambiar contraseña'}</button>
        <p className="text-mist">Al cambiarla se cierran tus otras sesiones.</p>
      </form>
    </div>
  );
}
