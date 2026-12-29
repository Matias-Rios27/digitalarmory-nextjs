'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import CategoryBar from '@/components/layout/CategoryBar';
import Footer from '@/components/layout/Footer';
import AnimatedHeroCarousel from '@/components/home/AnimatedHeroCarousel';
import PromoBanners from '@/components/home/PromoBanners';
import ProductGrid from '@/components/product/ProductGrid';
import ProductGridSkeleton from '@/components/ui/ProductGridSkeleton';
import SectionTitle from '@/components/ui/SectionTitle';
import AuthModal from '@/components/auth/AuthModal';
import CartDrawer from '@/components/cart/CartDrawer';
import { Product } from '@/lib/db';

const POR_SECCION = 4;
const actionClass = 'inline-flex items-center min-h-11 font-bold underline underline-offset-4 hover:text-ember-deep';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (data.products) setProducts(data.products);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Sin repetir: lo que ya esta en ofertas no vuelve a salir abajo
  const deals = products.filter((p) => p.is_deal).slice(0, POR_SECCION);
  const rest = products.filter((p) => !deals.includes(p)).slice(0, POR_SECCION * 2);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <AnimatedHeroCarousel />
      <CategoryBar selectedCategory="todos" />

      <main className="flex-1 max-w-7xl w-full mx-auto px-2 sm:px-4 pb-10 space-y-10">
        <section id="ofertas-section" className="space-y-4">
          <SectionTitle action={<Link href="/ofertas" className={actionClass}>Ver todas</Link>}>Ofertas del día</SectionTitle>
          {loading ? (
            <ProductGridSkeleton />
          ) : deals.length === 0 ? (
            <p className="p-10 text-center text-mist">No hay ofertas disponibles en este momento.</p>
          ) : (
            <ProductGrid products={deals} />
          )}
        </section>

        <PromoBanners />

        <section className="space-y-4">
          <SectionTitle action={<Link href="/buscar" className={actionClass}>Ver catálogo</Link>}>Más del arsenal</SectionTitle>
          {loading ? <ProductGridSkeleton count={8} /> : <ProductGrid products={rest} />}
        </section>
      </main>

      <Footer />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
