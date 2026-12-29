'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Heart, LogOut, Package, ShieldCheck, User } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { useAuth } from '@/context/AuthContext';

const links = [
  { href: '/cuenta?seccion=datos', label: 'Mi cuenta', icon: User },
  { href: '/cuenta?seccion=pedidos', label: 'Mis pedidos', icon: Package },
  { href: '/cuenta?seccion=favoritos', label: 'Favoritos', icon: Heart },
];

const itemClass = 'w-full min-h-11 px-4 flex items-center gap-3 rounded-full font-bold hover:bg-fjord cursor-pointer';

export default function UserMenu() {
  const { user, openAuthModal, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  // Se cierra con Escape o al tocar fuera
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!user) {
    return (
      <button onClick={() => openAuthModal('login')} className="btn btn-hueso">
        <User className="hidden sm:block w-4 h-4" aria-hidden="true" />
        Iniciar sesión
      </button>
    );
  }

  const entries = user.role === 'admin' ? [...links, { href: '/admin', label: 'Panel Admin', icon: ShieldCheck }] : links;

  return (
    <div ref={menu}>
      <button ref={trigger} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={`Menú de ${user.name}`} className="btn btn-hueso !px-2 sm:!pr-4">
        <Avatar user={user} />
        <span className="hidden sm:inline max-w-[100px] truncate">{user.name}</span>
      </button>

      {open && (
        <div className="tinta marco-fino absolute right-0 mt-2 w-64 py-1 z-50">
          <p className="px-4 pb-2 mb-1 border-b border-line text-mist truncate">{user.email}</p>
          <ul>
            {entries.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)} className={itemClass}>
                  <Icon className="w-5 h-5 text-ember-light" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className={`${itemClass} text-blood-light`}
          >
            <LogOut className="w-5 h-5" aria-hidden="true" />
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}
