import { NextRequest, NextResponse } from 'next/server';
import { getCarouselSlides, saveCarouselSlide } from '@/lib/db';
import { isAdmin } from '@/lib/admin-auth';

// GET: banners activos; el panel pide tambien los desactivados con ?todos=1
export async function GET(req: NextRequest) {
  try {
    const todos = req.nextUrl.searchParams.has('todos') && (await isAdmin(req));
    const slides = await getCarouselSlides(todos);
    return NextResponse.json({ slides });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al obtener slides del carrusel' }, { status: 500 });
  }
}

// POST/PUT: Save or update a carousel slide
export async function POST(req: NextRequest) {
  if (!(await isAdmin(req))) {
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
