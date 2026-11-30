# chem-y11-m1-v26 build notes (intermolecular forces and boiling points)

Built 30 Nov 2026 by a Claude build agent. **Built on PROVISIONAL timing** (`work/chem-prebuild/c-y11-m1-v26/lesson.json`; `common.ts` has `PROVISIONAL = true` and the switch comment to `docs/production/claude-pm/lessons/c-y11-m1-v26/measured/lesson.json`).

**grade pending: stills lock held by voicing.**

Frames (provisional timing, global, 30 fps) root should inspect first: 90 (hook cross-fade), 1228 (what boiling breaks), 2808 (dispersion with iodine), 5183 (hydrogen bonds), 8547 (method and H-FON), 12561 (final frame). No `grade:explainer` run and no stills were rendered (root instruction). Checks done instead are listed under "Verification".

## Files

- `src/explainer/lessons/chem-y11-m1-v26/common.ts`: provisional lookups, plates with measured alpha boxes, the data table `SUB` (formula, name, boiling point as shown, electrons per molecule) that every on-screen boiling point, electron count and "about 110 / 140 / 160 / 260 °C" gap is computed from.
- `parts.tsx`: re-exports the V25 parts (Net3, Lens, the boiling point strip, readouts); new force colours (dispersion light blue, dipole-dipole orange, hydrogen bonds violet, delta-minus red, delta-plus blue), `FLine`, `Cloud` (a pale blue cloud with a solid rim that sloshes, delta labels above it), molecule builders (halogens, CH3F, CH3OH, water, H2S, HF, and propane, methoxymethane and ethanol from the M7 kit), `Lobes`, `DipoleArrow`, `ETag`, `STRIP26`.
- `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 10), `s3.tsx` (11 to 16), `scenes.tsx`, `config.ts` (key notes at least 1350 frames), `assets.ts`.
- One shared edit in my own v25: `BoilStrip` gained an optional `roomRight` (puts the dashed 25 °C label right of the strip); v25's default is unchanged.
- Registry: `config_y11c_m1v26` added after `config_y11c_m1v25`.
- Scoped typecheck `work/tsc-scope/tsconfig.c11-m1-v26.json`: no errors in v26 (or v24, v25) files.

## Opening

Scene 1 opens on v25's handoff frozen on its last frame (imported read-only), over V26's identical redraw of the strip, the water and methane marks and the two turning models (same geometry `STRIP25`, `H25`, same yaw). The frozen frame (with v25's heading, chip and left lenses) fades as "Water boils at" starts; the beaker and the Bunsen burner then set down at the left.

## Plates (all exist; uniform scale only)

`y11c-beaker-water-36ml-v1.png`, `m5x-bunsen-burner-v1.png`, `y11c-gas-jar-v2.png`, `m7-camping-gas-burner-v1.png`, `m5x-unsaturated-beaker-v1.png`, `m7-oil-water-tube-layers-v1.png`, `y11c-iodine-hexane-water-tube-v1.png` (the requested iodine tube was delivered). Missing plates: none.

## Departures from the design (with reasons)

- The strip: scene 1 keeps v25's strip (range −200 to 150 °C) so the opening does not jump; scenes 3 to 9 and feedback 2 use a strip at the right with range −200 to 200 °C (iodine 184 °C needs it), dashed 25 °C line labelled on the right so the gap brackets on the left stay clear.
- Scenes 5 and 6 show the comparison card as a compact card along the bottom (names, boiling points, forces present filling on cue) under the molecule pair, instead of the full card from scene 4.
- Scene 2: the boiling lens shows the liquid surface and molecules rising out of the lens with an ink ring each; temperature climbs 25 to 100 °C during the first two sentences, then molecules keep leaving at 100 °C.
- Scene 3: the electron readout counts between the four steps as the cloud grows; a small chip lists the three forces on "three kinds of".
- Scene 7: H2O and H2S sit in two lenses (fills the frame and frames the comparison); the condition box is at the right.
- Scene 8: the summary rows write progressively (H2O on "hydrogen bond to", H2S on "only dispersion and", CH4 on "And methane is"), and the H2O row becomes the framed green answer on "lowest of the three"; methane is on screen from the first frame.
- Feedback 1: two HF models in a line, H-F···H-F with the violet hydrogen bond, instead of a free arrangement.
- Feedback 2: the red tag reads "no H on O: its H atoms are on C" (matches the spoken "Its hydrogens are bonded to carbon").
- Handoff (final frame, v27 opens on it): the three plates are on screen from the first frame (an empty first 4 s otherwise); each gets a pen ring and its tag on its cue, then the Next chip. Geometry exported as `P26` and `NEXT26` for v27.

## Verification (no stills)

- Cue check (`python work/tsc-scope/c25/cuecheck.py v26`): 114 cue phrases, 0 missing. One repeat: "Water boils at" also matches "than water, boils at" later in the hook; occurrence 1 is the intended one.
- Layout sweep with the SVG harness (`work/tsc-scope/c25/ssr`, `DENSE=1`, 40 samples per scene, 640 frames): 0 text overlaps other than identical copies during the two cross-fades (v25's frozen frame over its redraw; the H2O row over its framed copy), nothing below 26 px, nothing in the bottom 12%, nothing past the edges, no text crossing a lens rim, box edge or atom. Fixed on the way: the method's fourth line over its continuation, the 25 °C label under the "about 160 °C" bracket, the strip title under the feedback-2 givens strip, delta labels on CH3F's hydrogens.
- Emptiness proxy (`cover.py`): mean cover 0.56; frames below 0.30 are the first 5 s of feedback 1 and of scene 8, the key-notes fade-in frame and a few single frames.

## For root to inspect first (when the lock is free)

1. Hook, 0 to 5 s: the cross-fade from v25's frozen frame (strip and models must not move).
2. Scene 2 (what boiling breaks): molecules leaving whole with rings; the four label lines and the two chips at the right.
3. Scene 3 (dispersion), last 10 s: I2 clouds at full size, the readouts and the four marks.
4. Scene 6 (hydrogen bonds): the H to lone-pair line between the two methanol models; the condition box.
5. Scene 10 (method) and the H-FON card.
6. Handoff final frame (v27's first frame).

## Playback-speed checks for root

- The cloud slosh rate (period about 2 s) and the delta labels flicking sides with it.
- The heat slider and molecules leaving in scene 2.
- Molecule B's turn in scene 5 (yaw −1.4 to 0 over 1 s on "of the next").
- All cue timings once the measured take replaces the provisional file.

## Fix pass, 1 Dec 2026 (review chem-build-review-2 and grade failure)

Rulings applied (root):
- δ colours (finding 1): series convention wins, δ+ red, δ− blue (as v21 to v24). `parts.tsx`: `DM = '#1f4f9e'` (δ−), `DP = '#c4362f'` (δ+). `DipoleArrow`'s default is now red `'#c4362f'` so the arrow keeps its colour. Every δ label checked after the swap: CH3F labels (s1 scene 5), the Cloud flicker labels (parts), methanol's δ+ H ring and δ+/δ− labels and "O: very electronegative" (s2), v27's water labels and hand tags (shared constants). Design colour lines edited in `chem-y11-m1-v26.md` (Decisions colour roles; script colour key) with the dated root-ruling note. Not edited (outside the "Colour" lines): scene 6 Visual "the O-H hydrogen glows blue δ+"; the build draws it red.
- Feedback 2 (finding 2): propane and methoxymethane marks are drawn directly with `StripMark` offsets (`dy` +18 and −18), so "CH3OCH3 −24" and "C3H8 −42" sit 59 px apart. Checked on a still.
- Scene 5 (finding 3): both F2 to CH3F gap brackets moved to `x = STRIP26.x − 120`, so "about 110 °C" ends at x 1506, about 30 px clear of the compact card edge (1256 + label width).

Grade fix:
- Method (frame 10 was 71% bare): under the checklist, from the first frame, the 18-electron trio (F2, CH3F, CH3OH turning models) with each force line ticking on as its step is named (dispersion on "List every force", dipole-dipole on "Polar molecule", hydrogen bonding on "Hydrogen on nitrogen") and the boiling points on "Then compare". The trio fades as the H-FON card arrives. Stills checked at "compare" and "O or N".

Final grade (1 run): `Result: PASS WITH WARNINGS (0 failures, 7 warnings)`, 30 Nov 2026 12:11 UTC. Warnings: sparse frames at 52 to 56% (each with its model or strip) and one faint-text warning on scene 2's grey intramolecular tag (pre-existing, not a failure). After that run the method trio was enlarged (u 58 to 70); checked on stills, not re-graded.

## Grade A polish pass (30 November 2026, Claude build agent)
Fills the sparse teaching frames from the last grade (7 warnings, taken before the method-scene enlargement). Chemistry, narration and cues are unchanged; the final frame (`s3.tsx` handoff, which chem-y11-m1-v27 opens on) is untouched.
- Scene 2 (what-boils): the molecules that leave no longer fly out of the lens. Each ends at its own place in the gas above the surface (a 4 by 3 spread, drifting slightly, still ringed as whole H2O), so the lens shows steam as separate whole molecules. "intramolecular: within a molecule" now arrives with the intermolecular line (it was mid fade-in at the sampled frame, the faint-text warning).
- Scene 4 (fair-test): the three molecules are larger (u 78 to 116, full atom size), the labels and the boiling points sit lower in the card (formula 690, name 738, electrons 790, boiling point 866).
- Scene 5 (dipole-dipole): both CH3F molecules larger (u 100 to 136, every arrow, label and line offset scaled) and further apart; each sits in an electron cloud that is permanently heavier at the fluorine end (the series Cloud, pale blue), so the permanent dipole is shown, against the sloshing temporary dipole of the dispersion scene. The second molecule's cloud becomes lopsided as it turns.
- Scene 6 (hydrogen bonds): both methanol molecules larger (u 110 to 136). Until the two-condition box arrives, an O-H bond close-up fills the right: H 2.2 and O 3.4 (Pauling values, as in v21), the shared pair sliding toward O on "pulls the shared", and the δ+ on H on "very positive".
- Scene 8 (water-h2s): the three groups are 1.25 times larger; the summary rows moved down (760, 836, 912) and the methane pair moved left so the strip's gap label stays clear.
- Scene 9 (total-attraction): the iodine clouds and molecules are larger; water is shown as two molecules joined by a hydrogen bond (the comparison the narration makes); labels and electron counts sit above the models; the slip chip and its correction moved down (746, 864, 930).
- Grade runs: 1 of 3 in this pass (plus one stills check of 11 frames before it).

Final grade: `Result: PASS (0 failures, 0 warnings). Checked 2026-11-30 12:50 UTC.` I looked at the sheet: every teaching frame has its models or plates; nothing overlaps or is clipped in the sampled frames. Fullest-empty frames are hook, what-boils and total-attraction at 50%. Still to do: playback check of the gas molecules settling in scene 2 and the B cloud turning in scene 5.
