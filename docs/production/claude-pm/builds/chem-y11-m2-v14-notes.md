# chem-y11-m2-v14 (titration: solution mole ratios): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v14/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v14/measured/lesson.json`; every change is keyed to a cue phrase (no fixed frame counts; scene lengths from `dur()`, holds from `hold()`). Design: `docs/production/claude-pm/lessons/chem-y11-m2-v14.md` (Revision 3).

## Files
- `src/explainer/lessons/chem-y11-m2-v14/`:
  - `common.ts`: lookups, holds, plates (methyl orange trio and meniscus close-up measured; burette, conical flask and tile geometry from chem-m6-c12, read-only), the data table with load-time checks (2.006 × 10^-3, 4.012 × 10^-3, mean 18.80 mL, 0.2134, slip 0.1067, A1 0.08000 and slip 0.1600, carbonate left reaching 0 at 18.80 mL).
  - `parts.tsx`: re-exports the M2 V13 parts and chem-m6-c12's `BuretteFill`, `burAt`, `burPt` (read-only). New: carbonate and acid tokens with the 1 : 2 match; flask states cross-faded at one place (conical flask, colourless, yellow, orange, red: the aligned trio); the white tile; the burette with a drop stream and, on a bench, the painted stand base clipped off and replaced by a coded rod and base plate so the flask and tile stand on it at teaching size; the bridge strip; the memory card.
  - `final.tsx`: `V14Final` (exported for chem-y11-m2-v15), built to the design's final frame with the same geometry as v15's stand-in (`chem-y11-m2-v15/v14standin.tsx`).
  - `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 9), `s3.tsx` (10 to 15), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and `config_y11c_m2v14` entry. `work/tsc-scope/tsconfig.c11-m2-v14.json`.

## Opening
Opens on chem-y11-m2-v13's real final frame (`EqBox`, `HCL13`, `HCL_CARD`, `HCL_LABEL`, `HCL_LV`, `EXACT13`, `LAB13`, `PIP13`, `STD13`, `V13_NEXT` imported read-only): the Next chip fades, the heading becomes "Titration: finding an unknown concentration", "about 0.2" is struck with "not good enough", the stopper comes off before the pipette enters the standard.

## Plates
All exist, uniform scale: burette on its stand, conical flask, white tile, methyl orange yellow/orange/red (aligned trio), burette meniscus close-up, dropper bottle, clear dropper (clipped above its painted drop), funnel, clear sample bottle, beaker, bulb pipette, volumetric flask, wash bottle, balance with a watch glass. None missing. Brief 242 follow-ups: the dropper bottle's cap and pipette are painted closed, so the indicator and the silver nitrate drops come from the separate clear dropper held over the flask or beaker, with the bottle standing beside it; meniscus close-up shown in a lens with the 0.50 mL reading as a coded readout beside it (no numerals drawn on the plate).

## Departures (with reasons)
- Scene 1 prediction: `hook-prediction` has `holdSeconds 0` in the provisional lesson.json, so there is no hold for its 3 s ring (no countdown drawn). Root should add the 3 s hold before voicing (same issue as v11 and v13).
- Simulation: `usePour` from `src/explainer/sims/titration-views` is the one clock (slow final keyframes into 18.80 mL, then 18.85 mL for the overshoot); `TitrationRig` is not used because its line-diagram geometry cannot be registered to the painted burette; the burette level, drops, flask colour (cross-faded trio at the endpoint volume) and "carbonate left" (computed from the same volume) are drawn in the lesson.
- Stand base: the painted stand's tip is only about 330 native px above its base, too low for a flask at teaching size; the base is clipped off and the rod carried down by code to a coded base plate on the bench under the tile (scenes 3, 4, 7, feedback 2). Standalone burette pictures keep the full plate.
- Scene 3: the burette waits at the side while the pipette delivers, then slides over the flask and fills through a small funnel; the safety strip is two 26 px lines at the top.
- Scene 4: the token lens opens on "Both solutions are colourless" (design "yellow") and a question line fills the first seconds; the red overshoot is a separate red flask with its tag.
- Scene 5: four orange endpoint flasks from the first frame (readings arrive on cue) and a titre table at the right.
- Scene 8: adds "0.1067 × 2 = 0.2134 mol L^-1" beside the crossed slip.
- Scene 9: the wet conical flask stands at the right from the first frame (its water film on "wet with distilled"); the burette question is left for attempt 2 by a one-line note.
- Key notes trimmed to 481 characters on screen (meaning unchanged).
- Grey/faint items drawn in solid ink (Revision 3).

## Cue check
All `K(...)` phrases resolve (SSR harness: 165 samples, 0 errors). Attempt rings from "Pause here" over `hold()`.

## Checks
- Typecheck clean (scoped tsconfig). SSR lint: no overlaps, small, low or off-edge text (one transient overlap while the average row cross-fades into its frame). Real stills (51 frames) read as montages; fixed: the stand base floating over the flask, the "20.00 mL" tag under the equation, the gloss overflowing its box, empty opening frames in scenes 3, 4, 5 and 9, the burette base over the gloss in scene 2, the cloud invisible on the glass, the funnel plate missing from the assets list (grade run 1 could not run).
- Grade: see final line.

## Check at playback speed
- Scene 4: the pour (steady, then drop by drop into 18.80 mL), the orange flash, the swap to lasting orange, the readouts and the token lens pairing.
- Scene 3: the burette slide and fill; scene 1 pipette into the standard.
- Scene 14: the board clearing into `V14Final` with drops falling into the beaker.

## For root
- v15 currently opens on its own stand-in (`chem-y11-m2-v15/v14standin.tsx`); `V14Final` here uses the same positions, so v15 can import it (`V14Final`, `V14_NEXT`, `BOT14`, `BK14`, `DB14`, `BAL14`). Differences: the balance is the watch-glass balance (design) with a "?" LCD; the dropper is the clear dropper over the beaker beside the dropper bottle; the heading is 56 px.
- Add the 3 s prediction hold to `hook-prediction` (see Departures).

## Final grade
Grade run 4 of 4: `PASS WITH WARNINGS: 0 failures, 4 warnings` (set-up frame 2157 54% bare, endpoint frame 3020 52%, slip frame 6471 56%, key notes 481 characters). Run 1: could not run (funnel missing from assets); run 2: FAIL (endpoint opening 67% empty); run 3: pass with 5 warnings. Report: `out/explainer/Explainer-chem-y11-m2-v14/grade/`. Builder's honest grade: A- (no failures; three teaching frames are lighter than A while the next element waits for its cue).

## Review 3 fixes (1 Dec 2026, work/visual-review-2026-11-30/chem-m2-review-3.md)
- V14-1: provisional `work/chem-prebuild/c-y11-m2-v14/lesson.json` `hook-prediction` now has holdSeconds 3, holdKind "countdown", planningResponseInterval {countdownSeconds: 3}, durationInFrames 980 to 1070, responseHold 980 to 1070. `s1.tsx` SceneHook now draws the Countdown on that hold (x 1700, y 820, r 50, as v13), clear of the "half" chip (hold frame 1025 checked). Codex still owns the same change in `docs/production/claude-pm/lessons/c-y11-m2-v14/lesson.json`.
- V14-2 (scene 4): the main rig stops at 18.80 mL (last two POUR4 keys removed); the separate red overshoot flask carries an "18.85 mL" label beside "overshoot: too far".
- V14-3 (optional): not done; the readout was not otherwise touched.
- V14Final and all exports unchanged (v15 to v17 may import it).

Grade after review 3 (run 1 of 2): `PASS WITH WARNINGS: 0 failures, 5 warnings` (set-up 58% bare, endpoint 52%, slip 56%, rinse-errors 56%, key notes 481 characters). The rinse-errors warning is new only because the 90-frame hook hold moved the sample frames. Grade: A-minus (unchanged class from before).
