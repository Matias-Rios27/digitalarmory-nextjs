'use client';

import React from 'react';
import Link from 'next/link';
import { X, Trash2, ShoppingBag, Plus, Minus, CreditCard, Banknote } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart, removeFromCart, updateQuantity, totalPriceCash, totalPriceRegular, clearCart } = useCart();

  if (!isCartOpen) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#111927] text-white border-l border-blue-900/60 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-4 bg-[#18253b] border-b border-blue-900 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-cyan-400" />
              <h2 className="font-black tracking-wide uppercase text-sm text-cyan-300">
                Tu Carrito Gamer
              </h2>
            </div>
            <button
              onClick={closeCart}
              className="text-gray-400 hover:text-white p-1 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 text-gray-400 space-y-3">
                <ShoppingBag className="w-12 h-12 mx-auto text-blue-900 stroke-[1.5]" />
                <p className="text-sm font-semibold">Tu carrito está vacío</p>
                <p className="text-xs text-gray-500">Agrega periféricos o hardware desde el catálogo</p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-[#192740] border border-blue-900/80 p-3 rounded flex items-center gap-3 shadow"
                >
                  <img
                    src={item.product.image_url}
                    alt={item.product.title}
                    className="w-16 h-16 object-contain bg-white p-1 rounded"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-gray-200 truncate">{item.product.title}</h4>
                    
                    <div className="text-xs font-black text-cyan-400 mt-1">
                      {formatPrice(item.product.price_cash)}
                      <span className="text-[10px] text-gray-400 font-normal ml-1">(Efectivo)</span>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center bg-slate-900 border border-blue-800 rounded px-1">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 text-gray-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 text-gray-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-red-400 hover:text-red-300 p-1"
                        title="Eliminar producto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Totals & Checkout */}
          {cart.length > 0 && (
            <div className="p-4 bg-[#18253b] border-t border-blue-900 space-y-3">
              <div className="space-y-1 text-xs">
                <div className="flex items-center justify-between text-gray-300">
                  <span className="flex items-center gap-1">
                    <Banknote className="w-3.5 h-3.5 text-emerald-400" />
                    Total Efectivo/Transferencia:
                  </span>
                  <span className="font-black text-sm text-emerald-400">
                    {formatPrice(totalPriceCash)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-gray-400">
                  <span className="flex items-center gap-1">
                    <CreditCard className="w-3.5 h-3.5 text-blue-400" />
                    Total Tarjetas Débito/Crédito:
                  </span>
                  <span className="font-bold text-gray-300">
                    {formatPrice(totalPriceRegular)}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <Link
                  href="/carrito"
                  onClick={closeCart}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold py-2.5 text-center text-xs uppercase tracking-wider rounded border border-cyan-500/40 transition-colors"
                >
                  Ver Carrito Completo
                </Link>

                <button
                  onClick={() => {
                    alert('¡Gracias por tu compra en DigitalArmory! Tu pedido ha sido procesado.');
                    clearCart();
                    closeCart();
                  }}
                  className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black py-2.5 text-xs uppercase tracking-widest rounded shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-transform hover:scale-[1.01]"
                >
                  Finalizar Compra
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
