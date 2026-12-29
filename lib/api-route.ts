import { NextRequest, NextResponse } from 'next/server';
import { getAdmin, getSessionUser } from './admin-auth';
import { UserError } from './errors';
import type { UserProfile } from './db/types';

type Handler = (req: NextRequest, user: UserProfile) => Promise<unknown>;

// Exige sesion y convierte los errores en respuestas, sin exponer detalles internos
function guard(find: typeof getSessionUser, status: number, message: string) {
  return (handler: Handler) => async (req: NextRequest) => {
    try {
      const user = await find(req);
      if (!user) return NextResponse.json({ error: message }, { status });
      const result = await handler(req, user);
      return result instanceof NextResponse ? result : NextResponse.json(result ?? { ok: true });
    } catch (err) {
      if (err instanceof UserError) return NextResponse.json({ error: err.message }, { status: 400 });
      console.error(err);
      return NextResponse.json({ error: 'Algo falló de nuestro lado. Inténtalo de nuevo.' }, { status: 500 });
    }
  };
}

export const withUser = guard(getSessionUser, 401, 'Inicia sesión para continuar.');
export const withAdmin = guard(getAdmin, 403, 'Acceso denegado. Se requieren permisos de Admin.');
