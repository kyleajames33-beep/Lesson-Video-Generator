# chem-y11-m2-v10 (concentration, c = n ÷ V): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v10/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v10/measured/lesson.json`; every change is keyed to a cue phrase. Design: `docs/production/claude-pm/lessons/chem-y11-m2-v10.md` (Revision 3).

## Files
- `src/explainer/lessons/chem-y11-m2-v10/`:
  - `common.ts`: lookups, holds, plates (measured alpha boxes; pipette tip and axis, volumetric flask neck and mark measured from the alpha profile), the data table with load-time checks (0.400, 0.200, 0.0100 mol, 0.150 L, NaCl 58.44 and 0.200, A1 110.98 and 0.133, A2 80.0 mL, the 8 : 4 windows).
  - `parts.tsx`: re-exports the M2 V09 chain. New: CaCl2 formula units, the "1 mL" sample window, the pipette stood upright by code (uniform scale, rotated about its tip) with a coded liquid column, the volumetric flask with a rising coded liquid line, the litre bar, label cards, the equation strip.
  - `opening.tsx`: STAND-IN for chem-y11-ws-v07's final frame (see below).
  - `final.tsx`: `V10Final` (exported; chem-y11-m2-v11 imports it as its real opening).
  - `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 9), `s3.tsx` (10 to 15), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and `config_y11c_m2v10` entry.
- `work/tsc-scope/tsconfig.c11-m2-v10.json`.

## For root
- **Opening is a stand-in.** This lesson follows chem-y11-ws-v07 in the playlist (not m2-v09), and ws-v07 is not built. `opening.tsx` draws its design final frame: heading "Communicating a conclusion", the Next chip, m2-v09's final rig (balance, spent flask, 149.80 g; imported read-only from v09's `final.tsx`), teal "CaCl2(aq): about 0.0200 mol", navy "volume: about 50 mL", the filled conclusion card (claim, evidence, reasoning, limits; my wording), amber "how concentrated?". Re-match when ws-v07 exists.
- **Prediction countdown missing from lesson.json.** The design gives scene 1 a 3 s countdown; `c-y11-m2-v10/lesson.json` has `holdSeconds 0` for `which-concentrated`. Add the hold before voicing; scene 1 draws the kit `Countdown` automatically when a hold exists.
- The pipette draws from the plugged flask (the only flask plate); its tip passes the cotton plug. Check at playback; a plate without a plug would remove it.

## Plates
All design plates exist and are used at uniform scale: spent plugged flask, clear beaker of solution, empty beaker (reaction beaker, scene 6), bulb pipette with filler (rotated upright by code, never stretched), volumetric flask, calcium chloride sample, clear bottle, salt watch glass (scene 8, M1 V01's), balance (stand-in opening). None missing.

## Departures (with reasons)
- Late cues moved earlier: scene 6 tick and tag on "There's no weighing" (design "react"); scene 7 lit 150 mL on "well under a litre" (design "does"); scene 8 chain on "Two steps" (design "first"); scene 14 Next chip on "compare molarity" (design "units").
- Fill-from-the-first-frame changes: scene 1 heading writes on "big beaker"; scene 3 formula and unit chips with the definition (the unit split stays on "The unit tells you" and "divided"); scene 4 shows the flask and beaker with their givens until the windows return; scene 5 the pipette stands ready and the slider panel shows "V = ? mL, n = ? mol" until the values are spoken; scene 8 equation strip from the start; scene 9 a recap card "last example: 0.100 mol ÷ 0.500 L = 0.200 mol L^-1" and the first chip on "V is the volume"; feedback 1 adds the c = n ÷ V strip; feedback 2 shows the bottle and the 20.0 mL portion beaker.
- Scene 9 "ghost beaker" is the painted clear beaker (solid ink rule).
- Scene 14: before "But labels" the left shows the three forms and the flask with its window and 0.400 mol L^-1; then it builds the final frame part by part.
- Key notes: five bullets; the formula triangle sits beside them as "optional recall aid" (design).

## Cue check
All `K(...)` phrases resolve against the provisional lesson.json (`npx tsx` load: `ok 15`). Holds from `hold()`: attempt 1 frames 469 to 769, attempt 2 575 to 875, ring from "Pause here".

## Checks
- Typecheck clean (scoped tsconfig).
- Dense layout sweep (SSR harness, 40 samples per scene): no overlaps except identical-text cross-fades (a row and its framed copy); nothing under 26 px, in the bottom 12% or past an edge.
- Stills at 0.5 scale: the window lift (scene 2), litres rows and the crossed slip (4), the pipette draw and the slider mid-sweep (5), the pour into the reaction beaker (6), the liquid line at the mark (9).
- Grade runs: run 1 FAIL (2 mostly-empty frames: scene 5 opening, scene 9 opening); run 2 PASS, 0 failures, 3 sparse warnings; run 3 after the fill fixes: see final line.

## Check at playback speed
- Scene 1 the flask lifting out of the ws-v07 rig; scene 2 the windows growing out of the containers.
- Scene 5 pipette path (down into the flask, fill, up, across) and the slider stops with the c readout pulsing.
- Scene 6 pipette travel and tilt over the beaker; scene 9 the liquid line rising to the mark.
- Scene 15 cross-fade back to `V10Final`.

## Final grade
Grade run 4 (last allowed): `PASS WITH WARNINGS: 0 failures, 2 warnings` (sparse: scene 9 opening 52%, feedback 1 opening 52%). Report: `out/explainer/Explainer-chem-y11-m2-v10/grade/`. Builder's honest grade: A- (not yet a clean A): those two frames open with a lot of bare paper for 2 to 3 s before their first cue; one more fill pass (e.g. bring the first feedback row and the scene 9 chips in from the first frame) would clear them.

## Review 2 fixes (1 Dec 2026, work/visual-review-2026-11-30/chem-m2-review-2.md)
- V10-1: scene 5 cotton wool plug out before the pipette enters. Uses chem-y11-m2-v09's `OpenFlask` (plates cropped above native y 560, uniform scale; coded open neck and lip; coded plug). The plug lifts out on "times V. Say" (about 1.6 s before "we pipette"), is set down beside the flask (native rest point 975, 1120), and goes back once the pipette has left. Scene 6 starts plugged, as before.
- V10-2: `work/chem-prebuild/c-y11-m2-v10/lesson.json` scene `which-concentrated` now 3 s countdown (770 frames, responseHold 680 to 770); the existing scene 1 ring draws it. Codex still to apply the same to docs/production/claude-pm/lessons/c-y11-m2-v10/lesson.json.
- V10-3: slider handle rests at 25 mL until "Taking a sample", then sweeps 25, 10, 25, 50, 25 mL (readout and handle agree throughout).
- V10-4: scene 9 volumetric flask: `VFlask` gains `open` and `pour`. The painted stopper is cropped (above native y 462 only, no stretch), a coded lip and a coded glass stopper lifted aside are drawn; the stopper comes out before "you dissolve the salt", a thin water stream falls into the open neck from "add water" to "volumetric flask", and the stopper goes back once the line is reached.
- V10-5: pipette filled to `PIP_MARK` 0.68 (upper stem) with a coded calibration ring drawn there; scene 6 empties from the same value.
- V10-6: "V = 50.0 mL ÷ 1000" writes on "divide by a thousand"; " = 0.0500 L" completes on "Fifty millilitres is"; the ring and "litres!" follow it.
- Sparse frames cleared with content that teaches: scene 9 opens with the 5.85 g NaCl watch glass, which is tipped into the open neck on "dissolve the salt"; feedback 1 shows the 3.70 g CaCl2 sample beside the larger 250.0 mL volumetric flask, each labelled with its given.
- Grade after fixes (2 runs; run 1 left the two sparse warnings): `PASS: 0 failures, 0 warnings`. Sheet checked by eye; stills checked for the plug lift and rest, the slider, the stopper, stream and salt.
- Check at playback: plug path down to its rest point crosses the flask body briefly; scene 5 pipette still rises above the header strip when it leaves the flask (pre-existing).

Grade: PASS, 0 failures, 0 warnings. Builder's grade: A, pending root.
