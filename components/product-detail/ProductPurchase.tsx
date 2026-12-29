'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ShieldCheck, Truck } from 'lucide-react';
import FavoriteButton from '@/components/product/FavoriteButton';
import QuantityControl from '@/components/ui/QuantityControl';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/lib/db';

export default function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, closeCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <h1 className="nombre-producto text-2xl md:text-4xl leading-tight">{product.title}</h1>
        <FavoriteButton product={product} />
      </div>

      <div>
        <p className="text-4xl md:text-5xl font-bold leading-none">{formatPrice(product.price_cash)}</p>
        <p className="mt-1">Efectivo o transferencia</p>
        <p className="mt-1 text-ink-soft">
          <strong>{formatPrice(product.price_regular)}</strong> con tarjeta de débito o crédito
        </p>
      </div>

      {product.active === false ? (
        <p className="tinta marco-fino text-center font-bold">No disponible: este producto está desactivado.</p>
      ) : (
        <>
          <p className="flex items-center gap-2 font-bold text-moss-deep">
            <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
            Stock disponible ({product.stock} unidades)
          </p>

          <div className="flex items-center gap-3">
            <span className="font-bold">Cantidad</span>
            <QuantityControl value={quantity} onChange={(value) => setQuantity(Math.max(1, value))} />
          </div>

          {/* En celular los botones quedan siempre a mano */}
          <div className="sticky bottom-0 z-10 flex gap-2 py-2 bg-parchment md:static md:py-0 md:bg-transparent">
            <button onClick={() => addToCart(product, quantity)} className="btn btn-primary flex-1 min-h-13">
              Agregar al Carrito
            </button>
            <button
              onClick={() => {
                addToCart(product, quantity);
                closeCart();
              router.push('/carrito');
              }}
              className="btn flex-1 min-h-13"
            >
              Comprar Ahora
            </button>
          </div>
        </>
      )}

      <ul className="space-y-2 text-ink-soft">
        <li className="flex items-center gap-2">
          <Truck className="w-5 h-5 shrink-0" aria-hidden="true" />
          Envío a todo Chile por Chilexpress o Starken
        </li>
        <li className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
          Garantía oficial de 12 meses
        </li>
      </ul>
    </div>
  );
}
