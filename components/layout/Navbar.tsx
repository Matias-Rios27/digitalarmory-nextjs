'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import UserMenu from '@/components/layout/UserMenu';
import Emblema from '@/components/ui/Emblema';
import { Search, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface NavbarProps {
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  onSearchSubmit?: (e: React.FormEvent) => void;
}

const links = [
  { href: '/ofertas', label: 'Ofertas' },
  { href: '/pc-armadas', label: 'PC Armadas' },
  { href: '/componentes', label: 'Componentes' },
  { href: '/buscar', label: 'Catálogo' },
];

export default function Navbar({ searchQuery = '', setSearchQuery, onSearchSubmit }: NavbarProps) {
  const { totalItems, openCart } = useCart();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const router = useRouter();
  const pathname = usePathname();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(e);
    } else {
      router.push(`/buscar?search=${encodeURIComponent(localSearch)}`);
    }
  };

  return (
    <header className="sticky -top-[7.25rem] has-[:is(a,button):focus-visible]:top-0 md:top-0 z-40 px-1 pt-1">
      <div className="madera marco-fino max-w-7xl mx-auto px-1 flex flex-wrap items-center gap-x-4 max-[359px]:gap-x-1 gap-y-2">
        <Link href="/" className="order-1 mr-auto xl:mr-0 flex items-center gap-2 text-snow">
          <Emblema className="w-10 h-10 max-[359px]:hidden" />
          <span className="font-display text-xl sm:text-3xl uppercase tracking-[0.06em] leading-none whitespace-nowrap">Digital Armory</span>
        </Link>

        <nav aria-label="Secciones" className="order-3 md:order-5 xl:order-2 w-full xl:w-auto">
          <ul className="flex items-center justify-between md:justify-center md:gap-4 xl:gap-1">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center min-h-11 px-1 sm:px-3 whitespace-nowrap text-sm max-[359px]:text-[0.8125rem] sm:text-base font-bold border-b-[3px] ${
                      active ? 'border-ember text-ember-light' : 'border-transparent text-snow hover:text-ember-light'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <form onSubmit={handleFormSubmit} role="search" className="order-4 md:order-2 xl:order-3 flex-1 basis-[60%] md:basis-0 min-w-0 flex">
          <input
            type="search"
            aria-label="Buscar productos"
            placeholder="Buscar productos..."
            value={setSearchQuery ? searchQuery : localSearch}
            onChange={(e) => {
              if (setSearchQuery) setSearchQuery(e.target.value);
              setLocalSearch(e.target.value);
            }}
            className="flex-1 min-w-0 bg-parchment-light border-ink px-4 text-ink placeholder:text-ink-soft"
          />
          <button type="submit" aria-label="Buscar" className="btn btn-primary">
            <Search className="w-5 h-5" aria-hidden="true" />
          </button>
        </form>

        <button
          onClick={openCart}
          aria-label={`Abrir carrito, ${totalItems} productos`}
          className="btn relative w-12 !px-0 order-5 md:order-3 xl:order-4"
        >
          <ShoppingCart className="w-6 h-6" aria-hidden="true" />
          {totalItems > 0 && (
            <span className="absolute top-0 right-0 bg-ember text-ink text-xs font-bold min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>

        <div className="relative order-2 md:order-4 xl:order-5">
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
