'use client';

import React from 'react';
import { Heart } from 'lucide-react';
import { useFavorites } from '@/context/FavoritesContext';
import type { Product } from '@/lib/db';

export default function FavoriteButton({ product, className = '' }: { product: Product; className?: string }) {
  const { favorites, toggleFavorite } = useFavorites();
  const active = favorites.includes(product.id);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(product.id)}
      aria-pressed={active}
      aria-label={`Guardar ${product.title} en favoritos`}
      className={`w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-abyss text-snow ring-2 ring-line hover:text-ember-light cursor-pointer ${className}`}
    >
      <Heart className={`w-5 h-5 ${active ? 'fill-ember text-ember' : ''}`} aria-hidden="true" />
    </button>
  );
}
