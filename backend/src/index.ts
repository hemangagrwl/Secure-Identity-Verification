import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth';
import verificationRoutes from './routes/verification';
import credentialRoutes from './routes/credentials';
import adminRoutes from './routes/admin';

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin: corsOrigin, credentials: true }));
app.use(helmet());
app.use(express.json({ limit: '5mb' }));

const limiter = rateLimit({ windowMs: 60_000, max: 120 });
app.use(limiter);

app.get('/health', (_req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

app.use('/api/auth', authRoutes);
app.use('/api/verification', verificationRoutes);
app.use('/api/credentials', credentialRoutes);
app.use('/api/admin', adminRoutes);

const port = Number(process.env.BACKEND_PORT || 4000);
app.listen(port, () => {
  console.log(`Backend listening on :${port}`);
});
