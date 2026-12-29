'use client';

import { useEffect, useState } from 'react';
import type { Address } from '@/lib/db';
import { api } from '@/lib/api';

export type AddressValues = Pick<Address, 'label' | 'street' | 'details' | 'comuna' | 'region'>;

export function useAddresses() {
  const [addresses, setAddresses] = useState<Address[] | null>(null);

  const send = async (method: string, body?: unknown) => {
    const data = await api<{ addresses: Address[] }>('/api/account/addresses', method, body);
    setAddresses(data.addresses);
    return data.addresses;
  };

  useEffect(() => {
    api<{ addresses: Address[] }>('/api/account/addresses')
      .then((data) => setAddresses(data.addresses))
      .catch(() => setAddresses([]));
  }, []);

  return {
    addresses: addresses ?? [],
    loading: addresses === null,
    saveAddress: (values: AddressValues, id?: string) => send(id ? 'PUT' : 'POST', { ...values, id }),
    setDefault: (id: string) => send('PATCH', { id, is_default: true }),
    setActive: (id: string, active: boolean) => send('PATCH', { id, active }),
  };
}
