# chem-y11-m2-v08 (limiting and excess reagents): pre-build notes, 1 Dec 2026

**Built on PROVISIONAL timing.** Word times come from `work/chem-prebuild/c-y11-m2-v08/lesson.json` (estimates). `common.ts` carries `PROVISIONAL = true` and the comment naming `docs/production/claude-pm/lessons/c-y11-m2-v08/measured/lesson.json`. Every change is keyed to a cue phrase; re-grade after the switch.

Design: `docs/production/claude-pm/lessons/chem-y11-m2-v08.md` (Revision 3).

## Files
- `src/explainer/lessons/chem-y11-m2-v08/`: `common.ts` (provisional lesson, `cue`/`K`, holds, plates, the slider formula), `parts.tsx` (re-exports the M2 V07 chain and M2 V06's ball molecules; new: the runs meter and the violet run box), `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 10), `s3.tsx` (11 to 16; exports `FinalBoard8`, `HF8`, `flaskBox`, `READING8`, `NEXT8` for chem-y11-m2-v09's opening), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and entry `config_y11c_m2v08`.
- `work/tsc-scope/tsconfig.c11-m2-v08.json`.

## Opening and final frames
- Opens on chem-y11-m2-v07's real final frame: `FinalBoard7` imported read-only from `chem-y11-m2-v07/s3.tsx` (its "Next" chip fades over the first 10 frames).
- Final frame (m2-v09 opens on it): the balance with `y11c-flask-chips-acid-plug-fizz-v1.png` on its pan, readout "150.62 g", a coded wisp labelled "CO₂(g)", the equation, "2.00 g CaCO₃: limiting", "HCl: excess", two lines naming the chips, "the gas escapes: how much?", the bridge icon and the "Next" chip. **For the v09 builder:** import `FinalBoard8` (all props default to 1) rather than redrawing.

## Plates (all exist; alpha boxes measured 1 Dec)
ribbon, oxide dish, `y11c-gas-jar-v1.png`, balance, `y11c-sample-sodium-oil-v1.png`, `y11c-gas-jar-chlorine-v1.png`, `y11c-flask-chips-acid-plug-v1.png` and `-fizz-v1.png`, `y11c-sample-aluminium-v1.png`, `y11c-sample-sulfur-v1.png`, `m5x-bunsen-burner-v1.png`. No plate missing.

## Departures (with reasons)
- **Scene 1 ring** runs over the last 90 frames (the provisional hook has no hold), full from "Make a prediction"; key it to the measured hold if the voiced lesson has one.
- **Scene 2** opens on the one-run ball equation drawn large at the centre ("each run: 2 H₂ + 1 O₂ → 2 H₂O"), which shrinks to the top right when the tray fills (fill from the first frame).
- **Scene 3** runs meter arrives on "What matters" (the bold cue "coefficient" is 30 frames from the scene end in the provisional timing).
- **Scene 6** keeps the oxygen-slider stage (gas jar, dish, readouts, runs bars, slider) on screen for the whole scene, so it is not empty before "sixteen point six"; the sweep runs from "That needs six" to "only have four" and snaps back.
- **Scene 7** shows the conservation stage under the rows from the first frame; the output bars grow from "Out come".
- **Scenes 9, feedback 1 and 2** add a one-line summary of what is asked (fill; the question is already given).
- Sodium plate caption "Na: silvery, under oil" in the givens box (describes the plate).

## Cue check
Scratch `cuecheck.py`: 0 missing.

## Playback checks for root
- Scene 2: three runs snapping into six waters with the run counter; the leftover O₂ ring.
- Scene 4: the compare gate ring and the teal spans from the limiting pier only.
- Scene 6: the slider sweep, the runs bars meeting, MgO formed climbing to 16.6 g and snapping back.
- Scene 15: flask cross-fade to fizzing on "gas bubbles out".

## Dense sweep
48-frame sweeps read in full; fixed: the empty scene 2 opening, the scene 9 opening, feedback 1 and 2 openings, the conclusion transition, and the NaCl framed answer overlapping the plates. Last sweep: 0 failures, 10 warnings (sparse openings, attempt cards before "Pause here").

## Grade
`npm run grade:explainer -- Explainer-chem-y11-m2-v08`: PASS WITH WARNINGS, 0 failures, 1 warning (mg-compare at its sample, 54% bare, before the rows). Builder's honest grade: A. Report: `out/explainer/Explainer-chem-y11-m2-v08/grade/Explainer-chem-y11-m2-v08-grade.md`.

## Review 1 fixes (1 Dec 2026, `work/visual-review-2026-11-30/chem-m2-review-1.md`)
- Provisional lesson file: `hook-prediction` now has a 3 s countdown hold (holdSeconds 3, holdKind countdown, planningResponseInterval, responseHold 648 to 738, duration 738); `RingPred` is keyed to `hold('hook-prediction')`. Codex must carry this into `docs/production/claude-pm/lessons/c-y11-m2-v08/lesson.json` before voicing.
- Scene 7 conservation stack `SK = 40`, so the "O₂ 4.0" and "3.92" bar labels draw; the "out" total reads "14.0 g" (one decimal place, as "in"). The "excess" chip moved to x 1030 and "start − used" to x 1230, off the framed tick.
- Feedback 2: the builder note "(shown 16.04)" removed; the line reads "MM(CH₄) = 12.01 + 4(1.008) = 16.042 g mol⁻¹" (16.042 used throughout; the existing rounding tag stays).
- Pen rings centred from measured widths: scene 5 on the result "0.125"; scene 10 on "plenty" inside the chip.
- Scene 5 "oxygen" chip at y 880 and its red tag at y 915 (out of the bottom 12%).
- Scene 9 "n(NaCl) = 0.435 × 2 ÷ 2" appears on "one to one", not at frame 0. Scene 6 m(O₂) readout shows one decimal place (4.0 g as given) and 6.58 g at the top of the sweep.
- Exports `FinalBoard8`, `HF8`, `flaskBox` and the final frame are unchanged.
- Grade (run 1): PASS WITH WARNINGS, 0 failures, 1 warning (counting-runs at its first second, 52% bare, before the runs group; the +90 frame hook moved the sample). Sheet and the hook hold still checked by eye. Honest grade: A.
