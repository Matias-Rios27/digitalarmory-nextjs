import React from 'react';
import { ShieldAlert } from 'lucide-react';
import type { UserProfile } from '@/lib/db';

interface AdminAccessDeniedProps {
  user: Pick<UserProfile, 'email' | 'role'> | null;
  onLogin: () => void;
}

export default function AdminAccessDenied({ user, onLogin }: AdminAccessDeniedProps) {
  return (
    <div className="tinta p-4 text-center space-y-4 max-w-xl mx-auto my-12">
      <ShieldAlert className="w-16 h-16 text-blood-light mx-auto" />
      <h2 className="text-2xl font-bold uppercase text-white">Acceso Restringido - Panel Admin</h2>
      <p className="text-sm text-snow">
        Esta sección es exclusiva para usuarios con rol de <strong>Admin</strong>.
      </p>

      <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
        {!user ? (
          <button
            onClick={onLogin}
            className="btn btn-primary"
          >
            Iniciar Sesión
          </button>
        ) : (
          <div className="space-y-2">
            <div className="text-sm text-ember font-semibold">
              Tu usuario actual ({user.email}) tiene rol <strong>"{user.role}"</strong>.
            </div>
            <p className="text-sm">Si necesitas acceso, pídelo a otro administrador.</p>
          </div>
        )}
      </div>
    </div>
  );
}
