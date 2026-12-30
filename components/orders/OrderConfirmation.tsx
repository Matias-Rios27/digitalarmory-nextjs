import React from 'react';
import { CheckCircle, Clock } from 'lucide-react';
import { formatPrice } from '@/lib/format';
import type { Order } from '@/lib/db';

// Resumen de la compra recien hecha, arriba de la lista de pedidos
export default function OrderConfirmation({ order }: { order: Order }) {
  const isPaid = order.status !== 'pendiente';
  const Icon = isPaid ? CheckCircle : Clock;
  const waiting = order.payment_method === 'mercadopago'
    ? 'Aún no vemos tu pago. Si ya pagaste, actualiza la página en unos minutos; si no, puedes pagar aquí abajo.'
    : 'Lo prepararemos cuando recibamos tu pago.';

  return (
    <div role="status" className={`flex gap-3 px-4 py-4 rounded-2xl border-2 text-snow ${isPaid ? 'border-moss bg-moss-deep' : 'border-ember bg-iron'}`}>
      <Icon className="w-7 h-7 shrink-0" aria-hidden="true" />
      <div>
        <h2 className="text-2xl leading-none">{isPaid ? 'Compra confirmada' : 'Recibimos tu pedido'}</h2>
        <p className="mt-2 font-bold">Pedido N° {order.number} por {formatPrice(order.total)}</p>
        <p>{isPaid ? 'Recibimos tu pago y ahora prepararemos tu envío. Sigue su estado aquí.' : waiting}</p>
      </div>
    </div>
  );
}
