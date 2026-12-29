'use client';

import React, { useState, useEffect } from 'react';
import { X, Save, Package, Tag } from 'lucide-react';
import ProductImageField from '@/components/admin/ProductImageField';
import ProductSpecsEditor, { type SpecItem } from '@/components/admin/ProductSpecsEditor';
import { Product } from '@/lib/db';
import { readLocalFileAsDataUrl } from '@/lib/image-upload';
import { categories } from '@/lib/categories';

interface AdminProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (productData: Partial<Product>) => Promise<void>;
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
      <div className="madera relative w-full max-w-2xl my-8">
        
        {/* Header */}
        <div className="rotulo marco-titulo px-2 flex items-center justify-between">
          <h3 className="font-display text-2xl uppercase flex items-center gap-2">
            <Package className="w-5 h-5 text-ember-deep" />
            {product ? 'Editar Producto Gamer' : 'Nuevo Producto Gamer'}
          </h3>
          <button aria-label="Cerrar" onClick={onClose} className="text-ink hover:text-blood p-2 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-3 bg-blood/40 border border-blood text-blood-light text-sm font-bold rounded">
              {errorMsg}
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-sm font-bold text-snow uppercase mb-1">
              Nombre / Título del Producto *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Ratón Gamer Wireless RGB 26K DPI"
              className="w-full bg-abyss text-white text-sm p-2.5 border-line"
            />
          </div>

          {/* Category & Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-snow uppercase mb-1">
                Categoría *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-abyss text-white text-sm p-2.5 border-line"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-snow uppercase mb-1">
                Stock Disponible *
              </label>
              <input
                type="number"
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full bg-abyss text-white text-sm p-2.5 border-line"
              />
            </div>
          </div>

          {/* Dual Pricing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-snow uppercase mb-1">
                Precio Tarjeta Débito / Crédito (CLP) *
              </label>
              <input
                type="number"
                required
                value={priceRegular}
                onChange={(e) => setPriceRegular(e.target.value)}
                placeholder="59990"
                className="w-full bg-abyss text-white text-sm p-2.5 border-line"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-snow uppercase mb-1">
                Precio Efectivo / Transferencia (CLP) *
              </label>
              <input
                type="number"
                required
                value={priceCash}
                onChange={(e) => setPriceCash(e.target.value)}
                placeholder="49000"
                className="w-full bg-abyss text-white text-sm p-2.5 border-line text-moss font-bold"
              />
            </div>
          </div>

          <ProductImageField imageUrl={imageUrl} onChange={setImageUrl} onFileUpload={handleFileUpload} />

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-snow uppercase mb-1">
              Descripción del Producto
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descripción corta sobre características clave..."
              className="w-full bg-abyss text-white text-sm p-2.5 border-line"
            />
          </div>

          <ProductSpecsEditor items={specItems} onChange={setSpecItems} />

          {/* Deal Checkbox */}
          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isDeal"
              checked={isDeal}
              onChange={(e) => setIsDeal(e.target.checked)}
              className="w-4 h-4 rounded border-parchment-line text-ember-light focus:ring-ember"
            />
            <label htmlFor="isDeal" className="text-sm font-bold text-ember uppercase flex items-center gap-1 cursor-pointer">
              <Tag className="w-3.5 h-3.5 fill-ember" />
              Destacar como Oferta Cyber del Día
            </label>
          </div>

          {/* Submit */}
          <div className="pt-4 flex justify-end gap-3 border-t border-line">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-bold text-mist hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary gap-1.5"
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
