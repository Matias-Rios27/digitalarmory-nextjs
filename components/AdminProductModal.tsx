'use client';

import React, { useState, useEffect } from 'react';
import { X, Save, Package, Image as ImageIcon, Tag, Plus, Trash2, Upload } from 'lucide-react';
import { Product } from '@/lib/db';
import { readLocalFileAsDataUrl } from '@/lib/image-upload';

interface AdminProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (productData: Partial<Product>) => Promise<void>;
}

interface SpecItem {
  key: string;
  value: string;
}

export default function AdminProductModal({ product, isOpen, onClose, onSave }: AdminProductModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('ratones');
  const [priceRegular, setPriceRegular] = useState('');
  const [priceCash, setPriceCash] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [stock, setStock] = useState('10');
  const [isDeal, setIsDeal] = useState(false);
  const [specItems, setSpecItems] = useState<SpecItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (product) {
      setTitle(product.title);
      setCategory(product.category);
      setPriceRegular(product.price_regular.toString());
      setPriceCash(product.price_cash.toString());
      setImageUrl(product.image_url);
      setDescription(product.description);
      setStock(product.stock.toString());
      setIsDeal(product.is_deal);

      if (product.specs && typeof product.specs === 'object') {
        const arr = Object.entries(product.specs).map(([k, v]) => ({ key: k, value: String(v) }));
        setSpecItems(arr);
      } else {
        setSpecItems([]);
      }
    } else {
      setTitle('');
      setCategory('ratones');
      setPriceRegular('');
      setPriceCash('');
      setImageUrl('https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80');
      setDescription('');
      setStock('10');
      setIsDeal(false);
      setSpecItems([
        { key: 'Conectividad', value: 'Bluetooth 5.1 / USB-C' },
        { key: 'Garantía', value: '12 Meses Oficial' }
      ]);
    }
  }, [product, isOpen]);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const dataUrl = await readLocalFileAsDataUrl(file);
        setImageUrl(dataUrl);
      } catch (err: any) {
        setErrorMsg('Error al leer el archivo de imagen de tu equipo.');
      }
    }
  };

  const handleAddSpecItem = () => {
    setSpecItems([...specItems, { key: '', value: '' }]);
  };

  const handleUpdateSpecItem = (index: number, field: 'key' | 'value', val: string) => {
    const updated = [...specItems];
    updated[index][field] = val;
    setSpecItems(updated);
  };

  const handleRemoveSpecItem = (index: number) => {
    setSpecItems(specItems.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Convert SpecItems array to object
    const finalSpecs: Record<string, string> = {};
    specItems.forEach((item) => {
      if (item.key.trim()) {
        finalSpecs[item.key.trim()] = item.value.trim();
      }
    });

    setIsSubmitting(true);
    try {
      await onSave({
        id: product ? product.id : undefined,
        title,
        category,
        price_regular: Number(priceRegular),
        price_cash: Number(priceCash),
        image_url: imageUrl,
        description,
        specs: finalSpecs,
        stock: Number(stock),
        is_deal: isDeal,
      });
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Error al guardar el producto.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#121c2e] text-white border-2 border-cyan-500/50 shadow-2xl rounded-none my-8 overflow-hidden">
        
        {/* Header */}
        <div className="p-4 bg-[#18253b] border-b border-blue-900 flex items-center justify-between">
          <h3 className="font-black uppercase tracking-wider text-sm text-cyan-300 flex items-center gap-2">
            <Package className="w-4 h-4 text-cyan-400" />
            {product ? 'Editar Producto Gamer' : 'Nuevo Producto Gamer'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-3 bg-red-950/80 border border-red-500 text-red-200 text-xs font-bold rounded">
              {errorMsg}
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
              Nombre / Título del Producto *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Ratón Gamer Wireless RGB 26K DPI"
              className="w-full bg-slate-900 text-white text-xs p-2.5 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400"
            />
          </div>

          {/* Category & Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
                Categoría *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-900 text-white text-xs p-2.5 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400"
              >
                <option value="audifonos">Audífonos</option>
                <option value="ratones">Ratones</option>
                <option value="teclados">Teclados</option>
                <option value="monitores">Monitores</option>
                <option value="notebooks">Notebooks</option>
                <option value="mandos">Mandos</option>
                <option value="sillas">Sillas Gamer</option>
                <option value="consolas">Consolas</option>
                <option value="almacenamiento">Almacenamiento SSD</option>
                <option value="componentes">Componentes PC</option>
                <option value="pc-armadas">PC Armadas</option>
                <option value="refrigeracion">Refrigeración</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
                Stock Disponible *
              </label>
              <input
                type="number"
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full bg-slate-900 text-white text-xs p-2.5 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400"
              />
            </div>
          </div>

          {/* Dual Pricing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
                Precio Tarjeta Débito / Crédito (CLP) *
              </label>
              <input
                type="number"
                required
                value={priceRegular}
                onChange={(e) => setPriceRegular(e.target.value)}
                placeholder="59990"
                className="w-full bg-slate-900 text-white text-xs p-2.5 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
                Precio Efectivo / Transferencia (CLP) *
              </label>
              <input
                type="number"
                required
                value={priceCash}
                onChange={(e) => setPriceCash(e.target.value)}
                placeholder="49000"
                className="w-full bg-slate-900 text-white text-xs p-2.5 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400 text-emerald-400 font-bold"
              />
            </div>
          </div>

          {/* Desktop Image File Upload & URL */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-300 uppercase flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
              Imagen del Producto (URL o Archivo de Imagen del Escritorio) *
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              {/* Local File Picker */}
              <label className="flex items-center justify-center gap-2 bg-blue-950 hover:bg-blue-900 border border-cyan-500/40 text-cyan-300 text-xs font-bold p-2.5 rounded cursor-pointer transition-colors">
                <Upload className="w-4 h-4 text-cyan-400" />
                <span>Subir Imagen de la Computadora</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {/* URL Input */}
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="O pega una URL de imagen..."
                className="bg-slate-900 text-white text-xs p-2.5 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400"
              />
            </div>

            {imageUrl && (
              <div className="mt-2 flex items-center gap-3 bg-slate-900 p-2 rounded border border-blue-800">
                <img src={imageUrl} alt="Preview" className="w-12 h-12 object-contain bg-white p-1 rounded" />
                <span className="text-[11px] text-gray-400 truncate flex-1">{imageUrl}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
              Descripción del Producto
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descripción corta sobre características clave..."
              className="w-full bg-slate-900 text-white text-xs p-2.5 rounded border border-blue-800 focus:ring-1 focus:ring-cyan-400"
            />
          </div>

          {/* Friendly Specifications Builder (No Raw JSON) */}
          <div className="space-y-2 border-t border-blue-900 pt-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-300 uppercase">
                Especificaciones Técnicas
              </label>
              <button
                type="button"
                onClick={handleAddSpecItem}
                className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Agregar Especificación
              </button>
            </div>

            <div className="space-y-2">
              {specItems.map((item, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <input
                    type="text"
                    placeholder="Característica (ej: Conectividad)"
                    value={item.key}
                    onChange={(e) => handleUpdateSpecItem(idx, 'key', e.target.value)}
                    className="flex-1 bg-slate-900 text-white text-xs p-2 rounded border border-blue-800"
                  />
                  <input
                    type="text"
                    placeholder="Valor (ej: Bluetooth 5.1)"
                    value={item.value}
                    onChange={(e) => handleUpdateSpecItem(idx, 'value', e.target.value)}
                    className="flex-1 bg-slate-900 text-white text-xs p-2 rounded border border-blue-800"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSpecItem(idx)}
                    className="text-red-400 hover:text-red-300 p-1.5"
                    title="Eliminar especificación"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Deal Checkbox */}
          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isDeal"
              checked={isDeal}
              onChange={(e) => setIsDeal(e.target.checked)}
              className="w-4 h-4 rounded border-gray-600 text-cyan-500 focus:ring-cyan-400"
            />
            <label htmlFor="isDeal" className="text-xs font-bold text-yellow-400 uppercase flex items-center gap-1 cursor-pointer">
              <Tag className="w-3.5 h-3.5 fill-yellow-400" />
              Destacar como Oferta Cyber del Día
            </label>
          </div>

          {/* Submit */}
          <div className="pt-4 flex justify-end gap-3 border-t border-blue-900">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-6 py-2.5 text-xs uppercase tracking-wider rounded shadow flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? 'Guardando...' : 'Guardar Producto'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
