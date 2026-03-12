import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { prisma } from '../../config/database';

const router = Router();

// GET /api/forums — List posts
router.get('/', async (req, res, next) => {
  try {
    const page = typeof req.query.page === 'string' ? req.query.page : '1';
    const limit = typeof req.query.limit === 'string' ? req.query.limit : '20';
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const where = category ? { category } : {};

    const [posts, total] = await Promise.all([
      prisma.forumPost.findMany({
        where,
        include: {
          author: { select: { id: true, fullName: true, avatarUrl: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (parseInt(page) - 1) * parseInt(limit),
        take: parseInt(limit),
      }),
      prisma.forumPost.count({ where }),
    ]);

    res.json({ status: 'success', data: posts, pagination: { page: parseInt(page), limit: parseInt(limit), total } });
  } catch (err) { next(err); }
});

// POST /api/forums — Create post
router.post('/', authenticate, async (req, res, next) => {
  try {
    const post = await prisma.forumPost.create({
      data: {
        authorId: req.userId!,
        title: req.body.title,
        content: req.body.content,
        imageUrl: req.body.imageUrl,
        category: req.body.category,
      },
    });
    res.status(201).json({ status: 'success', data: post });
  } catch (err) { next(err); }
});

// POST /api/forums/:id/like
router.post('/:id/like', authenticate, async (req, res, next) => {
  try {
    const post = await prisma.forumPost.update({
      where: { id: req.params.id },
      data: { likesCount: { increment: 1 } },
    });
    res.json({ status: 'success', data: post });
  } catch (err) { next(err); }
});

export default router;
