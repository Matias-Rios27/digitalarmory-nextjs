import { getOrders, setOrderStatus } from '@/lib/db';
import { getSyncedOrders } from '@/lib/mercadopago';
import { withAdmin } from '@/lib/api-route';
import { estadoCancelado, estadosPedido } from '@/lib/checkout';
import { id, opcion } from '@/lib/validate';

export const GET = withAdmin(async () => ({ orders: await getSyncedOrders() }));

export const PATCH = withAdmin(async (req) => {
  const body = await req.json();
  const status = opcion(body.status, [...estadosPedido, estadoCancelado].map((e) => e.id), 'estado');
  await setOrderStatus(id(body.id), status);
  return { orders: await getOrders() };
});
