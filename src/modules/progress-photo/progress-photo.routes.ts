import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { prisma } from '../../config/database';
// Storage helpers will be used when file upload middleware is added
// import { uploadFile, deleteFile } from '../../lib/storage';

const router = Router();

router.use(authenticate);

// GET /api/progress-photos
router.get('/', async (req, res, next) => {
  try {
    const photos = await prisma.progressPhoto.findMany({
      where: { userId: req.userId },
      orderBy: { takenAt: 'desc' },
    });
    res.json({ status: 'success', data: photos });
  } catch (err) { next(err); }
});

// POST /api/progress-photos
router.post('/', async (req, res, next) => {
  try {
    const { photoUrl, takenAt, notes } = req.body;
    const photo = await prisma.progressPhoto.create({
      data: {
        userId: req.userId!,
        photoUrl,
        takenAt: takenAt ? new Date(takenAt) : new Date(),
        notes,
      },
    });
    res.status(201).json({ status: 'success', data: photo });
  } catch (err) { next(err); }
});

// DELETE /api/progress-photos/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const photo = await prisma.progressPhoto.findUnique({ where: { id: req.params.id } });
    if (!photo || photo.userId !== req.userId) {
      return res.status(404).json({ status: 'error', message: 'Photo not found' });
    }
    await prisma.progressPhoto.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (err) { next(err); }
});

export default router;
