import { getServerDb } from '../supabase';
import type { Address } from './types';

const columns = 'id, label, street, details, comuna, region, is_default, active';

export async function getAddresses(userId: string): Promise<Address[]> {
  const { data, error } = await getServerDb()
    .from('addresses')
    .select(columns)
    .eq('user_id', userId)
    .order('active', { ascending: false })
    .order('is_default', { ascending: false })
    .order('created_at');
  if (error) throw new Error(error.message);
  return data;
}

export async function saveAddress(userId: string, address: Partial<Address>) {
  const db = getServerDb();
  const { id, ...values } = address;

  // Solo una direccion principal por cliente
  if (values.is_default) {
    const { error } = await db.from('addresses').update({ is_default: false }).eq('user_id', userId);
    if (error) throw new Error(error.message);
  }

  const { error } = id
    ? await db.from('addresses').update(values).eq('id', id).eq('user_id', userId)
    : await db.from('addresses').insert({ ...values, user_id: userId });
  if (error) throw new Error(error.message);
}
