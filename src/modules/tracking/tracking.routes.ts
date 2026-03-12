import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { prisma } from '../../config/database';

const router = Router();

router.use(authenticate);

// GET /api/tracking/daily?date=YYYY-MM-DD
router.get('/daily', async (req, res, next) => {
  try {
    const { date } = req.query as { date?: string };
    const logDate = date ? new Date(date) : new Date();
    const log = await prisma.dailyLog.findUnique({
      where: {
        userId_logDate: {
          userId: req.userId!,
          logDate,
        },
      },
    });
    res.json({ status: 'success', data: log });
  } catch (err) { next(err); }
});

// POST /api/tracking/daily — Create/update daily log
router.post('/daily', async (req, res, next) => {
  try {
    const { logDate, steps, caloriesConsumed, waterIntakeOz, wellnessLevel, weight, bodyFat } =
      req.body;
    const date = logDate ? new Date(logDate) : new Date();

    const log = await prisma.dailyLog.upsert({
      where: {
        userId_logDate: { userId: req.userId!, logDate: date },
      },
      update: {
        steps,
        caloriesConsumed,
        waterIntakeOz,
        wellnessLevel,
        weight,
        bodyFat,
      },
      create: {
        userId: req.userId!,
        logDate: date,
        steps,
        caloriesConsumed,
        waterIntakeOz,
        wellnessLevel,
        weight,
        bodyFat,
      },
    });
    res.json({ status: 'success', data: log });
  } catch (err) { next(err); }
});

// GET /api/tracking/streaks
router.get('/streaks', async (req, res, next) => {
  try {
    const streaks = await prisma.streak.findMany({
      where: { userId: req.userId },
      orderBy: { weekStart: 'desc' },
      take: 4,
    });
    res.json({ status: 'success', data: streaks });
  } catch (err) { next(err); }
});

// GET /api/tracking/weight-history
router.get('/weight-history', async (req, res, next) => {
  try {
    const logs = await prisma.dailyLog.findMany({
      where: { userId: req.userId, weight: { not: null } },
      select: { logDate: true, weight: true },
      orderBy: { logDate: 'asc' },
    });
    res.json({ status: 'success', data: logs });
  } catch (err) { next(err); }
});

// POST /api/tracking/wellness
router.post('/wellness', async (req, res, next) => {
  try {
    const date = new Date();
    const log = await prisma.dailyLog.upsert({
      where: {
        userId_logDate: { userId: req.userId!, logDate: date },
      },
      update: { wellnessLevel: req.body.wellnessLevel },
      create: {
        userId: req.userId!,
        logDate: date,
        wellnessLevel: req.body.wellnessLevel,
      },
    });
    res.json({ status: 'success', data: log });
  } catch (err) { next(err); }
});

export default router;
