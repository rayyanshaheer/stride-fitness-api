import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { rateLimiter } from '../../middleware/rateLimiter';
import { registerProfileSchema } from './auth.schema';
import * as authController from './auth.controller';

const router = Router();

// POST /api/auth/register-profile — Create user + profile after Supabase signup
router.post(
  '/register-profile',
  rateLimiter(10, 60 * 1000), // 10 requests per minute
  validate({ body: registerProfileSchema }),
  authController.registerProfile,
);

// GET /api/auth/me — Get full user profile (requires valid JWT)
router.get('/me', authenticate, authController.getMe);

export default router;
