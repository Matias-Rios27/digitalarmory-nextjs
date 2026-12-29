'use client';

import React, { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import AddressPicker from './AddressPicker';
import MercadoPagoButton from './MercadoPagoButton';
import PaymentOptions from './PaymentOptions';
import { useCart } from '@/context/CartContext';
import { useAddresses } from '@/hooks/account/useAddresses';
import { api, errorMessage } from '@/lib/api';
import type { PaymentMethod } from '@/lib/db';

interface CheckoutFormProps {
  payment: PaymentMethod;
  onPaymentChange: (value: PaymentMethod) => void;
  coupon: string;
  total: number;
  blocked: boolean;
}

interface CreatedOrder {
  id: string;
  number: number;
}

export default function CheckoutForm({ payment, onPaymentChange, coupon, total, blocked }: CheckoutFormProps) {
  const router = useRouter();
  const { cart, clearCart, refreshCart } = useCart();
  const book = useAddresses();
  const created = useRef<CreatedOrder>(null);
  const [chosen, setChosen] = useState<string>();
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  // La direccion principal viene primero
  const addressId = chosen ?? book.addresses.find((a) => a.active)?.id;

  const createOrder = async () => {
    setError('');
    created.current = await api<CreatedOrder>('/api/orders', 'POST', {
      items: cart.map((item) => ({ id: item.product.id, quantity: item.quantity })),
      payment, addressId, coupon, expectedTotal: total,
    });
    return created.current.id;
  };

  const finish = () => {
    router.push(`/cuenta?nuevo=${created.current?.number}`);
    clearCart();
  };

  // Si el pedido ya existe, se sigue en Mi cuenta para no crearlo dos veces
  const handleError = (err: unknown) => {
    if (created.current) return finish();
    setError(errorMessage(err));
    setSending(false);
    refreshCart();
  };

  const handleConfirm = () => {
    setSending(true);
    createOrder().then(finish).catch(handleError);
  };

  return (
    <div className="space-y-5">
      <AddressPicker book={book} value={addressId} onChange={setChosen} />
      <PaymentOptions legend="Medio de pago" value={payment} onChange={onPaymentChange} />

      {error && <p role="alert" className="font-bold text-blood-light">{error}</p>}
      {blocked && <p className="font-bold text-blood-light">Revisa los productos marcados en tu carrito para continuar.</p>}

      {payment === 'mercadopago' ? (
        <MercadoPagoButton getOrderId={createOrder} onError={handleError} onRedirect={clearCart} disabled={blocked || !addressId} className="w-full min-h-13" />
      ) : (
        <button type="button" onClick={handleConfirm} disabled={sending || blocked || !addressId} className="btn btn-primary w-full min-h-13">
          {sending ? 'Enviando pedido...' : 'Confirmar pedido'}
        </button>
      )}
    </div>
  );
}
