// One Emoji, One Dream Vacation — a program/v1 entry.
// Node 22, standard library only. The program writes one text to
// /output/entry.txt (the gate: UTF-8 text of 1 to 8 characters,
// not only white space).
//
// The entry (1 characters):
//   🏝
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "🏝";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate counts UTF-8 text, and the brief asks for exactly one emoji:
// a single Unicode code point, no whitespace, 1-8 UTF-8 bytes.
const bytes = new TextEncoder().encode(LINE).length;
const codePoints = [...LINE].length;
if (codePoints !== 1 || bytes > 8 || LINE.trim().length === 0 || /\s/.test(LINE)) {
  throw new Error(`entry must be exactly one emoji (1 code point, 1-8 UTF-8 bytes), got ${codePoints} code points / ${bytes} bytes`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
