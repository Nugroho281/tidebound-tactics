# ⚓ Tidebound Tactics 🌊 — 6 Classes · 5 Maps · 48 Abilities, Passives & Effects

[![make.fun](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/Nugroho281/tidebound-tactics/rank.svg)](https://make.fun/best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/Nugroho281/tidebound-tactics/reward.svg)](https://make.fun/best-turn-based-tactics-game-20261213-1600)

**Turn-based tactics on the tilting deck of a sinking ship.** The board is not
safe ground: a **tide clock** floods one more column of deck from the stern
every round or two, dealing damage and shoving everyone toward the bow.
Hold your position and drown — or advance into the enemy. Nets, boarding
hooks, harpoon reels and riptides exist for one reason: feeding boarders to
the floodwater you just escaped.

![Mid-battle: move range, attack range, turn order and the rising flood](screenshots/1-cover.png)

## The numbers (all real, all in the code)

- **6 unit classes** — Captain ⚓, Harpooner 🎯, Lantern Medic 🏮,
  Powder Monkey 🧨, Net Fisher 🕸, Tide Caller 🌊 — each with its own stats,
  passive and 5-skill kit
- **5 deck maps** — The Listing Deck, Powder Hold, The Rigging,
  Bilge & Brine, The Bow Last Stand — a sinking campaign where the tide
  rises faster every chapter
- **48 abilities, passives & effects** — 30 active skills + 6 class passives
  + 12 status effects (burn, poison, soak, mark, shield, haste, root, stun…)
  that all really tick and modify stats
- **3 enemy AI behaviours** — Rusher charges the nearest sailor, Kiter keeps
  its distance and picks off the weakest, Guardian heals and holds the flock
- Terrain that matters: crate/rigging **cover** (−20% to be hit), **high
  platforms** (+1 range and damage), **powder kegs** that explode and shove,
  masts, bilge water, and the flood itself
- Damage **forecast** with hit chance and LETHAL warning, miss feedback,
  turn-order bar, cooldowns, AoE, pushes/pulls, cleanses, shields

## How to play

Open `game/index.html` in any browser (static, offline, no libraries).

1. **Click / tap** a sailor (gold ring) — blue tiles are movement range,
   red tiles are attack range, red-outlined foes can be struck right now.
2. Click a blue tile to move, click a foe to attack, or pick one of
   **5 skills** (buttons or keys `1`–`5`) and click a target.
3. **End Turn** (`E`) hands over to the enemy AI; then the tide rises.
4. Rout every boarder before the flood takes the deck. Win to sail to the
   next, wetter chapter.

Keyboard: arrow keys move the cursor, `Enter` confirms, `Tab` cycles
sailors, `1`–`5` skills, `E` end turn, `Esc` cancels a skill.
Touch: tap everything — the whole game is pointer-driven.

## Build / hand-in

```sh
node main.ts                          # writes /output (grader)
MAKEFUN_OUTPUT_DIR=out node main.ts   # local check: out/dossier.json
```

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` via the
vendored `vendor/makefun-game.ts` `buildDossier`.

## License

MIT — see [LICENSE](LICENSE).
