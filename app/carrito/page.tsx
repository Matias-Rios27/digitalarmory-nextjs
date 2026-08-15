'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AuthModal from '@/components/AuthModal';
import CartDrawer from '@/components/CartDrawer';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Trash2, ShoppingBag, Plus, Minus, CreditCard, Banknote, ShieldCheck, ArrowLeft, Tag } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalPriceCash, totalPriceRegular, clearCart } = useCart();
  const { user, openAuthModal } = useAuth();

  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [shippingCost] = useState(3990);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toLowerCase() === 'cyber2026' || couponCode.toLowerCase() === 'digital') {
      setDiscountApplied(true);
    } else {
      alert('Cupón no válido. Intenta con "CYBER2026".');
    }
  };

  const discountAmount = discountApplied ? Math.round(totalPriceCash * 0.1) : 0;
  const finalCashTotal = totalPriceCash - discountAmount + (cart.length > 0 ? shippingCost : 0);
  const finalCardTotal = totalPriceRegular - discountAmount + (cart.length > 0 ? shippingCost : 0);

  return (
    <div className="min-h-screen bg-[#0e1626] text-gray-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        
        {/* Top Header */}
        <div className="mb-6 flex items-center justify-between border-b border-blue-900/60 pb-4">
          <div>
            <h1 className="text-3xl font-black uppercase italic tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-indigo-300">
              Carrito de Compras
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Revisa tus productos, aplica cupones y selecciona tu método de pago.
            </p>
          </div>

          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:underline bg-blue-950 px-3 py-1.5 rounded border border-blue-800"
          >
            <ArrowLeft className="w-4 h-4" />
            Seguir Comprando
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="bg-[#121c2e] border border-blue-900 rounded p-12 text-center space-y-4 max-w-xl mx-auto my-12 shadow-2xl">
            <ShoppingBag className="w-16 h-16 text-blue-800 mx-auto stroke-[1.5]" />
            <h2 className="text-xl font-black text-white uppercase">Tu carrito está vacío</h2>
            <p className="text-xs text-gray-400">
              Explora nuestro catálogo de hardware gamer y añade tus productos preferidos.
            </p>
            <Link
              href="/buscar"
              className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-6 py-3 rounded text-xs uppercase tracking-wider shadow-lg"
            >
              Ir al Catálogo de Productos
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Products Table */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-[#121c2e] border border-blue-900/80 rounded-sm shadow-xl overflow-hidden">
                <div className="p-4 bg-[#18253b] border-b border-blue-900 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-cyan-300">
                    Productos Seleccionados ({cart.length})
                  </span>
                  <button
                    onClick={clearCart}
                    className="text-xs text-red-400 hover:text-red-300 font-bold"
                  >
                    Vaciar Carrito
                  </button>
                </div>

                <div className="divide-y divide-blue-900/50">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4 hover:bg-[#16233a] transition-colors"
                    >
                      <div className="flex items-center gap-4 w-full sm:w-auto">
                        <img
                          src={item.product.image_url}
                          alt={item.product.title}
                          className="w-20 h-20 object-contain bg-white p-2 rounded border border-gray-300"
                        />

                        <div>
                          <h3 className="font-bold text-sm text-white">{item.product.title}</h3>
                          <div className="text-xs text-gray-400 mt-0.5">Categoría: {item.product.category}</div>
                          
                          <div className="mt-2 text-xs">
                            <span className="text-emerald-400 font-black">
                              {formatPrice(item.product.price_cash)}
                            </span>
                            <span className="text-[10px] text-gray-400 ml-1">(Efectivo/Transferencia)</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                        {/* Quantity Controls */}
                        <div className="flex items-center bg-slate-900 border border-blue-800 rounded px-2 py-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 text-gray-400 hover:text-white"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-black text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 text-gray-400 hover:text-white"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Subtotal */}
                        <div className="text-right">
                          <div className="text-sm font-black text-white">
                            {formatPrice(item.product.price_cash * item.quantity)}
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-red-400 hover:text-red-300 text-xs font-bold mt-1 inline-flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Eliminar</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coupon Form */}
              <div className="bg-[#121c2e] border border-blue-900/80 p-4 rounded-sm shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-300">
                  <Tag className="w-4 h-4 text-cyan-400" />
                  <span>¿Tienes un cupón de descuento? Usa "CYBER2026"</span>
                </div>

                <form onSubmit={handleApplyCoupon} className="flex gap-2 w-full sm:w-auto">
                  <input
                    type="text"
                    placeholder="Código de cupón"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="bg-slate-900 text-white text-xs px-3 py-2 rounded border border-blue-800 focus:outline-none uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-blue-900 hover:bg-blue-800 text-cyan-300 text-xs font-bold px-4 py-2 rounded border border-blue-700"
                  >
                    Aplicar
                  </button>
                </form>
              </div>
            </div>

            {/* Summary Sidebar */}
            <div className="bg-[#121c2e] border border-blue-900/80 p-6 rounded-sm shadow-xl space-y-6">
              <h2 className="text-lg font-black uppercase text-cyan-300 border-b border-blue-900 pb-3">
                Resumen de Orden
              </h2>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between text-gray-300">
                  <span>Subtotal Efectivo:</span>
                  <span className="font-bold text-gray-100">{formatPrice(totalPriceCash)}</span>
                </div>

                <div className="flex items-center justify-between text-gray-400">
                  <span>Subtotal Tarjetas:</span>
                  <span className="font-bold text-gray-300">{formatPrice(totalPriceRegular)}</span>
                </div>

                {discountApplied && (
                  <div className="flex items-center justify-between text-emerald-400 font-bold">
                    <span>Descuento Cupón (10%):</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-gray-300">
                  <span>Envío estimado (Chile Express):</span>
                  <span className="font-bold text-gray-100">{formatPrice(shippingCost)}</span>
                </div>
              </div>

              {/* Cash vs Card Totals Highlight */}
              <div className="bg-[#17253d] border border-blue-800 p-4 rounded space-y-2">
                <div className="flex items-center justify-between text-emerald-400">
                  <span className="flex items-center gap-1 font-bold text-xs">
                    <Banknote className="w-4 h-4" />
                    Total Efectivo/Transferencia:
                  </span>
                  <span className="font-black text-base">
                    {formatPrice(finalCashTotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-blue-300 border-t border-blue-900 pt-2">
                  <span className="flex items-center gap-1 font-bold text-xs">
                    <CreditCard className="w-4 h-4" />
                    Total Tarjetas:
                  </span>
                  <span className="font-bold text-sm">
                    {formatPrice(finalCardTotal)}
                  </span>
                </div>
              </div>

              {/* User Session Check before checkout */}
              {!user && (
                <div className="bg-blue-950/80 border border-blue-800 p-3 rounded text-xs text-blue-200 flex items-center justify-between">
                  <span>Inicia sesión para guardar tu pedido</span>
                  <button
                    onClick={() => openAuthModal('login')}
                    className="font-bold text-cyan-300 underline"
                  >
                    Ingresar
                  </button>
                </div>
              )}

              <button
                onClick={() => {
                  alert('¡Gracias por tu compra en DigitalArmory! Tu pedido ha sido procesado con éxito.');
                  clearCart();
                }}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black py-3.5 text-xs uppercase tracking-widest rounded shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-transform hover:scale-[1.01]"
              >
                Pagar y Finalizar Pedido
              </button>
            </div>

          </div>
        )}

      </main>

      <AuthModal />
      <CartDrawer />
    </div>
  );
}
