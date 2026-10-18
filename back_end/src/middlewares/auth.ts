import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';
import { hasAcceptedCurrentTerms } from '../lib/terms';

export type AuthUser = { id: string; name: string; email: string; role: 'ALUNO' | 'ADMIN' | 'SUPERADMIN'; termsAccepted: boolean };

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
      token?: string;
    }
  }
}

function extractToken(req: Request): string | undefined {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return undefined;
  return header.slice('Bearer '.length).trim() || undefined;
}

// Identifica o usuário pelo token, se houver. Não bloqueia visitantes.
export async function identifyUser(req: Request, _res: Response, next: NextFunction) {
  try {
    const token = extractToken(req);
    if (token) {
      const session = await prisma.session.findUnique({ where: { token }, include: { user: true } });
      if (session && session.isActive) {
        const { id, name, email, role } = session.user;
        req.user = { id, name, email, role, termsAccepted: hasAcceptedCurrentTerms(session.user) };
        req.token = token;
      }
    }
    next();
  } catch (error) {
    next(error);
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.user) {
    return res.status(401).json({ error: 'Faça login para continuar' });
  }
  next();
}

export function requireRole(...roles: AuthUser['role'][]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Faça login para continuar' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Acesso negado' });
    }
    next();
  };
}
