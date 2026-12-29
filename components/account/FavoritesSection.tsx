'use client';

import React, { useEffect, useState } from 'react';
import EmptyState from './EmptyState';
import ProductGrid from '@/components/product/ProductGrid';
import ProductGridSkeleton from '@/components/ui/ProductGridSkeleton';
import { useFavorites } from '@/context/FavoritesContext';
import { api } from '@/lib/api';
import type { Product } from '@/lib/db';

export default function FavoritesSection() {
  const { favorites, loading } = useFavorites();
  const [products, setProducts] = useState<Product[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api<{ products: Product[] }>('/api/products')
      .then((data) => setProducts(data.products))
      .catch(() => setFailed(true));
  }, []);

  if (failed) return <p role="alert" className="tinta">No pudimos cargar tus favoritos. Actualiza la página para intentarlo de nuevo.</p>;
  if (loading || !products) return <ProductGridSkeleton />;

  const saved = products.filter((product) => favorites.includes(product.id));
  if (!saved.length) return <EmptyState title="Aún no tienes favoritos" text="Toca el corazón de un producto para guardarlo aquí." />;
  return <ProductGrid products={saved} />;
}
