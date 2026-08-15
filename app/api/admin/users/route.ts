import { NextRequest, NextResponse } from 'next/server';
import { getAllUsers, updateUserRole, deleteUser } from '@/lib/db';
import { verifyToken } from '@/lib/jwt';

function checkAdminAuth(req: NextRequest) {
  let token = req.cookies.get('token')?.value;
  if (!token) {
    const authHeader = req.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    }
  }
  if (!token) return false;
  const payload = verifyToken(token);
  return payload && payload.role === 'admin';
}

// GET: List all users
export async function GET(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: 'Acceso denegado. Se requieren permisos de Admin.' }, { status: 403 });
  }

  try {
    const users = await getAllUsers();
    return NextResponse.json({ users });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al obtener usuarios' }, { status: 500 });
  }
}

// PUT: Update user role ('admin' | 'cliente')
export async function PUT(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: 'Acceso denegado. Se requieren permisos de Admin.' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { id, role } = body;

    if (!id || !role || (role !== 'admin' && role !== 'cliente')) {
      return NextResponse.json({ error: 'Se requiere ID de usuario y un rol válido (admin o cliente)' }, { status: 400 });
    }

    await updateUserRole(id, role);
    return NextResponse.json({ message: 'Rol de usuario actualizado exitosamente' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al actualizar usuario' }, { status: 500 });
  }
}

// DELETE: Delete user
export async function DELETE(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: 'Acceso denegado. Se requieren permisos de Admin.' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID de usuario no especificado' }, { status: 400 });
    }

    await deleteUser(id);
    return NextResponse.json({ message: 'Usuario eliminado exitosamente' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al eliminar usuario' }, { status: 500 });
  }
}
