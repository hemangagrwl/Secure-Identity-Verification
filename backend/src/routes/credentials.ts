import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { requireAuth, AuthRequest } from '../middleware/auth';
import dayjs from 'dayjs';

const router = Router();

router.post('/issue', requireAuth, async (req: AuthRequest, res) => {
  const now = dayjs();
  const payload = {
    sub: req.user!.id,
    status: 'Verified',
    iss: 'sdv.local',
    iat: now.unix(),
    exp: now.add(180, 'day').unix(),
  };
  const vcJwt = jwt.sign(payload, process.env.JWT_SECRET || '', { algorithm: 'HS256' });
  res.json({ vcJwt });
});

router.post('/verify', async (req, res) => {
  const { vcJwt } = req.body as { vcJwt?: string };
  if (!vcJwt) return res.status(400).json({ error: 'Missing vcJwt' });
  try {
    const decoded = jwt.verify(vcJwt, process.env.JWT_SECRET || '');
    res.json({ valid: true, payload: decoded });
  } catch (e: any) {
    res.status(400).json({ valid: false, error: e.message });
  }
});

export default router;
