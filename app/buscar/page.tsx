'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import CategoryBar from '@/components/CategoryBar';
import ProductCard from '@/components/ProductCard';
import ProductDetailModal from '@/components/ProductDetailModal';
import AuthModal from '@/components/AuthModal';
import CartDrawer from '@/components/CartDrawer';
import { Product } from '@/lib/db';
import { Filter, SlidersHorizontal, ArrowUpDown, X, Search, RotateCcw } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'todos';
  const initialQuery = searchParams.get('search') || '';

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('default');
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchFilteredProducts = async () => {
    setLoading(true);
    try {
      let url = `/api/products?category=${encodeURIComponent(selectedCategory)}&`;
      if (searchQuery) url += `search=${encodeURIComponent(searchQuery)}&`;
      if (minPrice) url += `minPrice=${encodeURIComponent(minPrice)}&`;
      if (maxPrice) url += `maxPrice=${encodeURIComponent(maxPrice)}&`;
      if (sortBy !== 'default') url += `sortBy=${encodeURIComponent(sortBy)}&`;

      const res = await fetch(url);
      const data = await res.json();
      if (data.products) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error('Error fetching filtered products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilteredProducts();
  }, [selectedCategory, sortBy]);

  const handleApplyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    fetchFilteredProducts();
  };

  const handleResetFilters = () => {
    setSelectedCategory('todos');
    setSearchQuery('');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('default');
  };

  return (
    <div className="min-h-screen bg-[#0e1626] text-gray-100 flex flex-col font-sans">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleApplyFilters}
      />

      <CategoryBar
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        
        {/* Page Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-blue-900/60 pb-4">
          <div>
            <h1 className="text-3xl font-black uppercase italic tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-indigo-300">
              Catálogo & Búsqueda de Productos
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Filtra por precio, categorías y ordena los mejores productos gamer.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-cyan-400 bg-blue-950 px-3 py-1.5 rounded border border-blue-800">
              {products.length} Productos Encontrados
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* Left Sidebar Filters */}
          <aside className="lg:col-span-1 bg-[#121c2e] border border-blue-900/80 p-5 rounded-sm shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-blue-900 pb-3">
              <h2 className="text-sm font-black uppercase text-cyan-300 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
                Filtros de Búsqueda
              </h2>
              <button
                onClick={handleResetFilters}
                className="text-[11px] font-bold text-gray-400 hover:text-red-300 flex items-center gap-1 transition-colors"
                title="Limpiar Filtros"
              >
                <RotateCcw className="w-3 h-3" />
                Limpiar
              </button>
            </div>

            <form onSubmit={handleApplyFilters} className="space-y-5">
              
              {/* Category Filter */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                  Categoría
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-[#1b2b4e] text-white text-xs p-2.5 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400"
                >
                  <option value="todos">Todas las categorías</option>
                  <option value="audifonos">Audífonos</option>
                  <option value="ratones">Ratones</option>
                  <option value="teclados">Teclados</option>
                  <option value="monitores">Monitores</option>
                  <option value="notebooks">Notebooks</option>
                  <option value="mandos">Mandos</option>
                  <option value="sillas">Sillas Gamer</option>
                  <option value="consolas">Consolas</option>
                  <option value="almacenamiento">Almacenamiento SSD</option>
                  <option value="componentes">Componentes PC</option>
                  <option value="pc-armadas">PC Armadas</option>
                  <option value="refrigeracion">Refrigeración</option>
                </select>
              </div>

              {/* Price Range Inputs */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                  Rango de Precio (CLP)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Mínimo $"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full bg-[#1b2b4e] text-white text-xs p-2 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400"
                  />
                  <input
                    type="number"
                    placeholder="Máximo $"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full bg-[#1b2b4e] text-white text-xs p-2 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400"
                  />
                </div>
              </div>

              {/* Sort Order Selector */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
                  Ordenar Por
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-[#1b2b4e] text-white text-xs p-2.5 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400"
                >
                  <option value="default">Relevancia / Recomendados</option>
                  <option value="price_asc">Precio: Menor a Mayor</option>
                  <option value="price_desc">Precio: Mayor a Menor</option>
                  <option value="name">Nombre: A - Z</option>
                </select>
              </div>

              {/* Apply Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black py-2.5 text-xs uppercase tracking-wider rounded shadow transition-transform hover:scale-[1.01]"
              >
                Aplicar Filtros
              </button>
            </form>
          </aside>

          {/* Right Product Grid */}
          <section className="lg:col-span-3">
            {loading ? (
              <div className="py-24 text-center text-cyan-400 font-bold text-sm">
                Buscando productos en el catálogo de DigitalArmory...
              </div>
            ) : products.length === 0 ? (
              <div className="py-20 text-center bg-[#121c2e] border border-blue-900 rounded p-8 space-y-3">
                <Search className="w-12 h-12 text-blue-800 mx-auto" />
                <p className="font-bold text-gray-300 text-base">No se encontraron productos con estos criterios.</p>
                <p className="text-xs text-gray-500">Prueba ajustando el rango de precios o cambiando la categoría.</p>
                <button
                  onClick={handleResetFilters}
                  className="mt-2 bg-blue-900 hover:bg-blue-800 text-cyan-300 text-xs font-bold px-4 py-2 rounded"
                >
                  Ver todos los productos
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {products.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onPreview={(p) => setPreviewProduct(p)}
                  />
                ))}
              </div>
            )}
          </section>

        </div>
      </main>

      <ProductDetailModal
        product={previewProduct}
        onClose={() => setPreviewProduct(null)}
      />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="bg-[#0e1626] min-h-screen text-white p-8">Cargando catálogo...</div>}>
      <SearchContent />
    </Suspense>
  );
}
