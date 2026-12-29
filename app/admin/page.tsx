'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AuthModal from '@/components/auth/AuthModal';
import CartDrawer from '@/components/cart/CartDrawer';
import Notification from '@/components/ui/Notification';
import AdminAccessDenied from '@/components/admin/AdminAccessDenied';
import AdminHeader from '@/components/admin/AdminHeader';
import AdminProductModal from '@/components/admin/AdminProductModal';
import AdminTabs, { type AdminTab } from '@/components/admin/AdminTabs';
import CarouselTab from '@/components/admin/CarouselTab';
import OrdersTab from '@/components/admin/OrdersTab';
import ProductsTab from '@/components/admin/ProductsTab';
import SlideModal from '@/components/admin/SlideModal';
import UsersTab from '@/components/admin/UsersTab';
import { useAuth } from '@/context/AuthContext';
import { useAdminCarousel } from '@/hooks/admin/useAdminCarousel';
import { useAdminProducts } from '@/hooks/admin/useAdminProducts';
import { useAdminUsers } from '@/hooks/admin/useAdminUsers';
import { useNotification } from '@/hooks/useNotification';

export default function AdminPage() {
  const { user, token, openAuthModal } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const { notification, showNotification, closeNotification } = useNotification();
  const catalog = useAdminProducts(token, showNotification);
  const carousel = useAdminCarousel(token, showNotification);
  const accounts = useAdminUsers(token, showNotification);

  // Cada pestana carga sus datos al abrirse
  useEffect(() => {
    if (activeTab === 'users' && user?.role === 'admin') accounts.fetchUsers();
    if (activeTab === 'carousel' && user?.role === 'admin') carousel.fetchCarousel();
  }, [activeTab, user]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-6">
        <Notification notification={notification} onClose={closeNotification} />

        {!user || user.role !== 'admin' ? (
          <AdminAccessDenied user={user} onLogin={() => openAuthModal('login')} />
        ) : (
          <>
            <AdminHeader
              activeTab={activeTab}
              onCreateProduct={catalog.handleCreateProduct}
              onCreateSlide={carousel.handleCreateSlide}
            />

            <AdminTabs
              activeTab={activeTab}
              onChange={setActiveTab}
              productCount={catalog.products.length}
              slideCount={carousel.slides.length}
            />

            {activeTab === 'products' && (
              <ProductsTab
                products={catalog.filteredProducts}
                loading={catalog.loadingProducts}
                search={catalog.searchProduct}
                category={catalog.filterCategory}
                onSearchChange={catalog.setSearchProduct}
                onCategoryChange={catalog.setFilterCategory}
                onEdit={catalog.handleEditProduct}
                onToggle={catalog.handleToggleProduct}
              />
            )}

            {activeTab === 'orders' && <OrdersTab notify={showNotification} />}

            {activeTab === 'carousel' && (
              <CarouselTab
                slides={carousel.slides}
                loading={carousel.loadingSlides}
                onEdit={carousel.handleEditSlide}
                onToggle={carousel.handleToggleSlide}
              />
            )}

            {activeTab === 'users' && (
              <UsersTab
                users={accounts.users}
                onToggleRole={accounts.handleToggleUserRole}
                onToggleBan={accounts.handleToggleBan}
              />
            )}
          </>
        )}
      </main>

      <AdminProductModal
        product={catalog.selectedProduct}
        isOpen={catalog.isProductModalOpen}
        onClose={catalog.closeProductModal}
        onSave={catalog.handleSaveProduct}
      />

      {carousel.isSlideModalOpen && carousel.editingSlide && (
        <SlideModal
          slide={carousel.editingSlide}
          onChange={carousel.setEditingSlide}
          onClose={carousel.closeSlideModal}
          onSubmit={carousel.handleSaveSlide}
          onImageUpload={carousel.handleSlideImageUpload}
        />
      )}

      <Footer />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
