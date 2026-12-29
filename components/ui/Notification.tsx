import React from 'react';
import { AlertTriangle, CheckCircle, X } from 'lucide-react';
import type { Notification as Notice } from '@/hooks/useNotification';

interface NotificationProps {
  notification: Notice | null;
  onClose: () => void;
}

// Aviso fijo abajo: se ve sin importar en que parte de la pagina este el usuario
export default function Notification({ notification, onClose }: NotificationProps) {
  const isError = notification?.type === 'error';
  const Icon = isError ? AlertTriangle : CheckCircle;

  return (
    <div role="status" className="fixed inset-x-4 bottom-4 z-50 flex justify-center pointer-events-none">
      {notification && (
        <div className={`pointer-events-auto max-w-lg flex items-center gap-3 pl-4 rounded-2xl border-2 font-bold shadow-2xl ${isError ? 'bg-blood border-blood-light text-snow' : 'bg-moss-deep border-moss text-snow'}`}>
          <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="py-3">{notification.message}</span>
          <button type="button" aria-label="Cerrar aviso" onClick={onClose} className="w-11 h-11 shrink-0 flex items-center justify-center cursor-pointer">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
