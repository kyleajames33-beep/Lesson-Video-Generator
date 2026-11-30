# chem-y11-m2-v12 (preparing a standard solution): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v12/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v12/measured/lesson.json`; every change is keyed to a cue phrase (no fixed frame counts; scene lengths from `dur()`, holds from `hold()`). Design: `docs/production/claude-pm/lessons/chem-y11-m2-v12.md` (Revision 3).

## Files
- `src/explainer/lessons/chem-y11-m2-v12/`:
  - `common.ts`: lookups, holds, plates with measured alpha boxes and native points (balance display window and pan load, beaker inside and spout, wash-bottle nozzle, funnel stem tip, dropper tip, flask stopper split at native y 352, desiccator beads), the data table with load-time checks (105.99, 2.650 g, 0.02507 mol, 0.1003, share bars, slider 0.1007/0.1003/0.0999, A1 204.22 and 2.553 g, handoff 0.01003, 0.2657 g, 0.4%).
  - `parts.tsx`: re-exports the M2 V11 chain (read-only). New: the c = n ÷ V gauge with padlocks, gloss and criteria cards, balance LCD over the painted blank window, NaOH pellets, Na+ and CO3 2- ions (2:1 in every field), the lens, the flask split at its stopper with liquid clipped to the measured inside outline (meniscus, pale unmixed layer), the beaker whose liquid stays level when it tilts, wash bottle and streams, funnel placed by its stem tip, dropper clipped above its painted drop, the neck close-up, share bars, error cards and trays, the memory card.
  - `final.tsx`: `V12Final` (exported for chem-y11-m2-v13), built to the design's final-frame description.
  - `s1.tsx` (scenes 1 to 4), `s2.tsx` (5 to 8), `s3.tsx` (9 to 12), `s4.tsx` (13 to 18), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and `config_y11c_m2v12` entry.
- `work/tsc-scope/tsconfig.c11-m2-v12.json`; sweep harness in `work/tsc-scope/c11m2b/`.

## Opening
Opens on chem-y11-m2-v11's real final frame (`G11`, `LABEL11`, `V11_NEXT`, `VF11`, `HEAD11` imported read-only); the frame-0 drawing matches `V11Final` piece for piece (v11 files unchanged at hand-in). The Next chip and ladder card fade, the label becomes 0.1000 and moves onto the flask, the top-pan balance cross-fades to the analytical balance, "exactly?" is rewritten to "accurately known (tiny uncertainty)".

## Plates
All exist and are used at uniform scale: top-pan balance (opening), analytical balance with its weighing beaker (scenes 1, 5), balance with watch glass (2, 3, attempt 2, feedback 2), beaker, wash bottle, funnel, volumetric flask, dropper, measuring cylinder, bulb pipette with filler (final frame), drying oven, desiccator. No plate missing. Plate-check follow-ups (brief 242) handled in code: the flask stopper is split off and lifted to the bench before the funnel goes into the open neck (funnel drawn first, so the stem sits behind the neck glass); the dropper is clipped above its painted drop and coded drops form at the tip; the watch-glass powder is covered by a coded heap of NaOH pellets (and a pellet lens), so the plate is not claimed to be empty; liquids are drawn over the glass at partial opacity so they stay visible.

## Departures (with reasons)
- Balances reflect what is on the pan: the analytical-balance plate already shows powder in the beaker, so scene 5 opens at 2.402 g with the tag "beaker zeroed (tared) first" and steps up to 2.657 g as a coded spatula adds grains (no 0.000 g reading with solid on the pan).
- Cues moved earlier where the design's cue word is the scene's last word: scene 1 gauge on "because c equals" (design "solution"); scene 5 crossed "re-weigh" on "You don't need" and "Close is fine" (design "for"); scene 8 tolerances on "A measuring cylinder" and "This flask is" (design "millilitre"); scene 10 the short-of-the-mark run on "Stopping below the" (design "high"); scene 11 label on "the number that" (design "label"); scene 12 memory card on "So remember" with its halves on "every grain" and "not a drop".
- Scene 1: the four significant figures underline in turn on "Four significant figures"; the ring on "accurately".
- Scene 2: a pellet lens shows water and CO2 dots landing on the pellets (fills the frame and shows the cause); scene 3 adds "NaOH: MM 40.00" against "Na2CO3: MM 105.99" (0.025 mol is 1.000 g against 2.650 g, author note d) before the oven.
- Scene 4: the bench strip is the target flask at the right with its "0.1000 mol L^-1" chip (the gauge keeps the top right).
- Scene 6: the ion lens is open from the first frame showing the packed crystal, which then spreads (two Na+ for every CO3 2- throughout).
- Scene 10: the dropper withdrawal is a live run: removing 0.4 mL takes solute with it, so n falls to 0.02503 mol while c stays 0.1001 (the "can't fix it" point is read from the numbers). The error cards file to "lower" and "higher" trays at the left.
- Scene 11: the "before mixing" flask is shown from the first frame (it fades at "Now the real"); the flask inverts about its own middle.
- Scene 17: the four-step summary is a list of four cards (lit and ticked on cue) beside the memory card, then the board clears into `V12Final`.
- Key notes trimmed to 487 characters on screen (checker warns at 480; content unchanged in meaning: note 1 "c accurately known", note 2 "fully soluble", note 4 "fill to the mark at eye level"). Memory card under the notes (series layout).
- Grey/faint items drawn in solid ink (Revision 3).

## Cue check
All `K(...)` phrases resolve against the provisional lesson.json (the SSR harness loads every scene: 198 and 720 samples, 0 errors). Prediction ring: `hold('prediction')` (frames 287 to 377), on that scene's hold. Attempt rings from "Pause here" over `hold()`.

## Checks
- Typecheck clean (scoped tsconfig).
- Dense sweep: SSR harness at 40 samples per scene (720 frames) plus three rounds of real stills (54, then 62 frames, about one every 8 s, more in scene 7) read as montages. Fixed from the sweep: liquid and crystals hidden behind the beaker glass; the pour lifting into the heading; stopper resting in the bottom 12%; "4 figures!" under the balance; the re-weigh chip under the gauge; tags over the pour; empty opening frames (scenes 2, 5, 6, 8, 11, 17); ion clutter in small flasks; the prediction ring over its text. Remaining lint hits are ions touching each other in the drifting lens and coded ions under a clipped neck (not visible).
- Grade: see final line.

## Check at playback speed
- Scene 7 choreography: stopper off, funnel in, beaker pour and the two returns for rinses, the three rinse streams (beaker, rod, funnel), the film lens emptying, the card filing to "lower".
- Scene 8: water to near the line, the dropper drops, the neck lens level rising to the mark; the sight line.
- Scene 10: slider sweep and the readouts, dropper withdrawal with ions leaving, cards filing.
- Scene 11: ten inversions (fast: about 16 frames each on provisional timing) and the pale layer vanishing.
- Scene 17: board clearing into the final frame; scene 18 cross-fade back to it.

## For root
- Provisional timing only; the 10-inversion spin speed depends on the measured gap between "turn the flask" and "all the way through".

## Final grade
Grade run 3 of 4: `PASS WITH WARNINGS: 0 failures, 2 warnings` (attempt 1 card 52% bare (question scene, warn only); key notes 487 characters on screen). Run 1: FAIL (conclusion frame 60% empty before the board change); run 2: pass with 3 warnings (hook sparse 52%), then the gloss moved to "standard solution" and the attempt 1 flask enlarged. Report: `out/explainer/Explainer-chem-y11-m2-v12/grade/`. Builder's honest grade: A (every teaching frame carries a plate or a working diagram; no failures; the two warnings are a question card and a notes count just over the advisory 480).

## Review 3 fixes (1 Dec 2026, work/visual-review-2026-11-30/chem-m2-review-3.md)
- V12-1 (scene 10): the slider no longer drops to 249.0 mL on "smaller". V holds at 250.3 until "a little bigger", then rises to 251.0 and settles at 250.4, so c only falls while "bigger" and "smaller" are spoken.
- V12-2 (scene 10): at "Stopping below the" the three readouts dip and return, and the n readout gains the label "new flask, made correctly", so the n jump reads as a fresh case.
- V12-3 (scene 9): the scene opens on the mark; the level and the neck-lens meniscus rise one drop over in 10 frames from `K9.suppose + 26`, when the drop lands.
- V12-4 (scene 7): the film lens hides while the beaker is away at the funnel for its rinse (from "So rinse each") and returns with it at `K7.every + 30`, so its leader never points at bare bench; "film rinsed: empty" then shows on the returned beaker.
- V12-5 / finding 12 (scene 7): the first pour is keyed to cues (`K7.pour`, `K7.funnel`, `K7.made`, `K7.look`) instead of fixed frames 24 to 262; on provisional timing the frames are unchanged, and the return to rest lands 70 frames before "look at the beaker" on any take (with minimum gaps guarded).
- Checked with stills at scene-local frames 300, 650, 760 (scene 7), 40, 100 (scene 9), 200, 260, 550, 560 (scene 10).

Grade after review 3 (run 1 of 2): `PASS WITH WARNINGS: 0 failures, 2 warnings` (attempt 1 card 52% bare; key notes 487 characters), the same warnings as before. Grade: A.
