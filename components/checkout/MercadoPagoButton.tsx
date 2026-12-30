'use client';

import React, { useState } from 'react';
import { rememberOrder } from '@/hooks/useRecentOrder';
import { api } from '@/lib/api';

interface MercadoPagoButtonProps {
  getOrderId: () => Promise<string>;
  onError: (err: unknown) => void;
  onRedirect?: () => void;
  disabled?: boolean;
  className?: string;
}

// Lleva a la pagina segura de Mercado Pago; aqui nunca se piden datos de tarjeta
export default function MercadoPagoButton({ getOrderId, onError, onRedirect, disabled, className = '' }: MercadoPagoButtonProps) {
  const [busy, setBusy] = useState(false);

  const handlePay = async () => {
    setBusy(true);
    try {
      const orderId = await getOrderId();
      const preference = await api<{ init_point: string }>('/api/payments/mercadopago', 'POST', { orderId });
      rememberOrder(orderId);
      window.location.assign(preference.init_point);
      onRedirect?.();
    } catch (err) {
      setBusy(false);
      onError(err);
    }
  };

  return (
    <button type="button" data-mp-checkout-cta="checkout-pro" onClick={handlePay} disabled={busy || disabled} className={`btn btn-primary ${className}`}>
      {busy ? 'Abriendo' : 'Pagar con'} Mercado Pago
    </button>
  );
}
