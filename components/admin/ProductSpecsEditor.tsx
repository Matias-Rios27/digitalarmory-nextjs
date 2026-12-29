import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export interface SpecItem {
  key: string;
  value: string;
}

interface ProductSpecsEditorProps {
  items: SpecItem[];
  onChange: (items: SpecItem[]) => void;
}

export default function ProductSpecsEditor({ items, onChange }: ProductSpecsEditorProps) {
  const handleAddSpecItem = () => {
    onChange([...items, { key: '', value: '' }]);
  };

  const handleUpdateSpecItem = (index: number, field: 'key' | 'value', val: string) => {
    const updated = [...items];
    updated[index][field] = val;
    onChange(updated);
  };

  const handleRemoveSpecItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-2 border-t border-line pt-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold text-snow uppercase">
          Especificaciones Técnicas
        </label>
        <button
          type="button"
          onClick={handleAddSpecItem}
          className="text-sm font-bold text-ember-light hover:text-ember-light flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          Agregar Especificación
        </button>
      </div>

      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex gap-2 items-center">
            <input
              type="text"
              placeholder="Característica (ej: Conectividad)"
              value={item.key}
              onChange={(e) => handleUpdateSpecItem(idx, 'key', e.target.value)}
              className="flex-1 bg-abyss text-white text-sm p-2 border-line"
            />
            <input
              type="text"
              placeholder="Valor (ej: Bluetooth 5.1)"
              value={item.value}
              onChange={(e) => handleUpdateSpecItem(idx, 'value', e.target.value)}
              className="flex-1 bg-abyss text-white text-sm p-2 border-line"
            />
            <button aria-label="Desactivar"
              type="button"
              onClick={() => handleRemoveSpecItem(idx)}
              className="text-blood-light hover:text-blood-light p-1.5"
              title="Desactivar especificación">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
