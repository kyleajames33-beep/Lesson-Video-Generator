# chem-y11-m2-v05 (empirical formulae): pre-build notes, 1 Dec 2026

**Built on PROVISIONAL timing.** Word times come from `work/chem-prebuild/c-y11-m2-v05/lesson.json` (estimates). `common.ts` carries `PROVISIONAL = true` and the comment naming the measured file to switch to when voiced. Every change is keyed to a cue phrase, so the switch re-times the whole video; re-grade after it.

Design: `docs/production/claude-pm/lessons/chem-y11-m2-v05.md` (Revision 4).

## Files
- `src/explainer/lessons/chem-y11-m2-v05/`: `common.ts` (provisional lesson, `cue`/`K`, holds, plates with measured alpha boxes, the data table), `parts.tsx` (re-exports the M2 V04 chain; new: element tiles, copper sulfate and magnesium sulfate tiles, water icon, hydrate unit, the two-segment mass bar, the thin method strip, share bars, balance with a coded display, the water slider), `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 10), `s3.tsx` (11 to 16), `scenes.tsx`, `assets.ts`, `config.ts` (key notes at least 1350 frames).
- `src/explainer/registry.ts`: import and entry `config_y11c_m2v05`.
- `work/tsc-scope/tsconfig.c11-m2-v05.json`.

## Plates (all exist; alpha boxes measured 1 Dec)
`y11c-cuso4-crucible-lid-white-v1.png` (opening, scenes 1 to 3), `y11c-top-pan-balance-v1.png` (scenes 5 to 8 as the 100 g balance; attempt 1 card), `m5x-vinegar-bottle-v1.png` (scene 10), `m5-g02b-open-crucible-v1.png` (attempt 2 card, feedback 2). No plate missing.

## Departures from the design (with reasons)
- **Opening frame.** `chem-y11-ws-v05` is not built, so its final frame is drawn here from its design's "Final frame" line (crucible with a coded steam wisp, two-segment mass bar, "CuSO₄ · ? H₂O", the "Next" chip). If ws-v05 is built later, swap `OpeningBoard` for an import of its real final frame.
- **Final frame.** Built from copies of m2-v06's `FePanel` and `Eq` (they are not exported from `chem-y11-m2-v06/s1.tsx`, which I must not edit), drawn with v06's own `Rich`, `Sx`, `Chip` and `Atom` so the seam matches; the equation's coefficient colour is v06's frame-0 value `#b86e0a`; no "last video" tag. It is sparse by design (v06's opening frame): the checker's dense sweep warns on it.
- **Scene 1 to 4 extras for fill-from-first-frame:** scene 4 opens on the hydrate unit large with "what we just found: a ratio of particles in simplest whole numbers" (spoken line), which moves right when glucose arrives; scene 5's four step cards show "step 1" to "step 4" outlines until each is spoken; scene 6 adds a "compound by mass" share bar; the prediction adds the 100 g balance; feedback 2 adds a "Find x" line; scene 15 shows "iron 70% of the mass / atoms 2 Fe : 3 O / atoms join by count" and five element tiles between "iron oxide" and "ratios" (all gone before the final frame).
- **Method strip** is a thin row at y 112 (not the very top) so it clears the subject label.
- **Scene 3** regroups into two hydrate units (not three) to keep the waters inside the centre column.
- **Key notes** trimmed to stay under the checker's 480-character density line (note 1 "actual atoms per molecule"; note 5 "Molecular ÷ empirical molar mass = whole n; multiply subscripts by n").
- Count-slider readouts and every number are computed from the data table (`CS`, `perCu`, `waterN`).

## Cue check
`cuecheck.py` (scratch script: every `K(...)` phrase found in its scene's provisional captions, in the stated occurrence): 0 missing. Phrases with hyphenated numbers use the hyphen ("fifty-five"), which the cue normaliser joins.

## Playback checks for root (not judged at speed)
- Scene 3 sweep: the handle runs from "Divide both" to "four point nine nine"; check the readouts settle on 0.0500 mol and 4.99 as the words land.
- Scene 4: glucose rows regrouping into six stacks and the last stack lifting.
- Scene 9: the half-tile crack and the × 2 chip slide.
- Scene 15 to the key notes and back: the final frame against v06's frame 0 side by side.

## Dense sweep
48-frame sweeps (about one every 5 s) read in full; fixed: the empty scene 4 opening, the sparse method opening, the sparse scene 6 and prediction frames, the conclusion middle (between "iron oxide" and "ratios"). Remaining warnings: the hook's 20 s constant opening board (it animates rings and chips), attempt cards before "Pause here", feedback 2's first second, and the design-mandated sparse final frame.

## Grade
`npm run grade:explainer -- Explainer-chem-y11-m2-v05`: PASS WITH WARNINGS, 0 failures, 1 warning (feedback 2 at its first second, 56% bare, before the rows arrive). Builder's honest grade: A. Report: `out/explainer/Explainer-chem-y11-m2-v05/grade/Explainer-chem-y11-m2-v05-grade.md`.

## Review 1 fixes (1 Dec 2026, `work/visual-review-2026-11-30/chem-m2-review-1.md`)
- Scene 5 shrink keyed to `dur('method')` (was a fixed 1085), so the cards shrink at the measured scene end.
- Scene 3 plate caption "1.60 g CuSO₄ + 0.90 g water" set `anchor="start"` at x 96 (it was clipped at the left edge).
- The whole-number multiplier is called "multiplier", never n (root ruling): scene 10 chips "multiplier must be whole: 6.00" and "× 5.5?" (moved to x 1540 to clear the wider first chip); key note 5 "Molecular MM ÷ empirical MM = whole-number multiplier for each subscript." Note 4 shortened to "Round only when within 0.05 of a whole number." to keep the notes screen under 480 characters.
- Feedback 1: the atom ratio label, the Fe/O tiles and "Fe 1 : O 1.5" now fade in on "Divide by the smaller".
- Feedback 2: the hydrate model moved to cx 1330, so the gathering waters no longer cross the crucible plate.
- Scene 7: the "100 g:" gram line dims to half as step 3 lights (design).
- Grade (run 2): PASS WITH WARNINGS, 0 failures, 1 warning (feedback 2 first second, 56% bare, unchanged from the build). Sheet checked by eye. Honest grade: A.
