import { NextResponse } from 'next/server';
import { changePassword } from '@/lib/db';
import { withUser } from '@/lib/api-route';
import { UserError } from '@/lib/errors';
import { createToken, startSession } from '@/lib/session';

export const POST = withUser(async (req, user) => {
  const { current, next } = await req.json();
  if (typeof current !== 'string' || !current) throw new UserError('Escribe tu contraseña actual.');
  if (typeof next !== 'string' || next.length < 8) throw new UserError('La nueva contraseña debe tener al menos 8 caracteres.');
  if (next.length > 72) throw new UserError('La nueva contraseña admite hasta 72 caracteres.');
  if (next === current) throw new UserError('La nueva contraseña debe ser distinta de la actual.');

  await changePassword(user.id, user.email, current, next);

  // Esta sesion sigue abierta; las demas quedan cerradas
  const token = createToken(user);
  const response = NextResponse.json({ token });
  startSession(response, token);
  return response;
});
