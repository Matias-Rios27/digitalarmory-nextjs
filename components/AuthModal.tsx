'use client';

import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AuthModal() {
  const { isAuthModalOpen, authModalMode, closeAuthModal, openAuthModal, login, register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAuthModalOpen) return null;

  const isLogin = authModalMode === 'login';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    let result;
    if (isLogin) {
      result = await login(email, password);
    } else {
      result = await register(name, email, password);
    }

    setIsSubmitting(false);

    if (!result.success) {
      setErrorMessage(result.error || 'Ocurrió un error');
    } else {
      // Reset form
      setName('');
      setEmail('');
      setPassword('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-[#131d31] text-white rounded-none border-2 border-cyan-500/50 shadow-[0_0_40px_rgba(6,182,212,0.3)] overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-3 right-3 text-gray-400 hover:text-white p-1 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Branding */}
        <div className="p-6 text-center border-b border-blue-900/60 bg-gradient-to-b from-[#1c2c4a] to-[#131d31]">
          <h2 className="text-2xl font-black italic tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 uppercase">
            DIGITAL ARMORY
          </h2>
          <p className="text-xs text-cyan-400/80 mt-1 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Autenticación segura con JWT & Supabase
          </p>
        </div>

        {/* Tabs switcher */}
        <div className="flex border-b border-blue-900/80">
          <button
            onClick={() => {
              setErrorMessage('');
              openAuthModal('login');
            }}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
              isLogin
                ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            onClick={() => {
              setErrorMessage('');
              openAuthModal('register');
            }}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
              !isLogin
                ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            Crear Cuenta (JWT)
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMessage && (
            <div className="p-3 bg-red-950/80 border border-red-500/50 text-red-200 text-xs rounded font-medium">
              {errorMessage}
            </div>
          )}

          {!isLogin && (
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Nombre Completo
              </label>
              <div className="relative flex items-center">
                <User className="absolute left-3 w-4 h-4 text-cyan-400" />
                <input
                  type="text"
                  required
                  placeholder="Tu nombre y apellido"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-900 text-white text-xs pl-9 pr-3 py-2.5 rounded border border-blue-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
              Correo Electrónico
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3 w-4 h-4 text-cyan-400" />
              <input
                type="email"
                required
                placeholder="ejemplo@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 text-white text-xs pl-9 pr-3 py-2.5 rounded border border-blue-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
              Contraseña
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3 w-4 h-4 text-cyan-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 text-white text-xs pl-9 pr-3 py-2.5 rounded border border-blue-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black py-3 text-xs uppercase tracking-widest rounded shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-transform hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{isSubmitting ? 'Procesando...' : isLogin ? 'Ingresar a mi Cuenta' : 'Registrar y Generar JWT'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
