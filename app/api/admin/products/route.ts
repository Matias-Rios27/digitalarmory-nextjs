import { NextRequest, NextResponse } from 'next/server';
import { createProduct, updateProduct, deleteProduct } from '@/lib/db';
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

// POST: Create a new product
export async function POST(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: 'Acceso denegado. Se requieren permisos de Admin.' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { title, category, price_regular, price_cash, image_url, description, specs, is_deal, stock } = body;

    if (!title || !category || !price_regular || !price_cash || !image_url) {
      return NextResponse.json({ error: 'Faltan campos requeridos (título, categoría, precios, imagen)' }, { status: 400 });
    }

    const created = await createProduct({
      title,
      category,
      price_regular: Number(price_regular),
      price_cash: Number(price_cash),
      image_url,
      description: description || '',
      specs: specs || {},
      is_deal: Boolean(is_deal),
      stock: Number(stock) || 10,
    });

    return NextResponse.json({ message: 'Producto creado exitosamente', product: created }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al crear producto' }, { status: 500 });
  }
}

// PUT: Update an existing product
export async function PUT(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: 'Acceso denegado. Se requieren permisos de Admin.' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { id, ...data } = body;

    if (!id) {
      return NextResponse.json({ error: 'ID de producto no especificado' }, { status: 400 });
    }

    const updated = await updateProduct(id, data);
    if (!updated) {
      return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Producto actualizado exitosamente', product: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al actualizar producto' }, { status: 500 });
  }
}

// DELETE: Delete a product
export async function DELETE(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: 'Acceso denegado. Se requieren permisos de Admin.' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID de producto no especificado' }, { status: 400 });
    }

    await deleteProduct(id);
    return NextResponse.json({ message: 'Producto eliminado exitosamente' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error al eliminar producto' }, { status: 500 });
  }
}
