import React from 'react';
import { Edit, Eye, EyeOff } from 'lucide-react';
import type { CarouselSlide } from '@/lib/db';

interface CarouselTabProps {
  slides: CarouselSlide[];
  loading: boolean;
  onEdit: (slide: CarouselSlide) => void;
  onToggle: (slide: CarouselSlide) => void;
}

export default function CarouselTab({ slides, loading, onEdit, onToggle }: CarouselTabProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <div className="col-span-2 grid grid-cols-2 gap-4" role="status" aria-label="Cargando banners">
            <div className="skeleton h-40" />
            <div className="skeleton h-40" />
          </div>
        ) : (
          slides.map((s) => (
            <div key={s.id} className={`tinta p-1 flex flex-col justify-between space-y-3 ${s.active === false ? '[&_img]:grayscale [&_img]:brightness-60 [&_h4]:text-mist' : ''}`}>
              <div className="flex gap-4 items-center">
                <img src={s.image} alt={s.title} className="w-32 h-20 object-cover rounded-[1.5rem] ring-4 ring-line" />
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-bold uppercase text-ember-light block">{s.tag}</span>
                  <h4 className="text-sm font-bold text-white uppercase truncate">{s.title}</h4>
                  {s.active === false && <span className="text-xs font-bold text-blood-light">Desactivado</span>}
                  <p className="text-sm text-mist line-clamp-2 mt-0.5">{s.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-line pt-3 text-sm">
                <span className="bg-abyss text-ember-light px-2 py-0.5 rounded font-bold text-xs">
                  Badge: {s.badge}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(s)}
                    className="btn btn-secondary gap-1"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Editar</span>
                  </button>
                  <button
                      onClick={() => onToggle(s)}
                      className={s.active === false ? 'btn gap-1' : 'btn btn-peligro gap-1'}
                    >
                      {s.active === false ? <Eye className="w-3.5 h-3.5" aria-hidden="true" /> : <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />}
                      <span>{s.active === false ? 'Activar' : 'Desactivar'}</span>
                    </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
