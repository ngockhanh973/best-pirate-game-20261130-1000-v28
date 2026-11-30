# Copperdusk — Chart of the Six Ports

A pirate game for the make.fun best-pirate-game bounty. Helm the *Copper Meridian*
through six ports at copper dusk: pick one cargo of three at Copperlaw Reach, watch
the heel climb, dump six crates overboard to level the guns, and strike the Crimson
Sloop with a flat gold arc. Four shots tell the voyage: sail, port, battle, tally.

## Play

- **W/S** heel down/up, **A** ease speed, **SPACE** fire, **C** dump cargo
- **1 / 2 / 3** pick cargo, **ENTER** buy / sail on, **D** sail on, **R** restart

Canon: gold 1,240 → 1,060 → 2,460 → 2,860. Heel 14° → 20° → 9°. Wind NW 14 → W 18 kt.
Hull 100% → 31%. Ports 2/6, kills 1, reload 4.1s. Ballast 44t/120t (37%) → 60t/120t (50%).

## Shots

`?shot=1` sail · `?shot=2` port · `?shot=3` battle · `?shot=4` tally.
`?shot=2&probe=cacao` drives the real key handler (1, then ENTER) and reports the
live state in `window.__probe`: cacao bought for 180g, heel 14° → 20°.

## Build

Node 22, standard library only. `node main.ts` writes the dossier to `/output`
(`MAKEFUN_OUTPUT_DIR` overrides). The game itself is plain static files under `game/`
and loads offline in a desktop browser; serve it locally (for example
`node --run` a static server or any file server) and open `game/index.html`.
