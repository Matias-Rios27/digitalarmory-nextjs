'use client';

import React from 'react';
import { Trash2 } from 'lucide-react';
import QuantityControl from '@/components/ui/QuantityControl';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/format';
import type { PaymentMethod } from '@/lib/db';

export default function CartItemList({ payment }: { payment: PaymentMethod }) {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const priceKey = payment === 'transferencia' ? 'price_cash' : 'price_regular';

  return (
    <div className="tinta marco-fino px-1">
      <ul className="divide-y divide-line">
        {cart.map((item) => (
          <li key={item.product.id} className="py-4 flex gap-4">
            <img src={item.product.image_url} alt="" className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 object-cover rounded-full ring-2 ring-line" />

            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1">
                <h3 className="text-lg font-bold leading-snug">{item.product.title}</h3>
                <p className="text-mist">{formatPrice(item.product[priceKey])} c/u</p>
                {item.product.active === false ? (
                  <p className="font-bold text-blood-light">No disponible</p>
                ) : item.product.stock < item.quantity && (
                  <p className="font-bold text-blood-light">Quedan {item.product.stock} unidades</p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <QuantityControl value={item.quantity} onChange={(quantity) => updateQuantity(item.product.id, quantity)} />
                <button
                  aria-label={`Desactivar ${item.product.title}`}
                  onClick={() => removeFromCart(item.product.id)}
                  className="w-11 h-11 flex items-center justify-center rounded-full text-blood-light hover:bg-fjord cursor-pointer"
                >
                  <Trash2 className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <p className="sm:w-28 sm:text-right text-lg font-bold">{formatPrice(item.product[priceKey] * item.quantity)}</p>
            </div>
          </li>
        ))}
      </ul>

      <button onClick={clearCart} className="min-h-11 font-bold text-mist underline underline-offset-4 hover:text-blood-light cursor-pointer">
        Vaciar Carrito
      </button>
    </div>
  );
}
