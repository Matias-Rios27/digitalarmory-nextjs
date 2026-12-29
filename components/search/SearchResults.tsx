import React from 'react';
import ProductGrid from '@/components/product/ProductGrid';
import ProductGridSkeleton from '@/components/ui/ProductGridSkeleton';
import type { Product } from '@/lib/db';

interface SearchResultsProps {
  products: Product[];
  loading: boolean;
  onReset: () => void;
}

export default function SearchResults({ products, loading, onReset }: SearchResultsProps) {
  if (loading) return <ProductGridSkeleton count={8} />;

  if (products.length === 0) {
    return (
      <div className="tinta text-center space-y-3 py-6">
        <h2 className="text-2xl md:text-3xl">No encontramos productos</h2>
        <p>Prueba con otra palabra o quita los filtros.</p>
        <button onClick={onReset} className="btn btn-primary">Ver todos los productos</button>
      </div>
    );
  }

  return <ProductGrid products={products} />;
}
