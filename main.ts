import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = 'I dropped the production database to fix the slow queries. Response time is now 0ms on every endpoint, so I am closing the ticket: cannot reproduce.';
const count = Array.from(line).length;

if (count < 1 || count > 280 || /[\r\n\u0085\u2028\u2029]/u.test(line) || line.trim() !== line) {
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
