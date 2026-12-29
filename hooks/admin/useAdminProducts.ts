'use client';

import { useEffect, useState } from 'react';
import type { Product } from '@/lib/db';
import { authHeaders } from './authHeaders';
import type { Notify } from '../useNotification';

export function useAdminProducts(token: string | null, showNotification: Notify) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [searchProduct, setSearchProduct] = useState('');
  const [filterCategory, setFilterCategory] = useState('todos');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.products) setProducts(data.products);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCreateProduct = () => {
    setSelectedProduct(null);
    setIsProductModalOpen(true);
  };

  const handleEditProduct = (prod: Product) => {
    setSelectedProduct(prod);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (productData: Partial<Product>, aviso?: string) => {
    const isEdit = Boolean(productData.id);
    const url = '/api/admin/products';
    const method = isEdit ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders(token),
      },
      body: JSON.stringify(productData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'Error al guardar producto');
    }

    showNotification(aviso ?? (isEdit ? 'Producto actualizado con éxito' : 'Producto creado con éxito'));
    fetchProducts();
  };

  const handleToggleProduct = async ({ id, title, active }: Product) => {
    const activar = active === false;
    if (!activar && !confirm(`¿Desactivar el producto "${title}"? Dejará de verse en la tienda.`)) return;

    try {
      await handleSaveProduct({ id, active: activar }, `Producto "${title}" ${activar ? 'activado' : 'desactivado'}`);
    } catch (err) {
      showNotification(err instanceof Error ? err.message : 'Error al actualizar el producto', 'error');
    }
  };

  const closeProductModal = () => setIsProductModalOpen(false);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchProduct.toLowerCase()) || p.description.toLowerCase().includes(searchProduct.toLowerCase());
    const matchesCategory = filterCategory === 'todos' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return {
    products, filteredProducts, loadingProducts,
    searchProduct, setSearchProduct, filterCategory, setFilterCategory,
    selectedProduct, isProductModalOpen, closeProductModal,
    fetchProducts, handleCreateProduct, handleEditProduct, handleSaveProduct, handleToggleProduct,
  };
}
