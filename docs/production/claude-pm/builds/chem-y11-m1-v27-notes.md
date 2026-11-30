# chem-y11-m1-v27 build notes (why some things dissolve)

Built 30 Nov 2026 by a Claude build agent. **Built on PROVISIONAL timing** (`work/chem-prebuild/c-y11-m1-v27/lesson.json`; `common.ts` has `PROVISIONAL = true` and the switch comment to `docs/production/claude-pm/lessons/c-y11-m1-v27/measured/lesson.json`).

**grade pending: stills lock held by voicing.**

Frames (provisional timing, global, 30 fps) root should inspect first: 420 (hook, tube swap), 2580 (hydration lens), 4180 (oil and water), 6683 (chain slider), 8103 (memory line), 12193 (final frame = chem-y11-m2-v01 frame 0). No `grade:explainer` run and no stills were rendered (root instruction). Checks done instead are listed under "Verification".

## Files

- `src/explainer/lessons/chem-y11-m1-v27/common.ts`: provisional lookups, plates with measured alpha boxes, the data table (alcohol solubilities C1 to C6, NaCl about 360 g per litre of water, AgCl about 0.002 g per litre, the ratio 180 000 computed from them).
- `parts.tsx`: re-exports the V26 parts; new `Ion2` (Na+ purple, Cl- green, Ag+ grey), `Water2` (a flat water glyph that turns to any angle), `Chain2` (zigzag carbon chains with the light blue non-polar band and an optional O-H ringed violet), `chainPts`/`clearOf` (molecules pushed aside where another sits), the trade `Ledger` with the balance-arm `Arm` (attractions, not mass), `SolBar`.
- `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 10), `s3.tsx` (11 to 16), `scenes.tsx`, `config.ts` (key notes at least 1350 frames), `assets.ts`.
- Registry: `config_y11c_m1v27` added after `config_y11c_m1v26`.
- Scoped typecheck `work/tsc-scope/tsconfig.c11-m1-v27.json`: no errors in v27 (or the v24 to v26 and m2-v01 files it imports).

## Joins

- Opening: v26's handoff frozen on its last frame (imported), over V27's identical redraw of the three plates and tags (`P26`). The frozen frame fades on "it disappears"; on "on the bottom" the iodine tube slides out and the salt-hexane tube slides in at the same place.
- Final frame: the handoff ends on `V27Final` from `src/explainer/lessons/chem-y11-m2-v01/opening.tsx` itself (imported, not redrawn; drawn alone for the last 20 frames). Before that, the same component is layered with parts hidden so the empty beaker (display "0.0 g", "beaker tared"), the rows, the solution beaker, the "110.0 g" display, the lens and the chip arrive on cue at the exact final-frame places.

## Plates (all exist; uniform scale only)

`m5x-unsaturated-beaker-v1.png`, `m7-oil-water-tube-layers-v1.png`, `y11c-iodine-hexane-water-tube-v1.png`, `y11c-salt-hexane-tube-v1.png`, `m7-paraffin-candle-v1.png`, `g1-sugar-bowl-v1.png`, `m6-beaker-v1.png`, and the balance `y11c-top-pan-balance-v1.png` through m2-v01. Missing plates: none.

## Departures from the design (with reasons)

- The ledger is a strip across the top in scenes 2 to 5, 7 and 9 ("given up (energy in)" grey, "formed (energy out)" teal, the arm in the middle with a one-line verdict under it). Scene 2 opens with the general row "old attractions / new attractions" so the strip is never an empty box.
- Scene 2: the three steps are three panels (solute pulled apart, solvent moves apart, new attractions form) with "energy in" and "energy out" under them; "a first prediction" and "mixing itself helps" sit at the lower right.
- Scene 3: five water molecules per shell (six crowded the glyphs); the Na+ and the Cl- lift from the two corners of the crystal edge so their shells never overlap; "ions in solution" counts 0, 1, 2 as each lift completes.
- Scene 5: oil chains start mixed through the water with the water molecules next to them pushed aside (no glyph overlaps), then gather at the top on "own layer" while the water closes up below. The density and attraction tags point at the real tube.
- Scene 7: the iodine tube is on screen from the first frame (its layers are tagged on cue); iodine molecules start as a small solid cluster and spread between the hexane chains on "When iodine dissolves". "like dissolves like" is a chip at the right; the two rule rows write along the bottom.
- Scene 8: hexan-1-ol's figure reads "about 6 g per litre (25 °C)" with a "PubChem" tag; the chain slider readout keeps "about" and carries the 26 px tag "values from different sources and temperatures"; methanol molecules push water aside as they mix.
- Scene 9: "×180 000" is computed from the two table values.
- Scene 10: three recap chips (salt in water, oil in water, iodine in hexane, each "a fair trade" or "a bad trade") are on screen from the start so the frame is not empty before the memory line writes; the memory line writes across the first two sentences and finishes on "fair".
- Feedback 2: a coded glucose ring (five C and one O) with five O-H groups ringed violet, each hydrogen bonding to a water molecule.

## Verification (no stills)

- Cue check (`python work/tsc-scope/c25/cuecheck.py v27`): 103 cue phrases, 0 missing, no repeated phrases.
- Layout sweep with the SVG harness (`DENSE=1`, 40 samples per scene, 640 frames): no text overlaps except identical copies (the frozen v26 frame over its redraw; the layered `V27Final` copies in the handoff), nothing below 26 px, nothing in the bottom 12%, nothing past the edges, no text crossing a lens rim, box edge or atom. Fixed on the way: the ledger verdict under the iodine lens rim, "chain takes over" over the lens label.
- Glyph clash check (`clash.py`, flat 2D scenes): no overlapping molecules in the oil, iodine, alcohol and AgCl scenes; one transient H-to-H touch while the Cl- shell closes in scene 3.
- Emptiness proxy (`cover.py`): mean cover above 0.5; low frames are feedback 2 (about 0.28, rows plus the glucose ring), the handoff's first 6 s (the fixed `V27Final` layout: balance and rows only until the lens arrives on "then dissolve") and the first 2 s of scene 10.

## For root to inspect first (when the lock is free)

1. Hook: the cross-fade from v26's frozen frame, and the iodine tube swapping for the salt-hexane tube.
2. Scene 3 (salt in water), 18 to 30 s: waters turning oxygen-first and hydrogen-first, the two lifts with their shells, the counter.
3. Scene 5 (oil and water): the mixed start and the separation on "own layer".
4. Scene 8: the chain slider steps and readout text.
5. Scene 10 (memory line): the recap chips, the card and the mixing lens together.
6. Handoff: the last 2 s must equal chem-y11-m2-v01's first frame.

## Playback-speed checks for root

- Water turning speed (about 0.9 s) and the lift speed (2 s each) in scene 3.
- The ledger arm tilting between cases.
- Iodine spreading (2 s) in scene 7; the chain slider stepping across "Watch the chain grow ... less soluble".
- All cue timings once the measured take replaces the provisional file.

## Fix pass, 1 Dec 2026 (review chem-build-review-2 and grade failure)

Rulings applied (root):
- Scene 9 (finding 1, S1): the hydration target is now `ag[0]` (an Ag+ cation), so the waters turn oxygen-first toward the cation, as scene 3 teaches. Every other hydration drawing checked: scene 3/4 lens uses `faceAngle(..., s.k === 'Cl')` (O toward Na+, H toward Cl−, correct); feedback 2's waters point an H at each glucose −OH oxygen (correct for a hydrogen bond); the other water drawings are not around ions.
- δ colours: inherited from v26 `DM`/`DP`, now δ+ red, δ− blue (water's δ labels in `Water2`; hand tags "δ− O to Na+" blue and "δ+ H to Cl−" red). Design colour lines in `chem-y11-m1-v27.md` (Decisions colour roles; script colour key) edited with the dated root-ruling note. Not edited (outside the "Colour" lines): scene 3 Visual "hand tags red δ− ... blue δ+"; the build follows the ruling.
- Scene 5 (finding 2): each hydrogen-bond line's opacity is the smaller of its two waters' visibility (`clearOf`), so no line runs to a hidden water or across the oil.
- Feedback 2 (finding 3): glucose now has six carbons: five ring C plus the ring O; C1 to C4 carry −OH; C5 (beside the ring O, `V[5]`) carries CH2OH (an extra C 40 px out, then the O−H, its violet ring, dotted line and water shifted out by the same 40 px). Five −OH groups as before.
- Handoff (finding 4): the balance display changes with the beaker swap (`swap > 0.5`), so a full beaker never reads 0.0 g.
- Scene 7 (finding 5): the two rule rows moved to y 880 and 926 (and the flammable note to 926), clear of the bottom band.

Grade fix:
- Feedback 1 (frame 11 was 60% bare): from the first frame, two small lenses at the bottom right show the outcomes: "wax in hexane: mixes" (wax chains spread among hexane chains) and "wax in water: stays out" (waters hydrogen-bonded to each other, the wax chain apart). The candle plate moved up to make room.

Stills checked at feedback 2 ("Hexane can offer"), scene 9 end, scene 5 start and scene 7 end.

Final grade (1 run): `Result: PASS WITH WARNINGS (0 failures, 3 warnings)`, 30 Nov 2026 12:15 UTC. Warnings: hook 56% and attempt-2 54% sparse (plates on screen), and "110.0 g overlaps 110.0 g" on the handoff (the m2-v01 opening layer draws the same reading exactly on top of itself; not visible).

## Grade A polish pass (30 November 2026, Claude build agent)
Clears the three warnings. Chemistry, narration and cues are unchanged; the video still ends exactly on chem-y11-m2-v01's `V27Final`.
- Hook: the heading "Why some things dissolve" writes on as v26's frozen frame leaves (it waited for "So why", leaving the top band empty for 15 s). On "made of non-polar" a small lens beside the third tube shows hexane's zigzag chain molecules ("hexane: non-polar"); its dashed zoom line joins the salt-hexane tube once that tube has swapped in. New cue `np`.
- Attempt 2: the two results the question gives fill the lower card: the clear salt-solution beaker "in water: dissolves" and the tube with white crystals on the bottom "in hexane: stays solid" (both existing plates, uniform scale; white crystals stand in for glucose; given information only, not the explanation).
- Handoff: the "110.0 g overlaps 110.0 g" collision was real (three stacked V27Final layers each drew the balance reading). The lens and chip overlays now pass an empty reading and sit under the base layer, so the reading is drawn once and stays visible; for the last 20 frames the scene draws `V27Final` alone. Checked on stills: frame D-21 and D-20 identical; frame 11572 shows "110.0 g"; the last frame matches m2-v01's frame 0 apart from the shell's end fade and header label.
- Grade runs: 2 of 3 in this pass (plus two stills checks).

Final grade: `Result: PASS (0 failures, 0 warnings). Checked 2026-11-30 12:54 UTC.` I looked at the sheet: every teaching frame has a plate, lens or model; nothing overlaps or is clipped; fullest-empty frames hook, guide-not-law and handoff at 44%.
