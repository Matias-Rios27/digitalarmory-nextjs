import jwt from 'jsonwebtoken';

// Sin clave no hay sesiones: nunca se usa una escrita en el codigo
function getSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('Falta JWT_SECRET para usar las sesiones');
  return secret;
}

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
  role?: string;
  iat?: number;
}

/**
 * Signs a JWT token with the given payload.
 */
export function signToken(payload: TokenPayload, expiresIn: string = '7d'): string {
  return jwt.sign(payload, getSecret(), { expiresIn } as jwt.SignOptions);
}

/**
 * Verifies a JWT token and returns the decoded payload.
 */
export function verifyToken(token: string): TokenPayload | null {
  const secret = getSecret();
  try {
    const decoded = jwt.verify(token, secret);
    return decoded as TokenPayload;
  } catch {
    return null;
  }
}
