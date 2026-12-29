import React from 'react';
import { Package, Receipt, Users, Sliders } from 'lucide-react';

export type AdminTab = 'products' | 'orders' | 'users' | 'carousel';

interface AdminTabsProps {
  activeTab: AdminTab;
  onChange: (tab: AdminTab) => void;
  productCount: number;
  slideCount: number;
}

export default function AdminTabs({ activeTab, onChange, productCount, slideCount }: AdminTabsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <button
        onClick={() => onChange('products')}
        className={`btn uppercase !px-3 ${
          activeTab === 'products'
            ? 'btn-primary'
            : 'btn-secondary'
        }`}
      >
        <Package className="w-4 h-4" />
        Productos ({productCount})
      </button>

      <button
        onClick={() => onChange('orders')}
        className={`btn uppercase !px-3 ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'}`}
      >
        <Receipt className="w-4 h-4" />
        Pedidos
      </button>

      <button
        onClick={() => onChange('carousel')}
        className={`btn uppercase !px-3 ${
          activeTab === 'carousel'
            ? 'btn-primary'
            : 'btn-secondary'
        }`}
      >
        <Sliders className="w-4 h-4" />
        Carrusel Animado ({slideCount})
      </button>

      <button
        onClick={() => onChange('users')}
        className={`btn uppercase !px-3 ${
          activeTab === 'users'
            ? 'btn-primary'
            : 'btn-secondary'
        }`}
      >
        <Users className="w-4 h-4" />
        Usuarios & Roles
      </button>
    </div>
  );
}
