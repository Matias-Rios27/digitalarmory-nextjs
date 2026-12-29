import React from 'react';
import OrderProgress from './OrderProgress';
import { nombreMedioDePago } from '@/lib/checkout';
import { formatPrice } from '@/lib/format';
import type { Order } from '@/lib/db';

interface OrderCardProps {
  order: Order;
  showCustomer?: boolean;
  children?: React.ReactNode; // acciones
}

export default function OrderCard({ order, showCustomer, children }: OrderCardProps) {
  const { address, customer } = order;
  const units = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <li className="tinta marco-fino px-1 sm:px-3 py-2 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-lg font-bold">Pedido N° {order.number}</h3>
        <p className="text-mist">{new Date(order.created_at).toLocaleDateString('es-CL', { dateStyle: 'long' })}</p>
      </div>

      {showCustomer && (
        <p className="break-words">
          <strong>{customer.name}</strong> · {customer.email}
          {customer.phone && ` · ${customer.phone}`}
        </p>
      )}

      <OrderProgress status={order.status} />

      {showCustomer && order.status === 'cancelado' && order.payment_id && (
        <p className="font-bold text-blood-light">El cliente alcanzó a pagar. Devuelve el pago N° {order.payment_id} desde Mercado Pago.</p>
      )}

      <details className="group">
        <summary className="min-h-11 flex items-center justify-between gap-3 cursor-pointer font-bold">
          <span className="underline underline-offset-4">Ver detalle ({units} {units === 1 ? 'unidad' : 'unidades'})</span>
          <span className="text-xl">{formatPrice(order.total)}</span>
        </summary>

        <ul className="divide-y divide-line border-y border-line">
          {order.items.map((item) => (
            <li key={item.id} className="py-3 flex items-center gap-3">
              <img src={item.image_url} alt="" className="w-12 h-12 shrink-0 rounded-full object-cover ring-2 ring-line" />
              <span className="flex-1 min-w-0">{item.quantity} x {item.title}</span>
              <span className="font-bold">{formatPrice(item.unit_price * item.quantity)}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-3 grid sm:grid-cols-2 gap-4">
          <div>
            <dt className="font-bold">Envío a {address.label}</dt>
            <dd className="text-mist">
              {address.street}{address.details && `, ${address.details}`}<br />
              {address.comuna}, {address.region}
            </dd>
          </div>
          <div>
            <dt className="font-bold">{nombreMedioDePago(order.payment_method)}</dt>
            <dd className="text-mist">
              Envío {formatPrice(order.shipping)}
              {order.discount > 0 && <><br />Cupón -{formatPrice(order.discount)}</>}
              {order.payment_id && <><br />Pago N° {order.payment_id}</>}
            </dd>
          </div>
        </dl>
      </details>

      {children}
    </li>
  );
}
