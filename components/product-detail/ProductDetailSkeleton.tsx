import React from 'react';

export default function ProductDetailSkeleton() {
  return (
    <div role="status" aria-label="Cargando producto" className="max-w-7xl w-full mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="skeleton aspect-square w-full max-w-md mx-auto !rounded-full" />
      <div className="space-y-4">
        <div className="skeleton h-12 w-3/4" />
        <div className="skeleton h-24" />
        <div className="skeleton h-6 w-1/2" />
        <div className="skeleton h-14" />
        <div className="skeleton h-14" />
      </div>
    </div>
  );
}
