'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import CategoryBar from '@/components/CategoryBar';
import ProductCard from '@/components/ProductCard';
import ProductDetailModal from '@/components/ProductDetailModal';
import AuthModal from '@/components/AuthModal';
import CartDrawer from '@/components/CartDrawer';
import { Product } from '@/lib/db';
import { Flame, Clock, Tag, Sparkles } from 'lucide-react';

export default function OfertasPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [timeLeft, setTimeLeft] = useState({ hours: 48, minutes: 24, seconds: 15 });

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (data.products) {
          const deals = data.products.filter((p: Product) => p.is_deal);
          setProducts(deals);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Countdown timer simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#0e1626] text-gray-100 flex flex-col font-sans">
      <Navbar />
      <CategoryBar selectedCategory="todos" onSelectCategory={() => {}} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-8">
        
        {/* Cyber Deals Countdown Header */}
        <div className="bg-gradient-to-r from-purple-950 via-fuchsia-900 to-indigo-950 p-8 rounded-sm border border-fuchsia-500/50 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-slate-950 font-black text-xs px-3 py-1 rounded uppercase tracking-wider shadow">
              <Flame className="w-4 h-4 fill-slate-950" />
              ¡OFERTAS EXCLUSIVAS CYBER!
            </div>

            <h1 className="text-3xl md:text-5xl font-black italic tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-pink-300 to-yellow-200">
              CYBER CENTRALGAMER DEALS
            </h1>

            <p className="text-xs md:text-sm text-pink-100 font-medium">
              Precios rebajados por tiempo limitado en periféricos, consolas, mandos PS5 y tarjetas gráficas.
            </p>
          </div>

          {/* Countdown Clock */}
          <div className="bg-slate-900/90 border border-fuchsia-400 p-4 rounded text-center shadow-xl backdrop-blur min-w-[240px]">
            <div className="text-[10px] font-bold text-cyan-300 uppercase tracking-widest flex items-center justify-center gap-1 mb-2">
              <Clock className="w-3.5 h-3.5" />
              La Oferta Termina En:
            </div>

            <div className="flex justify-center items-center gap-2 text-2xl font-black font-mono text-white">
              <div className="bg-purple-950 px-3 py-1.5 rounded border border-fuchsia-500">
                {timeLeft.hours.toString().padStart(2, '0')}
                <span className="text-[9px] block text-pink-300 font-sans font-bold">HORAS</span>
              </div>
              <span>:</span>
              <div className="bg-purple-950 px-3 py-1.5 rounded border border-fuchsia-500">
                {timeLeft.minutes.toString().padStart(2, '0')}
                <span className="text-[9px] block text-pink-300 font-sans font-bold">MINS</span>
              </div>
              <span>:</span>
              <div className="bg-purple-950 px-3 py-1.5 rounded border border-fuchsia-500">
                {timeLeft.seconds.toString().padStart(2, '0')}
                <span className="text-[9px] block text-pink-300 font-sans font-bold">SEGS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b-2 border-yellow-400 pb-2">
            <Tag className="w-5 h-5 text-yellow-400" />
            <h2 className="text-2xl font-black uppercase text-white">
              Todos los Productos en Oferta
            </h2>
          </div>

          {loading ? (
            <div className="py-20 text-center text-yellow-400 font-bold">
              Cargando ofertas Cyber...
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
