import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { prisma } from '../../config/database';
import { NotFoundError } from '../../utils/errors';

const router = Router();

// GET /api/trainers — List trainers (public search)
router.get('/', async (req, res, next) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search : undefined;
    const page = typeof req.query.page === 'string' ? req.query.page : '1';
    const limit = typeof req.query.limit === 'string' ? req.query.limit : '10';
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = search
      ? {
          user: {
            OR: [
              { fullName: { contains: search, mode: 'insensitive' as const } },
              { city: { contains: search, mode: 'insensitive' as const } },
            ],
          },
        }
      : {};

    const [trainers, total] = await Promise.all([
      prisma.coachProfile.findMany({
        where,
        include: {
          user: {
            select: { id: true, fullName: true, avatarUrl: true, city: true, country: true },
          },
        },
        skip,
        take: parseInt(limit),
      }),
      prisma.coachProfile.count({ where }),
    ]);

    res.json({
      status: 'success',
      data: trainers,
      pagination: { page: parseInt(page), limit: parseInt(limit), total },
    });
  } catch (err) { next(err); }
});

// GET /api/trainers/:id — Trainer profile
router.get('/:id', async (req, res, next) => {
  try {
    const trainer = await prisma.coachProfile.findFirst({
      where: { userId: req.params.id },
      include: {
        user: {
          select: { id: true, fullName: true, avatarUrl: true, city: true, country: true },
        },
      },
    });
    if (!trainer) throw new NotFoundError('Trainer');
    res.json({ status: 'success', data: trainer });
  } catch (err) { next(err); }
});

// POST /api/trainers/:id/request — Request pricing
router.post('/:id/request', authenticate, authorize('client'), async (req, res, next) => {
  try {
    const trainer = await prisma.coachProfile.findFirst({
      where: { userId: req.params.id },
    });
    if (!trainer) throw new NotFoundError('Trainer');

    // Create or get conversation
    const conversation = await prisma.conversation.upsert({
      where: {
        clientId_coachId: { clientId: req.userId!, coachId: req.params.id },
      },
      update: {},
      create: { clientId: req.userId!, coachId: req.params.id },
    });

    // Send pricing request message
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        senderId: req.userId!,
        content: 'I would like to request pricing information.',
        messageType: 'pricing',
      },
    });

    res.json({ status: 'success', message: 'Pricing request sent' });
  } catch (err) { next(err); }
});

// ── Coach-specific routes ──
// GET /api/coach/clients
router.get('/coach/clients', authenticate, authorize('coach'), async (req, res, next) => {
  try {
    const clients = await prisma.clientProfile.findMany({
      where: { assignedTrainerId: req.userId },
      include: {
        user: {
          select: { id: true, fullName: true, avatarUrl: true, email: true },
        },
      },
    });
    res.json({ status: 'success', data: clients });
  } catch (err) { next(err); }
});

// GET /api/coach/trainer-code
router.get('/coach/trainer-code', authenticate, authorize('coach'), async (req, res, next) => {
  try {
    const profile = await prisma.coachProfile.findUnique({
      where: { userId: req.userId },
      select: { trainerCode: true },
    });
    res.json({ status: 'success', data: profile });
  } catch (err) { next(err); }
});

export default router;
