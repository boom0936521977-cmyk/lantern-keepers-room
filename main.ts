// The Lantern Keeper's Room — an original one-room escape game.
// Three locks on one door (padlock, keypad, missing handle); every clue
// is hidden in plain sight: a stopped clock, a counting painting, a
// plant pot, a vent grille and a dial safe. Plain static files under
// game/ (a single index.html, canvas-drawn, synthesised sound), played
// offline with mouse and keyboard. This program preflights the entry,
// copies game/ and screenshots/ to the output directory, and writes
// the dossier with the vendored library below.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));

/* Lantern Keeper preflight, original to this entry: fail loudly, before
   copying anything, if a promised deliverable is missing, a screenshot
   is oversized, the game reaches for the network, or a link in the
   puzzle chain has gone missing from the page. */
function preflightLantern(): string[] {
  const problems: string[] = [];
  const required = ['game/index.html', 'vendor/makefun-game.ts', 'LICENSE'];
  for (const rel of required) {
    if (!existsSync(join(here, rel))) problems.push('missing ' + rel);
  }
  if (problems.length) return problems;
  const html = readFileSync(join(here, 'game/index.html'), 'utf8');
  for (const needle of ['https://', 'http://', 'fetch(', 'XMLHttpRequest', 'WebSocket']) {
    if (html.includes(needle)) {
      problems.push('game/index.html must stay offline, found ' + needle);
    }
  }
  /* The chain, end to end: pot key, drawer, vent, padlock; clock code;
     painting counts; safe handle; three locks on the door. */
  const chain = [
    'smallkey', 'screwdriver', 'ironkey', 'handle',
    '0415', '7-3-9', 'Morning Count', 'locksOpen',
  ];
  for (const clue of chain) {
    if (!html.includes(clue)) problems.push('puzzle chain broken, missing ' + clue);
  }
  const shots = readdirSync(join(here, 'screenshots'))
    .filter((n) => /\.(jpe?g|png)$/i.test(n));
  if (shots.length < 3 || shots.length > 4) {
    problems.push('need 3-4 screenshots, found ' + shots.length);
  }
  for (const name of shots) {
    const bytes = statSync(join(here, 'screenshots', name)).size;
    if (bytes > 262144) {
      problems.push('screenshot ' + name + ' is ' + bytes + ' bytes (max 262144)');
    }
  }
  return problems;
}
const lanternProblems = preflightLantern();
if (lanternProblems.length) {
  console.error('preflight failed:\n' + lanternProblems.map((p) => ' - ' + p).join('\n'));
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

/* The scorer's caps: text budget for the dossier, at most 4 screenshots
   of 256 KiB, and sane limits on the game tree. */
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}
