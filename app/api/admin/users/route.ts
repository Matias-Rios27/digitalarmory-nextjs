import { NextRequest, NextResponse } from 'next/server';
import { getAllUsers, updateUserRole, setUserBan } from '@/lib/db';
import { getAdmin, isAdmin } from '@/lib/admin-auth';

// GET: List all users
export async function GET(req: NextRequest) {
  if (!(await isAdmin(req))) {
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
  if (!(await isAdmin(req))) {
    return NextResponse.json({ error: 'Acceso denegado. Se requieren permisos de Admin.' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { id, role } = body;

    if (!id || !role || (role !== 'admin' && role !== 'cliente')) {
      return NextResponse.json({ error: 'Se requiere ID de usuario y un rol válido (admin o cliente)' }, { status: 400 });
    }

    if (id === (await getAdmin(req))?.id) {
      return NextResponse.json({ error: 'No puedes cambiar tu propio rol' }, { status: 400 });
    }

    await updateUserRole(id, role);
    return NextResponse.json({ message: 'Rol de usuario actualizado exitosamente' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al actualizar usuario' }, { status: 500 });
  }
}

// PATCH: banear o desbanear una cuenta
export async function PATCH(req: NextRequest) {
  const admin = await getAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: 'Acceso denegado. Se requieren permisos de Admin.' }, { status: 403 });
  }

  try {
    const { id, banned } = await req.json();

    if (!id || typeof banned !== 'boolean') {
      return NextResponse.json({ error: 'Se requiere ID de usuario y el estado de baneo' }, { status: 400 });
    }
    if (id === admin.id) {
      return NextResponse.json({ error: 'No puedes banear tu propia cuenta' }, { status: 400 });
    }

    await setUserBan(id, banned);
    return NextResponse.json({ message: banned ? 'Usuario baneado' : 'Usuario desbaneado' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al actualizar el usuario';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
