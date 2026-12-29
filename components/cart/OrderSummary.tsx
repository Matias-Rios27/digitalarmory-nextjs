'use client';

import React from 'react';
import CheckoutForm from '@/components/checkout/CheckoutForm';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { costoEnvio, tasaDescuento } from '@/lib/checkout';
import { formatPrice } from '@/lib/format';
import type { PaymentMethod } from '@/lib/db';

interface OrderSummaryProps {
  coupon: string;
  payment: PaymentMethod;
  onPaymentChange: (value: PaymentMethod) => void;
}

export default function OrderSummary({ coupon, payment, onPaymentChange }: OrderSummaryProps) {
  const { cart, totalPriceCash, totalPriceRegular } = useCart();
  const { user, isLoading, openAuthModal } = useAuth();

  const subtotal = payment === 'transferencia' ? totalPriceCash : totalPriceRegular;
  const discount = Math.round(totalPriceCash * tasaDescuento(coupon));
  const total = subtotal - discount + costoEnvio;
  const blocked = cart.some(({ product, quantity }) => product.active === false || product.stock < quantity);

  return (
    <div className="tinta marco-fino px-2 py-1 space-y-5">
      <h2 className="rotulo marco-titulo text-3xl leading-none text-center">Tu pedido</h2>

      <dl className="space-y-2">
        <div className="flex justify-between">
          <dt>Productos</dt>
          <dd className="font-bold">{formatPrice(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-moss font-bold">
            <dt>Cupón (10%)</dt>
            <dd>-{formatPrice(discount)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt>Envío</dt>
          <dd className="font-bold">{formatPrice(costoEnvio)}</dd>
        </div>
        <div className="flex justify-between items-baseline border-t-2 border-line pt-2">
          <dt className="text-lg font-bold">Total</dt>
          <dd className="text-3xl font-bold">{formatPrice(total)}</dd>
        </div>
      </dl>

      {isLoading ? (
        <div role="status" aria-label="Cargando tu cuenta" className="skeleton h-24" />
      ) : user ? (
        <CheckoutForm payment={payment} onPaymentChange={onPaymentChange} coupon={coupon} total={total} blocked={blocked} />
      ) : (
        <div className="space-y-2">
          <button type="button" onClick={() => openAuthModal('login')} className="btn btn-primary w-full min-h-13">
            Inicia sesión para comprar
          </button>
          <p className="text-center text-mist">Así puedes seguir el estado de tu pedido.</p>
        </div>
      )}
    </div>
  );
}
