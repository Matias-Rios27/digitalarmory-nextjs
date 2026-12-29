import { getSyncedOrders, getPaymentLink } from '@/lib/mercadopago';
import { withUser } from '@/lib/api-route';
import { UserError } from '@/lib/errors';
import { id } from '@/lib/validate';

// POST: devuelve la direccion de Mercado Pago donde se paga un pedido propio
export const POST = withUser(async (req, user) => {
  const orderId = id((await req.json()).orderId);
  const order = (await getSyncedOrders(user.id)).find((o) => o.id === orderId);
  if (!order || order.payment_method !== 'mercadopago') throw new UserError('No encontramos ese pedido.');
  if (order.status !== 'pendiente') throw new UserError('Este pedido ya no tiene un pago pendiente.');
  return { init_point: await getPaymentLink(order) };
});
