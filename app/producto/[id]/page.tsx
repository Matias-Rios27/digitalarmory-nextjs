'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import AuthModal from '@/components/auth/AuthModal';
import CartDrawer from '@/components/cart/CartDrawer';
import Footer from '@/components/layout/Footer';
import { Product, Review } from '@/lib/db';
import { ArrowLeft } from 'lucide-react';
import ProductDetailSkeleton from '@/components/product-detail/ProductDetailSkeleton';
import ProductGallery from '@/components/product-detail/ProductGallery';
import ProductPurchase from '@/components/product-detail/ProductPurchase';
import ProductSpecs from '@/components/product-detail/ProductSpecs';
import ProductReviews from '@/components/product-detail/ProductReviews';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params?.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productId) return;
    setLoading(true);
    fetch(`/api/products?id=${encodeURIComponent(productId)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.product) {
          setProduct(data.product);
          if (data.reviews) setReviews(data.reviews);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <ProductDetailSkeleton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-4">
          <h2 className="text-2xl font-bold uppercase text-blood-light">Producto no encontrado</h2>
          <Link href="/buscar" className="btn btn-primary">
            Volver al catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-2 sm:px-4 py-3 space-y-3">
        <button onClick={() => router.back()} className="inline-flex items-center gap-2 min-h-11 px-2 font-bold hover:text-ember-light cursor-pointer">
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          Volver
        </button>

        <div className="pergamino md:px-4 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">
            <ProductGallery image={product.image_url} title={product.title} apagado={product.active === false} />
            <ProductPurchase product={product} />
          </div>
          <ProductSpecs product={product} />
          <ProductReviews productId={product.id} initialReviews={reviews} />
        </div>
      </main>

      <Footer />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
