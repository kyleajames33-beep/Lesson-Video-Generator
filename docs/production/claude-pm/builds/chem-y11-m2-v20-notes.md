# chem-y11-m2-v20 (gas volumes in reactions): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v20/lesson.json` (`PROVISIONAL = true`). When voiced, switch to `docs/production/claude-pm/lessons/c-y11-m2-v20/measured/lesson.json`; every change is keyed to a cue phrase or to `dur()`/`hold()` (no fixed frame counts). Design: `docs/production/claude-pm/lessons/chem-y11-m2-v20.md` (Revision 4).

## Files
- `src/explainer/lessons/chem-y11-m2-v20/`:
  - `common.ts`: lookups, holds, plates (syringe pair, thermometer, fizzing flask via M2 V19; the plugged fizzing flask via M2 V09 for the thumbnail; the acid, chips and spent bunged flasks placed on the fizzing plate's alpha box so the four states line up; upturned burette; marble chips in acid; opened sparkling-water bottle; aluminium in acid; peroxide flask), the numbers with load-time checks (illustrative readings; 63%; 5.99 × 10⁻³ mol acid needed; n(CO₂) 2.94 × 10⁻³ mol and 0.294 g; wrong routes 0.287 and 0.313 g; A1 2.00, 3.00 × 10⁻³ mol, 74.4 mL, slip 49.6; A2 1.99, 3.98 × 10⁻³ mol, slip 3.87).
  - `parts.tsx`: re-exports the M2 V19 parts. New: `Rig20` (V19's final-frame rig with the flask state cross-faded), `Queue` (the displacement window), `Bubbles`, `fzPt`.
  - `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 9), `s3.tsx` (10 to 15), `final.tsx` (`V20Final`, exported for chem-y11-m3-v01), `scenes.tsx`, `assets.ts`, `config.ts` (key notes at least 45 s).
- `src/explainer/registry.ts`: import and `config_y11c_m2v20` entry.
- `work/tsc-scope/tsconfig.c11-m2-v20.json`.
- `work/chem-prebuild/c-y11-m2-v20/lesson.json` (provisional copy only; see "For root").

## For root
- **Prediction hold added to the provisional copy.** hook-prediction had `holdSeconds 0`; the design wants a 3 s countdown. The provisional copy now has holdSeconds 3, holdKind "countdown", planningResponseInterval {countdownSeconds 3}, responseHold 987 to 1077, durationInFrames 1077. Carry this into the measured lesson.json when voiced.
- Opens on chem-y11-m2-v19's real final frame (`V19Final`, imported read-only), cross-fading over 20 frames into the same rig with this video's heading.
- The set-up's timer carries into the progress scene: the scrubber starts where scene 3's clock stopped (provisional timing: about 23 s), so the plunger never jumps back to 0 mL.

## Plates
All exist (Glob 1 Dec), including the four bunged-flask states, `y11c-burette-upturned-start-v1.png`, `m6-marble-chips-acid-v1.png`, `c1-sparkling-bottle-open-v1.png`, `y11c-aluminium-acid-v1.png`, `y11c-flask-peroxide-mno2-plug-fizz-v1.png`. Missing: none. The barometer is a coded readout (design).

## Departures (with reasons)
- Scene 1: the plunger keeps creeping (3 → 8 mL) with the wisps while the hook is spoken; the earlier practical is a small card (the plugged fizzing flask plate, a coded falling mass line, "149.80 g").
- Scene 2: the 0.300 g bar is on screen from the first frame; the 0.600 g bar grows on "Twice the chips" with the grey "theoretical" tag; the memory-line thumbnail is the text card, labelled "an earlier video".
- Scene 3: the bung "seat" is a teal outline that dips once (the plate already shows the bung); the timer and the plunger follow the illustrative curve from "start the timer". The displacement window is a coded queue (each CO₂ particle made pushes one particle into the syringe), not a particle-box run: the idea is one-for-one displacement, which a random gas run cannot show. The particles jitter so they visibly move.
- Scene 4: the table is a strip under the graph (12 columns); readouts, progress bar, the three "finished" ticks, the progress gloss, the 1 : 1 chip and the framed 63% sit in the right column; the flask thumbnail cross-fades to spent on "it stops".
- Scene 5: the rig at two-thirds scale (spent flask) with a warm glow and the plunger 1.5 mL further out from "warms the gas" until "back at room"; the rates inset is a particle-box run of acid particles around a shrinking coded chip (particles removed as the acid is used). The room thermometer (plate) and the coded barometer are on screen from the first frame and are ringed on "record the room's"; the conditions strip changes on "one point three".
- Scene 6: rows 1 and 2 are struck by a red outline with a strike line; row 3 ticks and the framed "PV = nRT with the measured T and P" follows.
- Scene 7: "m(CaCO₃) = ?" holds the right side until "n equals P"; the equation's CaCO₃ and CO₂ are ringed on "one calcium carbonate"; the crossed mL slip and its tag leave on "Finally, the mass". Rows stay solid at 36 to 46 px.
- Scene 8: the chips-in-a-tube improvement is a coded small tube inside the flask that tilts by code (no hand).
- Scene 14: the conclusion's first part shows the memory card, the volume-time graph and three summary lines before the final layout.

## Cue check
All `K(...)` phrases resolve against the provisional lesson.json (SSR load of all 15 scenes, 0 errors). One phrase occurs twice and takes its first occurrence on purpose: volume-counts-gas "twice the moles". Holds: hook 987 to 1077 (countdown), attempts 10 s each (ring from "Pause here").

## Checks
- Typecheck clean (scoped tsconfig).
- SSR layout lint (165 frames): clean after fixes.

## Check at playback speed
- Scene 1 cross-fade off v19's frame; scene 3 the flask states, the bung seat, the queue; scene 4 the scrubber, curve, plunger and progress bar together; scene 5 the warm-up and settle; scene 8 the tilt; scene 14 the bubbles.

## Final grade
Grade runs: 1 `FAIL: 1 failure, 3 warnings` (volume-to-mass 63% bare); 2 `PASS WITH WARNINGS: 0 failures, 1 warning` (feedback 1 52%); 3 `PASS: 0 failures, 0 warnings`. Real-still sweep every 3 s (159 stills, `work/tsc-scope/c11m2d/sw20/`), read in full; fixed from it: the syringe label under the givens card, the cut-away title on the syringe label, the conditions strip text overflowing its box, the third conditions row overlapping the framed line, the empty lower halves of scenes 6 and 8 (rig thumbnail, larger rig and bars), the thermometer label on its plate, tiny syringe tick labels in scaled rigs (ticks off there). Report: `out/explainer/Explainer-chem-y11-m2-v20/grade/`. Builder's grade: A. Watch points: scene 2 (two bars) and the feedback scenes are light before their rows arrive; the syringe plunger at 0 mL sits a little inside the barrel (painted plunger shorter than the barrel).

## Review 5 fixes (1 Dec 2026)
Source: `work/visual-review-2026-11-30/chem-m2-review-5.md`.
- V20-1 (root ruling 1 Dec 2026): the strike is on the method, never the fact. Scene 3 chip "collect over water" is struck in red, with a red cross on the burette plate; the reason stays unstruck as the red tag "CO₂ dissolves: reads low". Design scene 3 updated with the dated note.
- V20-2 (root ruling: mask, do not stretch): `Rig20` takes a `bung` option. Until "push the bung", an SVG mask removes the painted bung (native x 450 to 648, y 306 to 476) from the flask plates, the rim's front edge and neck walls are redrawn in code, and a coded bung waits 60 px above the neck while the acid and chips go in. On "push the bung" it slides down over 18 frames into the painted bung's place, then the mask fades out over 8 frames, handing over to the painted bung before the fizzing plate fades in. The design text for scene 3 still says "a short coded seat motion of the bung outline"; root may want to update it.
- V20-3: the CO₂ that escapes before sealing (scene 8) is drawn in the CO₂ colour.
- V20-4: the scrub back to t = 60 s starts on "at sixty seconds" (24 frames), so 45.0 mL and 63% show as they are spoken. The flask thumbnail follows the scrubbed clock (fizzing with chips while t < 270 s, spent after), and the finished-state checklist ("flat line, no chips left, acid in excess") steps back to 30% while the clock reads 60 s.
- V20-5: the unspoken mL slip chip and tag in scene 7 are removed.
- V20-6: "71.0 mL at 21.0 °C, 101.3 kPa" raised to baseline y 925.
- V20-7: scene 6 tag now "at 25 °C, 100 kPa: no correction needed".
- Real stills checked at scene 3 frames 100, 140, 165, 200 and 460 (bung above, sliding, handed over; struck method chip) and scene 4 frame 800 (t = 60 s, fizzing thumbnail).
- Grade after the fixes: `PASS: 0 failures, 0 warnings` (sheet read). Typecheck clean for this lesson.
