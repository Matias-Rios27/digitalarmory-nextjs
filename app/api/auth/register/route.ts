import { NextRequest, NextResponse } from 'next/server';
import { createUser } from '@/lib/db';
import { createToken, startSession } from '@/lib/session';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Por favor completa todos los campos (nombre, email, contraseña)' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'La contraseña debe tener al menos 6 caracteres' },
        { status: 400 }
      );
    }

    const newUser = await createUser(email, password, name);
    const token = createToken(newUser);

    const response = NextResponse.json(
      {
        message: 'Usuario registrado exitosamente',
        user: newUser,
        token,
      },
      { status: 201 }
    );

    // Set JWT HTTP-only cookie as well for max security
    startSession(response, token);

    return response;
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Error interno al registrar el usuario';
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
