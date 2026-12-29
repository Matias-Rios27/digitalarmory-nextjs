import { getServerDb } from '../supabase';
import { UserError } from '../errors';
import type { Address, Order, OrderStatus, PaymentMethod, UserProfile } from './types';

const columns = 'id, number, status, payment_method, payment_id, subtotal, discount, shipping, total, address, customer, created_at, items:order_items(id, product_id, title, image_url, unit_price, quantity)';

interface NewOrder {
  user: UserProfile;
  items: { id: string; quantity: number }[];
  payment: PaymentMethod;
  address: Address;
  discountRate: number;
  shipping: number;
  expectedTotal: number;
}

// Sin userId devuelve los pedidos de toda la tienda (panel)
export async function getOrders(userId?: string): Promise<Order[]> {
  let query = getServerDb().from('orders').select(columns).order('created_at', { ascending: false }).limit(100);
  if (userId) query = query.eq('user_id', userId);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data as Order[];
}

// P0001 son los avisos que escribe la propia base (stock, precios, estados)
function toError(error: { code?: string; message: string }) {
  return error.code === 'P0001' ? new UserError(error.message) : new Error(error.message);
}

export async function createOrder({ user, items, payment, address, discountRate, shipping, expectedTotal }: NewOrder): Promise<{ id: string; number: number }> {
  const { label, street, details, comuna, region } = address;
  const { data, error } = await getServerDb().rpc('crear_pedido', {
    p_user: user.id,
    p_items: items,
    p_payment: payment,
    p_address: { label, street, details, comuna, region },
    p_customer: { name: user.name, email: user.email, phone: user.phone ?? '' },
    p_discount_rate: discountRate,
    p_shipping: shipping,
    p_expected_total: expectedTotal,
  });
  if (error) throw toError(error);
  return { id: data.id, number: data.number };
}

export async function setOrderStatus(orderId: string, status: OrderStatus, userId: string | null = null) {
  const { error } = await getServerDb().rpc('cambiar_estado_pedido', { p_order: orderId, p_status: status, p_user: userId });
  if (error) throw toError(error);
}

export async function getPaymentUrl(orderId: string): Promise<string | null> {
  const { data, error } = await getServerDb().from('orders').select('payment_url').eq('id', orderId).single();
  if (error) throw new Error(error.message);
  return data.payment_url;
}

export async function savePaymentUrl(orderId: string, url: string) {
  const { error } = await getServerDb().from('orders').update({ payment_url: url }).eq('id', orderId);
  if (error) throw new Error(error.message);
}

// La base comprueba el monto y nunca confirma dos veces
export async function confirmPayment(orderId: string, paymentId: string, amount: number) {
  const { error } = await getServerDb().rpc('confirmar_pago', { p_order: orderId, p_payment_id: paymentId, p_amount: amount });
  if (error) throw toError(error);
}
