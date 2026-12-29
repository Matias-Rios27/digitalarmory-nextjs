'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import ProductGrid from '@/components/product/ProductGrid';
import AuthModal from '@/components/auth/AuthModal';
import CartDrawer from '@/components/cart/CartDrawer';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import ProductGridSkeleton from '@/components/ui/ProductGridSkeleton';
import { Product } from '@/lib/db';

interface Highlight {
  title: string;
  text: string;
}

interface CategoryPageProps {
  title: string;
  description: string;
  image: string;
  catalogTitle: string;
  filter: (product: Product) => boolean;
  highlights?: Highlight[];
  aside?: React.ReactNode;
}

export default function CategoryPage({
  title, description, image, catalogTitle, filter, highlights, aside,
}: CategoryPageProps) {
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

  const visible = products.filter(filter);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="desgarro relative -mt-3 pb-8">
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover sepia-[.45]" />
        <div className="absolute inset-0 bg-gradient-to-r from-abyss via-abyss/85 to-abyss/40" />
        <div className="relative max-w-7xl mx-auto px-5 pt-10 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="max-w-2xl space-y-3">
            <h1 className="text-4xl md:text-6xl leading-none">{title}</h1>
            <p className="text-lg">{description}</p>
          </div>
          {aside}
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-2 sm:px-4 py-5 space-y-8">
        <section className="space-y-4">
          <SectionTitle>{catalogTitle}</SectionTitle>
          {loading ? (
            <ProductGridSkeleton />
          ) : visible.length === 0 ? (
            <p className="p-10 text-center text-mist">No hay productos disponibles en este momento.</p>
          ) : (
            <ProductGrid products={visible} />
          )}
        </section>

        {highlights && (
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {highlights.map((item) => (
              <li key={item.title} className="madera marco-fino px-2">
                <p className="text-lg font-bold text-ember-light">{item.title}</p>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        )}
      </main>

      <Footer />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
