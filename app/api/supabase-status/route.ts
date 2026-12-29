import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured, supabaseUrl, supabaseAnonKey } from '@/lib/supabase';

export async function GET() {
  const configured = isSupabaseConfigured();

  const status = {
    configured,
    supabaseUrl: supabaseUrl ? supabaseUrl.replace(/(https?:\/\/)[^.]*/, '$1****') : 'No configurado',
    hasAnonKey: Boolean(supabaseAnonKey),
    connectionTest: 'No probado',
    authTest: 'No probado',
    tablesTest: 'No probado',
    errorDetails: null as string | null,
  };

  if (!configured || !supabase) {
    status.errorDetails = 'Variables de entorno NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY no están configuradas correctamente en .env.local';
    return NextResponse.json(status);
  }

  try {
    // 1. Connection ping
    const res = await fetch(`${supabaseUrl}/rest/v1/`, {
      headers: { apikey: supabaseAnonKey },
    });

    if (res.ok || res.status === 404 || res.status === 400) {
      status.connectionTest = 'Conexión exitosa a la API de Supabase';
    } else {
      status.connectionTest = `Error HTTP ${res.status}: ${res.statusText}`;
    }

    // 2. Auth ping
    const { error: authError } = await supabase.auth.getSession();
    if (!authError) {
      status.authTest = 'Servicio de Autenticación Supabase funcionando';
    } else {
      status.authTest = `Error de Auth: ${authError.message}`;
    }

    // 3. Table query test
    const { data, error: tableError } = await supabase.from('products').select('count', { count: 'exact', head: true });
    if (!tableError) {
      status.tablesTest = 'Tabla products leída correctamente';
    } else {
      status.tablesTest = `Aviso tabla products: ${tableError.message} (puedes ejecutar supabase/schema.sql)`;
    }

  } catch (err: any) {
    status.errorDetails = err.message || 'Error al intentar conectar con Supabase';
  }

  return NextResponse.json(status);
}
