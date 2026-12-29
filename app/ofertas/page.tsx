'use client';

import React from 'react';
import CategoryPage from '@/components/category/CategoryPage';
import DealsCountdown from '@/components/category/DealsCountdown';

export default function OfertasPage() {
  return (
    <CategoryPage
      title="Botín de ofertas"
      description="Precios rebajados por tiempo limitado en periféricos, consolas, mandos PS5 y tarjetas gráficas."
      image="/img/aurora.jpg"
      catalogTitle="Todos los productos en oferta"
      filter={(product) => product.is_deal}
      aside={<DealsCountdown />}
    />
  );
}
