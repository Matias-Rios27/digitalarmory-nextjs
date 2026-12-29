import type { User } from '@supabase/supabase-js';
import { supabase, supabaseAdmin, supabaseServiceRoleKey, isSupabaseConfigured } from '../supabase';
import { hashPassword, comparePassword } from '../auth-utils';
import type { UserProfile } from './types';

// Solo con la clave de servidor se puede administrar cuentas
const authAdmin = supabaseServiceRoleKey ? supabaseAdmin?.auth.admin : undefined;

// El rol se lee de app_metadata: el propio usuario no puede modificarlo
function toProfile(user: User): UserProfile {
  return {
    id: user.id,
    email: user.email || '',
    name: user.user_metadata?.name || user.email?.split('@')[0] || 'Usuario',
    role: user.app_metadata?.role === 'admin' ? 'admin' : 'cliente',
    createdAt: user.created_at,
    banned: Boolean(user.banned_until && new Date(user.banned_until) > new Date()),
    phone: user.user_metadata?.phone || '',
    avatarUrl: user.user_metadata?.avatar_url || '',
    passwordChangedAt: user.app_metadata?.password_changed_at,
    preferredPayment: user.user_metadata?.preferred_payment || undefined
  };
}

const mockUsers: Array<{
  id: string;
  email: string;
  password_hash: string;
  name: string;
  role: 'admin' | 'cliente';
  created_at: string;
  banned?: boolean;
}> = [];

// USER MANAGEMENT FUNCTIONS
export async function createUser(email: string, passwordPlain: string, name: string): Promise<UserProfile> {
  if (isSupabaseConfigured() && supabase) {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: email.toLowerCase(),
      password: passwordPlain,
      options: { data: { name } }
    });

    if (authError) throw new Error(`[Supabase Error] ${authError.message}`);

    if (authData.user) {
      // La contraseña la guarda Supabase Auth; aqui solo va el perfil
      if (authAdmin && supabaseAdmin) {
        const { error } = await supabaseAdmin
          .from('profiles')
          .insert([{ id: authData.user.id, email: email.toLowerCase(), name, role: 'cliente' }]);
        if (error) console.error('No se pudo guardar el perfil:', error.message);
      }
      return toProfile(authData.user);
    }
  }

  const existing = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    throw new Error('El correo electrónico ya se encuentra registrado');
  }

  const newUser = {
    id: 'user_' + Date.now(),
    email: email.toLowerCase(),
    password_hash: await hashPassword(passwordPlain),
    name,
    role: 'cliente' as const,
    created_at: new Date().toISOString()
  };

  mockUsers.push(newUser);

  return {
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
    role: newUser.role,
    createdAt: newUser.created_at
  };
}

export async function verifyUserCredentials(email: string, passwordPlain: string): Promise<{ user: UserProfile | null; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: email.toLowerCase(),
      password: passwordPlain
    });

    if (authError) {
      const error = /banned/i.test(authError.message) ? 'Esta cuenta está baneada.' : `[Supabase Auth] ${authError.message}`;
      return { user: null, error };
    }
    if (authData.user) return { user: toProfile(authData.user) };
  }

  const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return { user: null, error: 'Usuario no encontrado. Crea una cuenta primero.' };
  }

  const isPasswordValid = await comparePassword(passwordPlain, user.password_hash);
  if (!isPasswordValid) {
    return { user: null, error: 'Contraseña incorrecta.' };
  }

  if (user.banned) return { user: null, error: 'Esta cuenta está baneada.' };

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.created_at
    }
  };
}

export async function getUserById(id: string): Promise<UserProfile | null> {
  if (authAdmin) {
    const { data } = await authAdmin.getUserById(id).catch(() => ({ data: { user: null } }));
    return data.user ? toProfile(data.user) : null;
  }

  const user = mockUsers.find(u => u.id === id);
  if (!user) return null;

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    createdAt: user.created_at
  };
}

// ADMIN USER CRUD FUNCTIONS
export async function getAllUsers(): Promise<UserProfile[]> {
  if (authAdmin) {
    const { data, error } = await authAdmin.listUsers({ perPage: 200 });
    if (error) throw new Error(error.message);
    return data.users.map(toProfile);
  }

  return mockUsers.map(u => ({
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role,
    createdAt: u.created_at,
    banned: u.banned
  }));
}

export async function updateUserRole(id: string, newRole: 'admin' | 'cliente'): Promise<boolean> {
  if (authAdmin && supabaseAdmin) {
    const { error } = await authAdmin.updateUserById(id, { app_metadata: { role: newRole } });
    if (error) throw new Error(error.message);
    await supabaseAdmin.from('profiles').update({ role: newRole }).eq('id', id);
    return true;
  }

  const user = mockUsers.find(u => u.id === id);
  if (user) user.role = newRole;
  return Boolean(user);
}

// Banear bloquea el inicio de sesion sin borrar la cuenta
export async function setUserBan(id: string, banned: boolean): Promise<boolean> {
  if (authAdmin) {
    const { error } = await authAdmin.updateUserById(id, { ban_duration: banned ? '876000h' : 'none' });
    if (error) throw new Error(error.message);
    return true;
  }

  const user = mockUsers.find(u => u.id === id);
  if (user) user.banned = banned;
  return Boolean(user);
}
