import { getServerDb } from '../supabase';

export async function getFavoriteIds(userId: string): Promise<string[]> {
  const { data, error } = await getServerDb()
    .from('favorites')
    .select('product_id')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data.map((row) => row.product_id);
}

export async function setFavorite(userId: string, productId: string, favorite: boolean) {
  const table = getServerDb().from('favorites');
  const { error } = favorite
    ? await table.upsert({ user_id: userId, product_id: productId })
    : await table.delete().eq('user_id', userId).eq('product_id', productId);
  if (error) throw new Error(error.message);
}
