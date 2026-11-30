# Chemistry Y11 M2 review 2: v09, v10, v11 (independent chemistry and teaching review)

Reviewer: independent agent, 1 Dec 2026. Scope: chem-y11-m2-v09 (mass-balance investigation), v10 (c = n/V), v11 (concentration units), built on provisional timing. Read: design (latest revision), `docs/production/claude-pm/lessons/c-y11-m2-vNN/lesson.json` (identical text and holds to the `work/chem-prebuild/` copy the build imports), every build file, builder notes, grade sheets. Every number recomputed with `python -I`. No files edited except this report.

Severity scale: S1 wrong science or arithmetic on screen or in narration; S2 misleading drawing, answer revealed, screen/narration mismatch that teaches something wrong; S3 layout or minor departure; S4 nit.

## chem-y11-m2-v09 (mass-balance investigation)

Arithmetic recomputed, all correct: 2.00 / 100.09 × 44.01 = 0.8794 → 0.88 g; 148.62 + 2.00 = 150.62; run losses 0.82, 0.83, 0.81, mean 0.82; (0.88 − 0.82)/0.88 = 6.8 % ("about 7 %"); 2.10 / 84.01 = 0.02500 mol, × 44.01 = 1.10 g; 156.40 − 155.52 = 0.88; 0.88 / 44.01 × 100.09 = 2.0013 ≈ 2.00 g; 5.00 / 100.09 × 44.01 = 2.1985 → 2.20 g. Equations balanced. Graph domain 149.7 to 150.7 holds every reading. Both question cards arrive whole, carry every fact and reveal nothing.

### V09-1 (S2, confidence high): the "denser than air" mini balance tips the wrong way
- `src/explainer/lessons/chem-y11-m2-v09/s2.tsx` line 82: `const tilt = kf(f, [[K7.more, 0], [K7.more + 16, 0.22]]);` with `MiniBeam` (parts.tsx line 276: "positive = right pan down"). Labels: "CO_2" at x 670 (left pan), "air" at x 850 (right pan), lines 118 to 119.
- Result: on "a little more" the AIR side drops, so the icon says air is heavier, the opposite of the narration "Carbon dioxide is denser than air, so that space weighs a little more" and of the tag "denser than air".
- Fix: `[K7.more + 16, -0.22]` (left, CO2 pan down). Or swap the two labels.

### V09-2 (S2, confidence high): chips are poured through the cotton wool plug
- `s1.tsx` lines 191 to 199 and 213: the watch glass moves to `(mx + 34, my − gh + 34)` where `[mx, my]` is the plug top, and the `ChipBit`s fall from `my − 30` to the flask floor (`FL_N` y 1150), straight through the painted plug. The flask plate (spent, then fizz) keeps its plug throughout. Narration says "Then tip in the chips, replace the plug", so the plug should be out while the chips go in. Same class of error as a pipette through a stopper. The builder flagged it as "check at playback".
- Fix: from `K4.tip` to `K4.plug`, hide the painted plug (clip out native y < `FL_N.rim` 372, the part that sits above the neck, and paint over the in-neck part 372 to 545 with a coded glass-neck interior, or simply clip the whole plate above the shoulder and redraw a coded open neck), show a small coded cotton wool plug (NeckView's blob style) resting beside the flask, pour the chips into the open neck, and on "replace the plug" (`K4.plug`) move the coded plug back and restore the plate. Simplest acceptable alternative: draw the coded plug visibly lifted above the neck during the pour so the chips pass an open neck.

### V09-3 (S2, confidence medium-high): the display reads 150.62 g just after the chips land, the value the scene says cannot be read
- `s1.tsx` line 202: after `K4.tip + 60` the display is `massAt(min(30, ...))` starting at t = 0, so the balance shows exactly "150.62 g" at the moment the chips land, then falls. Thirty seconds earlier the scene crossed out "150.58 g?" with "read after adding: gas already gone". A watching student sees the forbidden reading equal the calculated start.
- Fix: begin the post-tip readout at t ≥ 4 s, e.g. `massAt(Math.min(30, 4 + Math.floor(tRun / 2) * 2))` (first value 150.58 g, matching the crossed ghost), and keep the table's row 0 as the calculated start. Alternatively blank the display ("--") until `tip + 66`.

### V09-4 (S3, confidence high): the 3 s prediction countdown is on the wrong scene (lesson.json)
- Confirmed. `docs/production/claude-pm/lessons/c-y11-m2-v09/lesson.json` scene 3 `prediction`: `holdSeconds 3, holdKind countdown, planningResponseInterval {countdownSeconds 3}`; scene 6 `runs-prediction`: `holdSeconds 0, holdKind visual`. The design (scene 6 heading "countdown, 3 seconds at the end"; Decisions "3 s predictions"; "Per-scene motion: scene 6 is explain with a 3 s countdown at its end") puts it on scene 6, after "or did something extra get in?". As built: scene 3 has 3 s of silent hold with no ring; scene 6's `Countdown` (s2.tsx line 64) is suppressed because its hold is 0, so the prediction question has no thinking time.
- Fix: see hold corrections at the end. No code change needed (scene 6 already draws the ring when the hold exists).

### V09-5 (S3, confidence medium): key note 4 drops "likely"
- `s3.tsx` line 157: "Too small: CO_2 kept inside." The design (key note 4: "CO₂ likely kept inside") and Revision 2's brief 181 finding (retained CO2 is an unmeasured, likely cause; scene 7 says "a likely cause, not a proven one"; scene 9 tag "(not measured)") deliberately hedge this. The note students copy states it as fact.
- Fix: "Too small: CO_2 likely kept inside. Too big: spray out (plug it). Both systematic." (still one line at 34 px; about 75 characters).

### V09-6 (S3, confidence medium): scene 5 table headers collide
- `s1.tsx` line 299: `ResultsTable` with `colW={[110, 150, 164]}`; headers are fixed at 32 px in parts.tsx lines 151 to 153. "mass lost (g)" at 32 px is wider than 164 px, so it overruns into "mass (g)" and past the table's right edge (visible on the grade sheet, scene 5: "mass (g)mass lost (g)").
- Fix: pass a header size (e.g. add `headSize` prop, 26 px for this compact table) or widen to `colW={[100, 140, 190]}` (table still ends at x 1830; move x to 1390).

### V09-7 (S4): minor
- `s3.tsx` key note 1 and 3 drop "a plug catches spray" and "Mass lost = start − final" from the design's notes. Not wrong; note 4 carries the plug. Optional.
- Scene 4: the chips are weighed on a watch glass and the display reads 2.00 g, implying the glass was tared. Not narrated; acceptable at this level. Optional grey tag "tared".
- Opening is a stand-in for v08's final frame (builder note); re-match when v08 exports.

## chem-y11-m2-v10 (concentration, c = n/V)

Arithmetic recomputed, all correct: 0.0200/0.0500 = 0.400; 0.100/0.500 = 0.200; slip 0.0200/50 = 0.000400; 0.400 × 0.0250 = 0.0100 mol; 0.300/2.00 = 0.150 L = 150 mL; 22.99 + 35.45 = 58.44, 5.85/58.44 = 0.1001 → 0.100 mol, /0.500 = 0.200 mol L⁻¹; CaCl2 110.98, 3.70/110.98 = 0.03334 mol, /0.2500 = 0.1334 → 0.133 mol L⁻¹, slip /250 = 1.33 × 10⁻⁴; 0.0120/0.150 = 0.0800 L = 80.0 mL, slip 0.0018; handoff 9.0/58.44 = 0.154. Window ratio 8 : 4 matches 0.400 : 0.200 (load-time check). Slider readouts: 10.0 mL → 0.00400 mol, 25.0 → 0.0100, 50.0 → 0.0200, correct sig figs. Both attempt cards arrive whole, carry every fact (atomic masses on card 1) and reveal nothing; pictures (volumetric flask, CaCl2 sample, unlabelled bottle) are not answer-bearing.

### V10-1 (S2, confidence high): the pipette is pushed through the cotton wool plug
- `src/explainer/lessons/chem-y11-m2-v10/s1.tsx` lines 224 to 232 (`pipPose`) and 247 to 248: the pipette tip goes from above the neck (`FG5.F(553, 300)`, inside the painted plug, which spans native y 254 to 545) down to the liquid, while `FlaskStates ... s={{spent: 1}}` keeps the plugged plate. The builder flagged it. This is the brief's own example of a misleading drawing (a pipette through a stoppered flask), and v12 will teach pipette technique.
- Fix: before `K5.pip`, take the plug out: clip the painted plug from the plate (as V09-2) and show a coded cotton wool plug set down beside the flask, or switch the scene 5 and 6 flask to an unplugged plate (`m6-conical-flask-v1.png` exists but is empty; a coded liquid fill would be needed). Lowest-cost honest option: clip the plug region and draw the coded plug on the bench, then the pipette enters an open neck.

### V10-2 (S3, confidence high): the scene 1 prediction countdown is missing (lesson.json)
- Confirmed. `c-y11-m2-v10/lesson.json` scene 1 `which-concentrated`: `holdSeconds 0, holdKind visual`. Design scene 1 heading "(countdown, 3 seconds at the end)", Decisions "Hook (3 s prediction, scene 1)", per-scene motion "scene 1 is explain with a 3 s countdown at its end", and the narration-length estimate counts it. As built, "So which solution is more concentrated?" is followed immediately by "It's the flask." with no thinking time; `s1.tsx` line 69 already draws the `Countdown` once the hold exists.
- Fix: hold correction below.

### V10-3 (S3, confidence high): the slider handle sits at 10 mL while the readout says 25.0 mL
- `s1.tsx` line 237: `vml = kf(f, [[K5.taking, 10], ...])` returns 10 for every frame before "Taking a sample", so the handle (line 242, `hx`) rests at the 10 mL tick from the first frame, while from "twenty-five point zero" to "Taking a sample" the V readout shows "V = 25.0 mL" (line 265, it uses `SAMPLE.mL` until `sliding`). Visible on the grade sheet (handle at 10 mL). At "Taking a sample" the readout then jumps from 25.0 to 10.0.
- Fix: rest the handle at 25 until the sweep: `const vml = f < K5.taking ? 25 : kf(f, [[K5.taking, 25], [K5.taking + 20, 10], [K5.taking + 46, 25], [K5.taking + 76, 50], [K5.conc + 4, 25]]);` (or keep the 10 → 50 sweep but hide the handle until `K5.twenty` and place it at 25 then).

### V10-4 (S3, confidence medium): water rises in a stoppered volumetric flask
- `s2.tsx` lines 260 and 269: `VFlask` (plate `m6-volumetric-flask-v1.png`, stopper painted in, visible on the grade sheet scene 9) has its liquid line raised from "you dissolve the salt" to "volumetric flask" while the stopper stays in. Narration: "add water until the solution reaches the line". Same apparatus-misuse class as V10-1, though less prominent.
- Fix: clip the stopper (native area above the neck top) while `lvl < 1`, with a small coded stopper beside the flask, returning it after the mark is reached; or add a coded wash bottle stream entering an open neck. If neither, accept and note for v12, which teaches the technique.

### V10-5 (S4, confidence medium): pipette fill stops at the bulb top
- `parts.tsx` line 50 comment and `s1.tsx` line 229 `fill` 0.56: the coded column ends at the top of the bulb ("about the 25 mL mark"). On a bulb pipette the calibration ring is on the upper stem, above the bulb; the plate has no painted ring, so the column reads as underfilled to anyone who knows the technique.
- Fix: fill to about 0.68 of the length (upper stem) and draw a thin coded ring there; scene 6's emptying keyframe (`s2.tsx` line 177) starts from the same value.

### V10-6 (S4): result written before it is spoken
- `s1.tsx` line 190: "V = 50.0 mL ÷ 1000 = 0.0500 L" writes on "divide by a thousand", about one sentence before "Fifty millilitres is zero point zero five zero zero litres". Design specifies the same cue; harmless at 16-frame write-on. Optional: start the row on "divide by a thousand" without "= 0.0500 L" and complete it on `K4.fifty`.


## chem-y11-m2-v11 (comparing concentration units)

Arithmetic recomputed, all correct: 9.0/58.44 = 0.1540; NO3⁻ 62.01, 0.0500/62.01 = 8.06 × 10⁻⁴; 45.543 − 45.318 = 0.225 g, /0.0250 L = 9.00 g L⁻¹, 0.900 %, /58.44 = 0.154; glucose 180.16, × 0.250 = 45.04 → 45.0 g L⁻¹, 4.50 %, slip 0.250/180.16 = 0.00139; H2O2 34.016 → 34.02, 30/34.02 = 0.882 → 0.88, slip 0.088; Cu 3.2 × 10⁻³/63.55 = 5.04 × 10⁻⁵ → 5.0 × 10⁻⁵, slip 0.0504 → 0.050; slider stops 0.5 % → 5.0, 5000, 0.0856 and 0.1 % → 1.0, 1000, 0.0171. Ladder arrows point the right way (% → g L⁻¹ × 10, g → mg × 1000, g → mol ÷ MM). Ions: 6 Na⁺ and 6 Cl⁻ in the 1 L box, Na⁺ drawn smaller (correct). Both cards arrive whole with every fact; the ladder is absent during attempt 1 as the design requires; pictures (bottle, glass of water) reveal nothing.

### V11-1 (S2, confidence high): the balance reading does not change when 25 mL of solution is pipetted into the basin on the pan
- `src/explainer/lessons/chem-y11-m2-v11/s2.tsx` line 89: `disp` stays "45.318" until the basin leaves for the hotplate; lines 98 and 100 deliver the pipette (`pfill` 0.56 → 0) into the basin sitting on the pan (`tx = pan[0]`). About 25 g of liquid lands on the balance and the display does not move. In a module whose previous videos teach that a balance reads everything on its pan, this is a visible contradiction. (The basin also stays the empty-basin plate, so no liquid appears in it.)
- Fix (no new numbers needed): after the empty weighing, slide the basin off the pan onto the bench before the pipette delivers (display returns to "0.000"), fill it there, then go to the hotplate; it returns to the pan on "weigh it again" as now. The narration "Pipette ... into a weighed evaporating basin" fits this exactly. Alternatively show an illustrative filled reading (about 70.4 g) during delivery, but that adds an unchecked number.

### V11-2 (S3, confidence high): the scene 1 prediction countdown is missing (lesson.json)
- Confirmed. `c-y11-m2-v11/lesson.json` scene 1 `three-labels`: `holdSeconds 0, holdKind visual`. Design scene 1 heading "(countdown, 3 seconds at the end)", Decisions "Hook (3 s prediction, scene 1)", per-scene motion "scene 1 is explain with a 3 s countdown at its end". As built, "Which solution is the most concentrated?" runs straight into "They're all the same solution." `s1.tsx` line 66 already draws the ring when the hold exists.
- Fix: hold correction below.

### V11-3 (S3, confidence medium): the "million milligram" grid has about 2,200 cells, with one labelled "1 mg"
- `s1.tsx` lines 207 to 223: 12 px cells over 480 × 660 px = 40 × 55 = 2,200 cells, labelled "= 1 000 000 mg" with one cell tagged "1 mg". A student who estimates the grid gets the scale wrong by a factor of about 450, which undercuts "one part in a million".
- Fix: add a small ink tag under the grid "not to scale: a real grid would need 1 000 000 cells" (28 px), or tag the lit cell "1 mg (enlarged)". No narration change.

### V11-4 (S3, confidence medium): the nearly-dry stage is drawn off the hotplate
- `s2.tsx` lines 104 to 108: the hotplate plate fades out at `K7.heat + 40` and the crystals plate (a basin with no hotplate) fades in at the same spot, under the tag "nearly dry: heat gently". The heat source disappears exactly when the tag says to keep heating gently. Builder notes flag the composition mismatch.
- Fix: keep `BASIN_HOT` drawn through the nearly-dry stage with a coded crystal rim over its basin, or crossfade to the crystals plate only after the tag leaves and reword the tag to "nearly dry".

### V11-5 (S4, confidence medium): pipette filled only to the bulb top
- `s2.tsx` line 92 uses the same 0.56 fill as V10-5 (bulb top, below where a bulb pipette's calibration ring sits). Same fix as V10-5.

### V11-6 (S4, confidence low): significant figures overstated in two worked rows
- `s1.tsx` line 148 "n = 9.0 ÷ 58.44 = 0.154 mol" (2 s.f. in, 3 out) and `s2.tsx` line 69 "50 mg L⁻¹ ÷ 1000 = 0.0500 g L⁻¹" (2 s.f. in, 3 out), while attempt 1 correctly keeps 2 s.f. (0.88). The 0.154 is anchored to the v10 handoff label, so this is a design convention, not a computation error. Leave unless root wants consistency; changing screen text alone would disagree with the spoken "nine point zero".

### V11-7 (S4): top-pan balance shown reading to 0.001 g
- `s2.tsx` line 102 and builder notes: the analytical-balance plate was blocked, so a top-pan balance plate shows three decimals with the tag "balance reads 0.001 g". Acceptable with the tag; swap when an approved analytical balance plate exists.

## Ranked findings (all three lessons, most severe first)

1. V09-1 (S2, high): v09 scene 7 "denser than air" mini balance drops the AIR side. `s2.tsx` line 82: change `0.22` to `-0.22`.
2. V10-1 (S2, high): v10 scenes 5 and 6 pipette pushed through the flask's cotton wool plug. Remove or lift the plug by code before the pipette enters.
3. V09-2 (S2, high): v09 scene 4 chips poured through the cotton wool plug while the narration says to replace the plug afterwards. Remove or lift the plug by code for the pour.
4. V11-1 (S2, high): v11 scene 7 balance unchanged (45.318 g) after 25 mL is pipetted into the basin on its pan. Move the basin off the pan to fill it.
5. V09-3 (S2, medium-high): v09 scene 4 balance shows exactly 150.62 g right after the chips land, the reading the scene just crossed out. Start the post-tip readout at t ≥ 4 s.
6. V09-4, V10-2, V11-2 (S3, high): prediction countdowns misplaced or missing in lesson.json (hold corrections below).
7. V10-3 (S3, high): v10 scene 5 slider handle at 10 mL while the readout says 25.0 mL. Rest the handle at 25 until the sweep.
8. V09-5 (S3, medium): v09 key note 4 drops "likely" from "CO2 kept inside", undoing the hedge added after review.
9. V10-4 (S3, medium): v10 scene 9 water rises in a stoppered volumetric flask.
10. V11-3 (S3, medium): v11 scene 5 "million milligram" grid has about 2,200 cells. Add a not-to-scale tag.
11. V11-4 (S3, medium): v11 scene 7 hotplate vanishes during "nearly dry: heat gently".
12. V09-6 (S3, medium): v09 scene 5 table headers collide ("mass (g)mass lost (g)").
13. V10-5, V11-5 (S4): pipette column stops at the bulb top, below a bulb pipette's calibration ring.
14. V10-6 (S4): v10 scene 4 "= 0.0500 L" written about one sentence before it is spoken.
15. V11-6 (S4): 2 s.f. data written with 3 s.f. results (9.0 → 0.154; 50 → 0.0500); design convention.
16. V09-7, V11-7 (S4): minor note trims, tared watch glass implied, stand-in openings, top-pan balance at 0.001 g.

No wrong arithmetic, unit conversion or chemistry was found in any narration line, card, worked row, key note or answer. No question card reveals its answer during the response hold.

## lesson.json hold corrections for Codex

Apply to `docs/production/claude-pm/lessons/c-y11-m2-vNN/lesson.json` and to the identical `work/chem-prebuild/c-y11-m2-vNN/lesson.json` copy the build imports. No narration text changes, so no audio rebuild follows.

- **c-y11-m2-v09, scene 3 `prediction`:** set `holdSeconds: 0`, `holdKind: "visual"`, remove `planningResponseInterval`.
- **c-y11-m2-v09, scene 6 `runs-prediction`:** set `holdSeconds: 3`, `holdKind: "countdown"`, add `planningResponseInterval: {"countdownSeconds": 3}`.
- **c-y11-m2-v10, scene 1 `which-concentrated`:** set `holdSeconds: 3`, `holdKind: "countdown"`, add `planningResponseInterval: {"countdownSeconds": 3}`.
- **c-y11-m2-v11, scene 1 `three-labels`:** set `holdSeconds: 3`, `holdKind: "countdown"`, add `planningResponseInterval: {"countdownSeconds": 3}`.
- Optional, cosmetic: the three `key-notes` titles say "hold about 60 seconds"; the designs and builds use 45 s.

Counts: v09 7 findings (S2 3, S3 3, S4 1); v10 6 findings (S2 1, S3 3, S4 2); v11 7 findings (S2 1, S3 3, S4 3). Total 20 (S1 0, S2 5, S3 9, S4 6). Hold corrections: 4 (2 for v09, 1 each for v10 and v11).
