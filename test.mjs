import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('writes the exact one-line entry within the 280-character gate', () => {
  const dir = mkdtempSync(join(tmpdir(), 'entry-'));
  execFileSync('node', ['main.ts'], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir } });
  const text = readFileSync(join(dir, 'entry.txt'), 'utf8');
  assert.equal(text, "$40 on a hot meal and a warm coat, $30 on a bus ticket home, $30 to the friend who once fed me — last money should buy warmth, direction, and gratitude.\n");
  assert.ok([...text.trim()].length <= 280);
  assert.equal(text.trim().includes('\n'), false);
});
