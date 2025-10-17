#!/usr/bin/env node
import { execSync } from 'node:child_process';

function run(cmd) {
  console.log(`> ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}

try {
  run('npx prisma db push');
} catch (e) {
  console.error('Migration failed', e);
  process.exit(1);
}
