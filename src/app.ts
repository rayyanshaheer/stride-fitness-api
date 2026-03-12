import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';

// Route imports
import authRoutes from './modules/auth/auth.routes';
import userRoutes from './modules/user/user.routes';
import onboardingRoutes from './modules/onboarding/onboarding.routes';
import trainerRoutes from './modules/trainer/trainer.routes';
import workoutRoutes from './modules/workout/workout.routes';
import mealRoutes from './modules/meal/meal.routes';
import chatRoutes from './modules/chat/chat.routes';
import trackingRoutes from './modules/tracking/tracking.routes';
import progressPhotoRoutes from './modules/progress-photo/progress-photo.routes';
import paymentRoutes from './modules/payment/payment.routes';
import forumRoutes from './modules/forum/forum.routes';

const app = express();

// ── Global Middleware ──
app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

if (env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// ── Health Check ──
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── API Routes ──
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/onboarding', onboardingRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/meal-plans', mealRoutes);
app.use('/api/conversations', chatRoutes);
app.use('/api/tracking', trackingRoutes);
app.use('/api/progress-photos', progressPhotoRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/forums', forumRoutes);

// ── 404 Handler ──
app.use((_req, res) => {
  res.status(404).json({ status: 'error', message: 'Route not found' });
});

// ── Global Error Handler ──
app.use(errorHandler);

export default app;
