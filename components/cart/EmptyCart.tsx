import React from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

export default function EmptyCart() {
  return (
    <div className="tinta p-6 text-center space-y-4 max-w-xl mx-auto my-12">
      <ShoppingBag className="w-16 h-16 text-fjord mx-auto stroke-[1.5]" />
      <h2 className="text-3xl text-white">Tu carrito está vacío</h2>
      <p className="text-sm text-mist">
        Explora nuestro catálogo de hardware gamer y añade tus productos preferidos.
      </p>
      <Link
        href="/buscar"
        className="btn btn-primary"
      >
        Ir al Catálogo de Productos
      </Link>
    </div>
  );
}
