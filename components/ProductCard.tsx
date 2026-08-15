'use client';

import React from 'react';
import Link from 'next/link';
import { Eye, ShoppingCart } from 'lucide-react';
import { Product } from '@/lib/db';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
  onPreview?: (product: Product) => void;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-white border-2 border-gray-800 rounded-none shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      
      {/* Product Image Link */}
      <Link
        href={`/producto/${product.id}`}
        className="relative w-full h-44 p-4 flex items-center justify-center bg-gray-50 cursor-pointer overflow-hidden border-b border-gray-200"
      >
        <img
          src={product.image_url}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
        {product.is_deal && (
          <span className="absolute top-2 left-2 bg-yellow-400 text-slate-900 text-[10px] font-black uppercase px-2 py-0.5 shadow border border-yellow-500">
            OFERTA CYBER
          </span>
        )}
      </Link>

      {/* Product Information */}
      <div className="p-3 flex-1 flex flex-col justify-between">
        <div>
          <Link href={`/producto/${product.id}`}>
            <span className="text-xs font-bold text-gray-900 hover:text-blue-700 block truncate transition-colors">
              {product.title}
            </span>
          </Link>

          <div className="mt-1">
            <span className="text-xs font-bold text-gray-500 block line-through">
              {formatPrice(product.price_regular)} Antes
            </span>
            <span className="text-sm font-black text-gray-900 block">
              {formatPrice(product.price_cash)} Ahora
            </span>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="mt-3 flex items-center gap-1">
          <button
            onClick={() => addToCart(product, 1)}
            className="flex-1 bg-[#4e659b] hover:bg-[#3d5284] text-white font-bold text-xs py-1.5 px-2 transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Añadir al carrito</span>
          </button>
          
          <Link
            href={`/producto/${product.id}`}
            className="bg-white border-2 border-gray-800 text-gray-800 hover:bg-gray-100 p-1.5 transition-colors cursor-pointer"
            title="Ver detalles"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>
      </div>

    </div>
  );
}
