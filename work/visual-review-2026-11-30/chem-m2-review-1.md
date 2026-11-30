# Chem Y11 M2 review 1: v05, v07, v08 (independent chemistry and teaching review, provisional-timing builds)

Reviewer: independent (read-only except this file). Date: 1 Dec 2026.
Method: read the latest design revision, the narration in `docs/production/claude-pm/lessons/c-y11-m2-vNN/lesson.json`, every on-screen string in `src/explainer/lessons/chem-y11-m2-vNN/`, and the builder notes. Every number recomputed with `python -I`. Text widths measured with the build's own advance-width tables (`chem-y11-m2-v06/widths.ts`, same tokeniser as `chem-y11-m2-v02/text.tsx`). No renders, stills or grades run. Severity: S1 wrong science or answer, S2 teaching or timing defect a student would notice, S3 layout or minor polish.

## chem-y11-m2-v05 (empirical formulae)

Arithmetic recomputed, all correct: MM(CuSO4) 159.6; 1.60/159.6 = 0.010025; 0.90/18.0 = 0.0500; ratio 4.9875 (shown 4.99); slider readouts at 0.18/0.36/0.54/0.72/0.90 g give 1.00/1.99/2.99/3.99/4.99 with JS `toFixed` (checked on the exact doubles); 159.6/18.0 = 8.87 (≈ 9 ×); water in the pentahydrate 90/249.6 = 36.1%. WE1 3.331, 6.667, 3.330 mol; 1.000 : 2.002 : 1.000; CH2O. P oxide 1.409, 3.523, ratio 2.500 → P2O5. Glucose 180.16, CH2O 30.03, 6.00. A1 1.252, 1.881, 1.50 → Fe2O3 (Fe2O3 is 69.9% Fe, consistent). A2 2.56 g, 0.142 mol, MM 120.38, 0.0203 mol, x = 7.01 (7.0 from the rounded rows). Screen and narration agree on every value. Attempt cards hold nothing answer-bearing. Chemistry is sound; findings are timing, layout and one notation point.

1. **S2, timing: scene 5 shrink keyed to a hard-coded frame.** `s1.tsx:241` `const D = 1085;` (the provisional duration of `method`). The step cards shrink into the thin strip at `D - 26` and the heading leaves at `D - 26`. This breaks the build's own rule that every change is keyed to a cue. After the measured take, if the scene runs longer, the cards vanish mid-narration, before or during "skip the first step" (whose pen arrow at `s1.tsx:284` points at step card 1, `[440, 400]`). If it runs shorter, the shrink never plays and scene 6 cuts in. Fix: `const D = dur('method');` (import `dur` from `./common`). Confidence high.

2. **S3, layout: scene 3 plate caption runs off the left edge.** `s1.tsx:126` "1.60 g CuSO₄ + 0.90 g water" (30 px, 800, anchor middle) is centred on `96 + pw(CRUCIBLE, 330) / 2` = x 196. Measured width is 403 px, so it spans about x −6 to 397. The "1" is clipped at the frame edge and the line sits well outside the 96 px margin. Fix: `anchor="start"` at x 96 (it then ends near 499 and clears the formula at cx 300, y 700), or split it into two centred lines ("1.60 g CuSO₄" / "+ 0.90 g water"). Confidence high.

3. **S2, teaching: "n" used for the whole-number multiplier.** Throughout the video, n means amount in moles (`n = m ÷ MM`, every row "n(C) = ..."). Scene 10 `s2.tsx:237` "n must be whole: 6.00", `s2.tsx:238` "n = 5.5?" and key note 5 `s3.tsx:229` "Molecular ÷ empirical molar mass = whole n; multiply subscripts by n" reuse n for the multiplier. The narration says "That multiplier". A Year 11 student copying the notes can read "n must be whole" as "the mole amount must be whole". Fix: "multiplier must be whole: 6.00", "× 5.5?", and note 5 "Molecular MM ÷ empirical MM = whole-number multiplier; multiply every subscript by it." (check the note stays under the 480-character density line). Confidence medium.

4. **S3, feedback 1 shows the ratio before it is spoken.** `s3.tsx:70-72`: the atom model (Fe tile, O tile, half O tile) and "Fe 1 : O 1.5" are visible from frame 0 of feedback 1, while the narration is still on "Oxygen is the rest" and the rows have not reached "Divide by the smaller". The answer still needs the × 2 step, but the model shows the divide result about 6 to 8 s early. Fix: wrap the "the atom ratio" label, `FeTiles` and the "Fe 1 : O 1.5" line in `<Fade at={K12.divide}>`. Confidence medium-high.

5. **S3, feedback 2 transient overlap.** `s3.tsx:113`: while the seven waters gather (`k` up to 1.4), the right-hand waters reach about x 1660. The open crucible plate starts at x 1615 (`s3.tsx:112`), so the icons cross the plate for the first part of the 40-frame gather. Fix: move the hydrate unit to cx 1330, or the plate to x `1844 - pw`, or start the gather at k 1.2. Confidence medium. Check it at playback speed.

6. **S3, design departure (minor): scene 7 gram rows do not dim.** The design says "the gram rows dim" when step 3 lights. `s2.tsx:75` only shrinks the "100 g:" line. Low teaching impact. Optional: `opacity={1 - 0.5 * gold}` on the line at `s2.tsx:75`. Confidence high that it is a departure, low impact.

No S1 findings in v05.

## chem-y11-m2-v07 (mass-to-mass stoichiometry)

Arithmetic recomputed, all correct: 10.0/24.31 = 0.41135 (0.4114); MM(MgO) 40.31; 16.582 (16.58, 16.6 g); n(O2) 0.20568 (0.2057), × 32.00 = 6.582 (6.58), and 0.206 × 32.00 = 6.592 (the "would give 6.59" tag is right); 10.0 + 6.58 = 16.58. Slider: at 10 g it lands on 0.411 mol, 6.58 g, 16.58 g; the bars are drawn to scale and always sum (46 px/g; 460 + 303 = 763 = MgO bar). Fe2O3 159.70; 0.50094 (0.5009); 1.002 mol; 55.96 → 56.0 g; skipped-ratio slip 27.98 → 28.0 g; Fe2O3 is 69.94% Fe, so 0.70 × 80.0 = 56 checks. Reverse 0.4962 mol → 12.06 → 12.1 g. A1 0.300, 0.150, 101.96, 15.3 g, slip 30.6 g. A2 0.100, 0.0500, 3.18 g, slip 12.7 g. Handoff (not answered on screen): 4.0 g O2 = 0.125 mol, which needs 6.08 g Mg, so oxygen limits. All four equations are balanced. Screen and narration agree on every value. Attempt cards hold nothing answer-bearing ("excess" is on both cards).

1. **S2, timing: scene 6 slider keyed to a hard-coded frame.** `s2.tsx:30` `const D6 = 880;` (the provisional duration). The sweep runs 10 → 0 g, then back to 10 g at `D6 - 12`. If the measured scene is shorter than 880 frames, the scene cuts mid-sweep. The last frame then shows a part-way state (for example "magnesium burnt: 6.40 g", O₂ 4.21 g, MgO 10.61 g) beside the framed "10.0 + 6.58 = 16.58 g", which contradicts the answer at the cut. If it is longer, the sweep finishes early and simply holds. Fix: `const D6 = dur('conservation-check');` (import `dur`). Confidence high.

2. **S2, response opportunity: the hook prediction has no thinking hold.** `docs/production/claude-pm/lessons/c-y11-m2-v07/lesson.json` scene `hook-prediction` has no `holdSeconds`. The design asks for "a 3 s countdown at its end", and v05's prediction carries `holdSeconds: 3, holdKind: "countdown", planningResponseInterval`. The build (`s1.tsx:70`) runs the ring over the last 90 frames of narration ("less, or exactly the same"), so the student gets no silent time to predict. The measured take will not add a hold unless the lesson file asks for one. Fix before voicing: add `"holdSeconds": 3, "holdKind": "countdown", "planningResponseInterval": {"countdownSeconds": 3}` to `hook-prediction`. Then key the ring as v05 does: `const h = hold('hook-prediction'); <Countdown start={h.startFrame} end={h.endFrame} .../>`. The builder already flagged this as a check; it is a lesson-file fix, not just a build check. Confidence high.

3. **S3, layout: bridge bank labels overflow their boxes.** In `parts.tsx:33-35`, the bank box is `W = 300·s` wide. Scene 3 (`s1.tsx:150`, s = 1): "mass of given (g)" is 305 px and "mass of wanted (g)" is 340 px at 38 px, so each runs past its box edge by up to 20 px a side. Scene 9 (`s2.tsx:170`, s = 0.74): "mass of MgO (given)" is 272 px and "mass of Mg (wanted)" is 277 px in a 222 px box (about 25 px a side). The text crosses the rounded borders. Fix: in `Bridge`, `W = 360 * g.s` (the narrowest span gap, bank to pier, stays positive: 0.32 × 1400 − 360 = 88 px at s = 1; 0.32 × 1320 − 266 = 156 px at s = 0.74; check that the arcs still read at 88 px), or set the bank text at 32·s. Confidence high (measured with the build's width tables).

4. **S3, layout: scene 8 lifted Fe tiles slide under the givens box.** `s2.tsx:136-137`: the FeUnit sits at y 430, and the lift moves the two Fe tiles down by `s + 60` = 160 px, to y 590 to 690. The givens box starts at y 660 and is drawn after, with an opaque fill, so it hides the bottom 30 px of both lifted Fe tiles from "two iron atoms" until the share bar replaces it. Fix: lift by `s + 30` (tiles end at y 660), or move the givens box to y 700. Confidence high.

5. **S3, design departure with mild teaching risk: CO struck through in the equation.** `s2.tsx:85` draws ink strike lines through "3CO" and "3CO₂" on "two substances in the question". The design says these terms "dim", with the tag "CO in plenty: not in the ratio". A strike through species in a balanced equation conventionally means cancelled or wrong, and a Year 11 student may read it as "CO is not in this reaction". Fix: underline "Fe₂O₃" and "2Fe" (the pair in use) and draw "3CO" and "3CO₂" in a lighter solid ink (for example `#8a8478`) at full opacity, without strike lines. This meets the "solid, no ghosts" rule. Confidence medium.

6. **S3, narration wording to fix before voicing: "C u N O three twice".** In attempt 2, "C u plus two A g N O three makes C u N O three twice, plus two A g" can be heard as two CuNO₃ units. Fix: "makes copper nitrate, C u N O three in brackets two, plus two A g", or simply "makes copper nitrate plus two A g". The full equation is on the card. Confidence medium.

7. **S3, layout: tag past the right margin.** `s2.tsx:149` "× 2: two Fe per unit" (hand, 42 px) starts at x 1580 and ends at about x 1863, past the 1824 margin (it stays on screen). Fix: x `RX + 720` with size 38, or move it to y 530 under the row. Confidence high.

8. **S3, layout: scene 9 tick touches the hand tag.** `s2.tsx:179-180`: the framed "m(Mg) = 12.1 g" ends near x 1246, so its green tick spans about x 1252 to 1302 at y 862 to 900. The tag "same four steps, other end" starts at x 1290 on baseline 895. Fix: tag x `RX + 520`. Confidence medium-high.

9. **S3, scene 3 caption past the right margin.** `s1.tsx:154` "wanted: the one asked about" is centred on x 1660 and spans about 1443 to 1877. Fix: `anchor="end"` at x 1824, or size 30. Confidence high.

10. **S3, mixed precision in the slider readout.** `s2.tsx:64` "magnesium burnt: 10.00 g" (`toFixed(2)`) sits beside the bar label "Mg 10.0 g" and the given 10.0 g. Fix: `m.toFixed(1)`. Confidence high.

No S1 findings in v07.

## chem-y11-m2-v08 (limiting and excess reagents)

Arithmetic recomputed, all correct: Mg 0.41135 mol, ÷ 2 = 0.206; O₂ 4.0/32.00 = 0.125; O₂ limits. MgO 0.250 × 40.31 = 10.08 (10.1 g); the wrong route gives 16.58 (16.6 g) and needs 6.58 g O₂. Mg used 6.0775 (6.08 g), left 3.92 g; 10.08 + 3.92 = 14.00. Slider: MgO = 2·min(m/32, 0.2057)·40.31 gives 10.1 g at 4.0 g and 16.6 g at 6.58 g, where the runs are 0.2056 against 0.2057 ("both run out together" is right). Na 0.435 mol, ÷ 2 = 0.2175; Cl₂ 70.90, 0.282 mol; Na limits with more moles. NaCl 25.42 (25.4 g); Cl₂ left 0.2821 − 0.2175 = 0.0646 mol × 70.90 = 4.58 g. A1 0.1853/2 = 0.09266, 0.1559/3 = 0.05197; S limits; Al₂S₃ 150.17; 7.804 (7.80 g); the slip 13.9 g exceeds the 10.0 g input. A2 CH₄ 16.042, 0.4987 mol; O₂ 0.750/2 = 0.375; O₂ limits with more moles; CH₄ used 6.016 g, left 1.98 g. The particle tray is right: each run removes 2 H₂ + 1 O₂ and adds 2 H₂O, leaving 1 O₂ after 3 runs. The handoff (2.00 g CaCO₃, HCl in excess, chips limiting) is consistent. All equations are balanced. Screen and narration agree on every value. Attempt cards hold nothing answer-bearing. The opening imports v07's real `FinalBoard7`.

1. **S2, response opportunity: the hook prediction has no thinking hold (same as v07 finding 2).** `c-y11-m2-v08/lesson.json` `hook-prediction` has no `holdSeconds`; the design asks for a 3 s countdown at the end. `s1.tsx:37` runs the ring over the last 90 frames, while "the magnesium or the oxygen?" is still being spoken. Fix before voicing: add `"holdSeconds": 3, "holdKind": "countdown", "planningResponseInterval": {"countdownSeconds": 3}`, then key `RingPred` to `hold('hook-prediction')`. Confidence high.

2. **S2, teaching: the scene 7 conservation stack hides two of its four labels.** `MBar` (v07 `parts.tsx:106`) prints its label only when `w > 150`. With `SK = 34` (`s2.tsx:66`), the O₂ input bar is 4 × 34 = 136 px and the Mg-left output bar is 3.92 × 34 = 133 px. So "O₂ 4.0" and "3.92" never draw, and the plates in this stage carry no tags either. The check "14.0 g in = 14.0 g out" therefore shows two unlabelled bars, exactly the ones that carry the lesson (the oxygen that joined and the excess left). Fix: `const SK = 40;` (bars 160 px and 157 px; the in-stack ends at x 656 and the out-stack at x 1560, both clear), or pass `inside={false}` and add labels under those two bars. Confidence high.

3. **S3, author note leaked onto the feedback 2 screen.** `s3.tsx:81` "MM(CH_4) = 16.042 g mol^{−1} (shown 16.04)" shows 16.042 and in the same line says it is "shown 16.04". In the design this was an instruction to the builder, not learner copy. Students will read it as a contradiction. Fix: "MM(CH_4) = 12.01 + 4(1.008) = 16.042 g mol^{−1}". The existing tag at `s3.tsx:90` already explains the rounding. Confidence high.

4. **S3, scene 5 pen ring misses "0.125".** `s1.tsx:237` `cx={RX + 470}` (1270). Measured, the result "0.125" in "O₂: 0.125 ÷ 1 = 0.125" spans x 1127 to 1255 (centre 1191). The ring (rx 86) covers 1184 to 1356, so it circles mostly empty space and clips the number. Fix: `cx={RX + richW([{t: 'O_2: 0.125 ÷ 1 = '}], 48) + richW([{t: '0.125'}], 48) / 2}` (about 1191). Confidence high.

5. **S3, scene 10 pen ring misses "plenty".** `s2.tsx:188` `cx={96 + 860}`. Inside the chip, "plenty" spans about x 802 to 933 (centre 868), so the ring (866 to 1046) sits half off the word. Fix: `cx={96 + 44 * 0.55 + richW([{t: 'assumes: the other reactant is in '}], 44) + richW([{t: 'plenty'}], 44) / 2}` (about 868). Confidence high.

6. **S3, scene 7 "excess" chip on the framed answer's tick.** `s2.tsx:77-78`: the framed "m(Mg left) = 10.0 − 6.08 = 3.92 g" ends near x 944, and its tick draws to about x 1000 at y 443. The "excess" chip starts at x 980, y 404 to 466. Fix: chip x 1030, and "start − used" x 1230. Confidence medium-high.

7. **S3, bottom-band intrusion.** `s1.tsx:241` the "oxygen" chip at y 900 (height 56) reaches y 956, inside the bottom 12% (y > 950) the owner rules keep clear. Fix: y 880, and move the red tag at `s1.tsx:243` to y 915. Confidence high (small).

8. **S3, minor timing and precision.** `s2.tsx:153` "n(NaCl) = 0.435 × 2 ÷ 2 = 0.435 mol" shows at frame 0 (`at={0}`), before "zero point four three five moles of sodium chloride" is spoken. Use `at={K9.one}`. Also, `s2.tsx:45` shows "4.00 g" for the given 4.0 g (`m.toFixed(2)`); use `toFixed(1)` while it sits at 4.0 and 6.58 at the top end, or label it "m(O₂) available" with one decimal place throughout. Confidence medium.

No S1 findings in v08.

## Ranked list (all three lessons)

1. v07 and v08, S2: the hook predictions have no 3 s hold in the narration lesson files (`c-y11-m2-v07/lesson.json`, `c-y11-m2-v08/lesson.json` `hook-prediction`). The ring runs over speech, so students get no silent thinking time. Fix the lesson files before voicing, then key the ring to `hold()`.
2. v07, S2: scene 6 slider keyed to a hard-coded `D6 = 880`. A shorter measured scene cuts mid-sweep, with readouts that contradict the framed 16.58 g. Use `dur('conservation-check')`.
3. v05, S2: scene 5 card shrink keyed to a hard-coded `D = 1085`. It will mistime after voicing (the cards vanish under the "start at step 2" arrow, or never shrink). Use `dur('method')`.
4. v08, S2: the scene 7 conservation stack hides its "O₂ 4.0" and "Mg left 3.92" bar labels (bars under the 150 px label threshold). Use `SK = 40` or outside labels.
5. v05, S2: "n" reused for the whole-number multiplier (scene 10 chips and key note 5) in a video where n means moles. Call it "multiplier".
6. v08, S3: the author note "(shown 16.04)" is printed on the feedback 2 screen beside 16.042.
7. v05, S3: the scene 3 plate caption is clipped at the left frame edge (it spans x −6 to 397).
8. v07, S3: bridge bank labels overflow their boxes in scenes 3 and 9.
9. v07, S3: scene 8 lifted Fe tiles slide under the opaque givens box.
10. v05, S3: feedback 1 shows "Fe 1 : O 1.5" and the half-tile model before the divide step is spoken.
11. v07, S3: "3CO" and "3CO₂" struck through in the equation (reads as "cancelled"); the design said to dim them.
12. v07, S3: the narration "C u N O three twice" for Cu(NO₃)₂ can be misheard; reword before voicing.
13. v08, S3: pen rings off target, on "0.125" (scene 5) and "plenty" (scene 10).
14. v05, S3: transient overlap of the gathering waters with the crucible plate in feedback 2.
15. v07, S3: right-margin overruns ("× 2: two Fe per unit"; "wanted: the one asked about") and the scene 9 tick touching its tag.
16. v08, S3: the "excess" chip on the framed tick (scene 7); the "oxygen" chip in the bottom 12% (scene 5).
17. v07 and v08, S3: precision mismatches ("10.00 g" against 10.0 g; "4.00 g" against 4.0 g); v08 scene 9 row shown before it is spoken.
18. v05, S3: scene 7 gram rows do not dim as the design asks.

Counts: S1 0; S2 6 (v05 2, v07 2, v08 2); S3 18 (v05 4, v07 8, v08 6). Per lesson: v05 6 findings, v07 10, v08 8; total 24 numbered findings (the ranked list groups some of them).
