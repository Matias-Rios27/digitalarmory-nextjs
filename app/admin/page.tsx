'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import AuthModal from '@/components/AuthModal';
import CartDrawer from '@/components/CartDrawer';
import AdminProductModal from '@/components/AdminProductModal';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { Product, UserProfile, CarouselSlide } from '@/lib/db';
import { readLocalFileAsDataUrl } from '@/lib/image-upload';
import {
  ShieldAlert,
  ShieldCheck,
  Plus,
  Edit,
  Trash2,
  Package,
  Users,
  Search,
  Tag,
  CheckCircle,
  AlertTriangle,
  Lock,
  X,
  Sliders,
  Upload,
  Save,
  Image as ImageIcon
} from 'lucide-react';

export default function AdminPage() {
  const { user, token, openAuthModal, promoteToAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState<'products' | 'users' | 'carousel'>('products');

  // Products CRUD State
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [searchProduct, setSearchProduct] = useState('');
  const [filterCategory, setFilterCategory] = useState('todos');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Users CRUD State
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Carousel CRUD State
  const [slides, setSlides] = useState<CarouselSlide[]>([]);
  const [loadingSlides, setLoadingSlides] = useState(false);
  const [editingSlide, setEditingSlide] = useState<Partial<CarouselSlide> | null>(null);
  const [isSlideModalOpen, setIsSlideModalOpen] = useState(false);

  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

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

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await fetch('/api/admin/users', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();
      if (data.users) setUsers(data.users);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchCarousel = async () => {
    setLoadingSlides(true);
    try {
      const res = await fetch('/api/admin/carousel');
      const data = await res.json();
      if (data.slides) setSlides(data.slides);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSlides(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (activeTab === 'users' && user?.role === 'admin') fetchUsers();
    if (activeTab === 'carousel' && user?.role === 'admin') fetchCarousel();
  }, [activeTab, user]);

  // PRODUCT HANDLERS
  const handleCreateProduct = () => {
    setSelectedProduct(null);
    setIsProductModalOpen(true);
  };

  const handleEditProduct = (prod: Product) => {
    setSelectedProduct(prod);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (productData: Partial<Product>) => {
    const isEdit = Boolean(productData.id);
    const url = '/api/admin/products';
    const method = isEdit ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(productData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'Error al guardar producto');
    }

    showNotification(isEdit ? 'Producto actualizado con éxito' : 'Producto creado con éxito');
    fetchProducts();
  };

  const handleDeleteProduct = async (id: string, title: string) => {
    if (!confirm(`¿Estás seguro de eliminar el producto "${title}"?`)) return;

    try {
      const res = await fetch(`/api/admin/products?id=${id}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotification(`Producto "${title}" eliminado`);
      fetchProducts();
    } catch (err: any) {
      showNotification(err.message || 'Error al eliminar', 'error');
    }
  };

  // CAROUSEL HANDLERS
  const handleCreateSlide = () => {
    setEditingSlide({
      tag: '¡OFERTA EXCLUSIVA!',
      title: 'NUEVO BANNER',
      subtitle: 'Descripción breve de la promoción...',
      image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80',
      ctaText: 'Ver Ofertas',
      ctaLink: '/ofertas',
      gradient: 'from-purple-950 via-fuchsia-900 to-indigo-950',
      badge: 'Cyber 2026'
    });
    setIsSlideModalOpen(true);
  };

  const handleEditSlide = (slide: CarouselSlide) => {
    setEditingSlide(slide);
    setIsSlideModalOpen(true);
  };

  const handleSaveSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide) return;

    try {
      const res = await fetch('/api/admin/carousel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(editingSlide),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotification('Slide del carrusel guardado con éxito');
      setIsSlideModalOpen(false);
      fetchCarousel();
    } catch (err: any) {
      showNotification(err.message || 'Error al guardar slide', 'error');
    }
  };

  const handleDeleteSlide = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este banner del carrusel?')) return;

    try {
      const res = await fetch(`/api/admin/carousel?id=${id}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotification('Slide eliminado del carrusel');
      fetchCarousel();
    } catch (err: any) {
      showNotification(err.message || 'Error al eliminar slide', 'error');
    }
  };

  const handleSlideImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingSlide) {
      try {
        const dataUrl = await readLocalFileAsDataUrl(file);
        setEditingSlide({ ...editingSlide, image: dataUrl });
      } catch {
        showNotification('Error al leer la imagen de tu equipo', 'error');
      }
    }
  };

  // USER ROLE HANDLERS
  const handleToggleUserRole = async (userId: string, currentRole: 'admin' | 'cliente') => {
    const newRole = currentRole === 'admin' ? 'cliente' : 'admin';
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ id: userId, role: newRole }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotification(`Rol actualizado a "${newRole}"`);
      fetchUsers();
    } catch (err: any) {
      showNotification(err.message || 'Error al actualizar rol', 'error');
    }
  };

  const handleDeleteUser = async (userId: string, userName: string) => {
    if (!confirm(`¿Estás seguro de eliminar al usuario "${userName}"?`)) return;

    try {
      const res = await fetch(`/api/admin/users?id=${userId}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotification(`Usuario "${userName}" eliminado`);
      fetchUsers();
    } catch (err: any) {
      showNotification(err.message || 'Error al eliminar usuario', 'error');
    }
  };

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchProduct.toLowerCase()) || p.description.toLowerCase().includes(searchProduct.toLowerCase());
    const matchesCategory = filterCategory === 'todos' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-[#0e1626] text-gray-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-6">
        
        {/* Toast Notification */}
        {notification && (
          <div
            className={`p-4 rounded border font-bold text-xs flex items-center justify-between shadow-2xl animate-fadeIn ${
              notification.type === 'success'
                ? 'bg-emerald-950 border-emerald-500 text-emerald-200'
                : 'bg-red-950 border-red-500 text-red-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {notification.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
              <span>{notification.message}</span>
            </div>
            <button onClick={() => setNotification(null)} className="text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Protection Check */}
        {!user || user.role !== 'admin' ? (
          <div className="bg-[#121c2e] border-2 border-red-500/50 p-8 rounded-sm text-center space-y-4 max-w-xl mx-auto my-12 shadow-2xl">
            <ShieldAlert className="w-16 h-16 text-red-400 mx-auto" />
            <h2 className="text-2xl font-black uppercase text-white">Acceso Restringido - Panel Admin</h2>
            <p className="text-xs text-gray-300">
              Esta sección es exclusiva para usuarios con rol de <strong>Admin</strong>.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              {!user ? (
                <button
                  onClick={() => openAuthModal('login')}
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black px-6 py-2.5 rounded text-xs uppercase tracking-wider shadow"
                >
                  Iniciar Sesión
                </button>
              ) : (
                <div className="space-y-2">
                  <div className="text-xs text-amber-300 font-semibold">
                    Tu usuario actual ({user.email}) tiene rol <strong>"{user.role}"</strong>.
                  </div>
                  <button
                    onClick={async () => {
                      const res = await promoteToAdmin();
                      if (res.success) {
                        showNotification('¡Permisos de Administrador concedidos con éxito!');
                        fetchProducts();
                        fetchCarousel();
                        fetchUsers();
                      } else {
                        showNotification(res.error || 'Error al obtener permisos', 'error');
                      }
                    }}
                    className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black px-6 py-2.5 rounded text-xs uppercase tracking-wider shadow cursor-pointer transition-transform hover:scale-105"
                  >
                    Activar Permisos de Admin para esta cuenta
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-blue-900/60 pb-4">
              <div>
                <h1 className="text-3xl font-black uppercase italic tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-indigo-300 flex items-center gap-2">
                  <ShieldCheck className="w-8 h-8 text-cyan-400" />
                  Panel Administrador DigitalArmory
                </h1>
                <p className="text-xs text-gray-400 mt-1">
                  Gestión CRUD de Productos, Carrusel de Banners y Usuarios.
                </p>
              </div>

              {activeTab === 'products' && (
                <button
                  onClick={handleCreateProduct}
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-5 py-2.5 rounded text-xs uppercase tracking-wider shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Nuevo Producto</span>
                </button>
              )}

              {activeTab === 'carousel' && (
                <button
                  onClick={handleCreateSlide}
                  className="bg-gradient-to-r from-fuchsia-500 to-pink-600 hover:from-fuchsia-400 hover:to-pink-500 text-white font-black px-5 py-2.5 rounded text-xs uppercase tracking-wider shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Agregar Banner al Carrusel</span>
                </button>
              )}
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-blue-900">
              <button
                onClick={() => setActiveTab('products')}
                className={`px-6 py-3 font-extrabold text-xs uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors cursor-pointer ${
                  activeTab === 'products'
                    ? 'border-cyan-400 text-cyan-300 bg-blue-950/40'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <Package className="w-4 h-4" />
                Productos ({products.length})
              </button>

              <button
                onClick={() => setActiveTab('carousel')}
                className={`px-6 py-3 font-extrabold text-xs uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors cursor-pointer ${
                  activeTab === 'carousel'
                    ? 'border-cyan-400 text-cyan-300 bg-blue-950/40'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <Sliders className="w-4 h-4" />
                Carrusel Animado ({slides.length})
              </button>

              <button
                onClick={() => setActiveTab('users')}
                className={`px-6 py-3 font-extrabold text-xs uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors cursor-pointer ${
                  activeTab === 'users'
                    ? 'border-cyan-400 text-cyan-300 bg-blue-950/40'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" />
                Usuarios & Roles
              </button>
            </div>

            {/* TAB 1: PRODUCTS CRUD */}
            {activeTab === 'products' && (
              <div className="space-y-4">
                <div className="bg-[#121c2e] border border-blue-900 p-4 rounded flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
                    <input
                      type="text"
                      placeholder="Buscar producto por nombre..."
                      value={searchProduct}
                      onChange={(e) => setSearchProduct(e.target.value)}
                      className="w-full bg-slate-900 text-white text-xs pl-9 pr-3 py-2 rounded border border-blue-800 focus:outline-none"
                    />
                  </div>

                  <div className="w-full sm:w-48">
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full bg-slate-900 text-white text-xs p-2 rounded border border-blue-800"
                    >
                      <option value="todos">Todas las categorías</option>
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
                </div>

                <div className="bg-[#121c2e] border border-blue-900/80 rounded shadow-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-200">
                    <thead className="bg-[#18253b] text-cyan-300 font-extrabold uppercase border-b border-blue-900">
                      <tr>
                        <th className="p-3">Imagen</th>
                        <th className="p-3">Producto</th>
                        <th className="p-3">Categoría</th>
                        <th className="p-3">Precio Tarjeta</th>
                        <th className="p-3">Precio Efectivo</th>
                        <th className="p-3">Stock</th>
                        <th className="p-3 text-center">Acciones CRUD</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-900/50">
                      {loadingProducts ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-cyan-400 font-bold">
                            Cargando productos...
                          </td>
                        </tr>
                      ) : filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-[#182742] transition-colors">
                          <td className="p-3">
                            <img src={p.image_url} alt={p.title} className="w-12 h-12 object-contain bg-white p-1 rounded" />
                          </td>
                          <td className="p-3 font-bold max-w-xs truncate">{p.title}</td>
                          <td className="p-3 font-medium uppercase text-gray-400">{p.category}</td>
                          <td className="p-3 font-bold text-gray-300">{formatPrice(p.price_regular)}</td>
                          <td className="p-3 font-black text-emerald-400">{formatPrice(p.price_cash)}</td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-950 text-cyan-300">
                              {p.stock} un.
                            </span>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleEditProduct(p)}
                                className="bg-blue-900 hover:bg-blue-800 text-cyan-300 p-1.5 rounded font-bold text-[11px] flex items-center gap-1"
                              >
                                <Edit className="w-3.5 h-3.5" />
                                <span>Editar</span>
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.id, p.title)}
                                className="bg-red-950 hover:bg-red-900 text-red-300 p-1.5 rounded font-bold text-[11px] flex items-center gap-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Eliminar</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: CAROUSEL CRUD */}
            {activeTab === 'carousel' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {loadingSlides ? (
                    <div className="col-span-2 py-12 text-center text-cyan-400 font-bold">
                      Cargando banners del carrusel...
                    </div>
                  ) : (
                    slides.map((s) => (
                      <div key={s.id} className="bg-[#121c2e] border border-blue-900 p-4 rounded shadow flex flex-col justify-between space-y-3">
                        <div className="flex gap-4 items-center">
                          <img src={s.image} alt={s.title} className="w-32 h-20 object-cover rounded border border-blue-800" />
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-bold uppercase text-pink-400 block">{s.tag}</span>
                            <h4 className="text-sm font-black text-white uppercase truncate">{s.title}</h4>
                            <p className="text-xs text-gray-400 line-clamp-2 mt-0.5">{s.subtitle}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-blue-900/60 pt-3 text-xs">
                          <span className="bg-fuchsia-950 text-fuchsia-300 px-2 py-0.5 rounded font-bold text-[10px]">
                            Badge: {s.badge}
                          </span>

                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditSlide(s)}
                              className="bg-blue-900 hover:bg-blue-800 text-cyan-300 px-3 py-1 rounded font-bold text-xs flex items-center gap-1"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              <span>Editar</span>
                            </button>
                            <button
                              onClick={() => handleDeleteSlide(s.id)}
                              className="bg-red-950 hover:bg-red-900 text-red-300 px-3 py-1 rounded font-bold text-xs flex items-center gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Eliminar</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: USERS CRUD */}
            {activeTab === 'users' && (
              <div className="space-y-4">
                <div className="bg-[#121c2e] border border-blue-900/80 rounded shadow-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-200">
                    <thead className="bg-[#18253b] text-cyan-300 font-extrabold uppercase border-b border-blue-900">
                      <tr>
                        <th className="p-3">Nombre</th>
                        <th className="p-3">Correo Electrónico</th>
                        <th className="p-3">Rol Actual</th>
                        <th className="p-3">Fecha de Registro</th>
                        <th className="p-3 text-center">Acciones de Administrador</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-900/50">
                      {users.map((u) => (
                        <tr key={u.id} className="hover:bg-[#182742] transition-colors">
                          <td className="p-3 font-bold text-white">{u.name}</td>
                          <td className="p-3 text-gray-300">{u.email}</td>
                          <td className="p-3">
                            <span className={`px-2.5 py-1 rounded text-[11px] font-black uppercase ${u.role === 'admin' ? 'bg-purple-950 text-fuchsia-300' : 'bg-blue-950 text-cyan-300'}`}>
                              {u.role === 'admin' ? 'Admin' : 'Cliente'}
                            </span>
                          </td>
                          <td className="p-3 text-gray-400">{new Date(u.createdAt).toLocaleDateString('es-CL')}</td>
                          <td className="p-3">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleToggleUserRole(u.id, u.role)}
                                className="bg-blue-900 hover:bg-blue-800 text-cyan-300 px-3 py-1.5 rounded font-bold text-[11px]"
                              >
                                Cambiar a {u.role === 'admin' ? 'Cliente' : 'Admin'}
                              </button>
                              <button
                                onClick={() => handleDeleteUser(u.id, u.name)}
                                className="bg-red-950 hover:bg-red-900 text-red-300 p-1.5 rounded"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </>
        )}

      </main>

      {/* Edit Product Modal */}
      <AdminProductModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        onSave={handleSaveProduct}
      />

      {/* Edit Slide Modal */}
      {isSlideModalOpen && editingSlide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-[#121c2e] text-white border-2 border-fuchsia-500/50 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-blue-900 pb-3">
              <h3 className="font-black uppercase text-sm text-fuchsia-300">
                Editar Banner del Carrusel
              </h3>
              <button onClick={() => setIsSlideModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSlide} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">Tag Superior</label>
                <input
                  type="text"
                  required
                  value={editingSlide.tag || ''}
                  onChange={(e) => setEditingSlide({ ...editingSlide, tag: e.target.value })}
                  className="w-full bg-slate-900 text-xs p-2 rounded border border-blue-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">Título Banner</label>
                <input
                  type="text"
                  required
                  value={editingSlide.title || ''}
                  onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                  className="w-full bg-slate-900 text-xs p-2 rounded border border-blue-800 font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">Subtítulo</label>
                <textarea
                  rows={2}
                  required
                  value={editingSlide.subtitle || ''}
                  onChange={(e) => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                  className="w-full bg-slate-900 text-xs p-2 rounded border border-blue-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">
                  Imagen (Subir de Escritorio o pega URL)
                </label>
                <div className="flex gap-2 items-center">
                  <label className="bg-blue-950 border border-cyan-500/40 text-cyan-300 text-xs font-bold px-3 py-2 rounded cursor-pointer flex items-center gap-1">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Subir de Computadora</span>
                    <input type="file" accept="image/*" onChange={handleSlideImageUpload} className="hidden" />
                  </label>
                  <input
                    type="text"
                    value={editingSlide.image || ''}
                    onChange={(e) => setEditingSlide({ ...editingSlide, image: e.target.value })}
                    className="flex-1 bg-slate-900 text-xs p-2 rounded border border-blue-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">Texto Botón CTA</label>
                  <input
                    type="text"
                    value={editingSlide.ctaText || ''}
                    onChange={(e) => setEditingSlide({ ...editingSlide, ctaText: e.target.value })}
                    className="w-full bg-slate-900 text-xs p-2 rounded border border-blue-800"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">Insignia / Badge</label>
                  <input
                    type="text"
                    value={editingSlide.badge || ''}
                    onChange={(e) => setEditingSlide({ ...editingSlide, badge: e.target.value })}
                    className="w-full bg-slate-900 text-xs p-2 rounded border border-blue-800"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button type="button" onClick={() => setIsSlideModalOpen(false)} className="px-4 py-2 text-xs font-bold text-gray-400">
                  Cancelar
                </button>
                <button type="submit" className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-black px-6 py-2 rounded text-xs uppercase flex items-center gap-1">
                  <Save className="w-3.5 h-3.5" />
                  <span>Guardar Banner</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
