import React from 'react';
import { gridClass } from '@/components/product/ProductGrid';

export default function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className={gridClass} role="status" aria-label="Cargando productos">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="lapida px-3.5 pt-4 pb-4 sm:px-5 sm:pt-5 sm:pb-5 space-y-3">
          <div className="skeleton h-32 sm:h-44 !rounded-t-full" />
          <div className="skeleton h-5" />
          <div className="skeleton h-8 w-2/3" />
          <div className="skeleton h-11" />
        </div>
      ))}
    </div>
  );
}
