'use client';

import React, { createContext, useCallback, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '@/lib/db';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  refreshCart: () => Promise<void>;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  totalItems: number;
  totalPriceCash: number;
  totalPriceRegular: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [loaded, setLoaded] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('digitalarmory_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error('Failed to parse cart:', e);
    }
    setLoaded(true);
  }, []);

  // Save cart to localStorage (solo despues de leerlo, para no pisarlo vacio)
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem('digitalarmory_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart:', e);
    }
  }, [cart, loaded]);

  // Trae precio, stock y disponibilidad actuales de lo que hay en el carrito
  const refreshCart = useCallback(async () => {
    const res = await fetch('/api/products').catch(() => null);
    if (!res?.ok) return;
    const { products } = (await res.json()) as { products: Product[] };
    const current = new Map(products.map((p) => [p.id, p]));
    setCart((prev) => prev.map((item) => ({ ...item, product: current.get(item.product.id) ?? { ...item.product, active: false } })));
  }, []);

  const addToCart = (product: Product, quantity: number = 1) => {
    if (product.active === false) return;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        return prev.map((item, index) =>
          index === existingIndex ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [...prev, { product, quantity }];
      }
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // Se guarda al instante: al ir a pagar la pagina cambia antes de que corran los efectos
  const clearCart = () => {
    setCart([]);
    localStorage.setItem('digitalarmory_cart', '[]');
  };
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPriceCash = cart.reduce((acc, item) => acc + item.product.price_cash * item.quantity, 0);
  const totalPriceRegular = cart.reduce((acc, item) => acc + item.product.price_regular * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        refreshCart,
        isCartOpen,
        openCart,
        closeCart,
        totalItems,
        totalPriceCash,
        totalPriceRegular,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
