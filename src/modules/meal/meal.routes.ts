import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { prisma } from '../../config/database';
import { NotFoundError, ForbiddenError } from '../../utils/errors';

const router = Router();

router.use(authenticate);

// GET /api/meal-plans?date=YYYY-MM-DD
router.get('/', authorize('client'), async (req, res, next) => {
  try {
    const date = typeof req.query.date === 'string' ? req.query.date : undefined;
    const where: Record<string, unknown> = { clientId: req.userId };
    if (date) where.scheduledDate = new Date(date);

    const mealPlans = await prisma.mealPlan.findMany({
      where,
      include: { meals: { orderBy: { orderIndex: 'asc' } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ status: 'success', data: mealPlans });
  } catch (err) { next(err); }
});

// GET /api/meal-plans/:id
router.get('/:id', async (req, res, next) => {
  try {
    const mealPlan = await prisma.mealPlan.findUnique({
      where: { id: req.params.id },
      include: { meals: { orderBy: { orderIndex: 'asc' } } },
    });
    if (!mealPlan) throw new NotFoundError('Meal plan');
    if (mealPlan.clientId !== req.userId && mealPlan.coachId !== req.userId) {
      throw new ForbiddenError();
    }
    res.json({ status: 'success', data: mealPlan });
  } catch (err) { next(err); }
});

// PUT /api/meal-plans/meals/:id/complete
router.put('/meals/:id/complete', authorize('client'), async (req, res, next) => {
  try {
    const meal = await prisma.meal.update({
      where: { id: req.params.id },
      data: { isCompleted: true },
    });
    res.json({ status: 'success', data: meal });
  } catch (err) { next(err); }
});

// POST /api/coach/meal-plans — Coach creates meal plan
router.post('/coach', authorize('coach'), async (req, res, next) => {
  try {
    const { clientId, scheduledDate, meals } = req.body as {
      clientId: string; scheduledDate?: string;
      meals?: { name: string; description?: string; mealNumber: number; timeFrom?: string; timeTo?: string }[];
    };
    const mealPlan = await prisma.mealPlan.create({
      data: {
        coachId: req.userId!,
        clientId,
        scheduledDate: scheduledDate ? new Date(scheduledDate) : null,
        meals: {
          create: meals?.map((m, i) => ({
            mealNumber: m.mealNumber,
            name: m.name,
            description: m.description,
            timeFrom: m.timeFrom,
            timeTo: m.timeTo,
            orderIndex: i,
          })),
        },
      },
      include: { meals: true },
    });
    res.status(201).json({ status: 'success', data: mealPlan });
  } catch (err) { next(err); }
});

// DELETE /api/coach/meal-plans/:id
router.delete('/coach/:id', authorize('coach'), async (req, res, next) => {
  try {
    const mealPlan = await prisma.mealPlan.findUnique({ where: { id: req.params.id } });
    if (!mealPlan) throw new NotFoundError('Meal plan');
    if (mealPlan.coachId !== req.userId) throw new ForbiddenError();
    await prisma.mealPlan.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (err) { next(err); }
});

export default router;
