'use client';

import React from 'react';
import OrderCard from '@/components/orders/OrderCard';
import OrderListSkeleton from '@/components/orders/OrderListSkeleton';
import { fieldClass } from '@/components/ui/Field';
import { useOrders } from '@/hooks/useOrders';
import type { Notify } from '@/hooks/useNotification';
import { errorMessage } from '@/lib/api';
import { estadoCancelado, estadosPedido } from '@/lib/checkout';
import type { Order, OrderStatus } from '@/lib/db';

export default function OrdersTab({ notify }: { notify: Notify }) {
  const { orders, loading, failed, changeStatus } = useOrders('/api/admin/orders');

  const handleChange = async (order: Order, status: OrderStatus) => {
    if (status === 'cancelado' && !confirm(`¿Cancelar el pedido N° ${order.number}? Sus productos vuelven al stock y no se puede reabrir.`)) return;
    try {
      await changeStatus(order.id, status);
      notify(`Actualizamos el pedido N° ${order.number}.`);
    } catch (err) {
      notify(errorMessage(err), 'error');
    }
  };

  if (loading) return <OrderListSkeleton />;
  if (failed) return <p role="alert" className="tinta">No pudimos cargar los pedidos. Actualiza la página para intentarlo de nuevo.</p>;
  if (!orders.length) return <p className="tinta marco-fino text-center py-8">Aún no hay pedidos en la tienda.</p>;

  return (
    <ul className="grid lg:grid-cols-2 gap-4 items-start">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} showCustomer>
          {order.status !== 'cancelado' && (
            <div>
              <label htmlFor={`estado-${order.id}`} className="block font-bold mb-1">Cambiar estado</label>
              <select id={`estado-${order.id}`} value={order.status} onChange={(e) => handleChange(order, e.target.value as OrderStatus)} className={fieldClass}>
                {[...estadosPedido, estadoCancelado].map((e) => <option key={e.id} value={e.id}>{e.nombre}</option>)}
              </select>
            </div>
          )}
        </OrderCard>
      ))}
    </ul>
  );
}
