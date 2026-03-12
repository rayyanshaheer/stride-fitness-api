import { Request, Response, NextFunction } from 'express';

interface RateLimitStore {
  [key: string]: { count: number; resetTime: number };
}

const store: RateLimitStore = {};

/**
 * In-memory rate limiter. For production, use Redis-based solution.
 *
 * @param maxRequests Maximum requests per window
 * @param windowMs Window duration in milliseconds
 */
export function rateLimiter(maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip || 'unknown';
    const now = Date.now();

    if (!store[key] || now > store[key].resetTime) {
      store[key] = { count: 1, resetTime: now + windowMs };
      return next();
    }

    store[key].count++;

    if (store[key].count > maxRequests) {
      res.set('Retry-After', String(Math.ceil((store[key].resetTime - now) / 1000)));
      res.status(429).json({
        status: 'error',
        message: 'Too many requests. Please try again later.',
      });
      return;
    }

    next();
  };
}
