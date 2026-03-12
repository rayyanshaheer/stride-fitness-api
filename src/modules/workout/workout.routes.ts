import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { prisma } from '../../config/database';
import { NotFoundError, ForbiddenError } from '../../utils/errors';

const router = Router();

router.use(authenticate);

// GET /api/workouts?date=YYYY-MM-DD — Get workouts for date
router.get('/', authorize('client'), async (req, res, next) => {
  try {
    const date = typeof req.query.date === 'string' ? req.query.date : undefined;
    const where: Record<string, unknown> = { clientId: req.userId };
    if (date) where.scheduledDate = new Date(date);

    const workouts = await prisma.workoutPlan.findMany({
      where,
      include: { exercises: { orderBy: { orderIndex: 'asc' } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ status: 'success', data: workouts });
  } catch (err) { next(err); }
});

// GET /api/workouts/:id — Get workout detail
router.get('/:id', async (req, res, next) => {
  try {
    const workout = await prisma.workoutPlan.findUnique({
      where: { id: req.params.id },
      include: {
        exercises: {
          orderBy: { orderIndex: 'asc' },
          include: {
            exerciseLogs: {
              where: { clientId: req.userId },
              take: 1,
            },
          },
        },
      },
    });
    if (!workout) throw new NotFoundError('Workout');
    if (workout.clientId !== req.userId && workout.coachId !== req.userId) {
      throw new ForbiddenError();
    }
    res.json({ status: 'success', data: workout });
  } catch (err) { next(err); }
});

// PUT /api/workouts/exercises/:id/status — Update exercise status
router.put('/exercises/:id/status', authorize('client'), async (req, res, next) => {
  try {
    const { status: exerciseStatus } = req.body as { status: string };
    const log = await prisma.exerciseLog.upsert({
      where: {
        exerciseId_clientId: {
          exerciseId: req.params.id as string,
          clientId: req.userId!,
        },
      },
      update: {
        status: exerciseStatus,
        completedAt: exerciseStatus === 'completed' ? new Date() : null,
      },
      create: {
        exerciseId: req.params.id as string,
        clientId: req.userId!,
        status: exerciseStatus,
        completedAt: exerciseStatus === 'completed' ? new Date() : null,
      },
    });
    res.json({ status: 'success', data: log });
  } catch (err) { next(err); }
});

// ── Coach workout management ──
// POST /api/coach/workouts — Create workout plan
router.post('/coach', authorize('coach'), async (req, res, next) => {
  try {
    const { clientId, name, description, scheduledDate, workoutType, exercises } = req.body as {
      clientId: string; name: string; description?: string; scheduledDate?: string; workoutType?: string;
      exercises?: { name: string; sets: number; reps: string; imageUrl?: string }[];
    };
    const workout = await prisma.workoutPlan.create({
      data: {
        coachId: req.userId!,
        clientId,
        name,
        description,
        scheduledDate: scheduledDate ? new Date(scheduledDate) : null,
        workoutType,
        exercises: {
          create: exercises?.map((ex, i) => ({
            name: ex.name,
            sets: ex.sets,
            reps: ex.reps,
            imageUrl: ex.imageUrl,
            orderIndex: i,
          })),
        },
      },
      include: { exercises: true },
    });
    res.status(201).json({ status: 'success', data: workout });
  } catch (err) { next(err); }
});

// DELETE /api/coach/workouts/:id
router.delete('/coach/:id', authorize('coach'), async (req, res, next) => {
  try {
    const workout = await prisma.workoutPlan.findUnique({ where: { id: req.params.id } });
    if (!workout) throw new NotFoundError('Workout');
    if (workout.coachId !== req.userId) throw new ForbiddenError();
    await prisma.workoutPlan.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (err) { next(err); }
});

export default router;
