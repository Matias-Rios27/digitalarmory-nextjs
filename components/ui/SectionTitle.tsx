import React from 'react';
import Nudo from '@/components/ui/Nudo';

interface SectionTitleProps {
  children: React.ReactNode;
  action?: React.ReactNode;
}

// Rotulo de pergamino: titulo a la izquierda y accion a la derecha
export default function SectionTitle({ children, action }: SectionTitleProps) {
  return (
    <div className="rotulo marco-titulo flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-2">
      <div className="flex items-center gap-3">
        <Nudo className="hidden sm:block w-12 h-4 text-ember-deep" />
        <h2 className="text-2xl md:text-3xl leading-none">{children}</h2>
      </div>
      {action}
    </div>
  );
}
