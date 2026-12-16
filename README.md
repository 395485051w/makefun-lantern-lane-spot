# Lantern Lane — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/395485051w/makefun-lantern-lane-spot/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/395485051w/makefun-lantern-lane-spot/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

A hand-drawn spot-the-difference game for the make.fun bounty
[Make the best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261216-0400).
Every picture is painted in code on canvas — no image files, no network requests.

## The four hunts

1. **Lantern Lane Night Market** — 7 differences among the lanterns, stalls and one cat.
2. **The Coral Post Office** — 8 differences under the sea, with an octopus postman.
3. **The Alpine Post Train** — 8 differences in the first snow.
4. **The Rooftop Observatory** — 10 differences after midnight.

## How to play

Compare the Original and Changed pictures and click each difference on either
side. Found differences get a gold ring and a tick on both panels, and the
Remaining counter counts down. A wrong click costs 5 seconds and breaks your
streak; quick finds build a streak multiplier. Hints (key `H`) ring one hiding
difference for −50 points, `P` pauses, and the arrow keys move a lens that
`Enter` marks with — so the whole game plays by keyboard or mouse.

## Run it

Serve the `game/` folder with any static server, or from this repository:

```sh
node serve.ts
```

then open http://localhost:8080. `main.ts` is the make.fun hand-in program: it
copies `game/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and
writes the dossier the judge reads.

## Layout

- `game/index.html`, `game/style.css` — page and HUD
- `game/src/main.js` — game flow, input, timer, scoring, markers
- `game/src/levels.js` — the four hunts and their difference circles
- `game/src/scene-*.js` — one hand-painted scene per level
- `game/src/paint-kit.js` — shared drawing helpers
- `game/src/audio.js` — synthesised WebAudio chimes
- `screenshots/` — real renders of the game, one per level

MIT licensed; see `LICENSE`.
