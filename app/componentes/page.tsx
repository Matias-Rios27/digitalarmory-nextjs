'use client';

import React from 'react';
import CategoryPage from '@/components/category/CategoryPage';

const categories = ['componentes', 'almacenamiento', 'refrigeracion'];

export default function ComponentesPage() {
  return (
    <CategoryPage
      title="Componentes para tu PC"
      description="Tarjetas de video NVIDIA RTX, procesadores de última generación, memorias DDR5 y SSD NVMe PCIe 4.0."
      image="/img/cumbre.jpg"
      catalogTitle="Piezas de alto rendimiento"
      filter={(product) => categories.includes(product.category)}
    />
  );
}
