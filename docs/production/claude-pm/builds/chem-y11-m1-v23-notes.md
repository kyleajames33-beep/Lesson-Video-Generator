# chem-y11-m1-v23 build notes (built on PROVISIONAL timing)

Builder: Claude build agent, 30 November 2026. Explainer id `Explainer-chem-y11-m1-v23`, export `config_y11c_m1v23` (17 scenes, about 488 s on the provisional word times; key notes 1,521 frames, floor 1,350 = 45 s in `config.ts`). Design: `docs/production/claude-pm/lessons/chem-y11-m1-v23.md` (Revision 3). No MP4, no stills.

**Built on PROVISIONAL timing.** `common.ts` imports `work/chem-prebuild/c-y11-m1-v23/lesson.json` with the comment `// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v23/measured/lesson.json when voiced` and `export const PROVISIONAL = true;`. Every change is keyed to a cue phrase.

**grade pending: stills lock held by voicing.** Not graded, no stills rendered, the lock was not touched (root instruction). Layout checked by reading coordinates against the 1920 x 1080 frame and the v21/v22 patterns, with text widths measured from the real font tables; 3D atom and arrow sizes worked out from the projection (camera 4.2, unit, radius scale) for each view.

## Files
`src/explainer/lessons/chem-y11-m1-v23/`:
- `common.ts`: provisional lookups; plates with measured alpha boxes; the data table: Pauling values (H 2.20, B 2.04, C 2.55, N 3.04, O 3.44, Si 1.90, P 2.19, S 2.58, Cl 3.16; shown to one decimal), `arrowLen` (bond-dipole arrow length in proportion to the difference; Si–Cl, the largest, 0.7 bond), the VSEPR directions ported as logic from the frozen `src/slides/diagrams/Molecule3DDiagram.tsx` (not imported or edited), the ten molecules (`MOL`), `dipole`, the angles, `pull` (2 cos(angle ÷ 2): 0.00, 0.52, 1.00, 1.22, 1.41 checked in node), `GROUP_ANGLE`, the shape-table rows.
- `parts.tsx`: V22 parts re-exported; M7 kit's projection, `Lobes`, `AngleArc`, `Edges` imported read-only. New: `Mol3D` (turning ball-and-stick with its own element table, because the M7 `BallStick` only knows C, H, O, Br, Cl and editing it would touch another lesson; violet lobes, dashed lobe outline, orange bond-dipole arrows with crossed tails, bond glow, a Cl-to-H morph), `DArrow`, `TipToTail` (the drawn dipoles slide tip to tail; the red resultant or grey "0" ring is the true sum of the drawn screen vectors), `Adder`, `Balloons` (group stepper), `ShapeTable`, `LewisCO2`, `MemCard`.
- `opening.tsx`: V22's handoff frozen on its last frame (`V22Frame`) over V23's identical redraw of the flat water and CO₂ (`Pair2D`, V22's `HF` geometry), so they carry on and move to the centre.
- `s1.tsx` (1 to 6), `s2.tsx` (7 to 11), `s3.tsx` (12 to 17), `scenes.tsx`, `assets.ts` (adds V22's assets for the frozen frame), `config.ts`.
- `src/explainer/registry.ts`: one import and one entry after `config_y11c_m1v22` (re-read immediately before; LF kept).
- `work/tsc-scope/tsconfig.c11-m1-v23.json`: scoped typecheck clean for this folder. Config loads in node: 17 scenes, every cue resolves, 18 assets.

## Plates (all exist; uniform scale only)
`y11c-dry-ice-v1`, `y11c-beaker-water-36ml-v1`, `y11c-sample-sulfur-v1`, `y11c-sample-silicon-v1`, `y11c-sample-red-phosphorus-v1`, `y11c-copper-wire-bent-v1`. None missing.

## Simulations (numbers from the same geometry)
- Dipole adder (scene 3): the bond angle runs 180° → 150° → 120° → 90° on cue; readouts "bond angle" and "overall pull" with "× one bond dipole"; the red resultant is 2 L cos(angle ÷ 2) long, the same value as the readout.
- Group stepper (scene 4): 2, 3, then 4 groups spread from bunched to their VSEPR directions; the "angle between groups" readout follows the spread (180°, 120°, 109.5°).
- Tip-to-tail sums (scenes 3, 8, 9, 10, 13, 15): the arrows drawn on the model are the arrows summed, so CO₂, BCl₃, CCl₄ and SiCl₄ close to "0" and H₂O, NH₃, CH₃Cl, H₂S and PCl₃ leave a red resultant by geometry, not by posing.

## Departures from the design (with reasons)
- δ colours follow the series (v21, v22 and this video's opening frame): δ+ red, δ− blue. The design's colour key says the reverse, which would flip colours mid-join.
- Scene 1: the 3D models use larger atoms (radius scale 2.5) so the lift from v22's flat drawings does not shrink the atoms. δ labels and arrows fade when the two verdict chips arrive (they sat where the chips go).
- Scene 2: the dry-ice plate sits under the returning CO₂ model; "pulls harder →" joins the two values.
- Scene 3: at 180° the two opposite arrows are drawn 26 px apart in the tip-to-tail chain so both can be seen; the ropes and knot sit at the top right.
- Scene 4: a "groups" readout (2, 3, 4) sits beside the angle readout; the CO₂ Lewis panel is at the lower right with its groups ringed "1, 2".
- Scene 6: a small NH₃ with its 107° arc appears beside the water model in the "lone pairs push harder" beat, so both arcs show.
- Scene 8: each model has one readout "angle, overall pull" (180°, 0.00; 104.5°, 1.22) and one shared note "overall pull in units of one bond dipole".
- Scenes 10, 13, 15: arrows are drawn at a fixed multiple of the proportional length within each molecule (×2 in scene 10, ×3 for S–H, ×1.4 and ×1.6 in scene 15) so they read; within a molecule the proportion holds. In scene 10 the three C–H arrows shrink, reverse and grow toward carbon during the morph (carbon is the more electronegative), and the red resultant points to Cl.
- Scene 11: CO₂ ("cancel") and H₂O ("add") thumbnails sit under the shrunken table.
- Scene 16: two passing tags ("pure water: a poor conductor", "metal: outer electrons not held by one atom") fade before the final frame. The water model stays solid (Revision 3: nothing dimmed). The heading stays on the final frame.

## Final frame (scene 16 `handoff`), for the chem-y11-m1-v24 builder
Exported read-only from `src/explainer/lessons/chem-y11-m1-v23/s3.tsx`: `SceneHandoff`, `HF23`, and `NEXT23` in `common.ts`. Heading "Shape decides whether bond dipoles cancel"; navy chip at (96, 190), 40 px: "Next: why can a metal bend and still conduct electricity?"; the turning water model at (480, 520), unit 200, with violet lone-pair lobes and the tag "every outer electron held in a bond or lone pair" (38 px hand, y 830); the bent copper wire plate (box top-left 1150, 470; 600 px wide) with a yellow "?" spark at (1780, 420).

## Cue check
`python work/tsc-scope/cuecheck-c11.py src/explainer/lessons/chem-y11-m1-v23 work/chem-prebuild/c-y11-m1-v23/lesson.json`: missing 0; phrases of 2 to 4 words in spoken order. Re-run against the measured file when voiced.

## Frames root should inspect first (scene-local, provisional take)
- hook 40 (freeze to redraw hand-off, molecules moving), 560 (chips, plates, red arrow), 745 (lift into 3D).
- bond-dipoles 700 (big bond, arrow, tag, CO₂ model with dry ice).
- adding-pulls 520 (tip to tail, "0", ropes) and 850 (90°, full resultant, readouts 1.41).
- vsepr 300 (tetrahedral balloons) and 800 (Lewis panel ringed).
- two-three-groups 560 (BCl₃ turning from edge-on, CO₂ thumbnail, table rows) and 805 (120° arc beside the dashed plane line).
- four-groups 400, 700 and 1150 (CH₄ edges and arc; NH₃ lobe; water with both arcs).
- cancel-or-add 760 (both sums, readouts, plates, framed line): the busiest frame.
- lone-pairs 600 and 750; outer-atoms 420 and 850 (the morph and the resultant).
- method 860; feedback-1 600; feedback-2 650; handoff 930; key-notes 400.

## Playback-speed checks for root
- The sway of the planar and bent models (±0.35 to 0.5 rad over 14 s) never shows them edge-on in a teaching moment; CH₄ and CCl₄ turn continuously (about 0.004 rad per frame).
- Arrows sliding tip to tail (24 to 30 frames) and the resultant growing.
- Scene 5: BCl₃ turning from edge-on to face-on over about 1.7 s.
- Scene 10: the Cl-to-H colour and size morph, and the C–H arrows reversing.
- Scene 16: the wire plate sliding in from the right.

## Grade fix pass, 1 Dec 2026 (11 grade failures)

No science findings for v23 in chem-build-review-2. δ convention unchanged (δ+ red, δ− blue; the series convention root confirmed).

Changes (all keep the design's pictures; no padding boxes):
- Hook: the flat pair grows x1.3 as it moves to the centre (models then at x 440 and 1480); verdict chips and the bottom lines at 44 px (the CO2 chip reads "CO2: non-polar molecule" to fit); beaker 300 px, dry ice 440 px wide; "why so different?" 44 px.
- Bond dipoles: C and O drawn larger and further apart (r 84 and 92); the turning CO2 model and the dry-ice plate are on screen from the first frame (they used to fade in on "Oxygen is more"); the two model dipoles still draw on "both arrows".
- Four groups: models enlarged (unit 190 to 245), angle arcs scaled, the NH3 thumbnail moved left clear of water.
- Prediction and cancel-or-add: models enlarged (CO2 unit 190 at x 700, water unit 210 at x 1340), shared by both scenes so the cut matches; the dry-ice (250 px) and beaker (260 px) plates enlarged and moved to the free corners; δ labels re-placed.
- Lone pairs: models enlarged (BCl3 unit 185, NH3 unit 250); a line under each name states the groups ("3 bonding groups, no lone pair" / "3 bonding groups + 1 lone pair"); the tip-to-tail triangle and the NH3 chain moved below the models so they no longer cross atoms.
- Outer atoms: CCl4 enlarged (unit 260); electronegativity-difference bars (bond-dipole lengths) under the EN lines: "C–Cl difference 0.61" from "four identical", "C–H difference 0.35" on "but C H"; the tip-to-tail chain moved to (1250, 900) and the verdict lines re-placed so the red resultant crosses nothing.
- Method: the shape table at full size (its 0.72 scale gave 15 to 23 px text), steps moved right to x 900, the two worked models enlarged.
- Handoff: "these molecules" now shows CO2 and NH3 beside water, their bonds and lone pairs lit with water's, fading on "Metals are" before the wire arrives. The final frame (v24's opening) is unchanged.

Checked on stills at every failing frame and at the later states of scenes 9 and 10 (no overlaps after the re-layout).

Final grade (1 run): `Result: PASS WITH WARNINGS (0 failures, 11 warnings)`, 30 Nov 2026 12:22 UTC. Warnings: ten sparse frames at 52 to 58% (each now carries its large model or plate) and "Few pictures" (3 of 13 teaching frames count as plate or diagram; the coded ball-and-stick models fall under the checker's 40-shape diagram count). Root to judge the sheet: the models are the lesson's main pictures.

## Polish pass to grade A, 30 Nov 2026 (11 warnings)

Chemistry, cue phrases, exported names and the handoff's final frame are unchanged (checked on a still of the last handoff frame). Every addition is lesson content already on screen elsewhere or a given of the scene; no filler boxes.
- Hook: "each has two polar bonds to oxygen" (the narration's first fact, 46 px) now stays at the top centre as the puzzle's premise instead of fading.
- Bond dipoles: longer C=O bond (C at x 300); the dry-ice plate 280 px tall at the top right above the CO2 model (it now counts as a picture); "electrons pulled toward O" under the model.
- Adding the pulls: the tip-to-tail chain stays on screen and follows the slider angle (the same two arrows as the adder, so the red resultant equals the "overall pull" readout); "tip to tail" label; readouts stacked in the right column.
- VSEPR: readouts in the top row; under them a small record of each step reached (2: 180°, 3: 120°, 4: 109.5° balloon sets); main balloons enlarged (unit 210 to 250); text and Lewis panel re-spaced.
- Four groups: an electron-group count under the shape table for the current molecule (four pills, bonding grey and lone pairs violet, "4 bonding groups, no lone pair" / "3 bonding groups + 1 lone pair" / "2 bonding groups + 2 lone pairs", "4 electron groups"), cross-fading with the models.
- Cancel or add: the prediction's names ("carbon dioxide: linear", "water: bent") and question chip carry over the cut and leave as each answer starts.
- Lone pairs: models enlarged and lowered (BCl3 unit 225, NH3 unit 290); both tip-to-tail sums in the lower middle; the "usually polar" chip moved to the upper middle.
- Outer atoms: EN lines and bars moved up (C–Cl at the top, C–H below it), the chain at (1330, 800), "different outer atoms: polar" at the bottom right, "tiny: the C–H arrows" beside the chain (it was crossed by the turning model); model at cx 600, unit 262, name at y 922.
- Method: steps start in the top row; worked models larger; the hook's dry-ice (CO2: non-polar) and beaker (H2O: polar) plates beside step 3.
- Feedback 1: sulfur plate 240 px wide (was 190).
- Handoff: the transient CO2 and NH3 enlarged and spread; water's valence electrons shown as pairs (two dots per bond on "held in a bond", two per lone-pair lobe on "lone pair"), gone by "So substances"; the molecules leave and the wire slides in on "aren't held" (was "still conduct"; design said "On conduct") so the right side is not bare for 8 s; the "metal: outer electrons not held by one atom" tag stays until "conduct electricity". Final frame identical.

Checked with stills (scripts/explainer-stills.mjs under the lock) at 30 frames across the changed scenes for overlaps; one overlap found and fixed (outer-atoms label under the turning model).

Final grade (2 runs): `Result: PASS (0 failures, 0 warnings)`, 30 Nov 2026. All 13 teaching frames 50% bare or less (most 40 to 48%); pictures in 7 or more teaching frames.
