'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Trash2, X } from 'lucide-react';
import QuantityControl from '@/components/ui/QuantityControl';
import { useCart } from '@/context/CartContext';
import { useDialogo } from '@/hooks/useDialogo';
import { formatPrice } from '@/lib/format';

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart, removeFromCart, updateQuantity, totalPriceCash, totalPriceRegular } = useCart();
  const router = useRouter();
  const panel = useDialogo<HTMLDivElement>(isCartOpen, closeCart);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/70" onClick={closeCart} aria-hidden="true" />

      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Tu Carrito Gamer"
        tabIndex={-1}
        className="tinta marco-fino relative w-full max-w-md h-full flex flex-col outline-none"
      >
        <div className="rotulo marco-titulo pl-2 flex items-center justify-between">
          <h2 className="text-2xl leading-none">Tu Carrito Gamer</h2>
          <button aria-label="Cerrar" onClick={closeCart} className="w-11 h-11 flex items-center justify-center rounded-full hover:text-blood cursor-pointer">
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-1">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 mx-auto text-mist" aria-hidden="true" />
              <p className="text-lg font-bold">Tu carrito está vacío</p>
              <Link href="/buscar" onClick={closeCart} className="btn btn-primary">Ver catálogo</Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {cart.map((item) => (
                <li key={item.product.id} className="py-4 flex gap-3">
                  <img src={item.product.image_url} alt="" className="w-18 h-18 shrink-0 object-cover rounded-full ring-2 ring-line" />
                  <div className="flex-1 min-w-0 space-y-2">
                    <div>
                      <h4 className="font-bold leading-snug">{item.product.title}</h4>
                      <p className="text-ember-light font-bold">{formatPrice(item.product.price_cash)} c/u</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <QuantityControl value={item.quantity} onChange={(quantity) => updateQuantity(item.product.id, quantity)} />
                      <button
                        aria-label={`Desactivar ${item.product.title}`}
                        onClick={() => removeFromCart(item.product.id)}
                        className="w-11 h-11 flex items-center justify-center rounded-full text-blood-light hover:bg-fjord cursor-pointer"
                      >
                        <Trash2 className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t-2 border-line pt-3 px-1 space-y-3">
            <dl>
              <div className="flex items-baseline justify-between">
                <dt className="font-bold">Efectivo o transferencia</dt>
                <dd className="text-2xl font-bold">{formatPrice(totalPriceCash)}</dd>
              </div>
              <div className="flex items-baseline justify-between text-mist">
                <dt>Con tarjeta</dt>
                <dd>{formatPrice(totalPriceRegular)}</dd>
              </div>
            </dl>

            <button
              onClick={() => {
                closeCart();
                router.push('/carrito');
              }}
              className="btn btn-primary w-full min-h-13"
            >
              Finalizar Compra
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
