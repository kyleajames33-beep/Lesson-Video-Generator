# chem-y11-m1-v24 build notes (built on PROVISIONAL timing)

Builder: Claude build agent, 30 November 2026. Explainer id `Explainer-chem-y11-m1-v24`, export `config_y11c_m1v24` (17 scenes, about 463 s on the provisional word times; key notes 1,521 frames, floor 1,350 = 45 s in `config.ts`). Design: `docs/production/claude-pm/lessons/chem-y11-m1-v24.md` (Revision 3). No MP4, no stills.

**Built on PROVISIONAL timing.** `common.ts` imports `work/chem-prebuild/c-y11-m1-v24/lesson.json` with the comment `// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v24/measured/lesson.json when voiced` and `export const PROVISIONAL = true;`. Every change is keyed to a cue phrase.

**grade pending: stills lock held by voicing.** Not graded, no stills rendered, the lock was not touched (root instruction). Layout checked by reading coordinates against the 1920 x 1080 frame and the v22/v23 patterns, with text widths from the real font tables; lens contents worked out from lattice spacing and lens radius.

## Files
`src/explainer/lessons/chem-y11-m1-v24/`:
- `common.ts`: provisional lookups; plates with measured alpha boxes and the wire's end and loop points; the data table: Na 98 °C, Mg 650 °C; ion charges and electrons per atom (Na +/1, Mg 2+/2, Al 3+/3); the coins (about 92% Cu, 6% Al, 2% Ni); sterling silver (92.5% Ag, 7.5% Cu); metallic radii (Cu 128, Al 143, Ni 124, Ag 144 pm); the eight sketch attraction lines.
- `parts.tsx`: V23 parts re-exported (and through them V22's and earlier). New: `Sea` (electron-sea lattice: electrons lift off neutral atoms, drift with a voltage, flow with a sliding layer, follow a bend, larger or smaller alloy atoms with the rows pinching; a ringed cation's lines to the eight nearest electrons), `crossings` (electrons crossing the marked line, from the same run as the drawing), `Lens`, `Switch`, `MeltBars`, `Spark`, `Glow2`.
- `opening.tsx`: V23's handoff frozen on its last frame (`V23Frame`); V24 redraws the bent wire at V23's place and moves it into the circuit.
- `s1.tsx` (1 to 6), `s2.tsx` (7 to 11), `s3.tsx` (12 to 17), `scenes.tsx`, `assets.ts` (V22's battery, lamps and cleaved halite constants read-only; V23's assets for the frozen frame), `config.ts`.
- `src/explainer/registry.ts`: one import and one entry after `config_y11c_m1v23` (re-read immediately before; another agent had added v25 meanwhile, left untouched; LF kept).
- `work/tsc-scope/tsconfig.c11-m1-v24.json`: scoped typecheck clean (it also covers v22 and v23 through the imports). Config loads in node: 17 scenes, every cue resolves, 24 assets.

## Plates (all exist; uniform scale only)
`y11c-copper-wire-bent-v1`, `y11-coins-v1` (biology), `y11c-sample-aluminium-v1`, `y11c-sterling-silver-spoon-v1` (delivered, so no fallback), `y11c-pencil-graphite-v1`, `y11c-diamond-v1`, `y11c-quartz-crystal-v1`, and V22's `phys-y11-battery-holder-v1`, `phys-y11-filament-lamp-v1`, `y11c-filament-lamp-lit-v1`, `y11c-halite-cleaved-v1`. None missing.

## Simulations (numbers from the same run)
- Current switch (scene 4): "electrons through the wire" counts the drawn electrons crossing the dashed line (about one every 10 frames once the drift starts); "cations moved" stays 0; the lamp swaps from unlit to lit when the switch closes.
- Slide sliders (scene 5): the metal's top two rows slide one spacing with the sea flowing with them; the NaCl inset (V22's cross-section) reads its real like-charge pairs (0 → 7) and splits.
- Bend slider (scene 6): the lattice strip bends 0° → 120° while the electron count keeps climbing.
- Melting bars (scene 9) rise live to 98 °C and 650 °C with their readouts.

## Departures from the design (with reasons)
- Scene 5: the metal readout is "attraction lines (ringed cation)": the eight sketch lines to the nearest electrons, so it reads 8 before, during and after the slide. Revision 3 calls these lines a sketch, not a count, so the readout is labelled as lines, not as a physical number of attractions.
- Scene 1: the lens "opens over the wire" as a small lens on the loop at "electrons"; the full lens is scene 2's stage.
- Scene 2: "copper atoms" and "each gives up its outer electrons" tags at the left carry the first sentences; the definition is a three-line framed card under the wire.
- Scene 3: the covalent bond is two neutral grey atoms with a shared blue pair (generic, not a v23 model) so it reads at a glance; "(the pair sits between two atoms)" under it.
- Scene 4: the switch closes on "Connect a battery" (the lamp lights then); the drift starts on "electrons drift". The heat note is in ink, not grey (Revision 3).
- Scene 6: the lit lamp sits at the lower left beside the lens and pulses on "still conducts"; the answer chip is two lines at 40 px.
- Scene 7: the molecular column uses V23's water model (read-only) with its lone pairs; the ionic column V22's ion lattice.
- Scenes 8 and 9: the "Mg melts higher" answer is framed at the top right; each lens is labelled with its ion and electrons per atom (this carries the "2 per atom" tag).
- Scene 10: the slide stalls at 0.22 of a spacing with red stop marks beside the first aluminium atom.
- Scene 11: both slides replay once; the memory card is two-colour hand lettering, copper-brown "Metals slide," and red "salts split."
- Scene 15: a silver lattice with two smaller copper atoms (the rows pinch inward); the slide stalls.
- Scene 16 (final frame): the "crossed lightning chip" is a small yellow bolt struck in red beside "no current"; graphite also carries "graphite: conducts".

## Final frame (scene 16 `handoff`), for the chem-y11-m1-v25 builder
Exported read-only from `src/explainer/lessons/chem-y11-m1-v24/s3.tsx`: `SceneHandoff`, `HF24`, and `NEXT24` in `common.ts`. Heading "Metals: bend and still conduct"; navy chip at (96, 190), 40 px: "Next: why do diamond, graphite and silicon dioxide have different properties?"; pencil plate at (96, 520), 560 px wide, with blue dots drifting along its tip, "C" (52 px) and "graphite: conducts" under it; diamond plate centred x 980, top 380, 300 px tall, "C" under it and the "no current" chip (struck bolt) below; quartz plate centred x 1600, top 320, 430 px tall, "SiO₂" under it.

## Cue check
`python work/tsc-scope/cuecheck-c11.py src/explainer/lessons/chem-y11-m1-v24 work/chem-prebuild/c-y11-m1-v24/lesson.json`: missing 0; phrases of 2 to 4 words in spoken order. Re-run against the measured file when voiced.

## Frames root should inspect first (scene-local, provisional take)
- hook 60 (wire moving into the circuit), 420 (circuit, glow, salt inset splitting), 730 (heading, small lens).
- electron-sea 300 (electrons lifting off) and 900 (cations, sea wash, definition, tags).
- non-directional 600; conduction 500 and 850 (lens, switch, readouts, salt inset): the busiest frame.
- layers-slide 450 and 920 (both lenses, sliders, readouts, centre tags, framed line).
- answer 600 (bent strip inside the lens, readouts, answer chip, lamp).
- charge-carriers 880; bond-strength 600; alloys 800; memory-line 400.
- feedback-1 650; feedback-2 600; handoff 970; key-notes 400.

## Playback-speed checks for root
- The wire's move from V23's place into the circuit (frames 12 to 48) and the leads fading in.
- Electron wander and drift speeds (drift about 2 px per frame, labelled "drift"); the sea flowing with the sliding layer in scene 5.
- The bend in scene 6 (strip stays inside the lens at 120°).
- The alloy stall in scene 10 (the slide stops short; it should read as blocked, not slow).
- The handoff's three plates sliding in, one per cue.

## Grade fix pass, 1 Dec 2026 (4 grade failures)

No science findings for v24 in chem-build-review-2; δ convention unchanged.

Changes:
- Charge signs: `Sea` labels now have a 26 px floor (`Math.max(26, ...)`), and every small sea was enlarged so the floor fits inside its circles: hook lens (r 90, 3 x 3 at s 0.62), charge-carriers metal lens (r 170, 3 x 3 at s 0.78), feedback 2's sterling-silver lens (s 1.05, so "Cu" fits). The salt insets (v22's `Section`, whose `Ion` already floors signs at 26 px) were enlarged: hook inset s 0.6, sp 60 in a 560 x 305 frame; conduction inset s 0.55, sp 44, moved to the free bottom-left under the switch (it was crowding the "cations moved" readout and its label).
- Charge carriers: all three lenses r 170 (ionic lattice s 0.66, water model unit 125); the rows and tags below moved down to suit.
- Alloys (frame 9 was 77% bare): the lattice lens is on screen from the first frame, first as pure copper ("pure copper: identical cations"), cross-fading to the alloy with bigger Al atoms on "and nickel" ("alloy: some bigger atoms"); the dashed lines to the coins appear with the coins.
- Handoff (frame 14 was 83% bare): on "So in metals", a recap electron-sea lens ("metal: delocalised electrons", "bends and conducts") sits at the right and leaves as the diamond arrives. The final frame (v25's opening) is unchanged.

Stills checked: hook, conduction with the inset, charge carriers, alloys before and after "nickel", feedback 2, handoff early and late.

Final grade (1 run): `Result: PASS WITH WARNINGS (0 failures, 3 warnings)`, 30 Nov 2026 12:29 UTC. Warnings: electron-sea 52% and handoff 58% sparse (lens on screen), and attempt 2 at 73% (question scene, warn only: the sterling-silver spoon plate is long and thin; root may want a larger spoon or a lattice picture on the card).

## Polish pass, 30 Nov 2026 (3 warnings)

Chemistry, cues, exported names and the handoff's final frame unchanged.
- Attempt 2: the spoon larger (570 px wide) under the question at the right with its caption above; the given composition drawn as one bar by mass ("silver 92.5%", "copper 7.5%", "sterling silver, by mass", read from `STERLING`); countdown inside the card. Nothing answer-bearing (no lattice). Was 73% bare; now about 44%.
- Handoff: the transient recap lens enlarged (r 230 to 300, 6 x 6 sea) so the frame before the diamond is not 58% bare; it still leaves as the diamond arrives.
- Electron sea: the first step ("copper atoms / each gives up / its outer electrons") stays on screen instead of fading on "lattice".

Final grade (3 runs): `Result: PASS WITH WARNINGS (0 failures, 1 warning)`, 30 Nov 2026. Remaining: electron-sea frame 1304 at 52% (sampled 2 s before "cations in a regular lattice" writes at the right; the lens is on screen). Out of grade runs, so not changed further.
