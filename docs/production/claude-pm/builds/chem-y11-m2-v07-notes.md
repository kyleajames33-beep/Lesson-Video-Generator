# chem-y11-m2-v07 (mass-to-mass stoichiometry): pre-build notes, 1 Dec 2026

**Built on PROVISIONAL timing.** Word times come from `work/chem-prebuild/c-y11-m2-v07/lesson.json` (estimates). `common.ts` carries `PROVISIONAL = true` and the comment naming `docs/production/claude-pm/lessons/c-y11-m2-v07/measured/lesson.json`. Every change is keyed to a cue phrase; re-grade after the switch.

Design: `docs/production/claude-pm/lessons/chem-y11-m2-v07.md` (Revision 3).

## Files
- `src/explainer/lessons/chem-y11-m2-v07/`: `common.ts` (provisional lesson, `cue`/`K`, holds, plates with measured alpha boxes, atomic masses and the slider formulas), `parts.tsx` (re-exports the M2 V05 chain; new: the mole bridge in either direction, its small icon, value boxes, mass bars), `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 10), `s3.tsx` (11 to 16; exports `FinalBoard7`, `HF7`, `jarCx`, which chem-y11-m2-v08 imports for its opening), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and entry `config_y11c_m2v07`.
- `work/tsc-scope/tsconfig.c11-m2-v07.json`.

## Plates (all exist; alpha boxes measured 1 Dec)
`p01-mg-ribbon-v1.png`, `p01-mgo-ash-dish-v1.png`, `m5-g02b-open-crucible-v1.png`, `y11c-top-pan-balance-v1.png`, `y11c-cuso4-crucible-lid-white-v1.png` (copper sulfate contrast, scene 2), `y11c-gas-jar-v1.png`, `y11c-sample-aluminium-v1.png`, `y11c-copper-foil-v1.png`. No plate missing.

## Departures (with reasons)
- **Opening frame.** `chem-y11-ws-v06` is not built, so its final frame is drawn here from its design (ribbon "10.0 g Mg", arrow, dish "? g MgO", the equation, the model panel, the "Next" chip).
- **Scene 1 ring.** The provisional lesson gives the hook no hold, so the 3 s ring runs over the last 90 frames of the scene (from inside "less, or exactly the same"), shown full from "Make a quick prediction". When voiced, check the measured hook has its 3 s hold; if it does, key the ring to `hold('hook-prediction')`.
- **Scene 6 simulation order.** The bars open on the question (Mg 10.0 g, a dashed "?" gap, MgO 16.58 g); O₂ fills the gap on "six point five eight grams"; on "Mass is conserved" the slider sweeps m(Mg) 10 → 0 → 10 g with live readouts and the bars always matching (the provisional "changes" cue is only 25 frames from the end, too late for a sweep).
- **Scene 7** shows one Fe₂O₃ unit as tiles and a "the pair in the question" line on the right from the first frame (fill), and the "CO in plenty" tags at the left; the unit slides left at the start of scene 8.
- **Scene 9** has a heading ("The bridge works backwards"); the bridge is drawn right to left with banks "mass of Mg (wanted)" and "mass of MgO (given)".
- **Final frame** has a teal "uses 2 Mg : 1 O₂ by moles" note at the right (fills the frame; m2-v08 opens on the same board).
- "Excess" in scene 10 is underlined with an amber pen ring on a quoted question line.

## Cue check
Scratch `cuecheck.py`: every `K(...)` phrase found in its scene's provisional captions: 0 missing ("Times fifty-five" and "Times sixty-three" use the hyphenated form the cue normaliser joins).

## Playback checks for root
- Scene 3 bridge spans draw on "Step two/three/four"; the memory card writes in three parts.
- Scene 6 slider sweep (about 5 s) after "Mass is conserved".
- Scene 8 Fe tiles lifting; the crossed 28.0 g chip.
- Scene 15 clear to the final board on "Ten point zero grams"; m2-v08 frame 0 against this final frame.

## Dense sweep
48-frame sweeps read in full; fixed: slider tick labels colliding, the empty scene 6 opening, the scene 7 right column, the reverse scene's missing working-size line, the conclusion transition (plates now arrive together) and a sparse final frame (plates enlarged). Last sweep: 0 failures, 16 warnings (sparse openings before "Pause here", constant boards for about 19 s in the hook, bridge, scene 7 and attempt 2).

## Grade
`npm run grade:explainer -- Explainer-chem-y11-m2-v07`: PASS WITH WARNINGS, 0 failures, 3 warnings (we2-moles 52% bare at its 16-frame sample, attempt 2 card 56%, conclusion memory board 56%). Builder's honest grade: A-, borderline A: every frame passes; three frames sit just above half bare. Report: `out/explainer/Explainer-chem-y11-m2-v07/grade/Explainer-chem-y11-m2-v07-grade.md`.

## Review 1 fixes (1 Dec 2026, `work/visual-review-2026-11-30/chem-m2-review-1.md`)
- Provisional lesson file: `hook-prediction` now has a 3 s countdown hold (holdSeconds 3, holdKind countdown, planningResponseInterval, responseHold 445 to 535, duration 535); the hook ring is keyed to `hold('hook-prediction')`. Attempt 2 narration now reads "makes copper nitrate plus two A g." (captions rebuilt for the two new words; later words shifted 497 ms earlier; scene 15 frames shorter, hold 643 to 943). Codex must carry both changes into `docs/production/claude-pm/lessons/c-y11-m2-v07/lesson.json` before voicing.
- Scene 6 slider keyed to `dur('conservation-check')` (was a fixed 880); the readout shows "magnesium burnt: 10.0 g" (one decimal place, as given).
- Scene 7: "3CO" and "3CO₂" fade to a lighter solid ink (#8a8478) on "two substances in the question", no strike lines (root ruling: dim, not strike).
- Bridge banks widened to 360·s, so "mass of wanted (g)" and the scene 9 labels sit inside their boxes.
- Scene 8: the lifted Fe tiles drop 130 px (not 160), clear of the givens box; "× 2: two Fe per unit" at x RX + 720, 38 px, inside the margin. Scene 9 tag moved to x RX + 520, clear of the tick. Scene 3 "wanted" caption end-anchored at x 1824.
- Sparse warnings cleared with content the narration speaks: scene 7 opens with "magnesium example: Mg : MgO = 1 : 1" and "this one: not 1 : 1" ("a ratio that isn't one to one"), cleared before the molar-mass rows; the conclusion draws the bridge spans on "mass to moles", "the mole ratio", "then moles to mass", cleared before the "in plenty" chip (the final frame and `FinalBoard7` are unchanged).
- Grade (run 2): PASS WITH WARNINGS, 0 failures, 1 warning (attempt 2 card at its first second, 56% bare; the shared question-card layout). Sheet checked by eye. Honest grade: A.
