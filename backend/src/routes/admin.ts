import { Router } from 'express';
import { requireAuth, requireAdmin, AuthRequest } from '../middleware/auth';
import { prisma } from '../utils/db';

const router = Router();

router.get('/pending', requireAuth, requireAdmin, async (_req, res) => {
  const items = await prisma.verification.findMany({
    where: { status: 'pending' },
    include: { user: true },
  });
  res.json({
    items: items.map(i => ({ id: i.id, userId: i.userId, userEmail: i.user.email })),
  });
});

router.post('/approve/:id', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
  const { id } = req.params;
  await prisma.verification.update({ where: { id }, data: { status: 'verified', reason: null } });
  res.json({ ok: true });
});

router.post('/reject/:id', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
  const { id } = req.params;
  const { reason } = req.body as { reason?: string };
  await prisma.verification.update({ where: { id }, data: { status: 'rejected', reason: reason || 'Rejected by admin' } });
  res.json({ ok: true });
});

export default router;
