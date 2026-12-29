import React from 'react';
import { Ban, CircleCheck } from 'lucide-react';
import type { UserProfile } from '@/lib/db';

interface UsersTabProps {
  users: UserProfile[];
  onToggleRole: (id: string, role: UserProfile['role']) => void;
  onToggleBan: (user: UserProfile) => void;
}

export default function UsersTab({ users, onToggleRole, onToggleBan }: UsersTabProps) {
  return (
    <div className="space-y-4">
      <div className="tinta overflow-x-auto">
        <table className="w-full text-left text-sm text-snow">
          <thead className="text-ember-light border-b-2 border-line">
            <tr>
              <th className="p-3">Nombre</th>
              <th className="p-3">Correo Electrónico</th>
              <th className="p-3">Rol Actual</th>
              <th className="p-3">Fecha de Registro</th>
              <th className="p-3 text-center">Acciones de Administrador</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-iron-light transition-colors">
                <td className="p-3 font-bold text-white">{u.name}</td>
                <td className="p-3 text-snow">{u.email}</td>
                <td className="p-3">
                  <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${u.role === 'admin' ? 'bg-abyss text-ember-light' : 'bg-abyss text-ember-light'}`}>
                    {u.role === 'admin' ? 'Admin' : 'Cliente'}
                  </span>
                  {u.banned && <span className="ml-2 font-bold text-blood-light">Baneado</span>}
                </td>
                <td className="p-3 text-mist">{new Date(u.createdAt).toLocaleDateString('es-CL')}</td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onToggleRole(u.id, u.role)}
                      className="btn btn-secondary"
                    >
                      Cambiar a {u.role === 'admin' ? 'Cliente' : 'Admin'}
                    </button>
                    <button onClick={() => onToggleBan(u)} className={u.banned ? 'btn' : 'btn btn-peligro'}>
                      {u.banned ? <CircleCheck className="w-4 h-4" aria-hidden="true" /> : <Ban className="w-4 h-4" aria-hidden="true" />}
                      {u.banned ? 'Desbanear' : 'Banear'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
