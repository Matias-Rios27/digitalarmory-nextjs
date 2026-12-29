import { getUserById, updateAccount } from '@/lib/db';
import { withUser } from '@/lib/api-route';
import { mediosDePago } from '@/lib/checkout';
import { UserError } from '@/lib/errors';
import { opcion, texto } from '@/lib/validate';

// PATCH: nombre, telefono o medio de pago preferido
export const PATCH = withUser(async (req, user) => {
  const body = await req.json();
  const changes: Parameters<typeof updateAccount>[1] = {};

  if ('name' in body) changes.name = texto(body.name, 'nombre', 80);
  if ('phone' in body) {
    changes.phone = texto(body.phone, 'teléfono', 20, false);
    if (changes.phone && !/^\+?[\d\s]{8,}$/.test(changes.phone)) throw new UserError('Escribe un teléfono válido, por ejemplo +56 9 1234 5678.');
  }
  if ('preferredPayment' in body) {
    changes.preferred_payment = opcion(body.preferredPayment, mediosDePago.map((m) => m.id), 'medio de pago');
  }

  await updateAccount(user.id, changes);
  return { user: await getUserById(user.id) };
});
