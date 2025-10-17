import { Router } from 'express';
import multer from 'multer';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { putObject } from '../services/storage';
import { prisma } from '../utils/db';
import { runBasicVerification } from '../services/verification';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
const router = Router();

router.post('/upload-id', requireAuth, upload.single('file'), async (req: AuthRequest, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file' });
  const s3Key = await putObject(req.file.buffer, req.file.mimetype);
  await prisma.document.create({ data: { userId: req.user!.id, kind: 'id', s3Key } });
  await runBasicVerification(req.user!.id);
  res.json({ ok: true });
});

router.post('/upload-selfie', requireAuth, upload.single('file'), async (req: AuthRequest, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file' });
  const s3Key = await putObject(req.file.buffer, req.file.mimetype);
  await prisma.document.create({ data: { userId: req.user!.id, kind: 'selfie', s3Key } });
  await runBasicVerification(req.user!.id);
  res.json({ ok: true });
});

router.get('/status', requireAuth, async (req: AuthRequest, res) => {
  const v = await prisma.verification.findFirst({ where: { userId: req.user!.id } });
  res.json({ status: v?.status || 'pending', reason: v?.reason || null });
});

export default router;
