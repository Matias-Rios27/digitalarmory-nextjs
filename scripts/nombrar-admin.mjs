// Da rol de administrador a una cuenta ya registrada.
// Uso: node --env-file=.env.local scripts/nombrar-admin.mjs correo@ejemplo.com
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
const email = process.argv[2]?.toLowerCase();

if (!url || !key || !email) {
  console.error('Falta el correo, la URL o SUPABASE_SERVICE_ROLE_KEY en .env.local');
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });
const { data, error } = await supabase.auth.admin.listUsers({ perPage: 200 });
const user = data?.users.find((u) => u.email?.toLowerCase() === email);

if (!user) {
  console.error(error?.message || 'No hay una cuenta con ese correo. Regístrala primero en la tienda.');
  process.exit(1);
}

// Tambien confirma el correo, para que la cuenta pueda iniciar sesion
const result = await supabase.auth.admin.updateUserById(user.id, {
  app_metadata: { role: 'admin' },
  email_confirm: true,
});
if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

await supabase.from('profiles').update({ role: 'admin' }).eq('id', user.id);
console.log('Listo. Cierra sesión y vuelve a entrar para ver el panel.');
