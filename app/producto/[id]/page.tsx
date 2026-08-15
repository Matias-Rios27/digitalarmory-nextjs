'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import CategoryBar from '@/components/CategoryBar';
import AuthModal from '@/components/AuthModal';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import { Product, Review } from '@/lib/db';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Star, Heart, RefreshCw, Plus, Minus, ArrowLeft, ShoppingBag, ShieldCheck, Truck, Check } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params?.id as string;

  const { addToCart } = useCart();
  const { user, openAuthModal } = useAuth();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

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
      <div className="min-h-screen bg-[#0e1626] text-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center font-bold text-cyan-400">
          Cargando producto de DigitalArmory...
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0e1626] text-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-4">
          <h2 className="text-2xl font-black uppercase text-red-400">Producto no encontrado</h2>
          <Link href="/buscar" className="bg-blue-900 text-cyan-300 px-6 py-2 rounded font-bold text-xs uppercase">
            Volver al catálogo
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const images = [
    product.image_url,
    'https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
  ];

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmittingComment(true);
    const newRev: Review = {
      id: 'rev_' + Date.now(),
      product_id: product.id,
      user_name: user ? user.name : 'Usuario Anónimo',
      rating: newRating,
      comment: newComment,
      created_at: new Date().toISOString(),
    };

    setReviews([newRev, ...reviews]);
    setNewComment('');
    setSubmittingComment(false);
  };

  return (
    <div className="min-h-screen bg-[#0e1626] text-gray-100 flex flex-col font-sans">
      <Navbar />
      <CategoryBar selectedCategory={product.category} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-10">
        
        {/* Back Link */}
        <div>
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:underline bg-[#121c2e] px-3 py-1.5 rounded border border-blue-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a la página anterior</span>
          </button>
        </div>

        {/* Product Details Section */}
        <div className="bg-white text-gray-900 border-2 border-gray-800 p-6 md:p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            
            {/* Left: Images Gallery */}
            <div className="space-y-4">
              <div className="relative w-full h-80 md:h-96 border-2 border-gray-800 p-6 flex items-center justify-center bg-gray-50 overflow-hidden">
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 text-gray-800 font-bold border border-gray-400 shadow cursor-pointer"
                >
                  &lt;
                </button>

                <img
                  src={images[activeImageIndex]}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain"
                />

                <button
                  onClick={() => setActiveImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 text-gray-800 font-bold border border-gray-400 shadow cursor-pointer"
                >
                  &gt;
                </button>
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 h-20 border-2 p-1 bg-gray-50 flex items-center justify-center cursor-pointer transition-all ${
                      activeImageIndex === idx ? 'border-blue-700 ring-2 ring-blue-500' : 'border-gray-300'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="max-h-full max-w-full object-contain" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Pricing & Buy Controls */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                <span className="inline-block bg-blue-900 text-white font-bold text-[11px] uppercase px-2.5 py-0.5 mb-2">
                  Categoría: {product.category}
                </span>

                <h1 className="text-3xl md:text-4xl font-black uppercase text-gray-900 leading-tight">
                  {product.title}
                </h1>

                {/* Price Breakdown */}
                <div className="mt-6 border-y border-gray-200 py-4 space-y-2">
                  <div>
                    <span className="text-xs font-semibold text-gray-500 block">Tarjeta débito y crédito</span>
                    <span className="text-xl font-bold text-gray-700 line-through">
                      {formatPrice(product.price_regular)} Antes
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-gray-600 block">Efectivo o Transferencia</span>
                    <span className="text-4xl font-black text-gray-900">
                      {formatPrice(product.price_cash)} Ahora
                    </span>
                  </div>
                </div>

                {/* Stock & Delivery Guarantees */}
                <div className="mt-4 space-y-2 text-xs font-medium text-gray-700">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Stock disponible ({product.stock} unidades para despacho inmediato)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span>Envío rápido a todo Chile mediante Chile Express / Starken</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-indigo-600" />
                    <span>Garantía Oficial DigitalArmory de 12 Meses</span>
                  </div>
                </div>

                {/* Quantity Controls & Wishlist */}
                <div className="flex items-center gap-4 mt-6">
                  <div className="flex items-center border-2 border-gray-800 rounded px-2 py-1 bg-gray-50">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-1 hover:bg-gray-200 text-gray-800 font-bold"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 font-bold text-lg text-gray-900">
                      {quantity.toString().padStart(2, '0')}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="p-1 hover:bg-gray-200 text-gray-800 font-bold"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button className="p-2.5 border border-gray-300 rounded hover:bg-gray-100 text-gray-700" title="Agregar a favoritos">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>

                {/* Buy Buttons */}
                <div className="mt-6 space-y-2">
                  <button
                    onClick={() => addToCart(product, quantity)}
                    className="w-full bg-[#4e659b] hover:bg-[#3d5284] text-white font-black py-4 text-sm tracking-wider uppercase transition-colors shadow"
                  >
                    Agregar al Carrito
                  </button>

                  <button
                    onClick={() => {
                      addToCart(product, quantity);
                      router.push('/carrito');
                    }}
                    className="w-full bg-[#3b5080] hover:bg-[#2c3f68] text-white font-black py-4 text-sm tracking-wider uppercase transition-colors shadow"
                  >
                    Comprar Ahora
                  </button>
                </div>

              </div>
            </div>

          </div>

          {/* Technical Specifications Table */}
          <div className="mt-10 border-t border-gray-200 pt-6">
            <h3 className="text-xl font-black text-gray-900 uppercase border-b-2 border-gray-800 pb-2 mb-4">
              Especificaciones Técnicas
            </h3>

            {product.specs && Object.keys(product.specs).length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="bg-gray-50 p-3 border border-gray-200 flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-900">{key}:</span>
                    <span className="text-gray-700">{val}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-500">No hay especificaciones detalladas registradas.</p>
            )}
          </div>

          {/* Description */}
          <div className="mt-8">
            <h3 className="text-xl font-black text-gray-900 uppercase border-b-2 border-gray-800 pb-2 mb-3">
              Descripción del Producto
            </h3>
            <p className="text-sm font-semibold text-gray-800 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Comments & Reviews */}
          <div className="mt-10 border-t border-gray-200 pt-6">
            <h3 className="text-xl font-black text-gray-900 uppercase border-b-2 border-gray-800 pb-2 mb-4">
              Reseñas y Opiniones de Clientes
            </h3>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-yellow-400 stroke-yellow-500" />
                ))}
              </div>
              <span className="text-sm font-bold text-gray-800">Calificación de la Comunidad</span>
            </div>

            <div className="space-y-4 mb-6">
              {reviews.map((rev) => (
                <div key={rev.id} className="bg-gray-50 p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-gray-900">{rev.user_name}</span>
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            s <= rev.rating ? 'fill-yellow-400 stroke-yellow-500' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs font-medium text-gray-700 mt-1">{rev.comment}</p>
                </div>
              ))}
            </div>

            {/* Review Form */}
            <form onSubmit={handleAddComment} className="bg-gray-100 p-4 border border-gray-300">
              <h4 className="text-sm font-bold text-gray-900 mb-2">Escribir una reseña</h4>
              
              {!user && (
                <div className="text-xs text-blue-600 mb-2 flex items-center justify-between">
                  <span>Inicia sesión para firmar tu reseña</span>
                  <button type="button" onClick={() => openAuthModal('login')} className="underline font-bold">
                    Iniciar Sesión
                  </button>
                </div>
              )}

              <div className="flex items-center gap-1 mb-2">
                <span className="text-xs font-semibold mr-2">Puntuación:</span>
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setNewRating(s)}
                    className="p-0.5 text-yellow-400 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        s <= newRating ? 'fill-yellow-400 stroke-yellow-500' : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Escribe tu opinión sobre el rendimiento de este producto..."
                rows={2}
                required
                className="w-full p-2 text-xs border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />

              <button
                type="submit"
                disabled={submittingComment}
                className="mt-2 bg-[#4e659b] hover:bg-[#3b5080] text-white font-bold text-xs py-2 px-5 transition-colors"
              >
                Publicar Reseña
              </button>
            </form>
          </div>

        </div>

      </main>

      <Footer />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
