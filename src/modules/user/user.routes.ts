import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { updateProfileSchema } from './user.schema';
import * as userController from './user.controller';

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get('/me', userController.getMe);
router.put('/me', validate({ body: updateProfileSchema }), userController.updateMe);
router.put('/me/avatar', userController.updateAvatar);
router.delete('/me', userController.deleteMe);

export default router;
