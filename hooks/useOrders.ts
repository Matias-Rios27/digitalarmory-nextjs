'use client';

import { useEffect, useState } from 'react';
import type { Order, OrderStatus } from '@/lib/db';
import { api } from '@/lib/api';

// Pedidos del cliente o, desde el panel, los de toda la tienda
export function useOrders(path: '/api/orders' | '/api/admin/orders', paymentId?: string | null) {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api<{ orders: Order[] }>(paymentId ? `${path}?payment_id=${encodeURIComponent(paymentId)}` : path)
      .then((data) => setOrders(data.orders))
      .catch(() => setFailed(true));
  }, [path, paymentId]);

  const changeStatus = async (id: string, status: OrderStatus) => {
    const data = await api<{ orders: Order[] }>(path, 'PATCH', { id, status });
    setOrders(data.orders);
  };

  return { orders: orders ?? [], loading: !orders && !failed, failed, changeStatus };
}
