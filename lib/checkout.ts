import type { OrderStatus, PaymentMethod } from './db/types';

// Reglas de compra que comparten el carrito y el servidor
export const costoEnvio = 3990;

const cupones: Record<string, number> = { cyber2026: 0.1, digital: 0.1 };

export const tasaDescuento = (codigo = '') => cupones[codigo.trim().toLowerCase()] ?? 0;

export const mediosDePago: { id: PaymentMethod; nombre: string; detalle: string }[] = [
  { id: 'transferencia', nombre: 'Transferencia', detalle: 'Con precio de efectivo' },
  { id: 'webpay', nombre: 'Webpay', detalle: 'Débito o crédito' },
  { id: 'mercadopago', nombre: 'Mercado Pago', detalle: 'Tarjeta o saldo' },
];

export const nombreMedioDePago = (id: PaymentMethod) => mediosDePago.find((m) => m.id === id)?.nombre ?? id;

// En el orden en que avanza un pedido
export const estadosPedido: { id: OrderStatus; nombre: string; detalle: string }[] = [
  { id: 'pendiente', nombre: 'Pago pendiente', detalle: 'Recibimos tu pedido y esperamos el pago.' },
  { id: 'pagado', nombre: 'Pago confirmado', detalle: 'Recibimos tu pago y ahora prepararemos tu pedido.' },
  { id: 'preparando', nombre: 'En preparación', detalle: 'Estamos armando tu paquete.' },
  { id: 'enviado', nombre: 'En camino', detalle: 'Tu paquete va hacia tu dirección.' },
  { id: 'entregado', nombre: 'Entregado', detalle: 'Tu pedido llegó a destino.' },
];

export const estadoCancelado = { id: 'cancelado' as const, nombre: 'Cancelado', detalle: 'Este pedido fue cancelado.' };

export const regiones = [
  'Arica y Parinacota', 'Tarapacá', 'Antofagasta', 'Atacama', 'Coquimbo', 'Valparaíso', 'Metropolitana',
  "O'Higgins", 'Maule', 'Ñuble', 'Biobío', 'La Araucanía', 'Los Ríos', 'Los Lagos', 'Aysén', 'Magallanes',
];
