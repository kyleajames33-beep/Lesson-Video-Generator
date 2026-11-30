# chem-y11-m2-v19 (the ideal gas law): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v19/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v19/measured/lesson.json`; every change is keyed to a cue phrase or to `dur()`/`hold()` (no fixed frame counts). Design: `docs/production/claude-pm/lessons/chem-y11-m2-v19.md` (Revision 3).

## Files
- `src/explainer/lessons/chem-y11-m2-v19/`:
  - `common.ts`: lookups, holds, plates (syringe pair and thermometer via M2 V18; weather balloon; fizzing bunged flask with its delivery-tube end from the Codex record; round flask), the numbers with load-time checks (R 8.314; 24.79 and 22.71; 6.63 L and slip 0.656; 31.3 L, × 2.5, × 0.83; A1 0.0856 mol, 2.40 g, slip 32.2 g; A2 234 kPa, slip 200).
  - `parts.tsx`: re-exports the M2 V18 parts. New: `eq` (colours P, V, n, R, T in their roles), `MiniCard` (the four law cards, small, for the corners), `Slider3` (factor slider), `GasSyr` (the gas syringe mirrored so its nozzle faces left, coded ticks every 10 mL, plunger at a volume), `Wisps` (CO₂ wisps along the tube).
  - `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 10), `s3.tsx` (11 to 16), `final.tsx` (`V19Final`, exported for chem-y11-m2-v20), `scenes.tsx`, `assets.ts`, `config.ts` (key notes at least 45 s).
- `src/explainer/registry.ts`: import and `config_y11c_m2v19` entry.
- `work/tsc-scope/tsconfig.c11-m2-v19.json`.
- `work/chem-prebuild/c-y11-m2-v19/lesson.json` (provisional copy only; see "For root").

## For root
- **Prediction hold added to the provisional copy.** hook-prediction had `holdSeconds 0`; the design wants a 3 s countdown. The provisional copy now has holdSeconds 3, holdKind "countdown", planningResponseInterval {countdownSeconds 3}, responseHold 895 to 985, durationInFrames 985. Carry this into the measured lesson.json when voiced.
- Opens on chem-y11-m2-v18's real final frame (`V18Final`, imported read-only): the four cards stay while each fixed-quantity chip is ringed as it is named, the Next chip fades over the first 20 frames, and the board changes on "So try this" (cards to the corners, syringe at the centre).
- The final frame (`V19Final`) is the design's handoff: fizzing bunged flask, coded tube, gas syringe nozzle-left at 3 mL (plunger just moving), CO₂ wisps, "room: 21.0 °C, 101.3 kPa", "PV = nRT" card, amber chip, Next chip.

## Plates
All exist (Glob 1 Dec): syringe pair, thermometer, `phys-y11-balloon-v1.png`, `y11c-flask-chips-acid-bung-fizz-v1.png`, `c8-round-flask-v1.png`. Missing: none.

## Departures (with reasons)
- Scene 1: the prediction is a thought experiment, so the plunger is covered by an amber "V × ?" panel while the particles double (injection) and speed up (temperature timeline); this avoids showing a fixed plunger at "same P".
- Scene 2: one run (n by injection, T by its temperature timeline, P by the piston); the start volume is 0.7 of the painted plunger position so × 4 fits inside the barrel. The V factor readout and slider factors are the stated ideal factors.
- Scene 3: the four law cards stay small in the corners (from scene 1) to fill the frame around the equation build.
- Scene 4: the fixed symbols and R are hidden behind slate covers; the remaining law appears under the equation and the matching corner card ticks.
- Scene 5: the five unit boxes are on screen from the first frame (main visual) and are ringed in turn from "So put pressure"; a small syringe beside the crossed "mL" and the thermometer beside the crossed "°C".
- Scene 6: the two data-sheet cards are on screen from the first frame (labelled "data sheet (an earlier video)") and tick on their cues; pen arrows to the "PV = nRT" card on "all along".
- Scene 7: "V = ?" with the question's values holds the right side until "Rearranged"; an O₂ syringe (particle-box run) sits under the givens.
- Scene 8: two particle windows, "state 1" and "state 2: less V, hotter", with "same particles: n fixed", around the equation.
- Scene 9: "V₂ = ?" holds the right side until "In kelvin"; the balloon rises on "It rises until" and grows uniformly (linear size × cube root of 31.3 ÷ 15.0) on "thirty-one point three".
- Scene 10: three particle-box runs: everyday (small radius), crowded (radius 14, piston pushed in on "at high pressure", own size drawn), cold (temperature drops on "at low temperature"; a pairing reaction switches on at "start to stick"; pairs are removed on "into a liquid" while a coded liquid layer grows).
- Scene 14: two syringes, state 1 (500 mL) and state 2 (half the volume), beside the feedback rows.

## Cue check
All `K(...)` phrases resolve against the provisional lesson.json (SSR load of all 16 scenes, 0 errors). One phrase occurs twice and takes its first occurrence on purpose: molar-volume-check "V equals n" (the second is inside "P V equals n R T all along"). Holds: hook 895 to 985 (countdown), attempts 10 s each (ring from "Pause here").

## Checks
- Typecheck clean (scoped tsconfig).
- SSR layout lint (176 frames): clean apart from the intended centre chip on the opening cards.

## Check at playback speed
- Scene 1 the rings on the chips as each law is named, and the change to the syringe stage.
- Scene 2 the plunger doubling, doubling again, then halving with the sliders; scene 4 the covers; scene 9 the balloon rising and growing; scene 10 the crowding and the cold pairing.

## Final grade
Grade runs: 1 `FAIL: 1 failure, 4 warnings` (ideal-gas-calc 63% bare); 2 `PASS WITH WARNINGS: 0 failures, 5 warnings`; 3 `PASS WITH WARNINGS: 0 failures, 3 warnings`; 4 (last allowed) `PASS WITH WARNINGS: 0 failures, 2 warnings` (ideal-gas-calc opening 52% bare before the givens are spoken; attempt 2 card 52%). Real-still sweep every 3 s (164 stills, `work/tsc-scope/c11m2d/sw19/`), read in full; fixed from it: the scene 2 plunger running off the left edge, the combined-law windows and their label on the arrow, the why-ideal windows (taller, chips below), small unit pictures, the feedback 2 syringes. Report: `out/explainer/Explainer-chem-y11-m2-v19/grade/`. Builder's grade: A- (two thin opening frames, both warnings, no failures).

## Review 5 fixes (1 Dec 2026)
Source: `work/visual-review-2026-11-30/chem-m2-review-5.md`. V19-5 needs no fix (kept).
- Opening: inherits V18-1 through `V18Final` (no "T in K" tag on the Boyle card). `LAWS[0].tk` set false. The v19 design (line 26, "T in K tags on three cards") still says three; root to update it (outside this task's files).
- V19-1: "real gases: very close" with its tick now sits directly under the everyday window (x 96, y 742); the three assumption chips moved down one row (32 px); the middle column carries only "own size matters".
- V19-2 (narration, not edited; for root before voicing). Proposed replacement for the first sentence of `conclusion-handoff`:
  "So P V equals n R T combines the simple laws, because each simple law links two quantities, and those effects multiply."
  No cue phrase in the build depends on the changed words ("So P V" and "Fix any two" are unchanged).
- V19-3: the unspoken Celsius slip chip and tag in scene 7 are removed. In their place, a small card keeps the units the calculation needs in view: "R = 8.314 works with P in kPa, V in L, T in K, n in mol" (from scene 5). This also clears the scene's sparse-frame warning.
- V19-4: accepted as is. "P₁ = 100 kPa" is the site example's value and the narration's "a hundred kilopascals"; the answer is given to 3 s.f.
- Attempt 2 sparse warning: the card now shows the question's two states as two syringes, "500 mL, 25 °C, 100 kPa" and "250 mL, 75 °C, P = ?", with the gas columns in a 2 : 1 ratio. No answer is shown.
- Grade after the fixes: `PASS: 0 failures, 0 warnings` (both sparse warnings cleared; sheet read). Typecheck clean for this lesson.
