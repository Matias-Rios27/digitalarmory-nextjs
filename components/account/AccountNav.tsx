import React from 'react';
import Link from 'next/link';
import { CreditCard, Heart, Lock, MapPin, Package, User } from 'lucide-react';

export const sections = [
  { id: 'pedidos', label: 'Mis pedidos', icon: Package },
  { id: 'favoritos', label: 'Favoritos', icon: Heart },
  { id: 'datos', label: 'Mis datos', icon: User },
  { id: 'direcciones', label: 'Direcciones', icon: MapPin },
  { id: 'pago', label: 'Medio de pago', icon: CreditCard },
  { id: 'seguridad', label: 'Contraseña', icon: Lock },
] as const;

export type SectionId = (typeof sections)[number]['id'];

// Lista lateral en escritorio y dos columnas en el telefono: todo queda a la vista
export default function AccountNav({ active }: { active: SectionId }) {
  return (
    <nav aria-label="Mi cuenta" className="tinta marco-fino">
      <ul className="grid grid-cols-2 lg:grid-cols-1 gap-1">
        {sections.map(({ id, label, icon: Icon }) => (
          <li key={id}>
            <Link
              href={`/cuenta?seccion=${id}`}
              scroll={false}
              aria-current={active === id ? 'page' : undefined}
              className={`min-h-11 px-2 max-[359px]:px-1 sm:px-4 flex items-center gap-2 max-[359px]:gap-1 max-[359px]:text-xs rounded-full font-bold ${active === id ? 'bg-ember text-ink' : 'hover:bg-fjord'}`}
            >
              <Icon className="w-5 h-5 max-[359px]:w-4 shrink-0" aria-hidden="true" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
