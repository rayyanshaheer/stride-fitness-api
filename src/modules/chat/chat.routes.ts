import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { prisma } from '../../config/database';
import { NotFoundError, ForbiddenError } from '../../utils/errors';

const router = Router();

router.use(authenticate);

// GET /api/conversations
router.get('/', async (req, res, next) => {
  try {
    const conversations = await prisma.conversation.findMany({
      where: {
        OR: [{ clientId: req.userId }, { coachId: req.userId }],
      },
      include: {
        client: { select: { id: true, fullName: true, avatarUrl: true } },
        coach: { select: { id: true, fullName: true, avatarUrl: true } },
      },
      orderBy: { lastMessageAt: 'desc' },
    });
    res.json({ status: 'success', data: conversations });
  } catch (err) { next(err); }
});

// GET /api/conversations/:id/messages
router.get('/:id/messages', async (req, res, next) => {
  try {
    const conversation = await prisma.conversation.findUnique({
      where: { id: req.params.id },
    });
    if (!conversation) throw new NotFoundError('Conversation');
    if (conversation.clientId !== req.userId && conversation.coachId !== req.userId) {
      throw new ForbiddenError();
    }

    const { page = '1', limit = '50' } = req.query as Record<string, string>;
    const messages = await prisma.message.findMany({
      where: { conversationId: req.params.id },
      orderBy: { createdAt: 'desc' },
      skip: (parseInt(page) - 1) * parseInt(limit),
      take: parseInt(limit),
    });
    res.json({ status: 'success', data: messages });
  } catch (err) { next(err); }
});

// POST /api/conversations/:id/messages
router.post('/:id/messages', async (req, res, next) => {
  try {
    const conversation = await prisma.conversation.findUnique({
      where: { id: req.params.id },
    });
    if (!conversation) throw new NotFoundError('Conversation');
    if (conversation.clientId !== req.userId && conversation.coachId !== req.userId) {
      throw new ForbiddenError();
    }

    const message = await prisma.message.create({
      data: {
        conversationId: req.params.id,
        senderId: req.userId!,
        content: req.body.content,
        messageType: req.body.messageType || 'text',
      },
    });

    // Update conversation's last message timestamp
    await prisma.conversation.update({
      where: { id: req.params.id },
      data: { lastMessageAt: new Date() },
    });

    res.status(201).json({ status: 'success', data: message });
  } catch (err) { next(err); }
});

// PUT /api/conversations/:id/read
router.put('/:id/read', async (req, res, next) => {
  try {
    await prisma.message.updateMany({
      where: {
        conversationId: req.params.id,
        senderId: { not: req.userId },
        isRead: false,
      },
      data: { isRead: true },
    });
    res.json({ status: 'success', message: 'Messages marked as read' });
  } catch (err) { next(err); }
});

export default router;
