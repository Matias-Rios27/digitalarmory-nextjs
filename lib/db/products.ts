import { supabaseAdmin, isSupabaseConfigured } from '../supabase';
import { seedProducts } from './seed';
import type { Product } from './types';

let initialProducts: Product[] = [...seedProducts];

// ADMIN PRODUCT CRUD FUNCTIONS
export async function createProduct(productData: Omit<Product, 'id'>): Promise<Product> {
  const newProduct: Product = {
    id: 'p_' + Date.now(),
    ...productData
  };

  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('products')
        .insert([productData])
        .select()
        .single();

      if (!error && data) {
        return data as Product;
      }
    } catch {}
  }

  initialProducts.unshift(newProduct);
  return newProduct;
}

export async function updateProduct(id: string, productData: Partial<Product>): Promise<Product | null> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('products')
        .update(productData)
        .eq('id', id)
        .select()
        .single();

      if (!error && data) {
        return data as Product;
      }
    } catch {}
  }

  const idx = initialProducts.findIndex(p => p.id === id);
  if (idx > -1) {
    initialProducts[idx] = { ...initialProducts[idx], ...productData };
    return initialProducts[idx];
  }

  return null;
}

// Los desactivados se muestran, pero despues de los disponibles
function inactivosAlFinal(products: Product[]) {
  return [...products].sort((a, b) => Number(a.active === false) - Number(b.active === false));
}

// PRODUCT FUNCTIONS WITH ADVANCED FILTERS
export async function getProducts(
  category?: string,
  search?: string,
  minPrice?: number,
  maxPrice?: number,
  sortBy?: string
): Promise<Product[]> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      let query = supabaseAdmin.from('products').select('*');

      if (category && category !== 'todos') {
        query = query.eq('category', category);
      }

      if (search) {
        query = query.ilike('title', `%${search}%`);
      }

      if (minPrice !== undefined) {
        query = query.gte('price_cash', minPrice);
      }

      if (maxPrice !== undefined) {
        query = query.lte('price_cash', maxPrice);
      }

      if (sortBy === 'price_asc') {
        query = query.order('price_cash', { ascending: true });
      } else if (sortBy === 'price_desc') {
        query = query.order('price_cash', { ascending: false });
      } else if (sortBy === 'name') {
        query = query.order('title', { ascending: true });
      }

      const { data, error } = await query;
      if (!error && data) {
        return inactivosAlFinal(data as Product[]);
      }
    } catch {}
  }

  let filtered = [...initialProducts];

  if (category && category !== 'todos') {
    filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(p => p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s));
  }

  if (minPrice !== undefined && !isNaN(minPrice)) {
    filtered = filtered.filter(p => p.price_cash >= minPrice);
  }

  if (maxPrice !== undefined && !isNaN(maxPrice)) {
    filtered = filtered.filter(p => p.price_cash <= maxPrice);
  }

  if (sortBy === 'price_asc') {
    filtered.sort((a, b) => a.price_cash - b.price_cash);
  } else if (sortBy === 'price_desc') {
    filtered.sort((a, b) => b.price_cash - a.price_cash);
  } else if (sortBy === 'name') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  return inactivosAlFinal(filtered);
}
