# chem-y11-m2-v13 (dilution): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v13/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v13/measured/lesson.json`; every change is keyed to a cue phrase (no fixed frame counts; scene lengths from `dur()`, holds from `hold()`). Design: `docs/production/claude-pm/lessons/chem-y11-m2-v13.md` (Revision 3).

## Files
- `src/explainer/lessons/chem-y11-m2-v13/`:
  - `common.ts`: lookups, holds, plates (reuses the v12 native points; safety glasses measured), the data table with load-time checks (2.5075 × 10^-3 mol, 0.01003, the slider 0.1003/0.05015/0.02508/0.01003, 225.0 mL, 20.8 mL, the swapped 1.003, A1 0.100 and slip 0.125, A2 37.5 mL and slip 6670 mL).
  - `parts.tsx`: re-exports the M2 V12 parts (read-only). New: the bulb pipette upright with its coded column, etched line, tip drop and ten drawn dots; violet solute dots and the dilution box (side grows with the square root of V2, so the same ten dots spread); volume cards; the memory card.
  - `final.tsx`: `V13Final` (exported for chem-y11-m2-v14).
  - `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 9), `s3.tsx` (10 to 15), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and `config_y11c_m2v13` entry. `work/tsc-scope/tsconfig.c11-m2-v13.json`.

## Opening
Opens on chem-y11-m2-v12's real final frame (`STD12`, `EMPTY12`, `PIP12`, `LAB12`, `LABEL12`, `NEED12`, `OPT12`, `V12_NEXT` imported read-only): the Next chip and the "weigh again" chip fade, the heading becomes "Dilution", the flasks grow, then "need" and "take some" fade as the stoppers come off.

## Plates
All exist, uniform scale: volumetric flask (two), bulb pipette with filler, beaker (stock and waste), wash bottle, dropper (clipped above its painted drop), safety glasses, clear beaker of solution (attempt 1, feedback 1), clear sample bottle (attempt 2, feedback 2, scene 9), glass of water (cordial). None missing. Brief 242 pipette-fit follow-up handled: both stoppers are lifted to the bench before the pipette enters a neck; the pipette is upright (no added 20 degree tilt) and its tip sits inside the open neck.

## Departures (with reasons)
- Scene 1 prediction: `hook-prediction` has `holdSeconds 0` in the provisional lesson.json, so there is no hold for the 3 s ring. The scene draws the kit `Countdown` on `hold('hook-prediction')` only when a hold exists; root should add the 3 s hold before voicing (same issue as v11).
- Scene 9 check 2 example is "10.0 mL + 40.0 mL ≈ 50.0 mL", not the design's "20.0 mL + 80.0 mL ≈ 100.0 mL", which is attempt 1's first step (it would pre-solve the attempt).
- Scene 2: the "particle lens" is the dilution box beside the readouts (the slider drives the box, the dots, V2 and c); the cordial glass is the painted glass of water (no coded icon); dots are labelled "drawn".
- Scene 3: the three volume names are cards with arrows to the stock flask, the pipette and the new flask; the water-added card is struck in red.
- Scene 5: no flying symbols; "c1V1" and "c2V2" write under "n before" and "n after" and become the boxed equation; the pipette and flask with their c1V1 and c2V2 labels fill the right; "same answer as before" with a pen ring on scene 4's result.
- Scene 6: the stock sits in a small beaker from the first frame (author note d); rinse, waste beaker, draw up past the line, line lens with the sight line, drain with a coded timer and the 28 px drain-time tag, tip touch, tip drop ring, crossed "blow it out".
- Scene 7: the pipette lens shows a water film, then nine drawn dots (not ten) once stock is drawn up; the cards file to "lower" and "no effect" trays; the flask is made up with a dropper, stoppered, inverted three times and labelled "Na2CO3(aq) 0.01003 mol L^-1".
- Cues moved earlier where the design's cue is the last word: scene 9 memory card on "Water adds volume"; scene 7 label just before "for the standard"; scene 14 Next chip on "acid's concentration".
- Grey/faint items drawn in solid ink (Revision 3).

## Cue check
All `K(...)` phrases resolve (SSR harness loads every scene: 165 samples, 0 errors). Attempt rings from "Pause here" over `hold()`.

## Checks
- Typecheck clean (scoped tsconfig). SSR lint at 11 samples per scene: no text overlaps, nothing small, low or off the edge after the fixes. Real stills (51 frames) read as montages; fixed from them: the pipette running off the top of the frame, the "same" chip under the box label, the scene 5 arrow across the board, empty card frames waiting for their titles (scene 9), the stock-beaker caption over the pipette, the conclusion memory card under the gauge, small attempt 2 pictures, tray card overlaps.
- Grade: see final line.

## Check at playback speed
- Scene 1: stoppers off, pipette into the stock, fill past the line and down, into the new flask, drain with the dots flying, wash bottle to the mark.
- Scene 2: the slider sweep (25.00, 50.0, 100.0, 250.0 mL) with the box growing.
- Scene 6: the pipette choreography (rinse, waste, draw up, line, drain, touch).
- Scene 7: the nine-dot fill, cards filing, dropper, stopper, three inversions.

## For root
- Add the 3 s prediction hold to `hook-prediction` in the lesson.json (see Departures).

## Final grade
Grade run 2 of 4: `PASS WITH WARNINGS: 0 failures, 3 warnings` (hook frame 432 54% bare while the pipette drains; c1V1 frame 3885 56% bare; attempt 2 card 54% (question scene)). Run 1: the same three warnings (58%, 56%, 54%); fixes between runs: pipette length, larger right-hand pictures in scene 5. Report: `out/explainer/Explainer-chem-y11-m2-v13/grade/`. Builder's honest grade: A- (no failures; every teaching frame carries a plate or working diagram, but the hook's draining moment and the scene 5 opening are lighter than A frames).

## Review 3 fixes (1 Dec 2026, work/visual-review-2026-11-30/chem-m2-review-3.md)
- V13-1: provisional `work/chem-prebuild/c-y11-m2-v13/lesson.json` `hook-prediction` now has holdSeconds 3, holdKind "countdown", planningResponseInterval {countdownSeconds: 3}, durationInFrames 816 to 906, responseHold 816 to 906. The existing Countdown ring now runs (seen on the hold frame 861). Codex still owns the same change in `docs/production/claude-pm/lessons/c-y11-m2-v13/lesson.json`.
- V13-2 (scene 7): chip "invert 10+ times" at `K7.turn`, matching v12's wording; the three animated turns stay.
- V13-3 (scene 7): the flask opens at the aliquot level (0.1, as scene 6 ends) with the dots packed low; a wash bottle fades in at "Then make up" and its jet fills to 0.95 by "with a dropper" (dots spread as it fills), then the existing dropper finishes to the mark.
- V13-4 (scene 8, optional, done): the tag reads "20.8 mL by burette, then made up to 250 mL" (size 36).

Grade after review 3 (run 1 of 2): `PASS WITH WARNINGS: 0 failures, 3 warnings` (hook frame 435 54% bare, c1V1 frame 3911 58%, attempt 2 card 54%). Sparse-frame warnings only, on frames waiting for their cue or a question card. Grade: A-minus (unchanged class from before).
