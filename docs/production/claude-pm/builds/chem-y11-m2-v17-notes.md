# chem-y11-m2-v17 (Boyle's law): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v17/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v17/measured/lesson.json`; every change is keyed to a cue phrase or to `dur()`/`hold()`. Design: `docs/production/claude-pm/lessons/chem-y11-m2-v17.md` (Revision 3).

## Files
- `src/explainer/lessons/chem-y11-m2-v17/`:
  - `common.ts`: lookups, holds, plates (syringe pair and thermometer from M2 V16; data logger with its screen rectangle and socket; gas pressure sensor with its gas port; beaker on a hotplate), the data table with load-time checks (ideal PV 10 000; the illustrative data regenerated from P = 10 200 ÷ (V + 2.0) and its PV and 1/V columns; 40.0 mL; A1 6.00 and 2.67 L; handoff 51.8 mL).
  - `parts.tsx`: re-exports the M2 V16 parts (syringe driven by a particle-box run, `hitsAt`, `CondStrip`, `GasWin`). New: `Logger` (coded readout in the painted screen), `Sensor` placed by its gas port, coded `Tube` and `Cable`, a coded line graph (`Axes`, `Pts`, `Fn`).
  - `s1.tsx` (1 to 5), `s2.tsx` (6 to 10), `s3.tsx` (11 to 16), `final.tsx` (`V17Final`, exported for chem-y11-m2-v18), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and `config_y11c_m2v17` entry.
- `work/tsc-scope/tsconfig.c11-m2-v17.json`.

## For root
- **Prediction countdown missing from lesson.json.** Scene 1's 3 s countdown (design) has `holdSeconds 0` in `work/chem-prebuild/c-y11-m2-v17/lesson.json`; the scene draws the kit `Countdown` once a hold exists. Add it before voicing.
- Opens on chem-y11-m2-v16's real final frame (`V16Final`, imported read-only), cross-fading over 16 frames into scene 1; the syringe then eases back to 100 mL (the narration re-states "a hundred millilitres") with the dashed outline marking 50 mL, and is pushed in on "push the plunger".
- Every gas window is a particle-box run; the hit counters (scene 2) are read from the runs (scene 4's relative pressures are the panels' model values, see Departures); every kPa, mL and P × V value is the design's ideal or illustrative value.

## Plates
All exist (Glob 1 Dec): syringe barrel and plunger (scenes 1 to 9, attempts, final frame; upright by rotation only in the final frame), data logger (`assets/physics/phys-y11-data-logger-v1.png`; screen rectangle from its JSON, checked against the plate), gas pressure sensor (scenes 5, 8, attempt 2), beaker on a hotplate and thermometer (final frame; thermometer also as the conditions-strip thumbnail). Missing: none.

## Departures (with reasons)
- Scene 1: a 52 px row "V = 100 mL, P = 100 kPa, T = 25 °C" under the rig (the readout changes to "? kPa" after the push) so the frame is filled; the "last time" memory line sits above the syringe from "Last time" to "Keep the temperature".
- Scene 2: no separate syringe thumbnail; the split view (100 mL and 50 mL windows, same particles, same speed) fills the stage from the first frame, with cumulative hit counters on each red wall (read from the runs) and the pressure bars on "That patch gets".
- Scene 3: the run's piston follows the slider (50 → 25 → 200 mL); 200 mL fits inside the painted barrel, so no extended coded barrel outline.
- Scene 4: the three panels hold small syringes whose runs are warmed, leak two particles, or are squeezed fast with a brief warming; the "pressure ×" readout is each panel's model value (T × 1.4; 8 of 10 particles; volume 1.5 → 1.0 with a fading warm-up), labelled "relative to the start". The noisy run pressure was not used. No coded bike pump (no coded icons of real things): the squeezed panel is tagged "(like a bike pump warming up)".
- Scene 5: the plunger steps 100 → 90 → 80 mL after "ten millilitres at a time"; the logger shows the illustrative pressure for each step.
- Scene 6: no magnifier icon (coded icon of a real thing); the amber pen ring round 9 810 on "Hold on to that".
- Scene 7: the alternative curves are solid grey dashed lines that leave on "So plot".
- Scene 9: "V₂ = ?" and "P: 100.0 → 150.0 kPa, same gas, same T" hold the right side until the rows; the small syringe slides 60.0 → 40.0 mL on "pushed in slowly".
- Scene 15: the rig, table header and "P steady" strip arrive on "But what if" (the board would otherwise be bare until "Stand the syringe").

## Cue check
All `K(...)` phrases resolve against the provisional lesson.json (SSR load of all 16 scenes, 0 errors). Holds: attempt 1 514 to 814, attempt 2 519 to 819 (ring from "Pause here"); scene 1 none (see For root).

## Checks
- Typecheck clean (scoped tsconfig).
- Dense SSR layout sweep (640 frames): clean after fixes.
- Real-still sweep every 3 s (157 stills, `work/tsc-scope/c11m2c/m17-*.jpg`), read in full. Fixed from it: noisy run pressures in scene 4 (×0.06 to ×26) replaced by model values; scene 3 readouts touching the syringe cap; bare lower halves in scenes 1 and 2; intercept tag over the fitted line; the sensor's cable crossing the attempt 2 text; a bare conclusion board before the rig.

## Check at playback speed
- Scene 1 the cross-fade off v16's frame and the plunger easing back to 100 mL before being pushed to 50 mL (is the re-staging clear?).
- Scene 2 hit counters (the 50 mL count should run about twice as fast; small counts are noisy early).
- Scene 3 slider and plunger together; scene 5 the stepping plunger; scene 8 the hold-still check; scene 15 the upright syringe in the water and the 10 °C to 20 °C change.

## Final grade
Grade run 4 (last allowed): `PASS WITH WARNINGS: 0 failures, 4 warnings` (sparse 52 to 54%: pv-constant, two-state-calc, attempt 2, conclusion-handoff). Runs 1 and 2 FAIL (two-state-calc and conclusion mostly empty), run 3 PASS with 3 warnings. Report: `out/explainer/Explainer-chem-y11-m2-v17/grade/`. Builder's grade: B+/A- (not a clean A): the calculation scene's opening, the slider stage's right side and the conclusion before the table fills are thin; built quickly at the end of the session.

## Polish pass (1 December 2026)
- Scene 1 hold: the provisional copy `work/chem-prebuild/c-y11-m2-v17/lesson.json` now gives the hook the design's 3 s countdown (holdSeconds 3, holdKind "countdown", planningResponseInterval {"countdownSeconds": 3}, responseHold 815 to 905, durationInFrames 815 to 905). The existing `Countdown` in `SceneHook` now runs (checked on hold still 860). Carry this into the measured lesson.json when voiced.
- Scene 3 (slider stage): syringe larger (height 250, one uniform scale) across the left; the slider runs the full width under it (32 px ticks); readouts 56/52 px on the right with the PV table under them (40 px rows, column heads in role colours); "× 2 and ÷ 2" and the inverse-proportion gloss sit under the slider; the Boyle card and framed P1V1 = P2V2 moved down to the bottom band. At 200 mL the plunger rod runs off the left edge, as before.
- Scene 9 (two-state calculation): the syringe is larger and now sits on the data logger (coded tube), which reads 100.0 kPa and then 150.0 kPa when the plunger has been pushed; a state line under the syringe shows state 1 and then state 2. The label on the plunger no longer shows 40.0 mL before the calculation: it reads 60.0 mL, then "V2 = ?" after the push, then 40.0 mL from "forty point zero". The calculation rows sit in the right column above the logger; the flipped-ratio slip and its tag sit under the logger.
- Scene 13 (attempt 2): the set-up the question describes (syringe, short tube, pressure sensor plate, cable, data logger reading 100.0 kPa) sits at the lower right of the card from the first frame. It is untagged, with no graph and nothing answer-bearing.
- Scene 15 (conclusion): while the final set-up builds, a navy card at the right keeps the earlier result ("Boyle's law: T fixed, so P × V stays the same"), and "Now: P fixed, T changes. What happens to V?" is added on "plunger free to move". The card fades before the final 20 frames, so `V17Final` (the frame v18 opens on) is unchanged.
- Chemistry and the scene 4 "relative to the start" model values are unchanged.

Grade after the polish pass (2 runs): run 1 `PASS: 0 failures, 0 warnings`; run 2 (the attempt 2 rig moved below the question text so it does not touch the first line) `PASS: 0 failures, 0 warnings`. The four frames that were flagged now measure 42% (pv-constant), 31% (two-state-calc), 48% (attempt-2) and 38% (conclusion-handoff) bare. Builder's grade: A. Watch points: attempt 2 is still 48% bare (a question card), feedback 2 is 50% and investigation is 48%. None of these was flagged.

## Review 4 fixes (1 December 2026)
Source: `work/visual-review-2026-11-30/chem-m2-review-4.md` (v17 findings 1 to 5; ranked items 3, 4, 7, 11, 15). Narration and `docs/production/claude-pm/lessons/` untouched; `V17Final` and `finalCfg17` unchanged.
- Particle speed (item 4): every scene run 8 → 30 (O₂ about 3.75 px per frame per axis), so the gas visibly moves. Scene 2's counters now read 12 (100 mL) and 24 (50 mL) at "That patch gets" (computed from the seeded runs), matching "hits per second × 2".
- Scene 1 rig (items 7, 15): the gas tube runs from the nozzle to a pressure-sensor plate (port at 1470, 330, height 90, above the logger) and the sensor's cable runs to the logger socket, as in scene 5. The rig slides in from frame 44, when the plunger is back at 100 mL, so the logger never reads 100 kPa beside the 50 mL syringe.
- Scene 3 (item 3): the Boyle card is two lines at the left (y 776 to 926) and the framed P₁V₁ = P₂V₂ sits under the PV table (x 1220, y 884) with "(constant T and n)" under it at y 938; nothing below y 950.
- Scene 9 (item 3, and the same tube fault as item 7): the syringe is smaller (height 150) at the lower left, with a gas tube to a sensor plate and a cable to the logger at the right (x 1500, y 730); the syringe is uncapped (the tube is on its nozzle). The state line moved to y 690, the flipped-ratio slip to y 640 and its tag to y 752 in the right column, and "P ↑ so V ↓" beside the framed answer. Nothing below y 950.
- Scene 4 (item 11): the "squeezed fast" tag "fast squeeze warms the gas" gives way, once the gas has cooled (`max(even + 170, bike + 60)`, frame 597 provisional), to "settled: × 1.50, Boyle's value". The checklist line now reads "push slowly, wait a few seconds (T fixed)", as spoken.
