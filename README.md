# The Lantern Keeper's Room

[![make.fun competition](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=lantern-keepers-room)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/boom0936521977-cmyk/lantern-keepers-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=lantern-keepers-room)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/boom0936521977-cmyk/lantern-keepers-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=lantern-keepers-room)

A complete, original escape-room game that plays offline in a desktop
browser from its own static files. You woke in the lantern keeper's
room: one room in a single frame, a door locked three ways — a
padlock, a keypad, and no handle at all — and every clue hidden in
plain sight.

## The escape

- **Three locks, one door** — the padlock wants an iron key, the
  keypad wants four digits, and the handle socket wants the handle
  somebody deliberately took away. The HUD tracks all three.
- **Clues in plain sight** — the wall clock stopped at a meaningful
  minute, and the keeper's painting *“Morning Count”* counts gulls,
  boats and stars for anyone patient enough to count them back.
- **A real puzzle chain** — plant pot → small key → desk drawer →
  screwdriver and the keeper's note → vent grille → iron key; the
  note and clock give the keypad code; the painting opens the dial
  safe, and the safe holds the missing handle.
- **Inventory, hints, timer** — everything you find goes into the
  inventory bar; a nine-step hint ladder (H) nudges without spoiling;
  the escape is timed and rated with stars.
- **A living room** — moonlit window with a sweeping lighthouse beam,
  flickering oil lamp, dust motes, and Miso the cat asleep on the rug.
  All art is drawn in code on canvas; all sound is synthesised.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```
node serve.ts   # then open http://localhost:8080
```

Mouse to search and click; keyboard for the keypad (digits + Enter),
the safe dial (arrow keys + Enter), H for a hint, M to mute, R to
restart. No network requests, no build step, no dependencies.

## Layout

- `game/index.html` — the whole game (canvas rendering, puzzle logic,
  synthesised audio, screenshot presets via `?shot=room|title|keypad|win`)
- `main.ts` — preflight checks, then copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json`
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged
- `screenshots/` — four real headless-Chromium renders, 1280×720 JPEG
