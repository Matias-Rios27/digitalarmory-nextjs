import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/admin-auth';
import { endSession } from '@/lib/session';

export async function GET(req: NextRequest) {
  const user = await getSessionUser(req).catch(() => null);
  return NextResponse.json({ user, authenticated: Boolean(user) });
}

export async function POST() {
  // Logout endpoint clearing cookie
  const response = NextResponse.json({ message: 'Sesión cerrada correctamente' });
  endSession(response);
  return response;
}
