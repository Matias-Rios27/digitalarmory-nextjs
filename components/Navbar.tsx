'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, Bookmark, Search, ShoppingCart, User, LogOut, ShieldCheck, Flame, MonitorCheck, Cpu } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

interface NavbarProps {
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  onSearchSubmit?: (e: React.FormEvent) => void;
}

export default function Navbar({ searchQuery = '', setSearchQuery, onSearchSubmit }: NavbarProps) {
  const { user, openAuthModal, logout, promoteToAdmin } = useAuth();
  const { totalItems, openCart } = useCart();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const router = useRouter();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(e);
    } else {
      router.push(`/buscar?search=${encodeURIComponent(localSearch)}`);
    }
  };

  return (
    <header className="bg-[#1b2b4e] text-white shadow-lg sticky top-0 z-40 border-b border-blue-900/50">
      
      {/* Top Header Bar */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-4">
        
        {/* Left Action icons */}
        <div className="flex items-center space-x-3 text-blue-200">
          <button className="hover:text-cyan-400 transition-colors p-1" title="Favoritos">
            <Heart className="w-5 h-5" />
          </button>
          <button className="hover:text-cyan-400 transition-colors p-1" title="Guardados">
            <Bookmark className="w-5 h-5" />
          </button>
        </div>

        {/* DIGITAL ARMORY Metallic Sci-Fi Logo */}
        <div>
          <Link href="/" className="inline-block group">
            <h1 className="text-2xl md:text-3xl font-black italic tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-cyan-300 to-blue-200 uppercase drop-shadow-[0_2px_10px_rgba(59,130,246,0.5)] group-hover:scale-105 transition-transform">
              DIGITAL ARMORY
            </h1>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-lg min-w-[220px]">
          <form onSubmit={handleFormSubmit} className="relative flex items-center">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={setSearchQuery ? searchQuery : localSearch}
              onChange={(e) => {
                if (setSearchQuery) setSearchQuery(e.target.value);
                setLocalSearch(e.target.value);
              }}
              className="w-full bg-white text-gray-800 text-xs md:text-sm px-4 py-2 pr-10 rounded-sm border border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-medium placeholder-gray-400 shadow-inner"
            />
            <button
              type="submit"
              className="absolute right-0 top-0 bottom-0 px-3 bg-[#0052cc] hover:bg-blue-600 text-white rounded-r-sm transition-colors flex items-center justify-center cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Cart & Auth Actions */}
        <div className="flex items-center space-x-4">
          
          {/* Cart Drawer Trigger */}
          <button
            onClick={openCart}
            className="relative flex items-center space-x-1.5 hover:text-cyan-300 transition-colors p-1 group cursor-pointer"
            title="Abrir Carrito Rápido"
          >
            <ShoppingCart className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#1b2b4e] shadow-md animate-pulse">
                {totalItems}
              </span>
            )}
          </button>

          {/* User Auth Section */}
          <div className="relative">
            {user ? (
              <div>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 bg-blue-900/60 hover:bg-blue-800 px-3 py-1.5 rounded-sm border border-cyan-500/40 text-xs md:text-sm font-medium transition-all"
                >
                  <User className="w-4 h-4 text-cyan-400" />
                  <span className="max-w-[100px] truncate">{user.name}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-[#15233e] border border-blue-800 rounded-sm shadow-2xl py-1 z-50">
                    <div className="px-4 py-2 border-b border-blue-900 text-xs text-cyan-300">
                      <div className="font-bold">{user.name}</div>
                      <div className="text-gray-400 truncate">{user.email}</div>
                    </div>
                    <div className="px-4 py-2 text-xs text-emerald-400 flex items-center justify-between border-b border-blue-900">
                      <div className="flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Rol: {user.role === 'admin' ? 'Admin' : 'Cliente'}</span>
                      </div>
                      {user.role !== 'admin' && (
                        <button
                          onClick={async () => {
                            await promoteToAdmin();
                            alert('¡Ahora eres Administrador! Tienes acceso completo a todas las funciones CRUD.');
                          }}
                          className="text-[10px] bg-yellow-400 text-slate-950 font-bold px-1.5 py-0.5 rounded hover:bg-yellow-300"
                        >
                          Hacer Admin
                        </button>
                      )}
                    </div>

                    <Link
                      href="/admin"
                      onClick={() => setShowUserMenu(false)}
                      className="w-full text-left px-4 py-2 text-xs text-yellow-300 hover:bg-blue-900/80 flex items-center gap-2 transition-colors font-bold border-b border-blue-900"
                    >
                      <ShieldCheck className="w-4 h-4 text-yellow-400" />
                      Panel Admin CRUD
                    </Link>
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-red-300 hover:bg-blue-900/80 flex items-center gap-2 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="flex items-center space-x-1.5 text-xs md:text-sm font-medium hover:text-cyan-300 transition-colors cursor-pointer group p-1"
              >
                <User className="w-5 h-5 text-gray-300 group-hover:text-cyan-300" />
                <span className="underline-offset-2 hover:underline">iniciar sesion</span>
              </button>
            )}
          </div>

        </div>

      </div>

      {/* Sub Navigation Links Bar */}
      <div className="bg-[#121e36] border-t border-blue-900/80 py-1.5 px-4 text-xs font-extrabold uppercase tracking-wider">
        <div className="max-w-7xl mx-auto flex items-center justify-center md:justify-start space-x-6 overflow-x-auto text-blue-200">
          <Link href="/ofertas" className="hover:text-yellow-400 flex items-center gap-1 transition-colors">
            <Flame className="w-3.5 h-3.5 text-yellow-400" />
            <span>Ofertas Cyber</span>
          </Link>
          <Link href="/pc-armadas" className="hover:text-cyan-400 flex items-center gap-1 transition-colors">
            <MonitorCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>PC Armadas</span>
          </Link>
          <Link href="/componentes" className="hover:text-red-400 flex items-center gap-1 transition-colors">
            <Cpu className="w-3.5 h-3.5 text-red-400" />
            <span>Componentes PC</span>
          </Link>
          <Link href="/buscar" className="hover:text-cyan-300 transition-colors">
            Catálogo & Filtros
          </Link>
          <Link href="/carrito" className="hover:text-emerald-400 transition-colors">
            Ver Carrito Completo
          </Link>
        </div>
      </div>

    </header>
  );
}
