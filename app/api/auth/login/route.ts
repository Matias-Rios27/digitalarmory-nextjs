import { NextRequest, NextResponse } from 'next/server';
import { verifyUserCredentials } from '@/lib/db';
import { createToken, startSession } from '@/lib/session';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Por favor ingresa tu correo y contraseña' },
        { status: 400 }
      );
    }

    const { user, error } = await verifyUserCredentials(email, password);
    if (!user) {
      return NextResponse.json(
        { error: error || 'Credenciales inválidas. Verifica tu correo y contraseña.' },
        { status: 401 }
      );
    }

    const token = createToken(user);

    const response = NextResponse.json({
      message: 'Inicio de sesión exitoso',
      user,
      token,
    });

    startSession(response, token);

    return response;
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Error interno en el servidor' },
      { status: 500 }
    );
  }
}
