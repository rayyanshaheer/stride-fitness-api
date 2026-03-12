import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import {
  basicInfoSchema,
  fitnessGoalsSchema,
  bodyMetricsSchema,
  healthRestrictionsSchema,
  workoutPrefsSchema,
  nutritionSchema,
  trainerCodeSchema,
  chooseTrainerSchema,
} from './onboarding.schema';
import * as controller from './onboarding.controller';

const router = Router();

// All onboarding routes require auth + client role
router.use(authenticate, authorize('client'));

router.post('/basic-info', validate({ body: basicInfoSchema }), controller.basicInfo);
router.post('/fitness-goals', validate({ body: fitnessGoalsSchema }), controller.fitnessGoals);
router.post('/body-metrics', validate({ body: bodyMetricsSchema }), controller.bodyMetrics);
router.post('/health', validate({ body: healthRestrictionsSchema }), controller.healthRestrictions);
router.post('/workout-prefs', validate({ body: workoutPrefsSchema }), controller.workoutPrefs);
router.post('/nutrition', validate({ body: nutritionSchema }), controller.nutrition);
router.post('/trainer-code', validate({ body: trainerCodeSchema }), controller.trainerCode);
router.post('/matchmaking', controller.matchmaking);
router.get('/suggested-trainers', controller.suggestedTrainers);
router.post('/choose-trainer', validate({ body: chooseTrainerSchema }), controller.chooseTrainer);
router.get('/status', controller.status);

export default router;
