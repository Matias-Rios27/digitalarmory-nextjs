import { createOrder, getAddresses, getOrders, setOrderStatus } from '@/lib/db';
import { confirmFromPayment, getSyncedOrders, mercadoPagoReady } from '@/lib/mercadopago';
import { withUser } from '@/lib/api-route';
import { costoEnvio, mediosDePago, tasaDescuento } from '@/lib/checkout';
import { UserError } from '@/lib/errors';
import { id, opcion } from '@/lib/validate';

// GET: al volver de Mercado Pago llega payment_id, y se confirma sin esperar el aviso
export const GET = withUser(async (req, user) => {
  const paymentId = req.nextUrl.searchParams.get('payment_id');
  if (paymentId && /^\d{1,20}$/.test(paymentId) && mercadoPagoReady()) {
    await confirmFromPayment(paymentId).catch((err) => console.error('Mercado Pago:', err));
  }
  return { orders: await getSyncedOrders(user.id) };
});

// POST: crea el pedido. El navegador solo dice que y cuanto; el precio lo pone la base
export const POST = withUser(async (req, user) => {
  const body = await req.json();
  const payment = opcion(body.payment, mediosDePago.map((m) => m.id), 'medio de pago');

  if (payment === 'mercadopago' && !mercadoPagoReady()) throw new UserError('Mercado Pago no está disponible por ahora. Elige otro medio de pago.');

  const quantities = new Map<string, number>();
  for (const item of Array.isArray(body.items) ? body.items.slice(0, 50) : []) {
    const quantity = Number(item?.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) throw new UserError('Revisa las cantidades de tu carrito.');
    quantities.set(id(item.id), (quantities.get(item.id) ?? 0) + quantity);
  }

  const address = (await getAddresses(user.id)).find((a) => a.id === body.addressId && a.active);
  if (!address) throw new UserError('Elige una dirección de envío.');

  return createOrder({
    user,
    items: [...quantities].map(([productId, quantity]) => ({ id: productId, quantity })),
    payment,
    address,
    discountRate: tasaDescuento(typeof body.coupon === 'string' ? body.coupon : ''),
    shipping: costoEnvio,
    expectedTotal: Number(body.expectedTotal) || 0,
  });
});

// PATCH: el cliente cancela un pedido que aun no paga
export const PATCH = withUser(async (req, user) => {
  const orderId = id((await req.json()).id);
  await getSyncedOrders(user.id); // si alcanzo a pagar, la base rechaza la cancelacion
  await setOrderStatus(orderId, 'cancelado', user.id);
  return { orders: await getOrders(user.id) };
});
