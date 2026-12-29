import React from 'react';

export default function OrderListSkeleton() {
  return (
    <div role="status" aria-label="Cargando pedidos" className="space-y-4">
      <div className="skeleton h-44" />
      <div className="skeleton h-44" />
    </div>
  );
}
