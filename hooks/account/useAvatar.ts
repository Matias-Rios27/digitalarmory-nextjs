'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import type { Notify } from '@/hooks/useNotification';
import { api, errorMessage } from '@/lib/api';
import type { UserProfile } from '@/lib/db';
import { toSquareJpeg } from '@/lib/image-upload';

export function useAvatar(notify: Notify) {
  const { updateUser } = useAuth();
  const [busy, setBusy] = useState(false);

  const send = async (request: () => Promise<{ user: UserProfile }>, message: string) => {
    setBusy(true);
    try {
      updateUser((await request()).user);
      notify(message);
    } catch (err) {
      notify(errorMessage(err), 'error');
    }
    setBusy(false);
  };

  return {
    busy,
    changePhoto: (file: File) =>
      send(async () => api('/api/account/avatar', 'POST', await toSquareJpeg(file)), 'Actualizamos tu foto.'),
    resetPhoto: () => send(() => api('/api/account/avatar', 'DELETE'), 'Volviste a la inicial de tu nombre.'),
  };
}
