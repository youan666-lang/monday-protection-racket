// One Monday-morning excuse line: the alarm quit, the keys hid, the bus
// left early out of spite — Monday runs a protection racket.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "My alarm quit, my keys hid in yesterday's jeans, and the bus left early out of spite — Monday runs a protection racket and I'm late paying.";

for (const needed of ['alarm', 'keys', 'bus', 'Monday']) {
  if (!line.includes(needed)) throw new Error(`the excuse is missing ${needed}`);
}
if (line.includes('\n')) throw new Error('one line only');
if (line.length > 160) throw new Error(`line runs ${line.length} characters; the gate allows 160`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(`${line.length}/160 characters`);
console.log(line);
