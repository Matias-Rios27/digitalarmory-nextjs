'use client';

import { useEffect, useState } from 'react';
import type { Order } from '@/lib/db';

const key = 'digitalarmory_pago';

// Se recuerda el pedido antes de salir a pagar, por si el cliente vuelve por su cuenta
export const rememberOrder = (orderId: string) => localStorage.setItem(key, orderId);

// Pedido recien hecho: el que indica la direccion o el que se fue a pagar
export function useRecentOrder(orders: Order[], number: number) {
  const [savedId] = useState(() => localStorage.getItem(key));
  const recent = orders.find((o) => o.number === number) ?? orders.find((o) => o.id === savedId);
  const saved = orders.find((o) => o.id === savedId);

  useEffect(() => {
    // La confirmacion se muestra una sola vez
    if (saved && saved.status !== 'pendiente') localStorage.removeItem(key);
  }, [saved]);

  return recent?.status === 'cancelado' ? undefined : recent;
}
