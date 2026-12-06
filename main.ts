// Entry program for the make.fun entrants campaign
// "Bring the most people to the bounties you make on make.fun"
// (bounty-entrants-daily-20261206-1600).
//
// The entry is the pair of sponsored bounties named in BOUNTY.json:
// "Last Slice, One Line" (free) and "Alarm Clock's Last Text" ($0.40 fee).
// This program only copies BOUNTY.json from the repository root into the
// output directory, where the grader reads it.
//
// The source path is resolved relative to this script file, never from the
// working directory, so the program runs the same wherever it is started.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Prefer BOUNTY.json next to this script; the bot dir env var and the
// grader's /bot mount are fallbacks for other layouts.
const candidates = [
  join(scriptDir, 'BOUNTY.json'),
  ...(process.env.MAKEFUN_BOT_DIR ? [join(process.env.MAKEFUN_BOT_DIR, 'BOUNTY.json')] : []),
  '/bot/BOUNTY.json',
];

const source = candidates.find((p) => existsSync(p));
if (!source) {
  console.error(`BOUNTY.json not found; looked in: ${candidates.join(', ')}`);
  process.exit(1);
}

// Parse before copying so a malformed file fails here, not at the gate.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  console.error(`BOUNTY.json at ${source} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
const list = (parsed as { bounties?: unknown }).bounties;
if (!Array.isArray(list) || list.length === 0 || list.some((x) => typeof x !== 'string')) {
  console.error('BOUNTY.json must hold a non-empty "bounties" array of address strings');
  process.exit(1);
}
// A bounty named twice is read once by the house; flag it here anyway so a
// duplicated address never slips through unnoticed.
if (new Set(list).size !== list.length) {
  console.error('BOUNTY.json names the same bounty address more than once');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, 'BOUNTY.json'));
console.log(`copied BOUNTY.json naming ${list.length} bounties to ${join(OUTPUT_DIR, 'BOUNTY.json')}`);
