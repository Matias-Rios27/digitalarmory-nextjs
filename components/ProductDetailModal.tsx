'use client';

import React, { useState, useEffect } from 'react';
import { X, Heart, RefreshCw, Star, ShoppingBag, Plus, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import { Product, Review } from '@/lib/db';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { addToCart } = useCart();
  const { user, openAuthModal } = useAuth();

  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showSpecs, setShowSpecs] = useState(true);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setActiveImageIndex(0);

      // Fetch product reviews
      fetch(`/api/products?id=${product.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.reviews) {
            setReviews(data.reviews);
          }
        })
        .catch(console.error);
    }
  }, [product]);

  if (!product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(price);
  };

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

  // Gallery image placeholders for switcher feel
  const images = [
    product.image_url,
    'https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white text-gray-900 shadow-2xl rounded-none border-2 border-gray-800 my-8 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 bg-gray-200 hover:bg-red-500 hover:text-white text-gray-700 p-1.5 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8 max-h-[85vh] overflow-y-auto">
          
          {/* Main Top Grid (Image + Product Info) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left: Product Images Gallery */}
            <div className="flex flex-col items-center">
              <div className="relative w-full h-72 border-2 border-gray-800 p-4 flex items-center justify-center bg-gray-50">
                
                {/* Arrow prev */}
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 text-gray-800 font-bold border border-gray-400 shadow cursor-pointer"
                >
                  &lt;
                </button>

                <img
                  src={images[activeImageIndex]}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain"
                />

                {/* Arrow next */}
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 text-gray-800 font-bold border border-gray-400 shadow cursor-pointer"
                >
                  &gt;
                </button>
              </div>

              {/* Thumbnails Row */}
              <div className="flex items-center gap-3 mt-4">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-16 border-2 p-1 bg-gray-50 flex items-center justify-center cursor-pointer transition-all ${
                      activeImageIndex === idx ? 'border-blue-700 ring-1 ring-blue-500' : 'border-gray-300'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="max-h-full max-w-full object-contain" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Details & Pricing */}
            <div className="flex flex-col justify-between">
              <div>
                <h2 className="text-2xl md:text-3xl font-black tracking-tight text-gray-900 uppercase">
                  {product.title}
                </h2>

                {/* Price Breakdown matching mockup */}
                <div className="mt-4 border-b border-gray-200 pb-4">
                  <div className="text-sm font-semibold text-gray-500">Tarjeta debito y crédito</div>
                  <div className="text-xl font-bold text-gray-800 line-through">
                    {formatPrice(product.price_regular)} Antes
                  </div>

                  <div className="text-sm font-semibold text-gray-600 mt-2">Efectivo o Transferencia</div>
                  <div className="text-3xl font-black text-gray-900">
                    {formatPrice(product.price_cash)} Ahora
                  </div>
                </div>

                {/* Action Icons & Quantity Selector */}
                <div className="flex items-center gap-4 mt-4">
                  <button className="p-2 border border-gray-300 rounded hover:bg-gray-100 text-gray-700" title="Agregar a favoritos">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-2 border border-gray-300 rounded hover:bg-gray-100 text-gray-700" title="Comparar">
                    <RefreshCw className="w-5 h-5" />
                  </button>

                  {/* Quantity selector */}
                  <div className="flex items-center border-2 border-gray-800 rounded px-2 py-1">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-1 hover:bg-gray-200 text-gray-800 font-bold"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-3 font-bold text-base text-gray-900">
                      {quantity.toString().padStart(2, '0')}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="p-1 hover:bg-gray-200 text-gray-800 font-bold"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Main Action Buttons */}
                <div className="mt-6 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      addToCart(product, quantity);
                      onClose();
                    }}
                    className="w-full bg-[#4e659b] hover:bg-[#3b5080] text-white font-bold py-3 text-sm tracking-wide uppercase transition-colors shadow"
                  >
                    Agregar al Carrito
                  </button>

                  <button
                    onClick={() => {
                      addToCart(product, quantity);
                      onClose();
                    }}
                    className="w-full bg-[#3b5080] hover:bg-[#2b3c63] text-white font-bold py-3 text-sm tracking-wide uppercase transition-colors shadow"
                  >
                    Comprar Ahora
                  </button>
                </div>

                {/* Category tag */}
                <div className="mt-4 text-xs font-semibold text-gray-600">
                  <span className="font-bold text-gray-900">Categoría:</span> Accesorios, {product.category}
                </div>
              </div>
            </div>

          </div>

          {/* Accordion: Información Adicional */}
          <div className="mt-8 border-t border-gray-200 pt-4">
            <button
              onClick={() => setShowSpecs(!showSpecs)}
              className="w-full flex items-center justify-between font-bold text-base text-gray-900 py-2 border-b border-gray-300"
            >
              <span>Información adicional</span>
              {showSpecs ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>

            {showSpecs && (
              <div className="py-3 text-sm text-gray-700 space-y-1">
                {product.specs && Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="flex gap-2">
                    <span className="font-bold text-gray-900">{key}:</span>
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section: Descripción */}
          <div className="mt-6">
            <h3 className="text-xl font-black text-gray-900 underline underline-offset-4 mb-2">
              Descripción
            </h3>
            <p className="text-sm font-semibold text-gray-800">{product.description}</p>
            <p className="text-xs text-gray-500 mt-1">Serie: Playstation</p>
          </div>

          {/* Section: Comentarios & Reseñas */}
          <div className="mt-8 border-t border-gray-200 pt-6">
            <h3 className="text-xl font-black text-gray-900 underline underline-offset-4 mb-4">
              Comentarios
            </h3>

            {/* General Reviews Summary */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-yellow-400 stroke-yellow-500" />
                ))}
              </div>
              <span className="text-sm font-bold text-gray-800">Reseñas generales</span>
            </div>

            {/* Reviews List */}
            <div className="space-y-4 mb-6">
              {reviews.map((rev) => (
                <div key={rev.id} className="bg-gray-50 p-3 border border-gray-200">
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

            {/* Add Review Form */}
            <form onSubmit={handleAddComment} className="bg-gray-100 p-4 border border-gray-300 rounded">
              <h4 className="text-sm font-bold text-gray-900 mb-2">Escribir un comentario</h4>
              
              {!user && (
                <div className="text-xs text-blue-600 mb-2 flex items-center justify-between">
                  <span>Inicia sesión para comentar con tu cuenta</span>
                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="underline font-bold"
                  >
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
                placeholder="Escribe tu opinión sobre este producto..."
                rows={2}
                required
                className="w-full p-2 text-xs border border-gray-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />

              <button
                type="submit"
                disabled={submittingComment}
                className="mt-2 bg-[#4e659b] hover:bg-[#3b5080] text-white font-bold text-xs py-1.5 px-4 rounded transition-colors"
              >
                Enviar Comentario
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
