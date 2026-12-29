import React from 'react';
import { estadoCancelado, estadosPedido } from '@/lib/checkout';
import type { OrderStatus } from '@/lib/db';

// Estado actual en palabras y una barra con los pasos completados
export default function OrderProgress({ status }: { status: OrderStatus }) {
  const step = estadosPedido.findIndex((e) => e.id === status);
  const { nombre, detalle } = estadosPedido[step] ?? estadoCancelado;

  return (
    <div>
      <p className={`text-xl font-bold ${step < 0 ? 'text-blood-light' : 'text-ember-light'}`}>{nombre}</p>
      <p className="text-mist">{detalle}</p>
      {step >= 0 && (
        <div role="img" aria-label={`Paso ${step + 1} de ${estadosPedido.length}`} className="mt-2 flex gap-1">
          {estadosPedido.map((e, i) => (
            <span key={e.id} className={`h-2 flex-1 rounded-full ${i <= step ? 'bg-ember' : 'bg-fjord'}`} />
          ))}
        </div>
      )}
    </div>
  );
}
