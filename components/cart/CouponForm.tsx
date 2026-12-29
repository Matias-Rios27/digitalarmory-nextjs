import React from 'react';
import { fieldClass } from '@/components/ui/Field';

interface CouponFormProps {
  couponCode: string;
  applied: boolean;
  error: string;
  onChange: (code: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function CouponForm({ couponCode, applied, error, onChange, onSubmit }: CouponFormProps) {
  return (
    <form onSubmit={onSubmit} className="tinta marco-fino px-1 flex flex-wrap items-center gap-3">
      <label htmlFor="cupon" className="font-bold flex-1 basis-52">¿Tienes un cupón de descuento? Usa CYBER2026</label>
      <div className="flex gap-2 flex-1 basis-64">
        <input id="cupon" value={couponCode} onChange={(e) => onChange(e.target.value)} placeholder="Código" aria-describedby="cupon-aviso" className={`${fieldClass} min-w-0 uppercase`} />
        <button type="submit" className="btn">Aplicar</button>
      </div>
      <p id="cupon-aviso" role="status" className={`w-full font-bold empty:hidden ${error ? 'text-blood-light' : 'text-moss'}`}>
        {error || (applied && 'Cupón aplicado: 10% de descuento.')}
      </p>
    </form>
  );
}
