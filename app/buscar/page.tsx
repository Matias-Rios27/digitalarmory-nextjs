'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import CategoryBar from '@/components/layout/CategoryBar';
import Footer from '@/components/layout/Footer';
import SearchFilters from '@/components/search/SearchFilters';
import SearchResults from '@/components/search/SearchResults';
import ProductGridSkeleton from '@/components/ui/ProductGridSkeleton';
import AuthModal from '@/components/auth/AuthModal';
import CartDrawer from '@/components/cart/CartDrawer';
import { categories } from '@/lib/categories';
import { Product } from '@/lib/db';

const sinFiltros = { category: 'todos', search: '', minPrice: '', maxPrice: '', sortBy: 'default' };

function SearchContent() {
  const searchParams = useSearchParams();

  // filters es lo aplicado; searchText es lo que se esta escribiendo
  const [filters, setFilters] = useState({
    ...sinFiltros,
    category: searchParams.get('category') || 'todos',
    search: searchParams.get('search') || '',
  });
  const [searchText, setSearchText] = useState(filters.search);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const applyFilters = (changes: Partial<typeof sinFiltros>) => {
    setLoading(true);
    setFilters((prev) => ({ ...prev, ...changes }));
  };

  const resetFilters = () => {
    setSearchText('');
    applyFilters(sinFiltros);
  };

  useEffect(() => {
    let current = true; // descarta respuestas de filtros anteriores
    const params = new URLSearchParams({ category: filters.category });
    if (filters.search) params.set('search', filters.search);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.sortBy !== 'default') params.set('sortBy', filters.sortBy);

    fetch(`/api/products?${params}`)
      .then((res) => res.json())
      .then((data) => {
        if (current && data.products) setProducts(data.products);
      })
      .catch((err) => console.error('Error fetching filtered products:', err))
      .finally(() => {
        if (current) setLoading(false);
      });
    return () => {
      current = false;
    };
  }, [filters]);

  const categoryName = categories.find((c) => c.id === filters.category)?.name;
  const hasFilters = JSON.stringify({ ...filters, sortBy: '' }) !== JSON.stringify({ ...sinFiltros, sortBy: '' });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        searchQuery={searchText}
        setSearchQuery={setSearchText}
        onSearchSubmit={(e) => {
          e.preventDefault();
          applyFilters({ search: searchText.trim() });
        }}
      />
      <CategoryBar selectedCategory={filters.category} onSelectCategory={(category) => applyFilters({ category })} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-2 sm:px-4 pb-10 space-y-4">
        <div className="px-1 pt-3">
          <h1 className="text-3xl md:text-5xl leading-none">{categoryName ?? 'Catálogo'}</h1>
          <p className="mt-1" aria-live="polite">
            {loading ? 'Buscando...' : `${products.length} ${products.length === 1 ? 'producto' : 'productos'}`}
            {filters.search && ` para "${filters.search}"`}
          </p>
        </div>

        <SearchFilters
          key={`${filters.minPrice}-${filters.maxPrice}`}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          sortBy={filters.sortBy}
          canReset={hasFilters}
          onSortChange={(sortBy) => applyFilters({ sortBy })}
          onApplyPrice={(minPrice, maxPrice) => applyFilters({ minPrice, maxPrice })}
          onReset={resetFilters}
        />

        <SearchResults products={products} loading={loading} onReset={resetFilters} />
      </main>

      <Footer />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen max-w-7xl mx-auto p-8"><ProductGridSkeleton count={8} /></div>}>
      <SearchContent />
    </Suspense>
  );
}
