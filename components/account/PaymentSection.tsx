'use client';

import React from 'react';
import PaymentOptions from '@/components/checkout/PaymentOptions';
import { useAuth } from '@/context/AuthContext';
import type { Notify } from '@/hooks/useNotification';
import { api, errorMessage } from '@/lib/api';
import type { PaymentMethod, UserProfile } from '@/lib/db';

export default function PaymentSection({ notify }: { notify: Notify }) {
  const { user, updateUser } = useAuth();

  const handleChange = async (preferredPayment: PaymentMethod) => {
    try {
      const data = await api<{ user: UserProfile }>('/api/account', 'PATCH', { preferredPayment });
      updateUser(data.user);
      notify('Guardamos tu medio de pago preferido.');
    } catch (err) {
      notify(errorMessage(err), 'error');
    }
  };

  return (
    <div className="tinta marco-fino space-y-4">
      <div className="max-w-md">
        <PaymentOptions legend="Medio de pago preferido" value={user?.preferredPayment} onChange={handleChange} />
      </div>
      <p className="text-mist">Lo dejamos elegido en tu carrito y puedes cambiarlo en cada compra. No guardamos datos de tus tarjetas.</p>
    </div>
  );
}
