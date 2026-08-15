'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import CategoryBar from '@/components/CategoryBar';
import ProductCard from '@/components/ProductCard';
import ProductDetailModal from '@/components/ProductDetailModal';
import AuthModal from '@/components/AuthModal';
import CartDrawer from '@/components/CartDrawer';
import { Product } from '@/lib/db';
import { Cpu, HardDrive, Fan, Zap } from 'lucide-react';

export default function ComponentesPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (data.products) {
          const comp = data.products.filter(
            (p: Product) =>
              p.category === 'componentes' ||
              p.category === 'almacenamiento' ||
              p.category === 'refrigeracion'
          );
          setProducts(comp);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#0e1626] text-gray-100 flex flex-col font-sans">
      <Navbar />
      <CategoryBar selectedCategory="componentes" onSelectCategory={() => {}} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-8">
        
        {/* Componentes Header */}
        <div className="bg-[#121c2e] border border-blue-900 p-6 rounded-sm shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-black italic tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-300 to-cyan-300 uppercase">
              COMPONENTES PARA TU PC
            </h1>
            <p className="text-xs text-gray-300 max-w-xl">
              Potencia tu setup con tarjetas de video NVIDIA RTX, procesadores de última generación, memorias RAM DDR5 y SSDs ultra veloz NVMe PCIe 4.0.
            </p>
          </div>

          <div className="flex gap-4">
            <div className="bg-[#1c2b48] border border-red-500/40 p-3 rounded text-center">
              <Cpu className="w-6 h-6 text-red-400 mx-auto mb-1" />
              <span className="text-[10px] font-bold uppercase text-gray-200">CPUs & GPUs</span>
            </div>
            <div className="bg-[#1c2b48] border border-cyan-500/40 p-3 rounded text-center">
              <HardDrive className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
              <span className="text-[10px] font-bold uppercase text-gray-200">SSDs Gen4</span>
            </div>
            <div className="bg-[#1c2b48] border border-blue-500/40 p-3 rounded text-center">
              <Fan className="w-6 h-6 text-blue-400 mx-auto mb-1" />
              <span className="text-[10px] font-bold uppercase text-gray-200">Cooling ARGB</span>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <section className="space-y-4">
          <h2 className="text-xl font-black uppercase text-white border-b-2 border-red-500 pb-2 inline-block">
            Hardware & Piezas de Alto Rendimiento
          </h2>

          {loading ? (
            <div className="py-20 text-center text-red-400 font-bold">
              Cargando componentes...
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
