import { NextRequest, NextResponse } from 'next/server';
import { getProducts, getProductReviews } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || undefined;
    const search = searchParams.get('search') || undefined;
    const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined;
    const sortBy = searchParams.get('sortBy') || undefined;
    const productId = searchParams.get('id') || undefined;

    if (productId) {
      const products = await getProducts();
      const product = products.find(p => p.id === productId);
      if (!product) {
        return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
      }
      const reviews = await getProductReviews(productId);
      return NextResponse.json({ product, reviews });
    }

    const products = await getProducts(category, search, minPrice, maxPrice, sortBy);
    return NextResponse.json({ products });
  } catch {
    return NextResponse.json({ error: 'Error al obtener productos' }, { status: 500 });
  }
}
