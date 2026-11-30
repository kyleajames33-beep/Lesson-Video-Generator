# chem-y11-m2-v11 (comparing concentration units): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v11/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v11/measured/lesson.json`; every change is keyed to a cue phrase. Design: `docs/production/claude-pm/lessons/chem-y11-m2-v11.md` (Revision 4).

## Files
- `src/explainer/lessons/chem-y11-m2-v11/`:
  - `common.ts`: lookups, holds, plates (measured alpha boxes; the basin set shares one canvas), the data table with load-time checks (saline 0.154, nitrate 62.01 and 8.06 × 10^-4, evaporation 0.225 g and 9.00 g L^-1, glucose 45.0, A1 34.02 and 0.88, A2 5.0 × 10^-5).
  - `parts.tsx`: re-exports the M2 V10 chain and M1 V06's `BasinBowl` (read-only). New: Na+ and Cl- ions, ladder rungs and factor links, the small ladder card, the units-cancel row.
  - `final.tsx`: `V11Final` (exported for chem-y11-m2-v12), built to the design's exact final-frame description.
  - `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 8), `s3.tsx` (9 to 14), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and `config_y11c_m2v11` entry.
- `work/tsc-scope/tsconfig.c11-m2-v11.json`.

## Opening
Opens on chem-y11-m2-v10's real final frame (`V10Final`, `NextChip10`, `CARD1`, `CARD2`, `ASK10`, `BEAK10`, imported read-only from `../chem-y11-m2-v10/final`): the Next chip and the amber question fade, the third card writes.

## For root
- **Analytical balance plate blocked (brief 242).** `m6-analytical-balance-v1.png` already holds a beaker of white powder, so scene 7 weighs the basin on the top-pan balance plate instead (basin bowl clipped off its mat, M1 V06's method), with the display to three decimals and the tag "balance reads 0.001 g; illustrative data". Swap to an approved analytical-balance plate if one is painted.
- **Prediction countdown missing from lesson.json.** Scene 1's 3 s countdown (design) has `holdSeconds 0` in `c-y11-m2-v11/lesson.json`; add it before voicing (the scene draws the kit `Countdown` when a hold exists).
- Scene 7's narration moves fast (heat, dry, weigh again within about 3 s), so the hotplate, nearly-dry and dry-salt plates cross-fade quickly; the hotplate plate is a different composition from the bowl-on-mat plates. Check at playback.

## Plates
Used at uniform scale: clear beaker of solution, top-pan balance (scene 2 thumbnail, scene 7, final frame), clear bottle (attempt 1, scene 8), bulb pipette (scene 7, upright by code), volumetric flask (handoff, final frame), glass of water (attempt 2), basin empty, on the hotplate, nearly dry and dry salt. Missing or blocked: the analytical balance (above).

## Departures (with reasons)
- Late cues moved earlier: scene 2 bracket and tag 1 s before "reason"; scene 8 tick and tag on "much bigger" (design "number"); scene 13 Next chip on "How do we prepare" (design "accurately").
- Scene 2: the label outline, the balance thumbnail and three ions are the "what it's for" marks; the fourth row reads "9000 mg L^-1 ≈ 9000 ppm" so every row describes the same saline.
- Scene 4: the saline card with its "(w/v)" ringed sits at the left from the first frame; the tile count is written beside the tiles.
- Scene 6: the ladder slider runs 0.9% to 0.5% to 0.1% and back between "divided by molar mass" and "The Australian guideline" (there is no pause in the narration); then the ladder gives way to the nitrate calculation and the small ladder card stays top right (shrinking the ladder would push its text under 26 px).
- Attempt 1: the ladder is absent during the countdown (design); feedback scenes bring back the ladder card.
- Final frame: the Next chip sits at the bottom of the content area as the design describes; the label card sits at the flask's foot.

## Cue check
All `K(...)` phrases resolve against the provisional lesson.json (`npx tsx` load: `ok 14`). Holds from `hold()`: attempt 1 frames 428 to 728, attempt 2 644 to 944, ring from "Pause here".

## Checks
- Typecheck clean (scoped tsconfig).
- Dense layout sweep (SSR harness, 40 samples per scene, 560 frames): no text overlaps, nothing under 26 px, in the bottom 12% or past an edge.
- Grade: see final line.

## Check at playback speed
- Scene 3 the 9.0 g chip passing through the gate and becoming 0.154 mol; the units strike.
- Scene 4 the ten tiles filling with the count; scene 5 the lit milligram cell.
- Scene 6 the links lighting and the slider sweep with pulsing factors.
- Scene 7 the pipette delivery, the move to the hotplate and back to the balance, 45.318 g to 45.543 g.
- Scene 13 the board clearing into the final frame; scene 14 cross-fade back to `V11Final`.
- Scene 7 gained a three-step method list on the right (pipette into a weighed basin; heat gently to dry salt; weigh again), each step lit as spoken, so the stage is not half empty before the rows; the analytical-balance substitution is above.

## Final grade
Grade run 4 (last allowed): `PASS WITH WARNINGS: 0 failures, 4 warnings` (sparse 52 to 54%: scene 3 before the units row, scene 5 opening, attempt 1 card, feedback 2 opening). Runs 1 to 3: FAIL (3 mostly-empty frames) then PASS with 5 warnings after the fill fixes. Report: `out/explainer/Explainer-chem-y11-m2-v11/grade/`. Builder's honest grade: A- (not yet a clean A): the scene 5 opening (grid, one chip, beaker) and scene 3's lower right are the weakest frames; a fill pass there would make it A.
