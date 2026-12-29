import React from 'react';
import AddressesSection from './AddressesSection';
import FavoritesSection from './FavoritesSection';
import OrdersSection from './OrdersSection';
import PaymentSection from './PaymentSection';
import ProfileSection from './ProfileSection';
import SecuritySection from './SecuritySection';
import type { SectionId } from './AccountNav';
import type { Notify } from '@/hooks/useNotification';

interface AccountSectionProps {
  active: SectionId;
  notify: Notify;
}

export default function AccountSection({ active, notify }: AccountSectionProps) {
  switch (active) {
    case 'favoritos': return <FavoritesSection />;
    case 'datos': return <ProfileSection notify={notify} />;
    case 'direcciones': return <AddressesSection notify={notify} />;
    case 'pago': return <PaymentSection notify={notify} />;
    case 'seguridad': return <SecuritySection notify={notify} />;
    default: return <OrdersSection notify={notify} />;
  }
}
