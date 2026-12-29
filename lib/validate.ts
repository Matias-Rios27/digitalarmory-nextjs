import { UserError } from './errors';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function texto(value: unknown, campo: string, max: number, obligatorio = true) {
  const limpio = typeof value === 'string' ? value.trim() : '';
  if (obligatorio && !limpio) throw new UserError(`Completa el campo ${campo}.`);
  if (limpio.length > max) throw new UserError(`El campo ${campo} admite hasta ${max} caracteres.`);
  return limpio;
}

export function id(value: unknown) {
  if (typeof value !== 'string' || !uuid.test(value)) throw new UserError('El identificador no es válido.');
  return value;
}

export function opcion<T extends string>(value: unknown, opciones: readonly T[], campo: string): T {
  if (!opciones.includes(value as T)) throw new UserError(`Elige una opción válida en ${campo}.`);
  return value as T;
}
