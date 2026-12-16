# Lantern Row: Twin Market Hunt

[![Competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![Rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Xcryptoid/best-spot-the-difference-game-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![Reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Xcryptoid/best-spot-the-difference-game-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game set in a glowing night market. Two near-identical
pictures sit side by side; hidden between them are sneaky changes — a missing
moon, a recolored lantern, a wandering cat, a sign with one wrong letter.
Click either picture to mark a difference. Find them all before the timer
runs out, but wrong clicks cost a life and five seconds.

## How to play

- **Mouse:** click a spot on either picture that differs from its twin.
- **H:** spend a hint (limited per level, −50 points).
- **P / Esc:** pause. **R:** restart level. **1 / 2 / 3:** jump to a level.
- **Enter / Space:** start, next level, or retry.

## Levels

1. **Lantern Row Market** — 9 differences among lantern strings, spice jars,
   noodle signs and one restless cat.
2. **Copper Kettle Workshop** — 10 differences among books, gears, bottles
   and a kettle that will not sit still.
3. **Festival of a Hundred Flags** — 12 differences under bunting and
   balloons, with the least time and fewest hints.

Found differences get a bold green ring and check badge on **both** panels,
with a pop animation, streak scoring, and a progress-dot counter showing how
many remain. Both panels are drawn procedurally on canvas from one shared
scene description; the twin panel applies a small set of deliberate
mutations, so every difference is real and exactly countable. No images, no
network, no external assets — sounds are generated with WebAudio oscillators.

## Run it

Serve the `game/` folder with any static HTTP server and open it in a desktop
browser, for example:

```sh
node serve.ts        # then open http://localhost:8080
```

To build the submission dossier (copies `game/` and `screenshots/` to the
output directory and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — the page; loads `game/src/main.js`
- `game/src/levels.js` — scene descriptions and the deliberate differences
- `game/src/draw-props.js` — procedural drawing of every market object
- `game/src/draw-scene.js` — panel backgrounds, found markers, hint pulse
- `game/src/hud.js` — title banner, counters, timer, lives, overlays
- `game/src/state.js` — rules: timer, lives, hints, score, win/lose
- `game/src/input.js` — mouse and keyboard
- `game/src/audio.js` — generated sound effects
- `game/src/shots.js` — deterministic screenshot staging (`?shot=cover` etc.)
- `main.ts` — dossier builder entry point (Node 22, standard library only)
- `vendor/makefun-game.ts` — make.fun game library, copied unchanged

MIT licensed; see `LICENSE`.
