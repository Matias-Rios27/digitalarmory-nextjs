'use client';

import { useRef, useState } from 'react';

export interface Notification {
  type: 'success' | 'error';
  message: string;
}

export type Notify = (message: string, type?: Notification['type']) => void;

export function useNotification() {
  const [notification, setNotification] = useState<Notification | null>(null);

  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showNotification: Notify = (message, type = 'success') => {
    setNotification({ type, message });
    // El aviso nuevo no hereda el tiempo del anterior
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotification(null), 5000);
  };

  const closeNotification = () => setNotification(null);

  return { notification, showNotification, closeNotification };
}
