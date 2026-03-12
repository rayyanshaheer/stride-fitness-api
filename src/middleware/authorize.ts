import { Request, Response, NextFunction } from 'express';
import { ForbiddenError } from '../utils/errors';

/**
 * Role-based authorization middleware.
 * Use after `authenticate` middleware.
 *
 * @example
 * router.get('/coach/clients', authenticate, authorize('coach'), handler);
 * router.get('/profile', authenticate, authorize('client', 'coach'), handler);
 */
export function authorize(...roles: ('client' | 'coach')[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.userRole) {
      return next(new ForbiddenError('No role assigned'));
    }

    if (!roles.includes(req.userRole)) {
      return next(new ForbiddenError(`Role '${req.userRole}' is not authorized for this resource`));
    }

    next();
  };
}
