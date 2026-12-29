'use client';

import { useState } from 'react';
import type { UserProfile } from '@/lib/db';
import { authHeaders } from './authHeaders';
import type { Notify } from '../useNotification';

export function useAdminUsers(token: string | null, showNotification: Notify) {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await fetch('/api/admin/users', {
        headers: authHeaders(token),
      });
      const data = await res.json();
      if (data.users) setUsers(data.users);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleToggleUserRole = async (userId: string, currentRole: 'admin' | 'cliente') => {
    const newRole = currentRole === 'admin' ? 'cliente' : 'admin';
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(token),
        },
        body: JSON.stringify({ id: userId, role: newRole }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotification(`Rol actualizado a "${newRole}"`);
      fetchUsers();
    } catch (err: any) {
      showNotification(err.message || 'Error al actualizar rol', 'error');
    }
  };

  const handleToggleBan = async ({ id, name, banned }: UserProfile) => {
    if (!banned && !confirm(`¿Banear al usuario "${name}"? No podrá iniciar sesión.`)) return;

    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(token),
        },
        body: JSON.stringify({ id, banned: !banned }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotification(`Usuario "${name}" ${banned ? 'desbaneado' : 'baneado'}`);
      fetchUsers();
    } catch (err) {
      showNotification(err instanceof Error ? err.message : 'Error al actualizar el usuario', 'error');
    }
  };

  return { users, loadingUsers, fetchUsers, handleToggleUserRole, handleToggleBan };
}
