import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';
import { getUserById } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    let token = req.cookies.get('token')?.value;

    if (!token) {
      const authHeader = req.headers.get('authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      return NextResponse.json({ user: null, authenticated: false }, { status: 200 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ user: null, authenticated: false }, { status: 200 });
    }

    const user = await getUserById(payload.userId);
    if (!user) {
      return NextResponse.json({ user: null, authenticated: false }, { status: 200 });
    }

    return NextResponse.json({
      user,
      authenticated: true,
    });
  } catch {
    return NextResponse.json({ user: null, authenticated: false }, { status: 200 });
  }
}

export async function POST() {
  // Logout endpoint clearing cookie
  const response = NextResponse.json({ message: 'Sesión cerrada correctamente' });
  response.cookies.set('token', '', {
    httpOnly: true,
    maxAge: 0,
    path: '/',
  });
  return response;
}
