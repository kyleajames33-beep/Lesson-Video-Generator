# Chemistry build review: Y11 M1 v18, v19, v20, v22, v23, v24 (30 Nov 2026)

Independent chemistry and teaching review of the six agent builds on provisional timing. Source-only: no stills,
renders or grades were run (the stills lock is held by voicing). Layout findings come from coordinates and the real
font advance widths (`chem-y11-m2-v06/widths.ts`, re-implemented in a scratch `python -I` script); they are risks to
confirm on the sheet, not observed defects.

Narration check: for all six lessons the scene texts in `docs/production/claude-pm/lessons/c-y11-m1-vNN/lesson.json`
are identical to the provisional `work/chem-prebuild/c-y11-m1-vNN/lesson.json` the builds import, so every cue resolves
against the words that will be voiced. (The prebuild files carry a different `sourceDesignSha256` from the docs copy;
the text is the same, so this is bookkeeping only.)

Severity key: S1 chemistry wrong on screen; S2 screen and narration disagree; S3 departure that hurts teaching; S4
misleading drawing; S5 layout risk.

---

## v18 Balanced nuclear equations

Chemistry verified: every equation is generated from one table and checked at load (`common.ts` 88 to 98). I checked
by hand: U-238 to Th-234 + α (238 = 234 + 4; 92 = 90 + 2); C-14 to N-14 + β (14 = 14 + 0; 6 = 7 − 1); Tc-99m to Tc-99
+ γ; Co-59 + n to Co-60; U-235 + n to Ba-141 + Kr-92 + 3n (236 = 141 + 92 + 3; 92 = 56 + 36); N-14 + n to C-14 + p
(15 = 14 + 1; 7 = 6 + 1); Am-241 to Np-237 + α (95 to 93); Co-60 to Ni-60 + β (27 to 28); chain U-238, Th-234, Pa-234,
U-234. Slips are right: Pa-237 (four off both, scene 14), Fe-60 (one off the bottom, scene 16). Na⁺ "11 protons, 10
electrons", Cl⁻ "17 protons, 18 electrons" correct. The model nuclei in scenes 1, 4, 6, 8 and 10 conserve their drawn
protons and neutrons. No S1 or S2 findings.

1. **S4, medium-high confidence. Scene 9 fission model does not conserve nucleons**, in a lesson whose whole point is
   conservation. `s2.tsx` 186 to 194: U-235 model `p=16 n=24` (40) plus the incoming neutron (41) splits into Ba
   `p=9 n=14` (23) + Kr `p=7 n=10` (17) + 3 neutrons = 43. Protons balance (16 = 9 + 7), neutrons do not (25 vs 27).
   A student counting the model sees two nucleons appear from nothing while the narration says "the same two rules
   hold". Fix: Ba `n={13}`, Kr `n={9}` (22 + 16 + 3 = 41), or U `n={26}`.
2. **S5, medium confidence. Scene 2 chip runs into the model nucleus.** `s1.tsx` 117: chip "nucleons and charge: never
   made from nothing" at x 560, y 420 to 479, size 38, width about 867 px, so it ends near x 1427. The model nucleus
   (`NU2` cx 1460, R 170, lines 87 and 106) spans x 1290 to 1630, y 300 to 640. About 135 px of chip lies on the
   nucleus from "none appear from nothing" to the end of the scene. Fix: chip `size={32}` and `x={500}` (about 730 px,
   ends near 1230), or move the chip to y 560 under the mass-number line, clear of x 1290.
3. **S5, low-medium confidence. Scene 9 tag on the teal balance row.** `s2.tsx` 178: hand tag "cancer treatment,
   sterilising" baseline y 640 (38 px, glyph top about 613) at x 1040 sits inside the bottom row box (y 550 to 636,
   x 540 to 1824, line 168). Fix: y 668 (the element strip starts at 686 but is at x 1000 to 1416, so move the tag to
   x 1440, y 668, or shorten to "cancer treatment").
4. **S5, low confidence. Scene 11 "element stays" tags touch the row pictures.** `s2.tsx` 310 to 311 put the tags at
   x 1406 to about 1572 (166 px), baselines ry(2)+40 and ry(3)+40, while the gamma and capture nuclei sit at
   picX−20 and picX+10 (1646, 1676), radius about 44, top at about ry+20. Clear horizontally by about 30 px; check on the
   sheet. If it touches, set `x={X(3) + 560}`.
5. **S3, low confidence. Scene 12 reverse-slip panel arrives on the wrong idea.** `s2.tsx` 340: the I-131 panel ("mass
   number dropped by 1") fades in on "it's tempting", while the narration is saying the opposite thinking ("the top
   doesn't change, so it's tempting to think nothing has"). The design also asks for the tag "(top dropped by 1)",
   which the build drops, so the panel's error is not named on screen. Fix: `Fade at={K12.always}` and add a 32 px red
   tag "(top dropped by 1)" under the struck equation (y 490).
6. Minor timing (no fix needed for teaching): scene 4 the alpha cluster flies to the equation on "and thirty-four"
   (`s1.tsx` 188), not on "takes four and two" (`K4.two`). Moving `flyPt(..., K4.two, 26)` and `flyO` to `K4.two` puts
   the motion on the words that describe it.

Builder departures: all recorded departures are reasonable. Dropping the second B to O strip in scene 8 is fine (scene
6 already showed it). The proton card in scene 3 arrives unnarrated ("no charge" + 24); acceptable because scene 10
needs it.

---

## v19 Ion charges and ionic formulae

Chemistry verified: every formula is generated from the ion table and checked neutral at load (`common.ts` 79 to
87): NaCl, MgCl₂, Al₂O₃, MgO, CaCl₂, Fe₂O₃, FeO, FeCl₃, FeCl₂, Ca(NO₃)₂, Mg₃N₂, Al₂(SO₄)₃, CuO, Cu₂O, Na₂O. Ion charges
and the six polyatomic ions (OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, PO₄³⁻, NH₄⁺) are right; tile atom counts match (O+H, N+3O, C+3O,
S+4O, P+4O, N+4H). Shell tallies (Na⁺ 11 p, 10 e; O²⁻ 8 p, 10 e) correct. The counter's stepped search in scene 5
(+1, −1, +2, 0) and scene 9 (Fe³⁺ to Fe²⁺: 2, 3 gives −2, then 1 : 1) are right. Slips (Al₂SO₄₃, "Cu₂O: copper is
2+", CaNO₃₂, SO₄²⁻ → SO₃²⁻, Al³⁺ → Al²⁺) are correctly crossed. Screen follows the narration throughout. No S1 or S2
findings.

1. **S4, medium confidence. Scene 6 first cross-over arrow misses its subscript.** `s1.tsx` 200 and 205:
   `cr(AL6.x, alW, AL6.x + 430, ...)` ends at x 650, y 610. With the real widths, "Al₂O₃" (96 px, starting x 260,
   line 207) ends near x 506 and its "₃" sits at about x 466 to 506. The arrow that "carries the 3 to oxygen's
   subscript" (the whole point of the shortcut) lands about 160 px to the right of the formula, in empty space. The
   second arrow (line 206) starts at x 696, about 40 px right of the end of "O²⁻" (ends near 655): acceptable but
   loose. Fix: `cr(AL6.x, alW, AL6.x + 40 + fmW('Al_2O', 96) + 20, ...)` (about x 486) and start the second arrow at
   `AL6.x + fmW('Al^{3+}      O^{2−}', 96) - 30`. Confirm on the sheet.
2. Low, no change needed: scene 3 shades all of group 13 as "+3 / metals: cations" including boron (`s1.tsx` 123), and
   group 15 as anions including arsenic. Standard Y11 simplification; the design asks for it.

Builder departures: all justified. The whole-frame cross-fade in scene 1 (the frozen V18 frame cannot be split) and
the "?" readouts in scene 4 are sound. Nothing hurts teaching.

---

## v20 Naming inorganic compounds

Chemistry verified: names and back-worked charges are generated and checked at load (`common.ts` 63 to 77):
copper(II) oxide / copper(I) oxide, iron(III) chloride, iron(II) chloride, iron(III) oxide, iron(II) sulfate, lead(IV)
oxide, iron(III) sulfate, copper(II) chloride, sodium sulfate, calcium nitrate, ammonium carbonate, aluminium sulfide,
aluminium hydroxide, carbon dioxide, carbon monoxide, sulfur trioxide, dinitrogen tetroxide (with "also written
tetraoxide"), phosphorus pentachloride, sulfur hexafluoride. Plate and name pairing is right (CuO black, Cu₂O red).
Slips crossed correctly (sodium sulfide, monocarbon monoxide, iron(II) sulfate, "copper chloride", Cu₂O as
copper(II) oxide).

1. **S1 (answer leak), high confidence. Attempt 1 card caption gives a valid answer to part (a).** `s3.tsx` 33:
   caption "PbO₂ (lead dioxide powder)" stays on screen through the 10 s response hold. Scene 11 and the scene 16
   feedback tell students compositional names ("copper dichloride") are valid IUPAC names, so "lead dioxide" is an
   acceptable answer to "Give the IUPAC name of PbO₂", printed on the question. The design asks for this caption
   (design line 141), so it is a design defect the build copied. Fix: `{t: ' (a dark brown powder)'}`, or just "PbO₂".
2. **S2, medium confidence. Scene 7 shows FeCl₂ while the narration says FeCl₃.** `s2.tsx` 34: "FeCl₂: iron(II)
   chloride" appears on the cue "So F e C l three" and stays until "iron three chloride", while the dial (line 33)
   still reads 2. For about 1.5 s the screen names the other compound to the one being spoken. The design puts the
   +2 state on the second sentence ("Mostly the transition metals"). Fix: `at={K7.mostly + 20} out={K7.fecl3}` on
   line 34, dial keys `[[-1000, 2], [K7.fecl3, 3]]` on line 33, and the framed FeCl₃ line 35 `at={K7.fecl3 + 10}`.
3. **S5, low-medium confidence. Scene 6 "wrong charge" runs into the counter's stand.** `s1.tsx` 221: hand tag at
   x 1060, baseline 880, width about 186 px (ends near 1246). The counter (line 215, cx 1260, cy 500) draws its stand
   from y 500 to 880, about x 1216 to 1304 at that height. About 30 px of the red tag sits on the stand. Fix:
   `x={1000}` (ends near 1186) or `y={930}`.
4. Low (no change needed): scene 3 shows the Al₂S₃ charge sum (`s1.tsx` 134) while the narration explains the rule
   with sodium and magnesium. The design asks for it and the sum is correct.
5. Note, inherited: the handoff CO₂ card is V21's `V20Final` geometry and draws one C and one O with one shared pair
   (`s3.tsx` 127 to 132). That is a schematic of sharing, not of CO₂'s two double bonds. It belongs to the published
   V21 opening, so no change here; flag for any later V21 revision.

Builder departures: all justified. Putting the heading on with the board in scene 1, the metal and non-metal labels
standing in for the outline in scene 2, and Pb and Sn noted as "lower rows" in scene 7 are sound.

---

## v22 Ionic lattices and their properties

Chemistry verified: rock-salt cube (27 ions, centre Na⁺, 6 : 6 coordination), "no molecules", NaCl as a 1 : 1 ratio;
melting points NaCl 801 °C, MgO 2852 °C (spoken "about 2850"), LiF 848 °C and CsI 632 °C used only as a qualitative
size comparison; the Celsius-ratio trap; the layer-shift model (`common.ts` `likePairs`: before the shift each row-1
ion sits over an opposite charge, after one position every one sits over a like charge); electrode signs and drift
(cations drift to the "−" rod, anions to "+"; tags "Na⁺ → −", "Cl⁻ → +"); water drawn with O δ− blue and H δ+ red,
O ends pointing in to cations and H ends in to anions (`parts.tsx` `WaterRing`); the solid / molten / aqueous table;
the handoff water (H–O–H about 103°) and CO₂ (linear, double bonds) with δ− on O, δ+ on H and on C, and crossed-tail
arrows from δ+ to δ−. Colour key: cation and δ+ red `#c4362f`, anion and δ− blue `#1f4f9e`, the same as V21. No S1
findings.

1. **S2, low-medium confidence. Feedback 2 chip says 3.6; the narration says "three and a half".** `s3.tsx` 91: chip
   "2852 ÷ 801 ≈ 3.6, so 3.6 times stronger" is on screen and struck while the narration says "Claiming the bonds are
   three and a half times stronger ... is the slip". Scene 5 (`s1.tsx` 182 to 183) shows "≈ 3.56" and "about 3.5 times
   stronger", so the two scenes also disagree with each other. The design specifies the 3.6 chip (design line 172),
   so this is a design inconsistency the build copied. Fix: `` `${MP.MgO} ÷ ${MP.NaCl} ≈ ${f2(RATIO_CARD)}, so about 3.5 times stronger` ``
   (shows 3.56, matches scene 5 and the voice).
2. **S5, low confidence. Scene 12 enlarged water molecule touches the bubble rim.** `s2.tsx` 298 to 301: the δ+ label
   at x 1130 to about 1170, baseline 366, sits on the bubble edge (`BUB` cx 1250, cy 560, r 230: rim at y about 364
   for x 1130). Fix: move the molecule and its three labels up 30 px (y 270, δ labels at 232 and 336).

Builder departures: all justified, including the press drawn as a coded wedge (no hand), the countdown moved left in
scene 7, and the scene 10 crossed chip retimed so it is readable before it is struck. Moving the property chips to a
row under the heading is fine for teaching.

---

## v23 Molecular shape and polarity

Chemistry verified (`common.ts`): VSEPR directions give 180°, 120°, 109.5°, 106.9° (NH₃, shown as 107°) and 104.5°
(H₂O); lone pairs sit opposite the bonds; shapes named from the atoms (linear, trigonal planar, tetrahedral, trigonal
pyramidal, bent); `pull(104.5) = 2 cos 52.25° = 1.22` and `pull(180) = 0.00`. Every bond-dipole arrow is generated from
Pauling values with the tip on the more electronegative atom (`dipole()`, `EN`): C→O, H→O, H→N, B→Cl, P→Cl, Si→Cl,
H→S, and H→C in chloromethane (C 2.55 > H 2.20), so the three C–H arrows correctly reverse toward carbon in the scene
10 morph and the resultant points to Cl. H₂O, NH₃, H₂S, PCl₃ and CH₃Cl polar; CO₂, BCl₃, CCl₄, SiCl₄ non-polar.
δ− is on O (scene 2, scene 8 O end), δ+ on C and on the H end. No S1 or S2 findings.

**The δ colour departure (builder note) is justified.** V21 (`chem-y11-m1-v21/s1.tsx` 144 to 145, `s2.tsx` 41 to 42,
`s3.tsx` 55 to 61 and its key note line 208) and V22 (`s3.tsx` 151 to 156, water `parts.tsx` 346) both draw δ+ red
`#c4362f` and δ− blue `#1f4f9e`, and V23 opens on V22's frozen frame with exactly those colours. The V23 design's key
(δ− red, δ+ blue, design lines 49 and 76) would flip the colours across the join and contradict the two lessons the
students have just watched. Keeping the series colours is correct; the design's colour key should be corrected to
match.

1. **S3, low-medium confidence. Scene 2 "electrons pulled this way" has no "way" and now carries the δ+ colour.**
   `s1.tsx` 93: the tag writes in `RED_C` at (1250, 330) with nothing pointing from it; the design asked for a pen
   arrow toward O. With the series colours, red is the δ+ colour, so a red tag about electrons moving toward the δ−
   (blue) oxygen sends a mixed signal. Fix: colour `AN_S` and add
   `<PenArrow a={[1400, 345]} b={[<CO₂ right O x>, <y>]} at={K2.both + 6} color={AN_S} />` pointing at one oxygen of
   the CO₂ model (or reword to "electrons pulled toward O").
2. Note, consequence of the δ swap (no change required): the overall-dipole resultant and the "polar" tags stay thick
   red (`RES`, design colour role), so a red arrowhead lands at the blue δ− end of water. This is not wrong chemistry
   and the δ labels are explicit, but if the colour roles are revisited, an ink or dark-orange resultant would avoid
   red meaning both "δ+" and "toward δ−".

Builder departures: all justified. Arrows scaled by a fixed factor within each molecule (proportion kept within a
molecule) is fine because no scene compares arrow lengths across molecules; within scene 10 the C–Cl : C–H ratio is
kept, which is the comparison that matters. The 26 px stagger of the opposite arrows at 180° in scene 3 is needed to
show both. No layout risks found from coordinates (method lines end near x 1551, tick at 1620; scene 8 framed line
bottom at y 948).

---

## v24 Metallic bonding

Chemistry verified (`common.ts`, scenes): cations in a sea of delocalised electrons; metallic bond as the
non-directional attraction between cations and the sea; electrons drift toward "+" in the conduction lens (drift
increases u, "+" pole drawn at the right, `parts.tsx` 82 and 148 to 151) while "cations moved" stays 0; Na⁺ with 1 and
Mg²⁺ with 2 electrons per atom, Al³⁺ with 3; melting points Na 98 °C, Mg 650 °C; coin alloy 92% Cu, 6% Al, 2% Ni; Al
larger than Cu, Cu smaller than Ag; three kinds of solid and their charge carriers; the salt inset reuses V22's
section model (like charges meet after the shift). Slips crossed correctly ("metallic bonds break when rolled",
"harder because it has more atoms"). Screen follows the narration throughout. No S1 or S2 findings.

1. **S4, low confidence. Alloy atom sizes are exaggerated without a note.** `s2.tsx` 126 draws the aluminium atoms
   at 1.35 × copper (real 143 / 128 = 1.12), and `s3.tsx` 88 draws copper in silver at 0.78 × (real 128 / 144 = 0.89).
   The direction is right and the exaggeration helps the "bumps" read, but nothing on screen says so, while scene 3
   carefully labels its own sketch. Fix: a 28 px ink tag "atom sizes exaggerated" under each lens (scene 10 at
   y 900 beside "electron sea still there", feedback 2 under the lens at y 880).

Builder departures: all justified. Labelling the scene 5 readout "attraction lines (ringed cation)" rather than a
count follows the design's Revision 3 caution and avoids implying a physical number of bonds. The generic grey
covalent pair in scene 3 is clearer than a V23 model for this contrast. No layout risks found from coordinates (card
lines end by x 1182, all framed answers clear of their lenses, memory card bottom at y 950).

---

## Ranked list (most severe first)

1. v20 attempt 1 card caption "PbO₂ (lead dioxide powder)" gives a valid IUPAC answer to part (a) during the
   response hold (`chem-y11-m1-v20/s3.tsx` 33; design line 141). S1 answer leak, high confidence.
2. v20 scene 7 shows "FeCl₂: iron(II) chloride" while the voice says "So F e C l three is iron three chloride"
   (`chem-y11-m1-v20/s2.tsx` 33 to 35). S2, medium.
3. v18 scene 9 fission model gains two nucleons (40 + 1 in, 23 + 17 + 3 out) in the conservation lesson
   (`chem-y11-m1-v18/s2.tsx` 186 to 194). S4, medium-high.
4. v19 scene 6 cross-over arrow for the "3" lands about 160 px past the subscript it should point to
   (`chem-y11-m1-v19/s1.tsx` 200, 205). S4, medium.
5. v22 feedback 2 chip "≈ 3.6, so 3.6 times stronger" against the spoken "three and a half" and scene 5's "about 3.5"
   (`chem-y11-m1-v22/s3.tsx` 91; design line 172). S2, low-medium.
6. v23 scene 2 "electrons pulled this way" has no arrow and is in the δ+ red (`chem-y11-m1-v23/s1.tsx` 93). S3,
   low-medium.
7. v18 scene 12 I-131 reverse-slip panel arrives on "it's tempting" and drops the design's "(top dropped by 1)" tag
   (`chem-y11-m1-v18/s2.tsx` 340 to 346). S3, low.
8. v18 scene 2 chip runs about 135 px into the model nucleus (`chem-y11-m1-v18/s1.tsx` 117). S5, medium.
9. v18 scene 9 "cancer treatment, sterilising" tag inside the teal row box (`chem-y11-m1-v18/s2.tsx` 178). S5,
   low-medium.
10. v20 scene 6 "wrong charge" tag over the counter stand (`chem-y11-m1-v20/s1.tsx` 221). S5, low-medium.
11. v24 alloy atoms drawn 1.35× and 0.78× (real 1.12× and 0.89×) with no "exaggerated" tag (`chem-y11-m1-v24/s2.tsx`
    126, `s3.tsx` 88). S4, low.
12. v22 scene 12 enlarged water molecule's δ+ label touches the bubble rim (`chem-y11-m1-v22/s2.tsx` 298 to 301).
    S5, low.
13. v18 scene 11 "element stays" tags close to the row pictures (`chem-y11-m1-v18/s2.tsx` 310 to 311). S5, low.

Notes (no change requested): v18 scene 4 alpha fly timed on "thirty-four" rather than "four and two"; v19 group 13
shading includes boron; v20 scene 3 Al₂S₃ sum while Na and Mg are spoken; v20 handoff CO₂ card (V21's frame) shows one
shared pair; v23 red resultant arrow lands at the blue δ− end after the (justified) δ colour swap.

Builder departures: all recorded departures in the six notes files are justified. The v23 δ colour choice (δ+ red,
δ− blue) is correct: it matches V21 and V22 and the frozen V22 frame V23 opens on; the V23 design's colour key is the
document to fix.

Counts: S1 1, S2 2, S3 2, S4 3, S5 5 (13 findings). By lesson: v18 5, v19 1, v20 3, v22 2, v23 1, v24 1.
