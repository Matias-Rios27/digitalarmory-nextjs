'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import FavoriteButton from '@/components/product/FavoriteButton';
import { Product } from '@/lib/db';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/format';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const apagado = product.active === false;
  const suave = apagado ? 'text-mist' : 'text-ink-soft';

  return (
    <article className={`${apagado ? 'lapida-apagada' : 'lapida'} group flex flex-col px-3.5 pt-4 pb-4 sm:px-5 sm:pt-5 sm:pb-5`}>
      <div className="relative">
        <Link
          href={`/producto/${product.id}`}
          aria-label={`Ver detalles de ${product.title}`}
          className={`relative block h-32 sm:h-44 rounded-t-full rounded-b-2xl ${apagado ? 'bg-black' : 'bg-parchment-light'}`}
        >
          <img
            src={product.image_url}
            alt=""
            className={`w-full h-full object-cover rounded-t-full rounded-b-2xl ${apagado ? 'grayscale brightness-60' : ''}`}
          />
          {product.is_deal && !apagado && (
            <span className="absolute bottom-2 left-2 rounded-full bg-blood text-snow text-xs font-bold px-3 py-0.5">
              Oferta
            </span>
          )}
        </Link>
        <FavoriteButton product={product} className="absolute bottom-2 right-2" />
      </div>

      <div className="pt-3 pb-1 px-1 sm:px-3 flex-1 flex flex-col gap-3">
        <Link href={`/producto/${product.id}`} className="flex-1 font-bold leading-snug line-clamp-3 hover:underline underline-offset-4">
          {product.title}
        </Link>

        <div className="leading-tight">
          <span className="block text-2xl font-bold">{formatPrice(product.price_cash)}</span>
          <span className={`block text-xs ${suave}`}>Efectivo o transferencia</span>
          <span className={`block mt-1 text-xs ${suave}`}>{formatPrice(product.price_regular)} con tarjeta</span>
        </div>

        {apagado ? (
          <p className="min-h-11 flex items-center justify-center rounded-full bg-black text-snow font-bold ring-2 ring-line">
            No disponible
          </p>
        ) : (
          <button onClick={() => addToCart(product, 1)} aria-label={`Añadir ${product.title} al carrito`} className="btn btn-primary w-full">
            <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
            Añadir
          </button>
        )}
      </div>
    </article>
  );
}
