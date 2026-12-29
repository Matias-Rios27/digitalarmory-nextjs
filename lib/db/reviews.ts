import { supabaseAdmin, isSupabaseConfigured } from '../supabase';
import { seedReviews } from './seed';
import type { Review } from './types';

let initialReviews: Review[] = [...seedReviews];

export async function getProductReviews(productId: string): Promise<Review[]> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('reviews')
        .select('*')
        .eq('product_id', productId);

      if (!error && data) {
        return data as Review[];
      }
    } catch {}
  }

  return initialReviews.filter(r => r.product_id === productId);
}

export async function deleteReview(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      await supabaseAdmin.from('reviews').delete().eq('id', id);
    } catch {}
  }
  initialReviews = initialReviews.filter(r => r.id !== id);
  return true;
}
