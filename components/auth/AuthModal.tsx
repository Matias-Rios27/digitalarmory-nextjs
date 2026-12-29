'use client';

import React, { useState } from 'react';
import { X, Lock, Mail, User, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useDialogo } from '@/hooks/useDialogo';

export default function AuthModal() {
  const { isAuthModalOpen, authModalMode, closeAuthModal, openAuthModal, login, register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const panel = useDialogo<HTMLDivElement>(isAuthModalOpen, closeAuthModal);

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
      <div ref={panel} role="dialog" aria-modal="true" aria-label={isLogin ? 'Iniciar sesión' : 'Crear cuenta'} tabIndex={-1} className="tinta relative w-full max-w-md max-h-[95vh] overflow-y-auto outline-none">
        
        {/* Close Button */}
        <button aria-label="Cerrar"
          onClick={closeAuthModal}
          className="absolute top-0 right-0 z-10 w-11 h-11 flex items-center justify-center rounded-full hover:text-ember-light cursor-pointer">
          <X className="w-5 h-5" />
        </button>

        {/* Header Branding */}
        <h2 className="text-3xl leading-none pr-12">{isLogin ? 'Bienvenido' : 'Crea tu cuenta'}</h2>

        {/* Tabs switcher */}
        <div className="flex gap-2 pt-3">
          <button
            onClick={() => {
              setErrorMessage('');
              openAuthModal('login');
            }}
            className={`btn flex-1 ${
              isLogin
                ? 'btn-primary'
                : 'btn-secondary'
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            onClick={() => {
              setErrorMessage('');
              openAuthModal('register');
            }}
            className={`btn flex-1 ${
              !isLogin
                ? 'btn-primary'
                : 'btn-secondary'
            }`}
          >
            Crear Cuenta
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="px-1 py-4 space-y-4">
          {errorMessage && (
            <div className="p-3 bg-blood/40 border border-blood text-blood-light text-sm rounded font-medium">
              {errorMessage}
            </div>
          )}

          {!isLogin && (
            <div>
              <label htmlFor="auth-nombre" className="block text-sm font-bold text-snow mb-1">
                Nombre Completo
              </label>
              <div className="relative flex items-center">
                <User className="absolute left-3 w-4 h-4 text-ember-light" />
                <input
                  id="auth-nombre"
                  type="text"
                  required
                  placeholder="Tu nombre y apellido"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-abyss text-white text-sm pl-9 pr-3 py-2.5 border-line"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="auth-correo" className="block text-sm font-bold text-snow mb-1">
              Correo Electrónico
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3 w-4 h-4 text-ember-light" />
              <input
                id="auth-correo"
                autoComplete="email"
                type="email"
                required
                placeholder="ejemplo@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-abyss text-white text-sm pl-9 pr-3 py-2.5 border-line"
              />
            </div>
          </div>

          <div>
            <label htmlFor="auth-clave" className="block text-sm font-bold text-snow mb-1">
              Contraseña
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3 w-4 h-4 text-ember-light" />
              <input
                id="auth-clave"
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-abyss text-white text-sm pl-9 pr-3 py-2.5 border-line"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-full mt-2 justify-center gap-2"
          >
            <span>{isSubmitting ? 'Procesando...' : isLogin ? 'Ingresar a mi Cuenta' : 'Crear mi cuenta'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
