import React from 'react';
import ProductCard from '@/components/product/ProductCard';
import type { Product } from '@/lib/db';

export const gridClass = 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-5';

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className={gridClass}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
