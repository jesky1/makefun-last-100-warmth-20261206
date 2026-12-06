import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// What You'd Do With Your Last $100: a single line, at most 280 characters, written to /output/entry.txt.
const LINE = "$40 on a hot meal and a warm coat, $30 on a bus ticket home, $30 to the friend who once fed me — last money should buy warmth, direction, and gratitude.";
const MAX = 280;

const chars = [...LINE].length;
if (
  chars < 1 || chars > MAX || LINE.includes('\n') || !LINE.trim()
) {
  throw new Error(`entry line fails the gate: ${chars}/${MAX} characters`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${chars}/${MAX} characters to ${join(outDir, 'entry.txt')}`);
