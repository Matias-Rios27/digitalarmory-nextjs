'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/api';

interface FavoritesContextType {
  favorites: string[];
  loading: boolean;
  toggleFavorite: (productId: string) => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const { user, openAuthModal } = useAuth();
  const [saved, setSaved] = useState<{ userId: string; ids: string[] } | null>(null);
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;
    api<{ favorites: string[] }>('/api/account/favorites')
      .then((data) => setSaved({ userId, ids: data.favorites }))
      .catch(() => setSaved({ userId, ids: [] }));
  }, [userId]);

  // Los favoritos de otra sesion nunca se muestran
  const favorites = saved && saved.userId === userId ? saved.ids : [];

  const toggleFavorite = async (productId: string) => {
    if (!userId) return openAuthModal('login');
    const favorite = !favorites.includes(productId);
    const update = (add: boolean) =>
      setSaved((prev) => {
        const ids = (prev?.ids ?? []).filter((id) => id !== productId);
        return { userId, ids: add ? [productId, ...ids] : ids };
      });

    update(favorite);
    await api('/api/account/favorites', 'POST', { productId, favorite }).catch(() => update(!favorite));
  };

  return (
    <FavoritesContext.Provider value={{ favorites, loading: Boolean(userId) && saved?.userId !== userId, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within a FavoritesProvider');
  return context;
}
