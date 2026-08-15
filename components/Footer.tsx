'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, CreditCard, Mail, Phone, MapPin, Headphones, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0b1322] text-gray-300 border-t-2 border-cyan-500/30 text-xs">
      
      {/* Guarantees Bar */}
      <div className="bg-[#121e33] border-b border-blue-900/60 py-6">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          
          <div className="flex items-center justify-center md:justify-start gap-3">
            <Truck className="w-8 h-8 text-cyan-400 shrink-0" />
            <div>
              <h4 className="font-black text-white uppercase text-xs">Despachos a todo Chile</h4>
              <p className="text-[11px] text-gray-400">Envíos por ChileExpress & Starken</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <h4 className="font-black text-white uppercase text-xs">Garantía Oficial</h4>
              <p className="text-[11px] text-gray-400">12 Meses de respaldo en hardware</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            <CreditCard className="w-8 h-8 text-yellow-400 shrink-0" />
            <div>
              <h4 className="font-black text-white uppercase text-xs">Pago Seguro 100%</h4>
              <p className="text-[11px] text-gray-400">WebPay, MercadoPago & Transferencia</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            <Headphones className="w-8 h-8 text-pink-400 shrink-0" />
            <div>
              <h4 className="font-black text-white uppercase text-xs">Soporte Especializado</h4>
              <p className="text-[11px] text-gray-400">Atención personalizada de gamers</p>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Column 1: Brand & Contact */}
        <div className="space-y-3">
          <h3 className="text-xl font-black italic tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-200 uppercase">
            DIGITAL ARMORY
          </h3>
          <p className="text-gray-400 text-[11px] leading-relaxed">
            Tu tienda especialista en equipamiento gamer, computadores ensamblados, tarjetas gráficas, periféricos RGB y consolas de última generación en Chile.
          </p>

          <div className="space-y-1.5 pt-2 text-[11px] text-gray-300">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>Av. Providencia 1234, Oficina 502, Santiago, Chile</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              <span>+56 9 8765 4321 / (02) 2234 5678</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>contacto@digitalarmory.cl</span>
            </div>
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div className="space-y-3">
          <h4 className="font-black text-white uppercase tracking-wider text-xs border-b border-blue-900 pb-2">
            Categorías Principales
          </h4>
          <ul className="space-y-1.5 text-[11px]">
            <li><Link href="/buscar?category=pc-armadas" className="hover:text-cyan-400 transition-colors">PC Armadas Gamer</Link></li>
            <li><Link href="/buscar?category=componentes" className="hover:text-cyan-400 transition-colors">Tarjetas de Video & CPUs</Link></li>
            <li><Link href="/buscar?category=mandos" className="hover:text-cyan-400 transition-colors">Mandos PS5 / Xbox</Link></li>
            <li><Link href="/buscar?category=monitores" className="hover:text-cyan-400 transition-colors">Monitores Gamer 144Hz+</Link></li>
            <li><Link href="/buscar?category=ratones" className="hover:text-cyan-400 transition-colors">Ratones & Teclados RGB</Link></li>
            <li><Link href="/buscar?category=consolas" className="hover:text-cyan-400 transition-colors">Consolas PlayStation 5</Link></li>
          </ul>
        </div>

        {/* Column 3: Customer Service */}
        <div className="space-y-3">
          <h4 className="font-black text-white uppercase tracking-wider text-xs border-b border-blue-900 pb-2">
            Servicio al Cliente
          </h4>
          <ul className="space-y-1.5 text-[11px]">
            <li><Link href="/ofertas" className="hover:text-yellow-400 transition-colors font-bold">Ofertas Cyber del Día</Link></li>
            <li><Link href="/carrito" className="hover:text-cyan-400 transition-colors">Mi Carrito de Compras</Link></li>
            <li><a href="#" className="hover:text-cyan-400 transition-colors">Políticas de Despacho</a></li>
            <li><a href="#" className="hover:text-cyan-400 transition-colors">Términos y Condiciones</a></li>
            <li><a href="#" className="hover:text-cyan-400 transition-colors">Garantía y Devoluciones</a></li>
            <li><a href="#" className="hover:text-cyan-400 transition-colors">Preguntas Frecuentes (FAQ)</a></li>
          </ul>
        </div>

        {/* Column 4: Newsletter & Payment Badges */}
        <div className="space-y-4">
          <h4 className="font-black text-white uppercase tracking-wider text-xs border-b border-blue-900 pb-2">
            Suscríbete para Ofertas Cyber
          </h4>
          <p className="text-[11px] text-gray-400">
            Recibe cupones exclusivos y alertas de stock de GPUs en tu email.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert('¡Gracias por suscribirte a DigitalArmory!'); }} className="flex gap-1">
            <input
              type="email"
              required
              placeholder="Tu correo electrónico"
              className="bg-slate-900 text-white text-xs px-3 py-2 rounded-l border border-blue-800 focus:outline-none flex-1"
            />
            <button
              type="submit"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-3 py-2 rounded-r flex items-center justify-center cursor-pointer"
              title="Suscribirse"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Payment Badges */}
          <div className="pt-2">
            <span className="block text-[10px] font-bold text-gray-400 uppercase mb-2">Medios de Pago Aceptados:</span>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-950 border border-blue-800 text-cyan-300 text-[10px] font-black px-2.5 py-1 rounded">Webpay Plus</span>
              <span className="bg-blue-950 border border-blue-800 text-red-300 text-[10px] font-black px-2.5 py-1 rounded">Transbank</span>
              <span className="bg-blue-950 border border-blue-800 text-yellow-300 text-[10px] font-black px-2.5 py-1 rounded">Visa / Mastercard</span>
              <span className="bg-blue-950 border border-blue-800 text-cyan-200 text-[10px] font-black px-2.5 py-1 rounded">MercadoPago</span>
              <span className="bg-blue-950 border border-blue-800 text-emerald-300 text-[10px] font-black px-2.5 py-1 rounded">Transferencia</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Copyright & SSL */}
      <div className="bg-[#070d18] border-t border-blue-950 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-gray-500">
          <div>
            © 2026 DigitalArmory. Todos los derechos reservados. Las marcas registradas son propiedad de sus respectivos dueños.
          </div>
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Sitio Seguro SSL 256-bit Encrypted</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
