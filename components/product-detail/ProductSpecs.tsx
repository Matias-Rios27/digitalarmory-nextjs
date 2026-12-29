import React from 'react';
import type { Product } from '@/lib/db';

export default function ProductSpecs({ product }: { product: Product }) {
  const specs = Object.entries(product.specs ?? {});

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <section>
        <h2 className="text-2xl md:text-3xl mb-2">Descripción</h2>
        <p>{product.description}</p>
      </section>

      <section>
        <h2 className="text-2xl md:text-3xl mb-2">Especificaciones</h2>
        {specs.length > 0 ? (
          <dl className="divide-y divide-parchment-line">
            {specs.map(([key, value]) => (
              <div key={key} className="flex justify-between gap-4 py-2">
                <dt className="font-bold">{key}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p>No hay especificaciones registradas.</p>
        )}
      </section>
    </div>
  );
}
