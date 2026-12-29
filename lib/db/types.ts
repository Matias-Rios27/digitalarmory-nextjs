export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'cliente';
  createdAt: string;
  banned?: boolean;
  phone?: string;
  avatarUrl?: string;
  passwordChangedAt?: number;
  preferredPayment?: PaymentMethod;
}

export type PaymentMethod = 'transferencia' | 'webpay' | 'mercadopago';
export type OrderStatus = 'pendiente' | 'pagado' | 'preparando' | 'enviado' | 'entregado' | 'cancelado';

export interface Address {
  id: string;
  label: string;
  street: string;
  details: string;
  comuna: string;
  region: string;
  is_default: boolean;
  active: boolean;
}

export interface OrderItem {
  id: string;
  product_id: string | null;
  title: string;
  image_url: string;
  unit_price: number;
  quantity: number;
}

export interface Order {
  id: string;
  number: number;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_id: string | null;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  address: Pick<Address, 'label' | 'street' | 'details' | 'comuna' | 'region'>;
  customer: { name: string; email: string; phone: string };
  created_at: string;
  items: OrderItem[];
}

export interface Product {
  id: string;
  title: string;
  category: string;
  price_regular: number;
  price_cash: number;
  image_url: string;
  description: string;
  specs: Record<string, string>;
  is_deal: boolean;
  stock: number;
  active?: boolean;
}

export interface Review {
  id: string;
  product_id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface CarouselSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  gradient: string;
  badge: string;
  active?: boolean;
}
