import { prisma } from '../utils/db';

export async function runBasicVerification(userId: string): Promise<void> {
  // Placeholder: in real world, run OCR + face match + liveness here.
  const docs = await prisma.document.findMany({ where: { userId } });
  const hasId = docs.some(d => d.kind === 'id');
  const hasSelfie = docs.some(d => d.kind === 'selfie');
  const status = hasId && hasSelfie ? 'verified' : 'pending';
  await prisma.verification.upsert({
    where: { userId },
    create: { userId, status },
    update: { status },
  });
}
