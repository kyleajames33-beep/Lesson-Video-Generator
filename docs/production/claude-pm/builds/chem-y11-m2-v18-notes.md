# chem-y11-m2-v18 (Charles's law, Gay-Lussac's law and kelvin): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v18/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v18/measured/lesson.json`; every change is keyed to a cue phrase or to `dur()`/`hold()` (no fixed frame counts). Design: `docs/production/claude-pm/lessons/chem-y11-m2-v18.md` (Revision 4).

## Files
- `src/explainer/lessons/chem-y11-m2-v18/`:
  - `common.ts`: lookups, holds, plates (syringe pair, thermometer, beaker on hotplate, logger and sensor from M2 V17; new: empty conical flask, rubber stopper, pressure vessel, alpha boxes measured), the numbers with load-time checks (Charles data from V = 50.0 × T(K) ÷ 283.15 to one decimal; OpenStax table least-squares zero at −273.08 °C; 51.1 mL and slip 135; A1 165 and slip 375; A2 1.07; 293.15 ÷ 283.15 = 1.0353).
  - `parts.tsx`: re-exports the M2 V17 parts. New: `BathRig` (V17's final-frame rig in V17's own coordinates, placed by one uniform scale; see "Plates"), `PistonBox` (particle-box run with the piston as a lid, optional short trails), `TAxes`/`GLine`/`GPts` (temperature graphs with a °C row, optional kelvin row, 0 °C gridline), `Flask` (empty conical flask with the stopper at brief 242's fit, front neck redrawn over the stopper, gas run clipped to the glass), `PortTube`, `FlaskRig`, `MemoryCard18`.
  - `s1.tsx` (scenes 1 to 6), `s2.tsx` (7 to 11), `s3.tsx` (12 to 17), `final.tsx` (`V18Final`, exported for chem-y11-m2-v19), `scenes.tsx`, `assets.ts`, `config.ts` (key notes at least 45 s).
- `src/explainer/registry.ts`: import and `config_y11c_m2v18` entry.
- `work/tsc-scope/tsconfig.c11-m2-v18.json`; SSR layout harness and helpers in `work/tsc-scope/c11m2d/` (build, dump, montage, cue check).
- `work/chem-prebuild/c-y11-m2-v18/lesson.json` (provisional copy only; see "For root").

## For root
- **Prediction hold added to the provisional copy.** The prepared lesson.json had `holdSeconds 0` on hook-prediction; the design wants a 3 s countdown. The provisional copy now has holdSeconds 3, holdKind "countdown", planningResponseInterval {countdownSeconds 3}, responseHold 884 to 974, durationInFrames 974. Carry this into the measured lesson.json when voiced. The kit `Countdown` runs on `hold('hook-prediction')`.
- **Missing plate `y11c-syringe-water-bath-v1.png`.** Not in `public/assets/` (Glob). Used the design's fallback (open decision 3): the composite rig from existing plates (rotated syringe pair, `m8-beaker-hotplate-clear-v1.png`, `c8-thermometer-hot-v1.png`) with a coded clamp, coded water tint over the barrel and a coded stirring rod. Brief 242's bath finding is handled in code: the beaker plate is clipped at native y 398 so its painted watch-glass cover is gone (a coded back-rim arc replaces the clipped rim), the beaker's front rim band (native y 398 to 470) is redrawn over the barrel, and the barrel below the water line has a coded water tint. The same clip is used for the Gay-Lussac flask rig. The opening frames still show V17's final frame (with its cover) for 18 frames before the cross-fade.
- **Stopper fit.** Brief 242's QA fit reproduced in code (stopper scale 0.5 of the flask's scale, shifted (524, −280) native; flask front rim and neck redrawn from native y 235). The coded port tube leaves the stopper top and runs to the sensor's port; the sensor cable goes to the logger socket.
- Opens on chem-y11-m2-v17's real final frame (`V17Final`, imported read-only; its particle run replaced by this scene's run at speed 26 so the gas moves), cross-fading over 18 frames into scene 1.

## Departures (with reasons)
- Scene 1: the rig grows slightly (scale 1.04, the frame height is the limit); the thermometer label stays "20 °C" until "eighty degrees" (then "80 °C?"), the volume stays 51.8 mL (the narration recaps; heating is scene 2). Rows glow on their cues; "× 2" and "only +1.8" as pen arrows with hand tags. Countdown at the top right.
- Scene 2: the rig thumbnail heats in six steps between "Heat the water" and "Every ten degrees"; each point plots when its reading lands (plunger eases to each volume first). The framed "62.4 mL" sits at the top on "Only a little bigger".
- Scene 3: the particle box is one run whose temperature and piston follow the slider (V from the illustrative model; the box stops at 4% of its start width so the particles stay visible; the readout shows the model's 0.0 mL). A dashed outline marks the 80 °C size; "particles: least motion" and "V → 0 (on paper)" fill the emptied box. The grey liquefy zone (−273 to −200 °C) arrives on "turns into a liquid".
- Scene 4: the same-size step is shown as a 50-degree band (0 to 50 °C and 273.15 to 323.15 K) so it is readable; a 10-degree band is 15 px tall. The conversion strip, the two data-sheet pairs and "no negative kelvin" fill the right panel; "absolute zero = −273.15 °C" carries over from scene 3 at its top. Painted thermometer at the left.
- Scene 5: readouts "T (K) × , push × , V × " are the model values (push = T ÷ V), not the run's noisy pressure.
- Scene 6: the opening readings line and the crossed "20 ÷ 10 = 2" (Celsius ratio) are on screen from the first frame (they are the hook's puzzle); kelvin values arrive on their spoken words. A small bath rig and the painted thermometer (with a coded 0 °C mark) fill the right.
- Scene 7: the crossed rig (gas above the water) is drawn solid, not ghosted (Revision 4 "no ghosts"); the sticky-plunger "ghost" is an amber dashed outline with a pen arrow and "reads low".
- Scene 8: "V₂ = ?" and "T: 20 °C → 60 °C at constant P" hold the right side until "convert both temperatures"; the rig thumbnail's plunger label reads 45.0 mL, then "V₂ = ?" after the warm-up, then 51.1 mL on "fifty-one point one".
- Scene 9: the bath warms the flask from 20 °C to 60 °C (the design gives no temperatures; 60 °C keeps away from A1's numbers); the logger reads the model pressure 100.0 × T(K) ÷ 293.15 at that moment (113.6 kPa at 60 °C). The flask gas is one particle-box run on a temperature timeline with short trails from "Its faster particles".
- Scene 10: the volume line slides in above the pressure graph on "the same point" with a navy dashed link between the two rings.
- Scene 11: the bands read "both: fixed n" and "both: T in K".
- Scene 16: before the board clears, the memory card, two summary lines and a small bath rig. The four card frames appear on "four gas laws" and each card's content writes on its law's name.
- Key notes: five one-line notes at 36 px.

## Cue check
All `K(...)` phrases resolve against the provisional lesson.json (SSR load of all 17 scenes, 0 errors). Phrases that occur twice in a scene and take their first occurrence on purpose: charles-calc "two ninety-three point" and "three thirty-three point" (the conversion), feedback-2 "about seven percent" (the ratio row). Holds: hook 884 to 974 (countdown), attempt 1 and attempt 2 10 s each (ring from "Pause here").

## Checks
- Typecheck clean (scoped tsconfig).
- SSR layout lint (187 frames): clean apart from intended overlaps (the centre chip straddling the final cards; the countdown label inside the question card).
- Real-still sweep every 3 s (170 stills, `work/tsc-scope/c11m2d/sw18/`), read in full. Fixed from it: thermometer labels on the clamp rod (all rigs), the "−273 °C" label on the dashed line, the "T (°C)" axis label touching the 100 tick, the "−273.15" label crossed by the navy line, a "push × 2" tag that stayed while the push fell, the empty lower halves of scenes 5 and 6, invisible flask particles (now larger), the volume-line label on the dashed line, the calculation rig overlapping the givens card, the split feedback-2 row with gaps.

## Check at playback speed
- Scene 1 cross-fade off v17's frame (the cover disappears in the fade).
- Scene 2 the stepping heat-up and points; scene 3 the slider and the box shrinking with slower particles; scene 5 the lid sliding out; scene 9 the readout climbing with the trails.
- Scene 7 the stirring rod and the crossed rig; scene 10 the two graphs meeting.

## Final grade
Grade runs: 1 `PASS WITH WARNINGS: 0 failures, 2 warnings` (attempt 1 60% bare, feedback 1 52%); 2 `PASS WITH WARNINGS: 0 failures, 1 warning` (attempt 1); 3 `PASS: 0 failures, 0 warnings` (after the attempt cards were rewrapped at 48 px with larger pictures). Report: `out/explainer/Explainer-chem-y11-m2-v18/grade/`. Builder's grade: A. Watch points: scene 2's graph is mostly empty on the left until the extrapolation (by design: the line reaches back there), scene 4's right panel fills on cue, scene 16's first part is light before the cards.

## Review 5 fixes (1 Dec 2026)
Source: `work/visual-review-2026-11-30/chem-m2-review-5.md`. V18-2 (the hook countdown in the docs lesson.json) is a Codex brief, not touched here.
- V18-1 (root ruling 1 Dec 2026): the Boyle card no longer has a "T in K" tag (`final.tsx`, `tk: false`). Boyle's law holds T fixed but has no T in it; only Charles and Gay-Lussac keep the tag. Design lines for the final frame and scene 16 updated with the dated note. v19 opens on `V18Final`, so its opening follows; v19's `LAWS[0].tk` set false too.
- V18-3: the stills the review used predate the builder's label move (the label was already right of the clamp rod, x 794). It is now centred above the thermometer, just above the beaker rim (`FlaskRig`), so it reads as the thermometer's reading and nothing crosses it.
- V18-4: new `ThermoCol` in `parts.tsx`: it covers the painted "hot" column (native bore x 87 to 131, never stretched) and draws a coded column whose top follows the temperature (native y = 1400 - 12.5 T: 20 °C low, 60 °C at mid height, 80 °C at the painted top). Wired into `BathRig` (from the label's number, or `tC`) and `FlaskRig` (`tC`). Scene 1 holds 20 °C (the "80 °C?" label is the question); scene 2 rises with each heating step; scene 8 rises 20 to 60 °C with the warm-up; scene 9 rises with the readout. The stand-alone thermometers in scenes 4 and 6 (no reading) are unchanged.
- V18-5: scene 2 tag now "about +1.8 mL every 10 °C".
- V18-6: scene 9's temperature and pressure start rising 20 frames after "warm the flask" (they reach 60 °C and 113.6 kPa by "pressure rises", as before).
- Grade after the fixes: `PASS: 0 failures, 0 warnings` (sheet read; the coded columns show low at 20 °C and high at 60 to 80 °C). Typecheck clean for this lesson.
