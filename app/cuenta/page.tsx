import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import AccountSkeleton from '@/components/account/AccountSkeleton';
import AccountView from '@/components/account/AccountView';
import AuthModal from '@/components/auth/AuthModal';
import CartDrawer from '@/components/cart/CartDrawer';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';

export const metadata: Metadata = { title: 'Mi cuenta | Digital Armory' };

export default function CuentaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        <Suspense fallback={<AccountSkeleton />}>
          <AccountView />
        </Suspense>
      </main>
      <Footer />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
