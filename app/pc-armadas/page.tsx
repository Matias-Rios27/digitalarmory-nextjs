'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import CategoryBar from '@/components/CategoryBar';
import ProductCard from '@/components/ProductCard';
import ProductDetailModal from '@/components/ProductDetailModal';
import AuthModal from '@/components/AuthModal';
import CartDrawer from '@/components/CartDrawer';
import { Product } from '@/lib/db';
import { MonitorCheck, Cpu, ShieldCheck, Flame, Zap } from 'lucide-react';

export default function PcArmadasPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch('/api/products?category=pc-armadas')
      .then((res) => res.json())
      .then((data) => {
        if (data.products) setProducts(data.products);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#0e1626] text-gray-100 flex flex-col font-sans">
      <Navbar />
      <CategoryBar selectedCategory="pc-armadas" onSelectCategory={() => {}} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-8">
        
        {/* Banner Section */}
        <div className="relative bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-8 rounded-sm border border-cyan-500/40 shadow-2xl overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 bg-cyan-500 text-slate-950 font-black text-xs px-3 py-1 rounded uppercase tracking-wider">
              <Zap className="w-4 h-4 fill-slate-950" />
              Ensambles Profesionales DigitalArmory
            </div>

            <h1 className="text-3xl md:text-5xl font-black italic tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-200">
              PC ARMADAS GAMER & WORKSTATIONS
            </h1>

            <p className="text-xs md:text-sm text-gray-300">
              Computadores armados por expertos con componentes 100% compatibles, pruebas de estrés térmico, garantía de 2 años y Windows 11 activado.
            </p>
          </div>

          <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20 hidden md:block">
            <MonitorCheck className="w-64 h-64 text-cyan-400 stroke-[1]" />
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#121c2e] border border-blue-900 p-4 rounded flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-cyan-400" />
            <div>
              <h4 className="text-xs font-bold text-white uppercase">2 Años de Garantía</h4>
              <p className="text-[11px] text-gray-400">Soporte técnico directo y cambios inmediatos</p>
            </div>
          </div>

          <div className="bg-[#121c2e] border border-blue-900 p-4 rounded flex items-center gap-3">
            <Cpu className="w-8 h-8 text-cyan-400" />
            <div>
              <h4 className="text-xs font-bold text-white uppercase">Pruebas de Estrés</h4>
              <p className="text-[11px] text-gray-400">Test de temperaturas y FPS en ultra</p>
            </div>
          </div>

          <div className="bg-[#121c2e] border border-blue-900 p-4 rounded flex items-center gap-3">
            <Flame className="w-8 h-8 text-yellow-400" />
            <div>
              <h4 className="text-xs font-bold text-white uppercase">Despacho Inmediato</h4>
              <p className="text-[11px] text-gray-400">Envío protegido a todo Chile</p>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <section className="space-y-4">
          <h2 className="text-2xl font-black uppercase text-white border-b-2 border-cyan-400 pb-2 inline-block">
            Catálogo de PC Armadas
          </h2>

          {loading ? (
            <div className="py-20 text-center text-cyan-400 font-bold">
              Cargando modelos de PC Armadas...
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} onPreview={(prod) => setPreviewProduct(prod)} />
              ))}
            </div>
          )}
        </section>

      </main>

      <ProductDetailModal product={previewProduct} onClose={() => setPreviewProduct(null)} />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
