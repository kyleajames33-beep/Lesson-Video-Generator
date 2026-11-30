# chem-y11-m1-v19 build notes (ion charges and ionic formulae)

Builder: Claude build agent, 30 November 2026. Explainer id `Explainer-chem-y11-m1-v19`, export `config_y11c_m1v19` (19 scenes, 15,727 frames, about 524 s; key notes 1,521 frames = 50.7 s). Design: `docs/production/claude-pm/lessons/chem-y11-m1-v19.md` (Revision 3). No MP4 built. Not committed.

**Built on PROVISIONAL timing.** `common.ts` imports `work/chem-prebuild/c-y11-m1-v19/lesson.json` with `export const PROVISIONAL = true;` and the comment `// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v19/measured/lesson.json when voiced`. Every on-screen change is keyed to a cue phrase (`cuesOf()`).

**Grade pending: stills lock held by voicing.** Per root (30 Nov), no stills, sheet or grade run were made while Codex voicing holds the lock. Root to run `timeout 1500 bash work/tsc-scope/withlock.sh npm run -s grade:explainer -- Explainer-chem-y11-m1-v19 --no-lock`, then the dense 3 s sweep.

## Files
`src/explainer/lessons/chem-y11-m1-v19/`:
- `common.ts`: provisional lookups, plates with alpha boxes measured here (alpha > 8): `y11c-watch-glass-salt-v1` [145, 225, 1515, 728], `y11c-rusty-nail-v1` [249, 316, 1420, 662], `y11c-sample-magnesium-ribbon-v1` [127, 384, 1122, 935], `y11c-copper-oxide-black-v1` [136, 276, 1419, 748], `y11c-copper-oxide-red-v1` [136, 278, 1419, 747]. Data table: every ion (charge, polyatomic flag, name), group charges, the mini periodic outline, `ratio()` (smallest neutral counts) and `formula()` (brackets for a polyatomic ion with count > 1). All 15 formulae in "Numbers to verify" are generated and checked neutral at load (throws if not).
- `parts.tsx`: V18 parts re-exported read-only. New: `Fm`/`fseg` (formula with amber "how many" subscripts, ink inside brackets, teal charges), `Atom2` (shell atom with fixed electron slots; an electron leaves or arrives without the others moving), `IonCard` (cation warm red edge, anion cool blue edge, polyatomic violet), `Counter` (the ion counter: level bar with two pans, cards dropping in, live "total +", "total −", "sum" readouts, sum green at 0 with a tick, the bar tilting toward the larger charge, "cations × n" and "anions × n" steppers), `GroupTable` (groups 1, 2, 13 to 18, periods 2 to 4, transition-block gap), `Tile` (polyatomic tile with a small atom sketch).
- `s1.tsx` (scenes 1 to 7), `s2.tsx` (8 to 13), `s3.tsx` (14 to 19), `scenes.tsx`, `assets.ts`, `config.ts`.
- Registry: import and entry added after `config_y11c_m1v18` (one scripted edit, re-read first).
- Typecheck: `work/tsc-scope/tsconfig.c11-m1-v19.json`: no errors in this lesson's files (the scoped run also reports seven pre-existing unused-name errors (noUnusedLocals) in kit.tsx, chem-m8-c03a, chem-m8-c04, chem-y11-m1-v01 and v17, imported read-only). The config loads in node (every cue resolves).

## Plates
All design plates exist: salt on a watch glass (1, 4), rusty nail (1, 8, 9), magnesium ribbon (attempt 1, feedback 1), black and red copper oxides (attempt 2, feedback 2). Uniform scale only. None missing.

## Simulation: the ion counter
Readouts, tilt and card counts are computed from each state's ions and counts (no posed values). Scene 4: Na⁺ then Cl⁻ (levels), then Mg²⁺ with one, then two Cl⁻. Scene 5 searches live: 1 : 1 (sum +1), 1 : 2 (−1), 2 : 2 (+2), 2 : 3 (0, level, green). Scene 9: 2 Fe³⁺ : 3 O²⁻ levels; the cation flips to Fe²⁺ (sum −2, tips), then falls to 1 : 1 (FeO). Scene 10 runs backwards: the cation reads "Fe?" with "total + ?" until the anions are in, then resolves to +3 (and +2 for FeCl₂). Scene 12: Ca²⁺ with two nitrate tiles.

## Opening and final frames
- Opening: V18's exported `SceneHandoff` frozen on its last frame (read-only import) until "Put them together", then it cross-fades to the salt board ("Na⁺ + Cl⁻ → NaCl", "+1 − 1 = 0", the salt plate, amber "1 : 1"). V18's heading is redrawn until then; the V19 heading writes on "charges on the".
- Final frame (scene 18 `handoff`), exported for v20: `SceneHandoff` and `CARDS18` ({y 420, w 380, h 230, xs [96, 540, 984, 1428]}). Heading "Ion charges: how they decide a formula" (solid); navy chip "Next: how do we name an inorganic compound from its formula?" (x 96, y 188, 40 px); four cards "FeCl₃", "Cu₂O", "Ca(NO₃)₂", "CO₂" (72 px) with "name?" (44 px) under each; teal tags above the first three ("Fe³⁺", "Cu⁺", "Ca²⁺ with NO₃⁻") and "no ions?" above CO₂; amber "( III ) ?" with a pen arrow above FeCl₃; hand line "formula → name: what does each part tell you?" at y 860.

## Departures from the design (with reasons)
- Scene 1: the nucleus is not faded separately; the whole V18 frame cross-fades on "Put them together" (the frozen frame cannot be split). The salt plate sits under the equation at 230 px tall (its 2.7 : 1 shape makes 360 px wide too small to read).
- Scene 2: neon is drawn solid (solid-ink rule), between sodium and oxygen.
- Scene 3: the group strip is a mini outline (periods 2 to 4) with the transition block as a labelled gap; the strip does not shrink to the top right (scene 4 needs the full width for the counter).
- Scene 4: the counter starts empty with "?" readouts (nothing to total yet); the salt plate is a small thumbnail beside "no overall charge".
- Scene 8: the counter scene for CaCl₂ and the group outline are two stages in one scene (stage change on "back to rust"); the rusty nail sits as a thumbnail above the transition block.
- Scene 9: the "2 : 3, why?" hook chip is not re-ticked (it is not on this board); the closing chip is one line.
- Scene 11: the sulfate example tile is on the board from the first frame (fill rule); the six tiles write in on cue.
- Scene 13: the three steps are hand-written lines; the crossed examples are solid ink, struck in red.
- Scene 18: the "( III )" tag is solid amber, not faint; a hand line under the cards fills the lower board.
- Key notes: the memory card sits under the notes (full width) with an Al³⁺ O²⁻ → Al₂O₃ example at the right.
- Series pattern kept (Card, QTag, PauseHoldR, Givens, Chip, Framed), as V17 and V21.

## Cue check
All cue phrases resolve at module load. Spoken letter formulae are cued as words ("m g c l two", "f e two o three", "In f e c l three", "close bracket three"). Repeated phrases chosen to be unique: scene 3 "and plus three", "and minus one"; scene 6 "cross them over" vs "Cross over, cancel" (the memory line); scene 11 "charge of minus one" vs "plus one". Countdowns: 3 s ring full from "Have a think"; 10 s rings full from "Pause here".

## Checks made without stills
The server-side render harness (`work/tsc-scope/c18/ssr/`) rendered every scene at 11 points (209 frames): no runtime errors. The text-box lint (real font widths, plate boxes) found and I fixed: the rust closing chips over the counter's stepper label, and the copper-oxide plates touching each other and the right edge. Remaining hits are only the frozen V18 heading under the redrawn identical heading in the first 16 frames. Shape-against-shape overlaps (counter pans against left-column text) were checked by coordinates, not by image.

## For root at playback speed (and in the first sheet)
- Scene 1: the cross-fade from V18's frame to the salt board on "Put them together".
- Scene 2: the sodium electron lifting off and the outer ring vanishing; oxygen's two electrons arriving.
- Scenes 4, 5, 9, 10, 12: card drops and bar tilts (16-frame ease); the 2 : 3 search pace in scene 5 (steps 10 and 50 frames after "We need the total", then "give minus six").
- Scene 8: the stage change on "back to rust".
- Frame fullness: scene 13 (method) and the feedback boards are text-led; check the bare-paper measure.
