# Chemistry build review 2: Y11 M1 v25, v26, v27 (30 Nov 2026)

Independent chemistry and teaching review of three agent builds on provisional timing. Source-only: no stills,
renders or grades were run. Layout findings come from coordinates; they are risks to confirm on the sheet, not
observed defects.

Narration check: for all three lessons the scene texts in `docs/production/claude-pm/lessons/c-y11-m1-vNN/lesson.json`
are identical to the provisional `work/chem-prebuild/c-y11-m1-vNN/lesson.json` that each `common.ts` imports, so every
cue resolves against the words that will be voiced.

Severity key: S1 chemistry wrong on screen; S2 screen and narration (or screen and screen) disagree; S3 departure that
hurts teaching; S4 misleading drawing; S5 layout risk.

---

## v25 Covalent networks and allotropes

Chemistry verified by re-running the structure builders in a scratch `python -I` script (`parts.tsx` 98 to 210):
the diamond fragment is 29 C with every bond length 1 and tetrahedral sites (5 interior atoms with 4 bonds); graphite
is hexagonal sheets 2.36 bond lengths apart with a one-bond shift between sheets, which is correct AB stacking (half the
atoms of the next sheet sit over hexagon centres); C60 has 60 atoms and 90 bonds (truncated icosahedron); the SiC
fragment alternates Si and C on the two diamond sublattices (each Si to 4 C, each C to 4 Si); the SiO2 fragment puts
Si on diamond sites with one O between each Si pair (each O two-coordinate, interior Si four-coordinate). Si-O-Si is
drawn linear (idealised cristobalite, real angle about 144 degrees); acceptable at this level. Data: Mohs diamond 10,
quartz 7, glass about 5.5; SiO2 1713 °C; graphite sublimes above 3500 °C (about 3640 °C); diamond turns to graphite;
CO2 sublimes at −78 °C; water 100 °C, methane −162 °C; all correct and match the narration. The table heading "on strong
heating (normal pressure)" and both carbon cells follow Revision 2. Question cards give nothing away; feedback rows,
crossed slips and key notes are correct. No δ symbols in this lesson.

1. **S2/S4, high confidence. The SiO2 "patch" box does not contain the atoms its label counts.** `s2.tsx` 142 draws a
   fixed 190 x 160 px rectangle at the lens centre over a structure that keeps turning (`yaw: 0.4 + f * 0.003`, line
   115) and has grown to every atom (`grow` up to 6, line 114), and line 160 prints the fixed text "Si 4, O 8" from
   `PATCH` (`common.ts` 72). Projecting the same net with the same view at the provisional frames from "It's the
   ratio" to the scene end (879 to 1056) puts 6 Si and 9 to 10 O inside the box, never 4 and 8, and the set changes as
   it turns. A student who counts the atoms in the box (the very thing the narration asks them to see: "one silicon
   for every two oxygens") gets about 6 : 10. The design's own idea is fragile: a cut-out patch of a network does not
   give 1 : 2 by counting because bonds are cut at its edge. Fix (exact): replace the box and the fixed count with the
   sharing count on real atoms: ring the centre Si (`SIO2_C`) and its four O (`nbrs(SIO2, SIO2_C)`), stop the turn
   (hold yaw) from `K8.ratio`, write a small "½" beside each ringed O ("each O shared by 2 Si"), and change line 160 to
   "1 Si : 4 × ½ O = 1 : 2". Keep the framed line 161 unchanged. If root prefers to keep a box, compute the 2D bounds
   from a chosen atom list at a frozen yaw and derive the label from that list, never from a constant. Root call
   because it departs from the design's "Si 4, O 8" wording (design and Numbers used would change too).

2. **S2, medium confidence (low impact). The heat slider's terracotta zone starts at about 3290 °C but is labelled
   "above about 3500 °C".** `s1.tsx` 340 maps the knob to 25 to 4000 °C and 341 sets `zone = 0.82`, so the zone (line
   357) and the first broken bond (line 342) begin at a readout of about 3300 to 3400 °C while the tag on line 359 says
   "very strong heating (above about 3500 °C)". On screen the knob is inside the "above 3500" zone while the readout
   says "3300 °C". Fix: `const zone = (T.graphiteZone - 25) / (4000 - 25);` (0.874). The gradual climb Revision 3 asked
   for is kept.

No other findings. Layout from coordinates: nothing obvious; the builder's lint already swept text against lens rims.

---

## v26 Intermolecular forces and boiling points

Chemistry verified: every boiling point and electron count comes from `common.ts` 68 to 74 and I checked each one:
F2 18 e− −188 °C; Cl2 34, −34; Br2 70, 59; I2 106, 184; CH3F 18, −78; CH3OH 18, 65; H2O 10, 100; CH4 10, −162; H2S 18,
−60; HF 10, 19.5; HCl 18, −85; propane, methoxymethane and ethanol 26 each, −42, −24 and 78. The spoken and drawn gaps
(about 110, 140, 160 and more than 260 °C) match `gap10`. Dispersion (`s1.tsx` 149 to 150, `parts.tsx` 108 to 122): the
induced cloud shifts the same way as the first, so the first molecule's δ− always faces the second's δ+; correct. CH3F
dipole-dipole: the orange line runs from A's F (δ−) to B's CH3 end (δ+); the dipole arrow has its crossed tail at the
δ+ end. Methanol hydrogen bond runs from A's O-H hydrogen to the nearer lone pair on B's O. The condition box (H on N, O
or F; a lone pair on N, O or F in the next molecule), "not a covalent bond", water's two lone pairs, H2S "dispersion +
weak dipole-dipole", methane non-polar, iodine above water by total attraction, HF feedback model (H-F···H-F, the line
from F of one to H of the next) and the feedback-2 trap ("its H atoms are on C") are all correct. Attempt cards give no
answers (the attempt-2 card shows the three structures, which is data, not the match). Key notes correct.

1. **S3, high confidence. δ colours are reversed against the built siblings.** `parts.tsx` 101: `DM = '#c4362f'`
   (red, used for δ−) and `DP = '#1f4f9e'` (blue, used for δ+). v22 and v23 draw δ+ in `CAT_S = '#c4362f'` (red) and δ−
   in `AN_S = '#1f4f9e'` (blue) (`chem-y11-m1-v22/parts.tsx` 23 and 346, `v22/s3.tsx` 151 to 156, `v23/s1.tsx` 76 to 77,
   `v23/s2.tsx` 58 to 59). Students watching the series in order see the same two colours swap meaning one video
   after learning them, at the exact point (δ+ H to δ− lone pair) where the colour carries the explanation. Affected:
   `s1.tsx` 269 to 272 (CH3F labels), `parts.tsx` 117 to 118 (Cloud labels), `s2.tsx` 46, 50 to 51 (methanol H ring
   and labels), `s2.tsx` 91 ("O: very electronegative" in δ− colour). Cause: the builder followed the design ("δ− red,
   δ+ blue", `chem-y11-m1-v26.md` 51 and 79), which itself contradicts v22 to v24. Fix: `export const DM = '#1f4f9e',
   DP = '#c4362f';` (or import `AN_S`/`CAT_S` from `../chem-y11-m1-v22/parts`) and correct the colour-role lines in the
   v26 and v27 designs. `DipoleArrow` defaults to `DM` (`parts.tsx` 178), so the arrow would turn blue; set its
   default to `'#c4362f'` or the series' orange `DIP_T` from v23 if root prefers (v26 already uses orange for
   dipole-dipole lines, so red is the safer arrow colour). Root call (design text changes). v27 shares the same
   constants (see v27).

2. **S5, medium confidence. Feedback 2: the −42 and −24 strip labels collide.** `s3.tsx` 93 draws the strip with
   `top: 360` (520 px for 400 °C, 1.3 px per °C), so the propane mark (−42 °C, y 675) and the methoxymethane mark
   (−24 °C, y 651) are 23 px apart, both labelled at x 1670 in 30 px type (`StripMark`, `parts.tsx` of v25 350); the
   subscripts of "CH3OCH3 −24" sit on the capitals of "C3H8 −42". These two labels are the answer the feedback is
   giving. Fix: draw these two marks directly instead of through `Marks`, with `dy={-14}` on DME and `dy={14}` on
   C3H8 (StripMark already supports `dy`), or shorten the labels to "−24" and "−42" since the rows name the
   substances.

3. **S5, low confidence. Scene 5 gap label against the compact card edge.** `s1.tsx` 282 places "about 110 °C"
   right-aligned at x 1476, y about 795, in 36 px hand type; the compact card's right edge is x 1256 (`s1.tsx` 206). The
   label needs about 220 px, leaving only a few px clear of the card border. Confirm on the sheet; if it touches, set
   `x={STRIP26.x - 120}` on that `Gap` or narrow the card to 1120.

---

## v27 Why some things dissolve

Chemistry verified: solubility data (`common.ts` 66 to 73) methanol, ethanol and propan-1-ol miscible; butan-1-ol
about 70, pentan-1-ol 22, hexan-1-ol 6 g/L; NaCl about 360 g/L; AgCl about 0.002 g/L; 360 / 0.002 = 180 000; all
correct and match the narration. Hydration (`s1.tsx` 135 to 148): waters turn oxygen-first to Na+ and hydrogen-first
to Cl− (`faceAngle(..., s.k === 'Cl')`), the orange ion-dipole line starts at O for Na+ and at H for Cl−, Na+ drawn
smaller than Cl−, crystal alternates; correct. Salt in hexane, iodine in hexane (violet hexane layer, pale water),
methanol against hexan-1-ol, the C1 to C6 slider, the ledger rows and verdicts, attempt cards (no answers on the
cards), feedback rows, crossed slips and key notes are correct. "Mixing itself helps" in scene 2 is in the design
(Revision 2). The δ colours here are the same reversed constants as v26 (`s1.tsx` 157 to 160, "δ− O to Na+" in red,
"δ+ H to Cl−" in blue, inherited `DM`/`DP` through `parts.tsx` 10 and 42 to 43); fixed by v26 finding 1 plus the v27
design colour-role line (`chem-y11-m1-v27.md` 48 and 79, and the scene 3 Visual "hand tags red δ− ... blue δ+").

1. **S1, high confidence. Scene 9: water molecules turn oxygen-first toward a chloride ion.** `s2.tsx` 158 builds the
   AgCl patch with Ag where `(n % 4 + floor(n / 4)) % 2 === 0`, so `ag[1]` (line 160, `tgt`) is a Cl−. Line 172 turns
   every water with `faceAngle(x, y, tgt.x, tgt.y, false)`, which points the H atoms away and the δ− oxygen at the
   anion. Two scenes after teaching "hydrogen ends toward the chloride ions", the lens shows the opposite. Fix: use
   the cation, `const tgt = ag[0];` (Ag+, oxygen-first is then right), or keep `ag[1]` and pass `true` (hydrogen
   first). The tag on line 174 ("water turns toward it, no ion lifts off") fits either.

2. **S4, high confidence. Scene 5: hydrogen-bond lines are drawn to water molecules that are not there.** `s1.tsx`
   214 draws a violet dotted line for every pair of grid waters closer than 125 px, at full opacity, but line 215 hides
   the waters the oil chains have pushed aside (`clearOf`). Re-running the geometry at the start of the scene (oil
   mixed through the water), 8 of the 20 waters are hidden and 30 of the 43 violet lines end on a hidden water, so
   "hydrogen bonds" run into and across the oil chains, which is the reverse of the point of the scene (water keeps its
   hydrogen bonds among itself and does not bond to oil). Fix: multiply each line's opacity by both ends' visibility,
   e.g. `o={Math.min(clearOf([p[0], p[1]], cpts, 46), clearOf([q[0], q[1]], cpts, 46))}` on the `FLine` in line 214.

3. **S4, medium confidence. Feedback 2: the glucose ring has only five carbons.** `s3.tsx` 75 to 97 draws a six-
   membered ring (one O, five C) with an -OH on every ring carbon, while the attempt card (line 63) gives C6H12O6. In
   glucose one ring carbon (C5, next to the ring O) carries CH2OH, not OH; the drawing loses a carbon and puts an OH on
   C5. The five -OH count is right, so the teaching point survives, but the structure is wrong on screen. Fix: for the
   ring carbon adjacent to the ring oxygen on the other side from C1 (`V[5]`, `oh` index 4), draw a carbon at 40 px
   along `a` and the O-H beyond it at about 80 px (shift its ring circle, violet dotted line and water outward by the
   same 40 px).

4. **S4, medium-low confidence. Handoff: the solution beaker sits on the balance reading "0.0 g".** `s3.tsx` 124 to
   132: the plate swaps from the tared empty beaker to the salt-solution beaker on "then dissolve" (`swap`), but the
   display changes to "110.0 g" only at "The solution weighs" + 30 frames, so for roughly 2 to 3 s (provisional
   timing) 110 g of solution reads zero, then the mass appears after dissolving. In a lesson about mass being
   conserved on dissolving, a reading that jumps from 0 to 110 at dissolving is the wrong picture. Fix: change the
   display with the swap, `const disp = swap > 0.5 ? '110.0 g' : '0.0 g';` (the narration "The solution weighs a
   hundred and ten grams" then confirms it), or delay the swap to `K15.weighs`.

5. **S5, low confidence. Scene 7: the bottom rule line reaches into the bottom 12%.** `s2.tsx` 96 to 97 place two
   lines at baseline y 946 (36 px and 26 px); descenders and parentheses ("(hexane)") reach about y 954, past the
   950 px limit. Fix: move the two rows to y 880 and 926 (and line 97 to 926).

---

## Ranked list (most severe first)

1. v27 scene 9 (`s2.tsx` 160, 172): waters turn oxygen-first toward Cl− in the AgCl lens. S1, high. Fix `tgt = ag[0]`.
2. v26 and v27 δ colours reversed against v22 to v24 (`v26/parts.tsx` 101; used in v26 s1 269 to 272, s2 46 to 51 and
   91, Cloud; v27 s1 157 to 160). S3, high. Root call: swap `DM`/`DP`, set `DipoleArrow`'s default to red, correct the
   v26 and v27 design colour-role lines.
3. v25 scene 8 (`s2.tsx` 142, 160): the SiO2 patch box holds about 6 Si and 9 to 10 O while the label says "Si 4, O 8".
   S2/S4, high. Root call: replace with the sharing count on the centre Si and its four O.
4. v27 scene 5 (`s1.tsx` 214): 30 of 43 hydrogen-bond lines end on hidden waters and cross the oil. S4, high. Fade each
   line with its two waters.
5. v27 feedback 2 (`s3.tsx` 75 to 97): glucose drawn with five ring carbons and no CH2OH. S4, medium. Add C6.
6. v26 feedback 2 (`s3.tsx` 93): "−42" and "−24" strip labels 23 px apart in 30 px type. S5, medium. Offset with `dy`.
7. v27 handoff (`s3.tsx` 124 to 132): solution beaker on the balance reads 0.0 g for 2 to 3 s. S4, medium-low. Change
   the display with the swap.
8. v25 scene 5 (`s1.tsx` 341): heat zone starts at about 3290 °C, labelled "above about 3500 °C". S2, medium, low
   impact. `zone = (T.graphiteZone - 25) / (4000 - 25)`.
9. v26 scene 5 (`s1.tsx` 282): "about 110 °C" label within a few px of the compact card edge. S5, low. Confirm on sheet.
10. v27 scene 7 (`s2.tsx` 96 to 97): bottom rows' descenders reach about y 954 (limit 950). S5, low. Move up.

Counts: 10 findings. By severity: S1 1, S2/S4 1, S2 1, S3 1, S4 3, S5 3. By confidence: high 4, medium 3 (including
medium-low 1), low 2, medium low-impact 1. By lesson: v25 2, v26 3, v27 5 (the δ colour finding is counted once under
v26 and covers v27). No question card gives away its answer in any of the three lessons; narration text matches the
built cues in all three.
