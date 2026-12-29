import { createClient } from '@supabase/supabase-js';
import { getServerDb, supabaseAnonKey, supabaseUrl } from '../supabase';
import { UserError } from '../errors';
import type { PaymentMethod } from './types';

interface AccountChanges {
  name?: string;
  phone?: string;
  avatar_url?: string;
  preferred_payment?: PaymentMethod;
}

// Datos personales no sensibles: viven junto a la cuenta en Supabase Auth
export async function updateAccount(userId: string, changes: AccountChanges) {
  const db = getServerDb();
  const { error } = await db.auth.admin.updateUserById(userId, { user_metadata: changes });
  if (error) throw new Error(error.message);
  if (changes.name) await db.from('profiles').update({ name: changes.name }).eq('id', userId);
}

export async function saveAvatar(userId: string, file: ArrayBuffer) {
  const bucket = getServerDb().storage.from('avatars');
  const path = `${userId}.jpg`;
  const { error } = await bucket.upload(path, file, { contentType: 'image/jpeg', upsert: true });
  if (error) throw new Error(error.message);
  // La version evita que el navegador muestre la foto anterior
  await updateAccount(userId, { avatar_url: `${bucket.getPublicUrl(path).data.publicUrl}?v=${Date.now()}` });
}

export async function clearAvatar(userId: string) {
  await getServerDb().storage.from('avatars').remove([`${userId}.jpg`]);
  await updateAccount(userId, { avatar_url: '' });
}

export async function changePassword(userId: string, email: string, current: string, next: string) {
  // Cliente aparte para no mezclar esta sesion con otras peticiones
  const client = createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await client.auth.signInWithPassword({ email, password: current });
  if (error?.status === 429) throw new UserError('Demasiados intentos. Espera unos minutos.');
  if (error && error.code !== 'email_not_confirmed') throw new UserError('Tu contraseña actual no es correcta.');

  const result = await getServerDb().auth.admin.updateUserById(userId, {
    password: next,
    app_metadata: { password_changed_at: Math.floor(Date.now() / 1000) },
  });
  if (result.error?.code === 'weak_password') throw new UserError('Elige una contraseña más segura.');
  if (result.error) throw new Error(result.error.message);
}
