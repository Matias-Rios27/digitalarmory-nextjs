import type { NextResponse } from 'next/server';
import { signToken } from './jwt';
import type { UserProfile } from './db/types';

// Firma una sesion nueva y la deja en la cookie
export function startSession(response: NextResponse, token: string) {
  response.cookies.set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
}

export const createToken = (user: UserProfile) =>
  signToken({ userId: user.id, email: user.email, name: user.name, role: user.role });
