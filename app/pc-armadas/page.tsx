'use client';

import React from 'react';
import CategoryPage from '@/components/category/CategoryPage';

const highlights = [
  { title: '2 años de garantía', text: 'Soporte técnico directo y cambios inmediatos' },
  { title: 'Pruebas de estrés', text: 'Test de temperaturas y FPS en ultra' },
  { title: 'Despacho inmediato', text: 'Envío protegido a todo Chile' },
];

export default function PcArmadasPage() {
  return (
    <CategoryPage
      title="PC Armadas Gamer"
      description="Computadores armados por expertos con componentes compatibles, pruebas de estrés térmico, 2 años de garantía y Windows 11 activado."
      image="/img/fiordo.jpg"
      catalogTitle="Catálogo de PC Armadas"
      filter={(product) => product.category === 'pc-armadas'}
      highlights={highlights}
    />
  );
}
