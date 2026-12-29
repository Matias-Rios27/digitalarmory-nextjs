import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const banners = [
  { href: '/pc-armadas', title: 'PC Armadas', action: 'Ver modelos', image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80' },
  { href: '/componentes', title: 'Componentes para tu PC', action: 'Explorar piezas', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80' },
];

export default function PromoBanners() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {banners.map((banner) => (
        <Link key={banner.href} href={banner.href} className="madera marco-fino relative block h-36 md:h-44 overflow-hidden group transition-transform hover:-translate-y-1">
          <img src={banner.image} alt="" className="absolute inset-0 w-full h-full object-cover sepia-[.35] group-hover:scale-[1.04] transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/70 to-abyss/20" />
          <div className="relative h-full flex flex-col justify-end items-center gap-2 p-5 text-center">
            <h2 className="text-3xl leading-none text-snow">{banner.title}</h2>
            <span className="flex items-center gap-1 font-bold text-ember-light">
              {banner.action}
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
