import React from 'react';
import { Edit, Eye, EyeOff, Search } from 'lucide-react';
import { categories } from '@/lib/categories';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/lib/db';

interface ProductsTabProps {
  products: Product[];
  loading: boolean;
  search: string;
  category: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onEdit: (product: Product) => void;
  onToggle: (product: Product) => void;
}

export default function ProductsTab({ products, loading, search, category, onSearchChange, onCategoryChange, onEdit, onToggle }: ProductsTabProps) {
  return (
    <div className="space-y-4">
      <div className="tinta p-1 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ember-light" />
          <input
            type="text"
            placeholder="Buscar producto por nombre..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-abyss text-white text-sm pl-9 pr-3 py-2 border-line"
          />
        </div>

        <div className="w-full sm:w-48">
          <select
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full bg-abyss text-white text-sm p-2 border-line"
          >
            <option value="todos">Todas las categorías</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="tinta overflow-x-auto">
        <table className="w-full text-left text-sm text-snow">
          <thead className="text-ember-light border-b-2 border-line">
            <tr>
              <th className="p-3">Imagen</th>
              <th className="p-3">Producto</th>
              <th className="p-3">Categoría</th>
              <th className="p-3">Precio Tarjeta</th>
              <th className="p-3">Precio Efectivo</th>
              <th className="p-3">Stock</th>
              <th className="p-3 text-center">Acciones CRUD</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {loading ? (
              <tr>
                <td colSpan={7} className="p-4" role="status" aria-label="Cargando productos">
                  <div className="space-y-2">
                    <div className="skeleton h-10" />
                    <div className="skeleton h-10" />
                    <div className="skeleton h-10" />
                  </div>
                </td>
              </tr>
            ) : products.map((p) => (
              <tr key={p.id} className={p.active === false ? 'bg-black text-mist' : 'hover:bg-iron-light transition-colors'}>
                <td className="p-3">
                  <img src={p.image_url} alt={p.title} className={`w-12 h-12 object-cover rounded-full ring-2 ring-line ${p.active === false ? 'grayscale brightness-60' : ''}`} />
                </td>
                <td className="p-3 font-bold max-w-xs">
                  <span className="block truncate">{p.title}</span>
                  {p.active === false && <span className="text-xs text-blood-light">Desactivado</span>}
                </td>
                <td className="p-3 font-medium uppercase text-mist">{p.category}</td>
                <td className="p-3 font-bold">{formatPrice(p.price_regular)}</td>
                <td className={`p-3 font-bold ${p.active === false ? '' : 'text-moss'}`}>{formatPrice(p.price_cash)}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-bold bg-abyss ${p.active === false ? 'text-mist' : 'text-ember-light'}`}>
                    {p.stock} un.
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onEdit(p)}
                      className="btn btn-secondary gap-1"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Editar</span>
                    </button>
                    <button
                      onClick={() => onToggle(p)}
                      className={p.active === false ? 'btn gap-1' : 'btn btn-peligro gap-1'}
                    >
                      {p.active === false ? <Eye className="w-3.5 h-3.5" aria-hidden="true" /> : <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />}
                      <span>{p.active === false ? 'Activar' : 'Desactivar'}</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
