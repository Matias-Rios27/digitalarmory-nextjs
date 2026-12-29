'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import AuthModal from '@/components/auth/AuthModal';
import CartDrawer from '@/components/cart/CartDrawer';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { tasaDescuento } from '@/lib/checkout';
import type { PaymentMethod } from '@/lib/db';
import { ArrowLeft } from 'lucide-react';
import EmptyCart from '@/components/cart/EmptyCart';
import CartItemList from '@/components/cart/CartItemList';
import CouponForm from '@/components/cart/CouponForm';
import OrderSummary from '@/components/cart/OrderSummary';

export default function CartPage() {
  const { cart, refreshCart } = useCart();
  const { user } = useAuth();
  const [couponCode, setCouponCode] = useState('');
  const [coupon, setCoupon] = useState('');
  const [couponError, setCouponError] = useState('');
  const [chosenPayment, setChosenPayment] = useState<PaymentMethod>();
  const payment = chosenPayment ?? user?.preferredPayment ?? 'transferencia';

  // Precios y stock al dia antes de comprar
  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = tasaDescuento(couponCode) > 0;
    setCoupon(valid ? couponCode : '');
    setCouponError(valid ? '' : 'Ese cupón no es válido.');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        
        {/* Top Header */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl md:text-5xl leading-none text-snow">
              Carrito de Compras
            </h1>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-11 font-bold hover:text-ember-light"
          >
            <ArrowLeft className="w-4 h-4" />
            Seguir Comprando
          </Link>
        </div>

        {cart.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            <div className="lg:col-span-2 space-y-4">
              <CartItemList payment={payment} />
              <CouponForm couponCode={couponCode} applied={Boolean(coupon)} error={couponError} onChange={setCouponCode} onSubmit={handleApplyCoupon} />
            </div>

            <OrderSummary coupon={coupon} payment={payment} onPaymentChange={setChosenPayment} />
          </div>
        )}

      </main>

      <AuthModal />
      <CartDrawer />
    </div>
  );
}
