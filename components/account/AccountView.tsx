'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import AccountNav, { sections } from './AccountNav';
import AccountSection from './AccountSection';
import AccountSkeleton from './AccountSkeleton';
import Avatar from '@/components/ui/Avatar';
import Notification from '@/components/ui/Notification';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/hooks/useNotification';

export default function AccountView() {
  const params = useSearchParams();
  const { user, isLoading, openAuthModal } = useAuth();
  const { notification, showNotification, closeNotification } = useNotification();
  const { id, label } = sections.find((s) => s.id === params.get('seccion')) ?? sections[0];

  if (isLoading) return <AccountSkeleton />;

  if (!user) {
    return (
      <div className="tinta marco-fino max-w-xl mx-auto text-center py-8 space-y-4">
        <h1 className="text-3xl leading-none">Mi cuenta</h1>
        <p className="text-mist">Inicia sesión para ver tus pedidos, favoritos y datos.</p>
        <button type="button" onClick={() => openAuthModal('login')} className="btn btn-primary">Iniciar sesión</button>
        <Notification notification={notification} onClose={closeNotification} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[17rem_1fr] gap-4 lg:gap-8 items-start">
      <div className="min-w-0 space-y-4">
        <div className="flex items-center gap-3">
          <Avatar user={user} className="w-14 h-14 text-2xl ring-2 ring-line" />
          <div className="min-w-0">
            <p className="text-xl font-bold truncate">{user.name}</p>
            <p className="text-mist truncate">{user.email}</p>
          </div>
        </div>
        <AccountNav active={id} />
      </div>

      <section className="min-w-0 space-y-4">
        <h1 className="text-3xl md:text-4xl leading-none">{label}</h1>
        <AccountSection active={id} notify={showNotification} />
      </section>

      <Notification notification={notification} onClose={closeNotification} />
    </div>
  );
}
