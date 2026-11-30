# chem-y11-m2-v15 (gravimetric analysis): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v15/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v15/measured/lesson.json`; every change is keyed to a cue phrase or to `dur()`/`hold()` (no fixed scene-length frame counts). Design: `docs/production/claude-pm/lessons/chem-y11-m2-v15.md` (Revision 3).

## Files
- `src/explainer/lessons/chem-y11-m2-v15/`:
  - `common.ts`: lookups, holds, plates (alpha boxes measured, native anchors from gridded views), the data table with load-time checks (1.4350 g, 143.35, 1.001 × 10⁻² mol, 0.02002 mol L⁻¹, 0.3549 g, 709.7 mg L⁻¹; A1 5.000 × 10⁻³, 2.500 × 10⁻³, 0.1000; jar masses from 24.79).
  - `parts.tsx`: re-exports the M2 V11 parts and the Y12 M6 P01 `DBottle` (read-only). New: ion dots (Cl⁻ violet, Ag⁺ silver-grey, Na⁺ and NO₃⁻ pale grey, dimmed by colour, never struck), the AgCl fleck, `IonLens` (one counted script: each Ag⁺ with its NO₃⁻ either locks one Cl⁻ into a fleck that sinks to the pile or stays spare; counts conserved), `BeakerLC` (coded sample and cloud), `BridgeStrip`, `Gloss`, `Trays` (error cards file in), `BalDisp`.
  - `v14standin.tsx`: STAND-IN for chem-y11-m2-v14's final frame (see For root).
  - `s1.tsx` (scenes 1 to 4), `s2.tsx` (5 to 9), `s3.tsx` (10 to 15), `final.tsx` (`V15Final`, exported for chem-y11-m2-v16), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and `config_y11c_m2v15` entry.
- `work/tsc-scope/tsconfig.c11-m2-v15.json`; SSR harness copy `work/tsc-scope/c11m2c/`.

## For root
- **Opening: chem-y11-m2-v14's real final frame.** Built first against a stand-in (`v14standin.tsx`, the v14 design's end state); v14 then exported `V14Final` with the same geometry, so scene 1 now draws the real `V14Final` (imported read-only) and cross-fades over 20 frames into this scene's matching layout (v14 draws a coded dropper over the beaker; v15 lifts the painted dropper out of its bottle, so the dropper look changes during the cross-fade). v14's plates are added to v15's asset list. `v14standin.tsx` still supplies the shared geometry constants. Confirmed by typecheck; not re-graded after the swap (check the first second at playback).
- Prediction hold present in the prepared lesson.json (3 s, 378 to 468); attempts 10 s each. Nothing to add.
- The dropper bottle's dropper (clipped from the plate, M6 P01 method) is lifted over the beaker and releases coded drops; the bottle itself never pours.

## Plates
All exist (Glob 1 Dec; checks: `checks/chem-y11-m2-v15-brief242-native-plate-check.md`, no `y11c-m2-v15-upgrade-plate-check.md` exists): clear sample bottle, empty beaker, settled-solid beaker (read as AgCl, as the design accepts), filter funnel white precipitate and cloudy-filtrate pair, wash bottle (mirrored, uniform scale), drying oven, desiccator, analytical balance with watch glass, safety glasses, amber waste bottle, AgCl tube (attempt 1), gas jar (three copies at one scale). Missing: none. Note: the oven, desiccator and balance plates each already show the watch glass and solid, so scene 6 reads as three stations of a loop with an amber ring marking the current station.

## Departures (with reasons)
- Scene 1: heading "Bore water: how much chloride?" until scene 2's "gravimetric", where it becomes "Gravimetric analysis". The lens opens on the beaker (where the silver nitrate goes), not the bottle. Five of eight chloride ions are caught in scene 1; three remain for the prediction; scene 4's excess catches them and leaves two spare Ag⁺.
- Scene 2: gravimetric gloss on "Finding an amount" (design "analysis" is 27 frames before the scene ends); a small cloudy beaker with "the lens: inside this beaker" fills the right side until "slip through the filter", where a small funnel and the rose "never weighed" tags come in.
- Scene 4: the slider panel is a separate ideal sweep (0 to 1.20) with its own readouts; the lens shows this beaker's three leftover ions caught and two spare Ag⁺ as the drops fall. The illustrative-sample tag sits under the lens and gives way to the safety card.
- Scene 5: the beaker slides in, tips onto the paper (spout at the rim), the wash bottle rinses it from the right, then washes the paper; error cards: "Cl⁻ left dissolved" (from scene 4) already in "too low"; "solid left behind" files on "too low", "not washed: salts dry on" on "Leave them there". Amber ring on the lens on "add mass" (design "high" is 20 frames before the end).
- Scene 6: oven, desiccator and balance on screen from the first frame (fill rule); "still damp" files on "prove it's dry".
- Scene 7: framed n(AgCl) on "So that's one" (design "chloride" is the last word); trays fade before the n row.
- Scene 8: 710 framed on "gives about seven"; "(709.7 rounds to 710)"; "last time: known → moles, ratio, unknown" as a solid chip (no ghosts).
- Scene 9: tray cards fly into the board in the first second; each is ringed as it is named; the new "solid through the paper" card with the cloudy-filtrate plate.
- Scene 13: a "mass weighed" bar (AgCl plus a growing "+ salts" block) beside the drying lens.
- Scene 14: until the jars, the settled beaker with "dissolved Cl⁻ → AgCl(s) → a mass you can weigh" and the formula link; method chips write on "from a mass", "from a solution", "through a precipitate", "gas: ?" on "Gases are harder"; Next chip on "Why do equal".

## Cue check
All `K(...)` phrases resolve against the provisional lesson.json (SSR load of all 15 scenes, 0 errors). Holds from `hold()`: prediction 378 to 468, attempt 1 735 to 1035, attempt 2 382 to 682; ring from "Pause here".

## Checks
- Typecheck clean (scoped tsconfig).
- Dense layout sweep: SSR harness, 40 samples per scene (600 frames), lint clean apart from clipped lens dots and two short card cross-fades.
- Real-still sweep every 3 s (153 stills, montages `work/tsc-scope/c11m2c/m15-*.jpg`), read in full. Fixed from it: dropper overlapping the gloss and heading (lowered, shorter lift); the "weigh the solid" arrow crossing the lens; scene 2 bare right side; scene 5 beaker sitting on the funnel before it tips; scene 6 oven alone for 3 s; scene 9 board enlarged.

## Check at playback speed
- Scene 1 the camera move off the v14 frame; the five Ag⁺ arrivals pairing and sinking in time with the drops.
- Scene 4 slider sweep with the readouts, the three leftover ions pairing, the test drop with no cloud.
- Scene 5 the tip, pour and rinse (rotated beaker plate, mirrored wash bottle), wash drops carrying salt dots through the paper.
- Scene 6 the station ring loop and the readings.
- Scene 14 into `V15Final`; scene 15 cross-fade back.

## Final grade
Grade run 2: `PASS: 0 failures, 0 warnings` (run 1: PASS WITH WARNINGS, 4: a 17 px subscript in the bottle label and two sparse attempt cards, all fixed). Report: `out/explainer/Explainer-chem-y11-m2-v15/grade/`. Builder's grade: A (weakest frames: scene 2's opening before the equation arrives, and feedback 1's lower right).

## Review 4 fixes (1 Dec 2026)
Source: `work/visual-review-2026-11-30/chem-m2-review-4.md`, ranked items 5, 6, 10, 13 and 16. Final frame and exports unchanged.
- Item 5 (scene 5, empty paper): a coded clean paper patch (three native outlines read off a gridded crop of the funnel plate: mound above the rim, rim band at 0.7, front fold) hides the painted solid. The liquid pours first from "filter it through"; the "pre-weighed: 0.9125 g" tag writes on "already weighed" against the clean paper; the solid specks start at `K5.weighed + 18` and the patch fades over `K5.weighed + 22` to `+ 58`, so the solid arrives with the stream after the tag. The pour stream now runs until just before "Rinse".
- Item 13 (scene 5, tilted liquid): the settled plate cross-fades over the first 8 frames of the tip to the empty beaker plate (same canvas), with coded contents clipped to the glass interior: a liquid body whose surface stays level in the world (counter-rotated), falling from the painted surface to the spout level as it tips, then draining a little; the settled solid layer fades as the solid leaves.
- Item 6 (results on their spoken numbers): scene 8 c(Cl⁻) working writes on "so the concentration" unframed; the result and its frame arrive on "zero point zero two"; 0.3549 g = 354.9 mg on "zero point three five"; feedback 1's 5.000 × 10⁻³ mol on "five point zero zero zero".
- Item 10 (trays): "not washed: salts dry on" files on "too high". The scene 6 card now reads "damp: water weighed" (also in scenes 7 and 9) so the reason is on screen in a scene that never says "too high".
- Item 16 (scene 4 readout): Cl⁻ left now shows `x.xx × 10⁻³ mol` below 1 × 10⁻² mol (normalised).
- Stills checked at the changed moments (scene 5 frames 3262 to 3412, scene 6 4561, scene 8 6229 to 6439). Typecheck clean for v15 (scoped tsconfig; the other errors it prints are in unrelated files).

### For root (narration, not changed here)
- Item 12: feedback 2 narration (scene 13) says "dissolved silver nitrate and sodium nitrate" for a generic chloride question; review suggests "dissolved silver nitrate and other dissolved salts". Scene 5's line is fine (bore water). If changed, the scene 13 visuals need no edit.

### Grade after fixes
`PASS: 0 failures, 0 warnings`. Sheet read: no regressions. Builder's grade stays A. Still to judge at playback speed: the scene 5 tip with the coded level liquid and the paper patch fade.
