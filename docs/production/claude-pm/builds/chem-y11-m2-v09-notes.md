# chem-y11-m2-v09 (a mass-balance investigation): pre-build, 1 Dec 2026

Built on PROVISIONAL timing: `common.ts` imports `work/chem-prebuild/c-y11-m2-v09/lesson.json` (`PROVISIONAL = true`). When voiced, switch the import to `docs/production/claude-pm/lessons/c-y11-m2-v09/measured/lesson.json`; every change is keyed to a cue phrase, so it re-times itself. Design: `docs/production/claude-pm/lessons/chem-y11-m2-v09.md` (Revision 4).

## Files
- `src/explainer/lessons/chem-y11-m2-v09/`:
  - `common.ts`: lesson lookups, `cue`/`K`, holds, plates (measured alpha boxes), the data table (with load-time checks of 148.62 + 2.00 = 150.62, 0.88 g predicted, run losses, mean, 7%).
  - `parts.tsx`: re-exports the M2 V04 chain and imports M2 V01's `Boundary` and `Wisps` (read-only). New: the rig (balance with one of the three plugged-flask plates cross-fading on the pan, native-point mapping), droplets, the neck close-up, the results table, comparison bars, the time scrubber, the run curve and mini graph, a mini beam, a cursor, coded chips.
  - `opening.tsx`: STAND-IN for chem-y11-m2-v08's final frame (see below).
  - `final.tsx`: `V09Final` and its parts (exported for chem-y11-ws-v07; chem-y11-m2-v10's stand-in imports `R09`).
  - `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 9), `s3.tsx` (10 to 15), `scenes.tsx`, `assets.ts`, `config.ts` (key notes `Math.max(1350, d)`).
- `src/explainer/registry.ts`: import and `config_y11c_m2v09` entry after the other chem-y11-m2 entries.
- Harness: `work/tsc-scope/tsconfig.c11-m2-v09.json`, `work/tsc-scope/c11m2/` (SSR layout harness for v09 to v11, reusing `c25/ssr`'s run and shim read-only).

## For root
- **Opening is a stand-in.** chem-y11-m2-v08 had no exported final frame when this was built (another agent builds it in parallel). `opening.tsx` draws v08's design final frame: heading "Limiting and excess reagents", M2 V02's small N-to-n bridge, the Next chip, balance with the fizzing plugged flask at 150.62 g, slate CO2(g) wisp, equation strip, teal "2.00 g CaCO3: limiting", amber "HCl: excess", amber "the gas escapes: how much?". Re-match to v08's real final frame (or import it) once v08 exists. Scene 1 imports `V08Top` (heading, bridge, Next chip) and the geometry `R08`/`EQ08`/`CHIP08`.
- **Hold misplaced in lesson.json.** The source `c-y11-m2-v09/lesson.json` puts the 3 s countdown hold on scene 3 (`prediction`), but the design's prediction countdown belongs to scene 6 (`runs-prediction`, "...or did something extra get in?"). Fix `holdSeconds`/`holdKind` before voicing. The build adapts: scene 6 draws the kit `Countdown` only if its hold is over 0.2 s; scene 3 simply holds the framed prediction during its 3 s (the grade's "countdown not detected" warning on scene 3 is this).

## Plates
All design plates exist and are used at uniform scale (plate check brief 242): balance, the three plugged flasks (start, fizz, spent; one canvas), chips and powder watch glasses (left glass masked by code), open marble beaker (scene 8 "no plug"), bicarbonate fizz beaker (attempt 1), green CuCO3 crucible, and M2 V01's clear, precipitate and empty beakers (closed check). None missing.

## Departures (with reasons)
- Late final cues (under 1 s before a cut) moved to the nearest earlier phrase: scene 2 chip on "any mass the balance"; scene 4 constant-mass block on "That's constant mass", tag on "can't detect"; scene 5 framed 0.82 g on "which is zero point eight two" (row starts on "So the mass lost"); scene 7 pushed bar on "making the measured loss"; scene 8 98.42 g on "nothing crosses"; scene 9 framed judgement on "That's evidence that supports"; scene 11 slip on "Saying the extra" (strike on "the classic mistake").
- Scene 1: the heading writes on "how much gas left" (design), so the top left is open until then; the CO2(g) label sits beside the plug, not above it (it hit the heading).
- Scene 2: the neck close-up is on screen from the first frame (fill rule); wisps start on "passes through it", droplets on "tiny droplets".
- Scene 3: the balance thumbnail sits top right (the heading is top left); the masked chips watch glass fills the lower left until the hypothesis writes.
- Scene 4: a weighings block ("flask + acid + plug: ? g", "chips: ? g", "start: ? g") fills as each reading is taken, then the framed sum; the flask waits on a bench line right of the balance. The chips are tipped in from the watch glass beside the neck with the plug drawn in place (no plate without a plug): check at playback.
- Scene 5: the y-axis title is written above the axis (rotated title collided with tick labels).
- Scene 6: the run 1 bar is on screen from the first frame (measured in scene 5); graph thumbnail omitted (space), a spent-flask balance thumbnail instead.
- Scene 8: the problem/fix card writes on "each improvement"; until "no gas forms" the lower right shows the plugged flask on its balance ("with the plug: spray caught"), then the closed check (pour by code, 98.42 g steady).
- Scene 14: the summary table and small graph are on screen from the first frame; "explain any gap" rings the mean row.
- Key notes trimmed to five shorter bullets (the first version tripped the dense-notes warning).

## Cue check
All `K(...)` phrases resolve against the provisional lesson.json (loaded by `npx tsx` before registering: `ok 15`). Response holds come from `hold()`: attempt 1 frames 634 to 934, attempt 2 940 to 1240, ring from "Pause here".

## Checks
- Typecheck: `npx tsc -p work/tsc-scope/tsconfig.c11-m2-v09.json --noEmit`: clean for this lesson.
- Dense layout sweep (SSR harness, 40 samples per scene, 600 frames): no text overlaps, nothing under 26 px, nothing in the bottom 12%, nothing past an edge (remaining hits are plate-on-plate by design and the scene 8 stage cross-fade). Fixed on the way: the heading over CO2(g), the close-up caption under the chip, the y-axis title over tick labels, "likely" over a fading chip, the no-chips note over the curve and tick labels, the method's sum row over the crossed reading, a 25 px balance display.
- Stills at 0.5 scale checked for the in-between motion: scene 1 falling reading, scene 2 close-up with wisps and droplets, scene 4 weighing and the pour, scene 5 scrubber mid-run, scene 7 molecules, scene 8 pour and steady 98.42 g, scene 9 boundary flash.
- Grade (3 runs): `PASS WITH WARNINGS: 0 failures, 1 warnings` (the scene 3 hold, above). Report: `out/explainer/Explainer-chem-y11-m2-v09/grade/`.

## Check at playback speed
- Scene 1 rig growth out of the stand-in frame; the reading ticking down.
- Scene 4 flask moves between bench and pan; the watch glass tilting and the coded chips falling past the plug; the fizz plate swap.
- Scene 5 the 0 to 270 s scrubber sweep (about 13 s) with points dropping and table rows lighting.
- Scene 7 molecule drift and the air-to-CO2 swap; scene 8 the beaker pour and plate swap to precipitate.
- Scene 14 to 15 cross-fade back to `V09Final`.

Grade: PASS, 0 failures, 1 warning (lesson.json hold). Builder's grade: A, pending root.

## Review 2 fixes (1 Dec 2026, work/visual-review-2026-11-30/chem-m2-review-2.md)
- V09-1: scene 7 mini beam now tips to the CO2 (left) pan on "a little more" (tilt -0.22).
- V09-2: scene 4 plug out for the pour. New `OpenFlask` in parts.tsx: while the plug is out the flask plates are cropped above native y 560 (uniform scale, no stretch), a coded open neck (glass gradient sampled from the plates' own neck row) and lip are drawn, and a coded cotton wool plug lifts out and is held aside to the left. Sequence: flask to the pan on "Then", plug out, watch glass over the open neck, chips fall in, plug back in on "replace the plug", then the reading. Display blank while the plug is off the pan.
- V09-3: the post-tip readout starts at t = 4 s (first value 150.58 g, the crossed reading), never 150.62 g.
- V09-4: hold moved in `work/chem-prebuild/c-y11-m2-v09/lesson.json` (prediction 0 s visual, 1234 frames; runs-prediction 3 s countdown, 912 frames, responseHold 822 to 912). Scene 6 ring moved to (1730, 830) clear of the mean box. Codex still to apply the same to docs/production/claude-pm/lessons/c-y11-m2-v09/lesson.json.
- V09-5: key note 4 "Too small: CO_2 likely kept inside."
- V09-6: results table headers shrink to fit their columns; scene 5 table colW [116, 140, 190] at x 1384.
- Opening: the stand-in is replaced by chem-y11-m2-v08's real final frame (`FinalBoard8`, `HF8` imported read-only; opening.tsx now wraps them). Scene 1 frame 0 is v08's last frame; bridge icon, Next chip and info lines fade; v08's balance and flask hand over to this lesson's rig at the same geometry (fk = 330/400), then the rig grows; the equation, chips and gas chip stay where v08 left them. The falling readout, "mass destroyed?" and the crucible moved down to fit.
- Grade after fixes (1 run): `PASS: 0 failures, 0 warnings`. Sheet checked by eye; stills checked for the plug lift, pour and return, the v08 hand-over and the beam.
- Check at playback: the plug lift and return in scene 4 (timing between "tip in the chips" and "replace the plug" is about 1.3 s, so the plug returns just after the phrase).

Grade: PASS, 0 failures, 0 warnings. Builder's grade: A, pending root.
