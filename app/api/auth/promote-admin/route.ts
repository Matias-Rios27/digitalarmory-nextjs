import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, signToken } from '@/lib/jwt';
import { updateUserRole, getUserById } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    let token = req.cookies.get('token')?.value;

    if (!token) {
      const authHeader = req.headers.get('authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      return NextResponse.json({ error: 'Debes iniciar sesión primero.' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Token inválido o expirado.' }, { status: 401 });
    }

    // Promote user to admin in DB
    await updateUserRole(payload.userId, 'admin');

    const updatedUser = await getUserById(payload.userId);

    const newToken = signToken({
      userId: payload.userId,
      email: payload.email,
      name: payload.name,
      role: 'admin',
    });

    const response = NextResponse.json({
      message: 'Permisos de Administrador concedidos con éxito',
      user: updatedUser || { id: payload.userId, email: payload.email, name: payload.name, role: 'admin', createdAt: new Date().toISOString() },
      token: newToken,
    });

    response.cookies.set('token', newToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return response;
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al conceder permisos' }, { status: 500 });
  }
}
