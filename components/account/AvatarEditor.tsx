'use client';

import React from 'react';
import Avatar from '@/components/ui/Avatar';
import { useAvatar } from '@/hooks/account/useAvatar';
import type { Notify } from '@/hooks/useNotification';
import type { UserProfile } from '@/lib/db';

export default function AvatarEditor({ user, notify }: { user: UserProfile; notify: Notify }) {
  const { busy, changePhoto, resetPhoto } = useAvatar(notify);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) changePhoto(file);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar user={user} className={`w-24 h-24 text-4xl ring-4 ring-line ${busy ? 'opacity-50' : ''}`} />
      <div className="flex flex-wrap gap-2">
        <label className="btn btn-hueso has-focus-visible:outline-3 has-focus-visible:outline-ember-light">
          {busy ? 'Guardando...' : 'Cambiar foto'}
          <input type="file" accept="image/*" onChange={handleFile} disabled={busy} className="sr-only" />
        </label>
        {user.avatarUrl && (
          <button type="button" onClick={resetPhoto} disabled={busy} className="btn">Usar mi inicial</button>
        )}
      </div>
    </div>
  );
}
