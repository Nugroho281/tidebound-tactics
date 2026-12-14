// Tidebound Tactics — make.fun entry program (Node 22, standard library only).
//
// The game is the static, offline page in game/index.html: turn-based tactics
// on the tilting deck of a sinking ship, where a tide clock floods one more
// column of deck every round or two and shoves everyone toward the bow.
// 6 unit classes, 5 deck maps, 30 active skills, 6 passives and 12 status
// effects (48 abilities/passives/effects), 3 enemy AI behaviours
// (Rusher / Kiter / Guardian), cover, high ground, exploding powder kegs,
// damage forecasts and miss chance. Mouse, touch tap and keyboard.
//
// This program hands the entry in: it copies game/ and screenshots/ beside
// this file into the output directory and writes dossier.json there with the
// vendored make.fun library, under the bounty's caps.
//   node main.ts                          (grader: writes /output)
//   MAKEFUN_OUTPUT_DIR=out node main.ts   (local check)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`Tidebound Tactics: dossier.json written (${dossier.length} bytes) to ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
