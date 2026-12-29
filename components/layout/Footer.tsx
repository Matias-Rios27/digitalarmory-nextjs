'use client';

import React from 'react';
import Link from 'next/link';
import Drakkar from '@/components/layout/Drakkar';
import Emblema from '@/components/ui/Emblema';
import { ShieldCheck, Truck, CreditCard, Mail, Phone, MapPin, Headphones, Send } from 'lucide-react';

const guarantees = [
  { icon: Truck, title: 'Despachos a todo Chile', text: 'Envíos por Chilexpress y Starken' },
  { icon: ShieldCheck, title: 'Garantía oficial', text: '12 meses de respaldo en hardware' },
  { icon: CreditCard, title: 'Pago seguro', text: 'Webpay, MercadoPago y transferencia' },
  { icon: Headphones, title: 'Soporte especializado', text: 'Atención personalizada para gamers' },
];

const categoryLinks = [
  { href: '/buscar?category=pc-armadas', label: 'PC Armadas Gamer' },
  { href: '/buscar?category=componentes', label: 'Tarjetas de video y CPUs' },
  { href: '/buscar?category=mandos', label: 'Mandos PS5 / Xbox' },
  { href: '/buscar?category=monitores', label: 'Monitores 144Hz+' },
  { href: '/buscar?category=ratones', label: 'Ratones y teclados' },
  { href: '/buscar?category=consolas', label: 'Consolas PlayStation 5' },
];

const serviceLinks = [
  { href: '/ofertas', label: 'Ofertas del día' },
  { href: '/carrito', label: 'Mi carrito' },
  { href: '#', label: 'Políticas de despacho' },
  { href: '#', label: 'Términos y condiciones' },
  { href: '#', label: 'Garantía y devoluciones' },
  { href: '#', label: 'Preguntas frecuentes' },
];

const columnTitle = 'font-display text-2xl uppercase tracking-[0.08em] text-ember-light';

export default function Footer() {
  return (
    <footer className="text-sm">
      <Drakkar />
      <div className="bg-abyss">
      <div className="pergamino max-w-7xl mx-auto w-[calc(100%-0.5rem)] relative -top-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {guarantees.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="escudo">
              <Icon className="w-7 h-7" aria-hidden="true" />
            </span>
            <div>
              <p className="font-bold text-base leading-tight">{title}</p>
              <p className="text-ink-soft">{text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <p className="flex items-center gap-2">
            <Emblema className="w-12 h-12" />
            <span className="font-display text-3xl uppercase tracking-[0.08em]">Digital Armory</span>
          </p>
          <p className="text-mist">
            Tu tienda de equipamiento gamer, computadores ensamblados, tarjetas gráficas, periféricos y consolas en Chile.
          </p>
          <ul className="space-y-1.5">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-ember" aria-hidden="true" />Av. Providencia 1234, Oficina 502, Santiago, Chile</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-ember" aria-hidden="true" />+56 9 8765 4321 / (02) 2234 5678</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-ember" aria-hidden="true" />contacto@digitalarmory.cl</li>
          </ul>
        </div>

        {[{ title: 'Categorías', items: categoryLinks }, { title: 'Servicio al cliente', items: serviceLinks }].map((column) => (
          <div key={column.title} className="space-y-3">
            <p className={columnTitle}>{column.title}</p>
            <ul className="space-y-1.5">
              {column.items.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-ember-light">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="space-y-4">
          <p className={columnTitle}>Recibe las ofertas</p>
          <p className="text-mist">Cupones y alertas de stock en tu correo.</p>
          <form onSubmit={(e) => { e.preventDefault(); alert('¡Gracias por suscribirte a DigitalArmory!'); }} className="flex">
            <input
              type="email"
              required
              aria-label="Tu correo electrónico"
              placeholder="Tu correo electrónico"
              className="flex-1 min-w-0 bg-parchment border-ink px-4 py-2 text-ink placeholder:text-ink-soft"
            />
            <button type="submit" aria-label="Suscribirse" className="btn btn-primary">
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
          <p className="text-mist">Aceptamos Webpay Plus, Visa, Mastercard, MercadoPago y transferencia.</p>
        </div>
      </div>

      <div className="py-4">
        <p className="max-w-7xl mx-auto px-4 text-mist">
          © 2026 DigitalArmory. Todos los derechos reservados. Las marcas registradas son propiedad de sus respectivos dueños.
        </p>
      </div>
      </div>
    </footer>
  );
}
