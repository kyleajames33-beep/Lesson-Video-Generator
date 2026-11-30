# chem-y11-m1-v18 build notes (balanced nuclear equations)

Builder: Claude build agent, 30 November 2026. Explainer id `Explainer-chem-y11-m1-v18`, export `config_y11c_m1v18` (18 scenes, 15,496 frames, about 517 s; key notes 1,521 frames = 50.7 s). Design: `docs/production/claude-pm/lessons/chem-y11-m1-v18.md` (Revision 4, with the fission example). No MP4 built. Not committed.

**Built on PROVISIONAL timing.** `common.ts` imports `work/chem-prebuild/c-y11-m1-v18/lesson.json` (estimated word times) with `export const PROVISIONAL = true;` and the comment `// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v18/measured/lesson.json when voiced`. Every on-screen change is keyed to a cue phrase (`cue()` / `cuesOf()`), so the measured take re-times everything.

**Grade pending: stills lock held by voicing.** Root's instruction (30 Nov): the stills lock is held by Codex voicing (brief 283), so no stills, sheet or grade run were made. A first stills request waited on the lock and was stopped; no lock was touched. Root to run `timeout 1500 bash work/tsc-scope/withlock.sh npm run -s grade:explainer -- Explainer-chem-y11-m1-v18 --no-lock` when the lock is free, then a dense 3 s sweep.

## Files
`src/explainer/lessons/chem-y11-m1-v18/`:
- `common.ts`: provisional lookups (`sc`, `cue`, `cuesOf`, `dur`, `hold`, `mono`), V17's plates re-exported (alpha boxes measured in V17), and the data table: atomic numbers, particle numbers (alpha ⁴₂He, beta ⁰₋₁e, neutron ¹₀n, proton ¹₁p; gamma written alone), each decay's change, every worked nuclide (U-238 → Th-234, C-14 → N-14, Tc-99m, Co-59 + n → Co-60, U-235 + n → Ba-141 + Kr-92 + 3n, N-14 + n → C-14 + p, Am-241 → Np-237, Co-60 → Ni-60) and the real U-238 chain. Every equation is checked to balance in both rows at load (throws if not); daughter symbols come from the table.
- `parts.tsx`: V17 parts re-exported read-only. New: `NucT` (HSC nuclide, top amber, bottom teal, parts arriving on cue, "?"/"X" placeholder), `EqStrip` (equation strip with framed answer and green tick), `BRow` (balance row, sum line changes on cue, tick), `Counter` (nucleus counter: model nucleus, live 52 px "nucleons (top)" and "charge (bottom)" readouts with a pop on change and "same" pulses), `ElStrip` (periodic run with a gold pointer sliding to the charge's box), `RefStrip` (five particle symbols), `NeutronDot`, `ProtonDot`, `ShellAtom`.
- `s1.tsx` (scenes 1 to 6), `s2.tsx` (7 to 12), `s3.tsx` (13 to 18), `scenes.tsx`, `assets.ts`, `config.ts`.
- `src/explainer/registry.ts`: import and entry added after `config_y11c_m1v17` (one scripted edit, re-read first).
- Typecheck: `work/tsc-scope/tsconfig.c11-m1-v18.json`: no errors in this lesson's files (the scoped run also reports seven pre-existing unused-name errors (noUnusedLocals) in kit.tsx, chem-m8-c03a, chem-m8-c04, chem-y11-m1-v01 and v17, imported read-only). The config loads in node (every cue resolves).

## Plates
All design plates exist and are reused from V17 with V17's measured alpha boxes, uniform scale only: `y11c-uranium-ore-v1` (scenes 1, 2, 4), `g1-tree-v1` (5, 10), `y11c-lead-shielded-vial-v1` (7), `phys-y11-gamma-source-v1` (9, attempt 2, feedback 2), `y11c-smoke-alarm-v1` (attempt 1, feedback 1). None missing.

## Simulation
The nucleus counter's readouts and the element-strip pointer are driven from the data table: alpha (238 → 234, +92 → +90, U → Th), beta (14 holds, +6 → +7, C → N), gamma (both hold, "same"), and in scene 8 the real chain U-238 α → Th-234 β → Pa-234 β → U-234, pointer back two, forward one, forward one. The drawn nucleus is a labelled model (fewer nucleons); the readouts carry the real numbers.

## Opening and final frames
- Opening: V17's exported `SceneHandoff` frozen on its last frame (read-only import), fading out on "Now let's write" while V18's own redraw of the left-behind nucleus, "?" and alpha particle glide from V17's geometry (`U17`, `HE17`) to this board. The ore, equation line and bands then arrive on cue.
- Final frame (scene 17 `handoff`), exported for v19: `SceneHandoff`, `HO` geometry ({nuc 230,520 R100; na 800,540 R175; cl 1390,540 R175; eq 1095,900}) and `NA_E_TO`. Heading "Balancing nuclear equations: make both rows match" (solid); navy chip "Next: how do ion charges decide a compound's formula?"; left a model nucleus with "nuclear: the nucleus changes" and red "changes"; Na⁺ (2, 8, its lost electron drifting above right) with "11 protons, 10 electrons" / "charge +1"; Cl⁻ (2, 8, 8, the gained electron ringed teal) with "17 protons, 18 electrons" / "charge −1"; "Na⁺ + Cl⁻ → ?" (56 px) with teal "total charge?". Key notes cross-fade back to this frame.

## Departures from the design (with reasons)
- Scene 1: the opening's alpha decay is not replayed; V17's left-behind nucleus and alpha particle move to the new board (continuity). The cobalt line becomes a small solid chip at the bottom left until "match" (solid-ink rule), and it returns rewritten in scene 9. The bands show "238 = ? + 4" and "92 = ? + 2" rather than an empty "=", so the "match" idea is concrete.
- Scene 2: the ore thumbnail stays at the top right; "only the protons carry charge" note under the model nucleus.
- Scene 3: all five card frames and pictures are on the board from the first frame (fill-from-first-frame rule); symbols and reasons arrive on cue. A sixth panel "every symbol: top nucleons, bottom charge" fills the grid. The reference strip is a bottom band in scenes 4, 6, 7 and 10 instead of a right-edge column (the right edge holds the element strip).
- Scenes 4 and 6: the element strip and pointer are on the board from the first frame (pointer on the parent); the pointer slides on "thorium" and on "seven protons".
- Scene 5 (prediction): the counter (carbon-14, no answer), tree plate and empty-formula rows fill the board; nothing answer-bearing.
- Scene 8: one element strip (Ra to Am); the design's second B to O strip is dropped for space.
- Scene 9 fission: the uranium-235 nucleus, its two fragments and the three neutrons are coded models; the cobalt work shrinks to a one-line "earlier" strip at the top right.
- Scene 11: the table frame and row names are present from the first frame; each "inside the nucleus" cell and its small picture arrive on cue.
- Scene 17: sodium's electron drifts away above the atom and chlorine's gained electron arrives from above (not a transfer between them), matching the design's final frame.
- Series pattern kept (Card, QTag, PauseHoldR, Givens, Chip) as in V17 and V21, not `src/explainer/shared/scenes.tsx`.

## Cue check
All cue phrases resolve against the provisional captions at module load (`cuesOf` throws if missing). Repeated phrases chosen to be unique: scene 2 "the charge on the nucleus" (second "nucleus"), "top numbers must", "bottom numbers"; scene 3 "bottom number is minus", "zero and zero", "zero on the bottom"; scene 4 "ninetytwo on the bottom", "four and two", "and thirtyfour", "which is ninety"; scene 6 "which is also six"; scene 9 "isotope cobaltsixty" (first), "add to two thirtysix", "bottoms to ninetytwo"; scene 14 "minus two is" and "Check" (first). Countdowns: 3 s ring full from "Have a think"; 10 s rings full from "Pause here".

## Checks made without stills
A server-side render harness (`work/tsc-scope/c18/ssr/`: esbuild with a `remotion` shim, `react-dom/server`) rendered every scene at 11 points (198 frames): no runtime errors. A text-box lint using the real font advance widths found and I fixed: the prediction ring label below the safe area, a hook band label touching its numbers, the counter labels touching their values, a beta tag over the task strip, scene 8 beta labels over the counter readouts, scene 10 model label over the reference strip, and a scene 2 tag collision. Remaining lint hits are only 10-frame cross-fades between balance-row steps. This is not a substitute for the sheet or the dense sweep.

## For root at playback speed (and in the first sheet)
- Scene 1: the frozen V17 frame fading while the nucleus glides (about 26 frames); check no double image reads as a ghost.
- Scene 4 and 6: the alpha cluster and beta dot fly from the counter to the equation's particle symbol; readout pops and pointer slides.
- Scene 8: the three-step chain pace (alpha on "periodic table", beta on "place forward", second beta 20 frames after "You don't need"); arc and label placement above the strip.
- Scene 9: the stage change on "called fission" and the split on "it splits into"; the 48 px fission strip and 40 px rows (the longest content lines) fit the box.
- Frame fullness: scenes 11 and 12 are table and text boards; check the checker's bare-paper measure.
- Re-time check after the measured take.
