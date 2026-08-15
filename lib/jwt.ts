import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'digitalarmory_super_secret_jwt_key_2026_gamer_app';

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
  role?: string;
}

/**
 * Signs a JWT token with the given payload.
 */
export function signToken(payload: TokenPayload, expiresIn: string = '7d'): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn } as jwt.SignOptions);
}

/**
 * Verifies a JWT token and returns the decoded payload.
 */
export function verifyToken(token: string): TokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded as TokenPayload;
  } catch {
    return null;
  }
}
