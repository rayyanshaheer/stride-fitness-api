import { Request, Response, NextFunction } from 'express';
import { z, ZodType } from 'zod/v4';
import { ValidationError } from '../utils/errors';

interface ValidationSchemas {
  body?: ZodType;
  query?: ZodType;
  params?: ZodType;
}

/**
 * Validates request body, query, and/or params against Zod schemas.
 *
 * @example
 * router.post('/users', validate({ body: createUserSchema }), handler);
 */
export function validate(schemas: ValidationSchemas) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (schemas.body) {
        req.body = schemas.body.parse(req.body);
      }
      if (schemas.query) {
        req.query = schemas.query.parse(req.query) as Record<string, string>;
      }
      if (schemas.params) {
        req.params = schemas.params.parse(req.params) as Record<string, string>;
      }
      next();
    } catch (err) {
      if (err instanceof z.ZodError) {
        const message = z
          .treeifyError(err)
          .toString();
        next(new ValidationError(message));
      } else {
        next(err);
      }
    }
  };
}
