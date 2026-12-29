import { NextRequest } from 'next/server';
import { verifyToken } from './jwt';
import { getUserById } from './db/users';

// Token desde la cookie o la cabecera Authorization
export function getToken(req: NextRequest) {
  const cookie = req.cookies.get('token')?.value;
  if (cookie) return cookie;
  const header = req.headers.get('authorization');
  return header?.startsWith('Bearer ') ? header.substring(7) : undefined;
}

// Cuenta de la peticion. Se consulta siempre: un baneo o un cambio de rol vale al instante
export async function getSessionUser(req: NextRequest) {
  const token = getToken(req);
  const payload = token ? verifyToken(token) : null;
  if (!payload) return null;
  const user = await getUserById(payload.userId);
  if (!user || user.banned) return null;
  // Al cambiar la contraseña se cierran las sesiones anteriores
  if (user.passwordChangedAt && (payload.iat ?? 0) < user.passwordChangedAt) return null;
  return user;
}

export async function getAdmin(req: NextRequest) {
  const user = await getSessionUser(req);
  return user?.role === 'admin' ? user : null;
}

export async function isAdmin(req: NextRequest) {
  return Boolean(await getAdmin(req));
}
