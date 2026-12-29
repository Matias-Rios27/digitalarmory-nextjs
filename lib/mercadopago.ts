import { MercadoPagoConfig, Payment, Preference } from 'mercadopago';
import { confirmPayment, getOrders, getPaymentUrl, savePaymentUrl } from './db/orders';
import { UserError } from './errors';
import type { Order } from './db/types';

// En Vercel la direccion se conoce sola; APP_URL la reemplaza si hay dominio propio
const vercelHost = process.env.VERCEL_ENV === 'production' ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_BRANCH_URL;
const appUrl = (process.env.APP_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')).replace(/\/$/, '');
// Mercado Pago solo avisa y vuelve solo a direcciones publicas
const isPublic = /^https:\/\//i.test(appUrl) && !/^https:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:|\/|$)/i.test(appUrl);

export const mercadoPagoReady = () => Boolean(process.env.MP_ACCESS_TOKEN);

function getConfig() {
  const accessToken = process.env.MP_ACCESS_TOKEN;
  if (!accessToken) throw new UserError('Mercado Pago no está disponible por ahora. Elige otro medio de pago.');
  return new MercadoPagoConfig({ accessToken, options: { timeout: 8000, maxRetries: 1 } });
}

// Crea el pago en Mercado Pago y devuelve la direccion donde el cliente paga
export async function getPaymentLink(order: Order): Promise<string> {
  const config = getConfig();
  // Un solo enlace por pedido, para no cobrar dos veces
  const saved = await getPaymentUrl(order.id);
  if (saved) return saved;

  const back = `${appUrl}/cuenta?nuevo=${order.number}`;
  const preference = await new Preference(config).create({
    body: {
      items: [{ id: order.id, title: `Pedido N° ${order.number} en Digital Armory`, quantity: 1, unit_price: order.total, currency_id: 'CLP' }],
      external_reference: order.id,
      back_urls: { success: back, pending: back, failure: back },
      ...(isPublic ? { auto_return: 'approved', notification_url: `${appUrl}/api/webhooks/mercadopago` } : {}),
    },
    requestOptions: { idempotencyKey: order.id },
  });
  if (!preference.init_point) throw new Error('Mercado Pago no devolvió el enlace de pago.');
  await savePaymentUrl(order.id, preference.init_point);
  return preference.init_point;
}

// Consulta el pago en Mercado Pago: nunca se confia en lo que diga el navegador
export async function confirmFromPayment(paymentId: string) {
  const payment = await new Payment(getConfig()).get({ id: paymentId });
  if (payment.status !== 'approved' || payment.currency_id !== 'CLP' || !payment.external_reference) return;
  await confirmPayment(payment.external_reference, String(payment.id), payment.transaction_amount ?? 0);
}

async function confirmFromOrder(order: Order) {
  const { results = [] } = await new Payment(getConfig()).search({ options: { external_reference: order.id, sort: 'date_created', criteria: 'desc' } });
  const approved = results.find((p) => p.status === 'approved' && p.currency_id === 'CLP' && p.external_reference === order.id);
  if (approved?.id) await confirmPayment(order.id, String(approved.id), approved.transaction_amount ?? 0);
}

// Pedidos al dia aunque el aviso de Mercado Pago no haya llegado (en local nunca llega)
export async function getSyncedOrders(userId?: string): Promise<Order[]> {
  const orders = await getOrders(userId);
  if (!mercadoPagoReady()) return orders;
  const pending = orders.filter((o) => o.payment_method === 'mercadopago' && o.status === 'pendiente').slice(0, 5);
  if (!pending.length) return orders;

  await Promise.all(pending.map((o) => confirmFromOrder(o).catch((err) => console.error('Mercado Pago:', err))));
  return getOrders(userId);
}
