import React from 'react';
import type { Address } from '@/lib/db';

interface AddressCardProps {
  address: Address;
  onEdit: () => void;
  onDefault: () => void;
  onToggle: () => void;
}

export default function AddressCard({ address: a, onEdit, onDefault, onToggle }: AddressCardProps) {
  return (
    <li className={`tinta marco-fino space-y-3 ${a.active ? '' : 'opacity-70'}`}>
      <div>
        <h3 className="text-lg font-bold">
          {a.label}
          {a.is_default && a.active && <span className="ml-2 text-ember-light">Principal</span>}
          {!a.active && <span className="ml-2 text-mist">Desactivada</span>}
        </h3>
        <p className="text-mist">
          {a.street}{a.details && `, ${a.details}`}<br />
          {a.comuna}, {a.region}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {a.active && <button type="button" onClick={onEdit} aria-label={`Editar ${a.label}`} className="btn">Editar</button>}
        {a.active && !a.is_default && <button type="button" onClick={onDefault} aria-label={`Usar ${a.label} como principal`} className="btn">Usar como principal</button>}
        <button type="button" onClick={onToggle} aria-label={`${a.active ? 'Desactivar' : 'Activar'} ${a.label}`} className={`btn ${a.active ? 'btn-peligro' : ''}`}>
          {a.active ? 'Desactivar' : 'Activar'}
        </button>
      </div>
    </li>
  );
}
