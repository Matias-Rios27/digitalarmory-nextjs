'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import EmptyState from './EmptyState';
import MercadoPagoButton from '@/components/checkout/MercadoPagoButton';
import OrderCard from '@/components/orders/OrderCard';
import OrderListSkeleton from '@/components/orders/OrderListSkeleton';
import { useOrders } from '@/hooks/useOrders';
import type { Notify } from '@/hooks/useNotification';
import { errorMessage } from '@/lib/api';
import type { Order } from '@/lib/db';

export default function OrdersSection({ notify }: { notify: Notify }) {
  const params = useSearchParams();
  const { orders, loading, failed, changeStatus } = useOrders('/api/orders', params.get('payment_id'));
  const recent = orders.find((order) => order.number === Number(params.get('nuevo')));

  const handleCancel = async (order: Order) => {
    if (!confirm(`¿Cancelar el pedido N° ${order.number}?`)) return;
    try {
      await changeStatus(order.id, 'cancelado');
      notify(`Cancelaste el pedido N° ${order.number}.`);
    } catch (err) {
      notify(errorMessage(err), 'error');
    }
  };

  if (loading) return <OrderListSkeleton />;
  if (failed) return <p role="alert" className="tinta">No pudimos cargar tus pedidos. Actualiza la página para intentarlo de nuevo.</p>;
  if (!orders.length) return <EmptyState title="Aún no tienes pedidos" text="Cuando compres, aquí verás en qué va tu envío." />;

  return (
    <div className="space-y-4">
      {recent && recent.status !== 'cancelado' && (
        <p role="status" className="px-4 py-3 rounded-2xl border-2 border-moss bg-moss-deep text-snow font-bold">
          {recent.status === 'pendiente' ? 'Recibimos tu pedido' : 'Recibimos el pago de tu pedido'} N° {recent.number}. Aquí puedes seguir su estado.
        </p>
      )}
      <ul className="space-y-4">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order}>
            {order.status === 'pendiente' && (
              <div className="flex flex-wrap gap-2">
                {order.payment_method === 'mercadopago' && (
                  <MercadoPagoButton getOrderId={async () => order.id} onError={(err) => notify(errorMessage(err), 'error')} />
                )}
                <button type="button" onClick={() => handleCancel(order)} className="btn btn-peligro">Cancelar pedido</button>
              </div>
            )}
          </OrderCard>
        ))}
      </ul>
    </div>
  );
}
