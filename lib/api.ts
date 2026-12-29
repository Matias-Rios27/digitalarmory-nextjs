// Peticiones del navegador a nuestra API. La sesion viaja en la cookie
export async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const isFile = body instanceof Blob;
  const res = await fetch(path, {
    method,
    headers: body === undefined || isFile ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : isFile ? body : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'No pudimos completar la acción. Inténtalo de nuevo.');
  return data;
}

export const errorMessage = (err: unknown) => (err instanceof Error ? err.message : 'Algo falló. Inténtalo de nuevo.');
