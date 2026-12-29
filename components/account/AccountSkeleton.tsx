import React from 'react';

export default function AccountSkeleton() {
  return (
    <div role="status" aria-label="Cargando tu cuenta" className="grid lg:grid-cols-[17rem_1fr] gap-4 lg:gap-8">
      <div className="skeleton h-60" />
      <div className="skeleton h-96" />
    </div>
  );
}
