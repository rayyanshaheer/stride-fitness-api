import { Request, Response, NextFunction } from 'express';
import { supabaseAdmin } from '../config/supabase';
import { UnauthorizedError } from '../utils/errors';
import { prisma } from '../config/database';

// Extend Express Request to include user info
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      userId?: string;
      userRole?: 'client' | 'coach';
      userEmail?: string;
    }
  }
}

/**
 * Verifies the Supabase JWT from the Authorization header
 * and attaches user info to the request.
 */
export async function authenticate(req: Request, _res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedError('Missing or invalid Authorization header');
    }

    const token = authHeader.substring(7);

    const {
      data: { user },
      error,
    } = await supabaseAdmin.auth.getUser(token);

    if (error || !user) {
      throw new UnauthorizedError('Invalid or expired token');
    }

    // Lookup user in our DB
    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { id: true, role: true, email: true },
    });

    if (!dbUser) {
      throw new UnauthorizedError('User profile not found. Complete registration first.');
    }

    req.userId = dbUser.id;
    req.userRole = dbUser.role as 'client' | 'coach';
    req.userEmail = dbUser.email;

    next();
  } catch (err) {
    next(err);
  }
}
