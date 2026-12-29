import { clearAvatar, getUserById, saveAvatar } from '@/lib/db';
import { withUser } from '@/lib/api-route';
import { UserError } from '@/lib/errors';

const maxBytes = 1024 * 1024;

// POST: el navegador envia la foto ya recortada en JPEG
export const POST = withUser(async (req, user) => {
  if (Number(req.headers.get('content-length')) > maxBytes) throw new UserError('La foto pesa demasiado.');
  const file = await req.arrayBuffer();
  const [a, b, c] = new Uint8Array(file);
  if (file.byteLength > maxBytes || a !== 0xff || b !== 0xd8 || c !== 0xff) throw new UserError('Esa foto no es válida.');

  await saveAvatar(user.id, file);
  return { user: await getUserById(user.id) };
});

// DELETE: vuelve a la inicial del nombre
export const DELETE = withUser(async (_req, user) => {
  await clearAvatar(user.id);
  return { user: await getUserById(user.id) };
});
