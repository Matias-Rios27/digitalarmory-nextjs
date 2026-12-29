'use client';

import React, { useState } from 'react';
import AvatarEditor from './AvatarEditor';
import Field from '@/components/ui/Field';
import { useAuth } from '@/context/AuthContext';
import type { Notify } from '@/hooks/useNotification';
import { api, errorMessage } from '@/lib/api';
import type { UserProfile } from '@/lib/db';

export default function ProfileSection({ notify }: { notify: Notify }) {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = await api<{ user: UserProfile }>('/api/account', 'PATCH', { name, phone });
      updateUser(data.user);
      notify('Guardamos tus datos.');
    } catch (err) {
      notify(errorMessage(err), 'error');
    }
    setSaving(false);
  };

  return (
    <div className="tinta marco-fino space-y-6">
      <AvatarEditor user={user} notify={notify} />
      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <Field label="Nombre" required maxLength={60} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        <Field label="Teléfono (opcional)" type="tel" maxLength={20} autoComplete="tel" hint="Lo usamos solo para coordinar tus entregas." value={phone} onChange={(e) => setPhone(e.target.value)} />
        <Field label="Correo" type="email" readOnly value={user.email} hint="Es tu acceso a la tienda y no se puede cambiar." />
        <button type="submit" disabled={saving} className="btn btn-primary">{saving ? 'Guardando...' : 'Guardar cambios'}</button>
      </form>
    </div>
  );
}
