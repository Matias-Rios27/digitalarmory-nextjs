import type { NextRequest } from 'next/server';
import { getAddresses, saveAddress } from '@/lib/db';
import { withUser } from '@/lib/api-route';
import { regiones } from '@/lib/checkout';
import { UserError } from '@/lib/errors';
import { id, opcion, texto } from '@/lib/validate';

async function readAddress(req: NextRequest) {
  const body = await req.json();
  return {
    body,
    values: {
      label: texto(body.label, 'nombre de la dirección', 30),
      street: texto(body.street, 'calle y número', 120),
      details: texto(body.details, 'depto o referencia', 120, false),
      comuna: texto(body.comuna, 'comuna', 60),
      region: opcion(body.region, regiones, 'región'),
    },
  };
}

export const GET = withUser(async (_req, user) => ({ addresses: await getAddresses(user.id) }));

export const POST = withUser(async (req, user) => {
  const { values } = await readAddress(req);
  const existing = await getAddresses(user.id);
  if (existing.length >= 20) throw new UserError('Llegaste al máximo de 20 direcciones.');
  // La primera queda como principal
  await saveAddress(user.id, { ...values, is_default: !existing.some((a) => a.is_default && a.active) });
  return { addresses: await getAddresses(user.id) };
});

export const PUT = withUser(async (req, user) => {
  const { body, values } = await readAddress(req);
  await saveAddress(user.id, { ...values, id: id(body.id) });
  return { addresses: await getAddresses(user.id) };
});

// PATCH: marcar como principal, activar o desactivar
export const PATCH = withUser(async (req, user) => {
  const body = await req.json();
  const addressId = id(body.id);
  if (body.is_default === true) await saveAddress(user.id, { id: addressId, is_default: true, active: true });
  else if (typeof body.active === 'boolean') await saveAddress(user.id, { id: addressId, active: body.active, ...(!body.active && { is_default: false }) });
  else throw new UserError('No hay cambios que guardar.');

  // Si no queda ninguna principal, toma su lugar la primera activa
  const [first] = await getAddresses(user.id);
  if (first?.active && !first.is_default) await saveAddress(user.id, { id: first.id, is_default: true });
  return { addresses: await getAddresses(user.id) };
});
