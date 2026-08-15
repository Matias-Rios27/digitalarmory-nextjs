import { NextRequest, NextResponse } from 'next/server';
import { getCarouselSlides, saveCarouselSlide, deleteCarouselSlide } from '@/lib/db';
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

// GET: List all carousel slides
export async function GET() {
  try {
    const slides = await getCarouselSlides();
    return NextResponse.json({ slides });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al obtener slides del carrusel' }, { status: 500 });
  }
}

// POST/PUT: Save or update a carousel slide
export async function POST(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: 'Acceso denegado. Se requieren permisos de Admin.' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const saved = await saveCarouselSlide(body);
    return NextResponse.json({ message: 'Slide guardado exitosamente', slide: saved });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al guardar slide' }, { status: 500 });
  }
}

// DELETE: Remove a carousel slide
export async function DELETE(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: 'Acceso denegado. Se requieren permisos de Admin.' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID no especificado' }, { status: 400 });
    }

    await deleteCarouselSlide(id);
    return NextResponse.json({ message: 'Slide eliminado exitosamente' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al eliminar slide' }, { status: 500 });
  }
}
