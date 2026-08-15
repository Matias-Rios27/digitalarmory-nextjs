'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile } from '@/lib/db';

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'register';
  openAuthModal: (mode?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  promoteToAdmin: () => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    // Check initial user session
    const checkAuth = async () => {
      try {
        const savedToken = localStorage.getItem('digitalarmory_token');
        if (savedToken) {
          setToken(savedToken);
        }

        const res = await fetch('/api/auth/me', {
          headers: savedToken ? { Authorization: `Bearer ${savedToken}` } : {},
        });

        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            setUser(data.user);
          }
        }
      } catch (err) {
        console.error('Error verifying auth:', err);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const openAuthModal = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, error: data.error || 'Error al iniciar sesión' };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('digitalarmory_token', data.token);
      closeAuthModal();

      return { success: true };
    } catch {
      return { success: false, error: 'Error de conexión con el servidor' };
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, error: data.error || 'Error al registrar usuario' };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('digitalarmory_token', data.token);
      closeAuthModal();

      return { success: true };
    } catch {
      return { success: false, error: 'Error de conexión con el servidor' };
    }
  };

  const promoteToAdmin = async () => {
    try {
      const savedToken = token || localStorage.getItem('digitalarmory_token');
      const res = await fetch('/api/auth/promote-admin', {
        method: 'POST',
        headers: savedToken ? { Authorization: `Bearer ${savedToken}` } : {},
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Error al solicitar permisos' };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('digitalarmory_token', data.token);

      return { success: true };
    } catch {
      return { success: false, error: 'Error de conexión al obtener permisos' };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/me', { method: 'POST' });
    } catch (err) {
      console.error('Error in logout endpoint:', err);
    }
    setUser(null);
    setToken(null);
    localStorage.removeItem('digitalarmory_token');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
        promoteToAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
