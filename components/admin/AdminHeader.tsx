import React from 'react';
import { ShieldCheck, Plus } from 'lucide-react';
import type { AdminTab } from '@/components/admin/AdminTabs';

interface AdminHeaderProps {
  activeTab: AdminTab;
  onCreateProduct: () => void;
  onCreateSlide: () => void;
}

export default function AdminHeader({ activeTab, onCreateProduct, onCreateSlide }: AdminHeaderProps) {
  return (
    <div className="madera marco-fino flex flex-col md:flex-row md:items-center justify-between gap-4 px-2">
      <div>
        <h1 className="text-3xl md:text-4xl text-snow flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-ember-light" />
          Panel Administrador DigitalArmory
        </h1>
        <p className="text-sm text-mist mt-1">
          Gestión CRUD de Productos, Carrusel de Banners y Usuarios.
        </p>
      </div>

      {activeTab === 'products' && (
        <button
          onClick={onCreateProduct}
          className="btn btn-primary gap-1.5"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Nuevo Producto</span>
        </button>
      )}

      {activeTab === 'carousel' && (
        <button
          onClick={onCreateSlide}
          className="btn btn-primary gap-1.5"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Agregar Banner al Carrusel</span>
        </button>
      )}
    </div>
  );
}
