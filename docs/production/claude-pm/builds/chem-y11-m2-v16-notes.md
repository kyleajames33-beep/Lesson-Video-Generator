# chem-y11-m2-v16 (Avogadro's law and molar volume): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v16/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v16/measured/lesson.json`; every change is keyed to a cue phrase or to `dur()`/`hold()`. Design: `docs/production/claude-pm/lessons/chem-y11-m2-v16.md` (Revision 3).

## Files
- `src/explainer/lessons/chem-y11-m2-v16/`:
  - `common.ts`: lookups, holds, plates (syringe barrel and plunger on one canvas with native anchors, thermometer thumbnail, gas jar v2, Bunsen burner; the v1 jar from M1 V01), data table with load-time checks (0.0403 mol and 2.43 × 10²², 49.6 and 99.2 mL, 0.200 and 0.218 mol, A1 0.454 and 0.496 L, liquid N₂ 34.7 mL and × 714, speed ratios 3.98, 0.25, 0.85, 1.17).
  - `parts.tsx`: re-exports the M2 V15 parts. New: `Mol` (HSC atom colours), `GasWin` and `JarGas` (particle-box runs drawn in a window or a jar's glass), `Syringe` (painted plunger slid so its seal follows the run's piston; nozzle capped), `hitsAt` (hits on the piston counted from the run's positions), `CondStrip` (with the painted thermometer thumbnail), `Cube`, `Block`.
  - `s1.tsx` (1 to 5), `s2.tsx` (6 to 9), `s3.tsx` (10 to 15), `final.tsx` (`V16Final`, `G16`, `finalCfg`; exported for chem-y11-m2-v17), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and `config_y11c_m2v16` entry.
- `work/tsc-scope/tsconfig.c11-m2-v16.json`.

## For root
- **Prediction countdown missing from lesson.json.** Scene 1's 3 s countdown (design: "scene 1 is explain with a 3 s countdown at its end") has `holdSeconds 0` in `work/chem-prebuild/c-y11-m2-v16/lesson.json` (and presumably the prepared lesson.json). The scene draws the kit `Countdown` as soon as a hold exists; add it before voicing.
- Opens on chem-y11-m2-v15's real final frame (its constants imported read-only; the method chips and Next chip fade, "gas: ?" moves to the top left, the jars grow).
- Every gas window is a particle-box run (radius 4 to 6 px). Scene 4's hits-per-second and push-per-hit readouts show the stated ratios (× 3.98, × 0.25; CO₂ × 0.85, × 1.17) while the runs supply the motion, as the design says; the only run-derived numbers are hit counts (scenes 3, 4) and nothing with a unit comes from a run.

## Plates
All exist: gas jar v1 (three copies, one scale; opening, scenes 1, 2, 5, 9), gas jar v2 (attempt 1, feedback 1), syringe barrel and plunger (scenes 3, 5, 6, final frame), thermometer thumbnail (conditions strip), Bunsen burner (attempt 2, feedback 2). Missing: none.

## Departures (with reasons)
- Scene 1: until "molar mass practical", a small bar chart of the three jar masses fills the right side (the narration is comparing them); the "last time" card then takes its place and its tag flips to "explained now" on "promised to".
- Scene 2: the per-jar teal chips are one framed row "each jar: 0.0403 mol = 2.43 × 10²² particles" (three 44 px chips would not fit under the jars). Labels and ticks move below the jars when the windows open.
- Scene 3: no separate magnified wall section; the hit counter (read from the run) points at the plunger face, and a push-per-hit meter sits at the lower right. The rigid-jar tag is a small jar plate with a 28 px tag.
- Scene 4: H₂ drawn with a dark outline so the white molecules read on the window fill. The slider runs 2.016 → 44.01 → 32.00 after "cancel"; the right window swaps to the CO₂ or O₂ run as the slider passes.
- Scene 5: the reasoning chain (same T, same P, same V → same total push → same number) fills the board until the law card arrives on "That's Avogadro's law".
- Scene 6: the 22.4 tag on "the gas expands" (design "again" is the last word); the conditions strip flips to "T and P: always check".
- Scene 8: the equation is on screen from the first frame; coefficient boxes, then "mol" and "vol" labels, then blocks.
- No coded bike pump or magnifier (no coded icons of real things).

## Cue check
All `K(...)` phrases resolve against the provisional lesson.json (SSR load of all 15 scenes, 0 errors). Holds: attempt 1 421 to 721, attempt 2 682 to 982 (ring from "Pause here"); scene 1 none (see For root).

## Checks
- Typecheck clean (scoped tsconfig).
- Dense SSR layout sweep (600 frames): clean apart from two short cross-fades (scene 2 labels moving past fading mass chips; scene 5 syringe chip swap).
- Real-still sweep every 3 s (152 stills, `work/tsc-scope/c11m2c/m16-*.jpg`), read in full. Fixed from it: jar labels and ticks colliding with mass chips; scene 4 caption over the average-push bar; scene 5 jars hiding the gas chip and the syringe rod reaching the CO₂ jar; scene 8 blocks small with labels overlapping; white H₂ particles hard to see.

## Check at playback speed
- Particle motion in every window (heavier slower); scene 3 plunger settling on "matches the push"; scene 5 particles entering and the plunger doubling the volume; scene 6 the warm plunger moving out; scene 14 the plunger pushed from 100 mL to 50 mL into `V16Final`.

## Final grade
Grade run 3: `PASS WITH WARNINGS: 0 failures, 1 warning` (feedback 1 sparse, 52%). Run 1 FAIL (scene 5 and feedback 1 mostly empty), run 2 FAIL (scene 5). Report: `out/explainer/Explainer-chem-y11-m2-v16/grade/`. Builder's grade: A- (not a clean A): feedback 1's opening, scene 3's lower half before the tags and scene 7's columns before the rows are the thinnest frames.

## Polish pass (1 December 2026)
- Scene 1 hold: the provisional copy `work/chem-prebuild/c-y11-m2-v16/lesson.json` now gives the hook the design's 3 s countdown (holdSeconds 3, holdKind "countdown", planningResponseInterval {"countdownSeconds": 3}, responseHold 975 to 1065, durationInFrames 975 to 1065). The existing `Countdown` in `SceneHook` now runs (checked on hold still 1020). Carry this into the measured lesson.json when voiced.
- Scene 3 opening: the scene's question "What sets a gas's volume?" (48 px) is shown from the first frame. The syringe is larger (height 340, one uniform scale). A cause chain under it writes on its cues: "particles never stop moving" → "each hit: a push" → "all the pushes: pressure". The hit counter box moved to the top right, the push-per-hit meter moved below the barrel and the rigid-jar tag moved beside its jar. The two tags (100 kPa = 100 kPa; movable boundary) moved down to y 950 and 1010.
- Scene 7 opening: each column shows its molar volume from the start ("Vm = 24.79 L mol⁻¹" at 25 °C, "Vm = 22.71 L mol⁻¹" at 0 °C, from the data sheet as in scene 6). The answer rows, pen rings and tags moved down about 40 px to make room.
- Feedback 1 opening: "n(O2) = 0.640 ÷ 32.00 =" writes on "The molar mass" and the result follows on its own cue. The two-Vm box (0 °C 22.71, 25 °C 24.79) is present from the first frame, and its tick lands on "At zero degrees". The jar carries the current case: "0.640 g O2" above it and "V = ?" on it, which becomes "0.454 L" when the framed answer arrives.
- Final frame (`V16Final`) and chemistry unchanged.

Grade after the polish pass (2 runs): run 1 `PASS WITH WARNINGS` (1 warning: the scene 1 hold moved the sheet sample in scene 3 to its opening, 56% bare); run 2 `PASS: 0 failures, 0 warnings`. Scene 3 now measures 42%, feedback 1 48% and scene 7 27% bare. Builder's grade: A. Watch points: volume-ratios is 50% bare and avogadro-law is 48%. Neither was flagged.

## Review 4 fixes (1 December 2026)
Source: `work/visual-review-2026-11-30/chem-m2-review-4.md` (v16 findings 2, 3, 4; ranked items 4, 8, 9). Narration and `docs/production/claude-pm/lessons/` untouched; `V16Final` and `finalCfg` (speed 8) unchanged.
- Particle speed (item 4): every scene run is faster so the gas visibly moves (engine per-axis speed = speed × √(T ÷ 2m)). Jars (`jarCfg`, scene 9 jars) 5 → 14; scene 3 syringe 9 → 26; scene 4 windows 8 → 24 (O₂ about 3 px per frame, H₂ about 12); scene 5 syringe 8 → 24; scenes 6 and 7 9 → 26. Masses and temperatures unchanged, so every speed ratio is the same.
- Scene 4 live hit counts removed (item 4): the noisy integers beside "× 1.00" and "× 3.98" are gone; the stated ratios, bars and motion stay. Scene 3's plunger counter stays (no ratio is claimed beside it) and now climbs about once a second.
- Scene 5 (item 8): the nozzle cap comes off from 8 frames before "Double the moles" to 46 frames after, while the six extra particles enter at the nozzle; a slate pen arrow into the nozzle with "+ more O₂" shows the gas going in. The cap then goes back on.
- Scene 7 (item 9): the working ("n = 4.96 ÷ 24.79 =", "n = 4.96 ÷ 22.71 =") still writes on "that's four point" and "it's over twenty-two"; each boxed result and its tick now appear on the spoken number (`cue('conditions-decide', 'zero point two zero zero')`, frame 491 provisional, and `'zero point two one eight'`, frame 687).

## For root: proposed narration move (review 4, item 2; brief Codex, not applied)
Problem: scene 1 says the equal-volumes rule about 8 s before asking the prediction, so the countdown tests recall, not intuition.
- Scene `hook-prediction`: delete the sentence "Back in the molar mass practical, we used a rule that equal volumes of gases hold equal numbers of particles, and promised to explain it." New text: "Here are those three jars, each holding one litre of gas at twenty-five degrees and a hundred kilopascals. The hydrogen has a mass of less than a tenth of a gram. The carbon dioxide is more than twenty times heavier. So, quick prediction. Does the heavy carbon dioxide jar hold fewer particles than the hydrogen jar, more, or the same?" (3 s countdown hold unchanged.)
- Scene `empty-space`: insert after the first sentence: "That's the rule we used in the molar mass practical: equal volumes of gases hold equal numbers of particles, and we promised to explain it." New opening: "The same, about two point four times ten to the twenty-two particles in each. That's the rule we used in the molar mass practical: equal volumes of gases hold equal numbers of particles, and we promised to explain it. To see why, think about how much room ..." (rest unchanged).
- Apply to the canonical and provisional lesson.json, the design `docs/production/claude-pm/lessons/chem-y11-m2-v16.md`, the production brief and voice manifest; both scenes need re-voicing and alignment (scene 1 shorter by about 8 s, scene 2 longer).
- Source cues that move with it (builder will apply once the text lands): in `s1.tsx` `K1`, drop `back` ('Back in the'), `practical` ('molar mass practical') and `promised` ('and promised to'); the mass-bar `Fade` then ends at `K1.quick - 14` instead of `K1.practical - 14`. The "last time: 24.79 L mol⁻¹ at 25 °C and 100 kPa / explained in a later video → explained now" card (`s1.tsx` `SceneHook`, the `Fade at={K1.practical}` block) moves to `SceneSpace` in scene 2, keyed to new `K2` cues `practical: 'molar mass practical'` (card in) and `promised: 'promised to explain'` (flip to "explained now"), at the right (x about 1400, y 300) and fading out before `K2.liquid` so the cubes keep their space. The scene 1 answer chips and countdown are unchanged.

## Brief 289 applied (root, 1 Dec 2026)
The rule sentence now sits in `empty-space`. Scene 1 cues back/practical/promised removed; the mass bars fade at `K1.quick - 14`. The molar mass practical card moved to `SceneSpace` (x 1400, y 340), in on `K2.practical`, flipping to "explained now" on `K2.promised`, out at `K2.liquid - 14`. Provisional timing regenerated from the updated prepared lesson. Grade: PASS (0 failures, 0 warnings), 1 Dec 2026 05:40 UTC.
