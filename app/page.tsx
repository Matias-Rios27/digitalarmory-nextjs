'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import CategoryBar from '@/components/CategoryBar';
import AnimatedHeroCarousel from '@/components/AnimatedHeroCarousel';
import PromoBanners from '@/components/PromoBanners';
import ProductCard from '@/components/ProductCard';
import ProductDetailModal from '@/components/ProductDetailModal';
import AuthModal from '@/components/AuthModal';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import { Product } from '@/lib/db';
import { Tag, Sparkles, Database, ShieldCheck } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSearch, setActiveSearch] = useState<string>('');
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchProducts = async (category?: string, search?: string) => {
    setLoading(true);
    try {
      let url = '/api/products?';
      if (category && category !== 'todos') url += `category=${encodeURIComponent(category)}&`;
      if (search) url += `search=${encodeURIComponent(search)}&`;

      const res = await fetch(url);
      const data = await res.json();
      if (data.products) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(selectedCategory, activeSearch);
  }, [selectedCategory, activeSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSearch(searchQuery);
  };

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setActiveSearch('');
    setSearchQuery('');
  };

  // Filter daily deal products
  const dealProducts = products.filter((p) => p.is_deal);

  return (
    <div className="min-h-screen bg-[#0e1626] text-gray-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      
      {/* 1. Header Navigation */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* 2. Animated Hero Image Carousel (Slider Central con Animaciones) */}
      <AnimatedHeroCarousel />

      {/* 3. Gaming Category Navigation Bar */}
      <CategoryBar
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-10">
        
        {/* 4. Promo Grid Banners (PC Armadas / Componentes) */}
        <PromoBanners />

        {/* 5. OFERTAS DEL DIA Section (Matching Mockup) */}
        <section id="ofertas-section" className="bg-[#121c2e] border border-blue-900/60 p-4 md:p-6 rounded-sm shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
            
            {/* Sidebar Badge: OFERTAS DEL DIA (Clickable Link to /ofertas) */}
            <Link
              href="/ofertas"
              className="lg:col-span-1 bg-[#435787] hover:bg-[#344670] text-white p-6 flex flex-col items-center justify-center text-center shadow-lg border border-blue-400/30 relative overflow-hidden group cursor-pointer transition-all hover:scale-[1.02] hover:border-yellow-400"
              title="Ver todas las ofertas Cyber"
            >
              <h2 className="text-2xl font-black uppercase tracking-tight leading-tight group-hover:text-yellow-300 transition-colors">
                OFERTAS<br />DEL DIA
              </h2>

              <div className="mt-6 bg-yellow-400 text-slate-900 p-4 rounded-full shadow-lg transform group-hover:scale-110 transition-transform">
                <Tag className="w-10 h-10 fill-slate-900" />
              </div>

              <span className="mt-3 text-[10px] font-bold uppercase tracking-wider text-cyan-200 underline group-hover:text-white">
                Ver todas las ofertas →
              </span>
            </Link>

            {/* Daily Deals Horizontal Carousel / Grid */}
            <div className="lg:col-span-4">
              {loading ? (
                <div className="h-64 flex items-center justify-center text-cyan-400 font-bold">
                  Cargando ofertas de DigitalArmory...
                </div>
              ) : dealProducts.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-gray-400 font-semibold">
                  No hay ofertas disponibles en este momento.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {dealProducts.slice(0, 3).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onPreview={(p) => setPreviewProduct(p)}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>
        </section>

        {/* 6. Dynamic Main Products Grid */}
        <section className="space-y-4">
          <div className="border-b-2 border-gray-700 pb-2 flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase tracking-tight text-white underline underline-offset-8 decoration-cyan-400">
              {activeSearch
                ? `Resultados para: "${activeSearch}"`
                : selectedCategory === 'todos'
                ? 'RATONES GAMER & HARDWARE'
                : selectedCategory.toUpperCase()}
            </h2>

            {selectedCategory !== 'todos' && (
              <button
                onClick={() => handleSelectCategory('todos')}
                className="text-xs font-bold text-cyan-400 hover:underline"
              >
                Ver todos los productos
              </button>
            )}
          </div>

          {loading ? (
            <div className="py-20 text-center text-cyan-400 font-bold">
              Cargando catálogo de DigitalArmory...
            </div>
          ) : products.length === 0 ? (
            <div className="py-16 text-center text-gray-400 bg-[#121c2e] rounded border border-blue-900">
              No se encontraron productos para esta categoría o búsqueda.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onPreview={(p) => setPreviewProduct(p)}
                />
              ))}
            </div>
          )}
        </section>

        {/* 7. Quick Interactive Preview Section matching mockup showcase */}
        {products.length > 0 && !previewProduct && (
          <section className="mt-12 bg-[#121c2e] border-2 border-gray-800 p-6 md:p-8">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <h3 className="text-xl font-black uppercase text-white">
                VISTA DESTACADA - {products[0].title}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Product Left Image */}
              <div className="border-2 border-gray-800 bg-white p-6 flex justify-center items-center h-72">
                <img
                  src={products[0].image_url}
                  alt={products[0].title}
                  className="max-h-full object-contain cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => setPreviewProduct(products[0])}
                />
              </div>

              {/* Product Right Details */}
              <div className="space-y-4 text-gray-200">
                <h4 className="text-3xl font-black text-white uppercase">{products[0].title}</h4>
                
                <div className="space-y-1">
                  <div className="text-xs font-bold text-gray-400">Tarjeta debito y crédito</div>
                  <div className="text-xl font-bold text-gray-300 line-through">
                    ${products[0].price_regular.toLocaleString('es-CL')} Antes
                  </div>
                  <div className="text-xs font-bold text-gray-400 mt-2">Efectivo o Transferencia</div>
                  <div className="text-3xl font-black text-cyan-400">
                    ${products[0].price_cash.toLocaleString('es-CL')} Ahora
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setPreviewProduct(products[0])}
                    className="bg-[#4e659b] hover:bg-[#3b5080] text-white font-bold px-6 py-3 text-xs uppercase tracking-wider"
                  >
                    Ver Detalles Completo
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* Realist E-Commerce Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
