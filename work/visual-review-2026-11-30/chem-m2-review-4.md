# Chemistry M2 review 4: chem-y11-m2-v15, v16, v17 (independent chemistry and teaching review)

Reviewer: independent agent, 1 Dec 2026, source-only (no npm, Remotion, stills, renders or grades). Every number was
recomputed with `python -I`. Scope: chemistry, arithmetic, apparatus use, screen vs narration, answer reveal during
response holds, misleading drawings, builder departures. v16 and v17 are being edited for sparse frames in parallel;
line numbers there may drift slightly.

Severity scale: S1 wrong science or answer reveal; S2 misleading or out-of-sync teaching; S3 polish.

## chem-y11-m2-v15 (gravimetric analysis)

Read: design `docs/production/claude-pm/lessons/chem-y11-m2-v15.md` (Revision 3); narration in
`docs/production/claude-pm/lessons/c-y11-m2-v15/lesson.json` and the provisional
`work/chem-prebuild/c-y11-m2-v15/lesson.json` (narration text identical in both; equals the design word for word);
build `src/explainer/lessons/chem-y11-m2-v15/` (common, parts, s1, s2, s3, final); notes
`docs/production/claude-pm/builds/chem-y11-m2-v15-notes.md`.

### Arithmetic (all recomputed, all correct)

- 2.3475 − 0.9125 = 1.4350 g; MM(AgCl) = 107.9 + 35.45 = 143.35; n = 0.0100105 → 1.001 × 10⁻² mol.
- c = 0.020021 → 0.02002 mol L⁻¹; m(Cl⁻) = 0.35487 → 0.3549 g; 709.74 mg L⁻¹ → "about 710" (3 s.f.). Correct.
- Slider: half amount gives 0.5005 × 10⁻² mol Cl⁻ left and 0.7175 g AgCl; 1.20 × gives 0.200 × 10⁻² mol spare Ag⁺. Correct.
- A1: 0.7168 ÷ 143.35 = 5.0003 × 10⁻³; ÷ 2 = 2.500 × 10⁻³; ÷ 0.02500 = 0.1000 mol L⁻¹; slip 0.2000. Correct.
- Stoichiometric AgNO₃ 1.70 g (author note b). Correct.
- Handoff jars at 25 °C, 100 kPa (24.79 L mol⁻¹): 0.0813, 1.291 → 1.29, 1.775 → 1.78 g. Correct.
- Load-time checks in `common.ts` lines 69 to 76 guard all of these.

Chemistry statements checked and correct: ionic equation and 1 : 1 link; spectators (8 Cl⁻ with 8 Na⁺, each Ag⁺
arrives with its NO₃⁻, so the lens stays charge-balanced); excess and the one-more-drop test; washing removes
retained AgNO₃/NaNO₃; desiccator reason; constant mass (readings fall as water leaves, then agree); molar-mass trap;
error directions (losses low, extra mass high); 2 : 1 ratio in A1; A2 answer "too high".

### Response holds

- prediction: 3 s countdown (378 to 468 provisional), matches the design's 3 s prediction. Answer chips "too high"
  and "too low" both appear at their spoken words; nothing marks the answer during the hold. OK.
- attempt-1 and attempt-2: 10 s each; full worded question and an untagged plate from frame 0; no bridge strip, no
  error board. Nothing answer-bearing. OK.
- key-notes: canonical lesson.json 1350 frames (45 s, design value). The provisional file has 1521 frames (171 voice
  + 1350); fine once measured timing replaces it. No hold correction needed.

### Findings (most severe first)

1. **S2, scene 5: the "pre-weighed" paper already holds the white solid before anything is poured.**
   `s2.tsx` line 117 draws `PB p={FUNNEL}` (the plate `m8-filter-funnel-white-ppt-v1.png`, which has the white
   precipitate painted on the paper) from frame 0, and lines 119 to 121 tag that same paper "pre-weighed: 0.9125 g"
   on "already weighed", before the beaker tips (line 90, on "filter it through") and pours (line 106). A student sees
   the paper "pre-weighed" with the solid already on it, which blurs the point that the paper is weighed empty and its
   mass later subtracted (scene 7). Fix: cover the painted mound with a coded clean paper cone (paper colour, same
   outline as the funnel paper) until the pour starts (`K5.filter + 20`), then fade the cover out over the pour
   (about 40 frames), so the solid arrives with the stream; or keep the plate and move the "pre-weighed" tag so it
   is written on "already weighed" against a coded empty paper circle drawn beside the funnel. Confidence: high
   that the order is as described (plate has no `at`); medium on how much it misleads at playback.

2. **S2, scene 8 (and feedback 1): framed results appear before their numbers are spoken.**
   `s2.tsx` line 260: the framed row with "0.02002 mol L⁻¹" writes on "so the concentration" (design: on "litre",
   first), about 3 s before "zero point zero two zero zero two moles per litre". Line 261: "0.3549 g = 354.9 mg"
   writes on "As a mass", about 1.5 s before "zero point three five four nine grams". `s3.tsx` line 51: "5.000 ×
   10⁻³ mol" writes on "Zero point seven", about 4 s before "five point zero zero zero". Fix: keep the working on the
   current cue but give the result segment its own `at` on the spoken number (the `Rich` seg `at` is already used on
   line 51 for " = n(Cl⁻)"): line 260 result seg at `cue('ratio-concentration', 'zero point zero two')`; line 261
   result seg at `cue('ratio-concentration', 'zero point three five')`; line 51 result seg at
   `cue('feedback-1', 'five point zero zero zero')`. For `Framed` on line 260, frame on the same cue. Confidence:
   high (cue order read from the narration); the gap is short, so S2 not S1.

3. **S3, scenes 5 and 6: error cards file into the "too high" tray before "too high" is said, or without it being
   said.** `s2.tsx` line 108: "not washed: salts dry on" files to "too high" on "Leave them there", about 3 s before
   "make the answer too high" (design: on "high"). Line 169: "still damp" files to "too high" on "prove it's dry";
   scene 6 never says too high (the direction is first spoken in scene 9). Fix: line 108 card `at: K5.high` (the
   `high` cue already exists in K5); line 169 keep the card but say why on screen with it, for example a small amber
   tag "water adds mass" beside it, or move the card to scene 9 only. Confidence: high.

4. **S3, scene 13 narration and the A2 card: "sodium nitrate" in a generic question.** The A2 card
   (`s3.tsx` lines 69 to 75) says only "gravimetric analysis of chloride using excess silver nitrate"; the sample's
   cation is not given, yet the feedback narration says the soaked liquid "still holds dissolved silver nitrate and
   sodium nitrate". Not wrong for this lesson's bore-water model, but it states a specific salt the question does not
   support. The narration is not yet voiced (provisional timing), so it is cheap to fix: "still holds dissolved silver
   nitrate and other dissolved salts". Same check for scene 5, which is fine because its sample is the bore water.
   Confidence: medium (stylistic accuracy, no marking consequence).

5. **S3, scene 5: the tipped beaker plate rotates its painted liquid with it.** `s2.tsx` lines 123 to 125 rotate the
   whole `SETTLED` plate by −50°, so the painted liquid surface and settled layer tilt with the glass instead of
   staying level and pouring. Brief (about 1 s) and mostly hidden by the stream, so optional; if fixed, fade the
   plate's liquid by drawing a coded level surface at the pour or shorten the tilt hold. Confidence: medium.

6. **S3, scene 4: "0.501 × 10⁻² mol" style readouts.** `s1.tsx` line 179 formats Cl⁻ left as `x.xxx × 10⁻² mol`
   (for example 0.501 × 10⁻²). Correct value, but not normalised scientific notation, which Year 11 students are
   marked on. Design specified it. Optional fix: show `(v × 10).toFixed(2) + ' × 10^{−3} mol'` when v < 1, or keep the
   fixed exponent and add nothing. Confidence: high that it is legal; low priority.

Departures in the builder notes judged acceptable: lens opens on the beaker; five of eight Cl⁻ caught in scene 1 with
three for the prediction; heading change on "gravimetric"; separate ideal slider sweep; amber ring timing; framed
n(AgCl) on "So that's one"; "(709.7 rounds to 710)"; scene 14 method chips and V15Final. The opening cross-fade from
the real `V14Final` is not checked here (needs playback).

## chem-y11-m2-v16 (Avogadro's law and molar volume)

Read: design `docs/production/claude-pm/lessons/chem-y11-m2-v16.md` (Revision 3); narration in
`docs/production/claude-pm/lessons/c-y11-m2-v16/lesson.json` and `work/chem-prebuild/c-y11-m2-v16/lesson.json`
(narration identical in both and equal to the design); build `src/explainer/lessons/chem-y11-m2-v16/`; notes
`docs/production/claude-pm/builds/chem-y11-m2-v16-notes.md`; particle engine `src/explainer/sims/particle-box.ts`
(speed and mass handling only).

### Arithmetic (all recomputed, all correct)

- 1.00 ÷ 24.79 = 0.04034 mol → 0.0403; × 6.022 × 10²³ = 2.429 × 10²² → 2.43 × 10²²; CO₂ ÷ H₂ mass = 21.8 ("more
  than twenty", tag "× 22").
- Liquid N₂: 28.02 ÷ 0.807 = 34.7 mL; 24 790 ÷ 34.7 = 714 ("around seven hundred"); share 0.14% ("well under 1%").
- 32.00 ÷ 2.016 = 15.87 ("sixteen times lighter"); speed √15.87 = 3.98; push per hit 0.251; CO₂ speed 0.853, push
  per hit 1.173. Hit rate × push per hit = 1.00 for each. Correct physics (equal mean translational KE).
- 8.314 × 273.15 ÷ 100 = 22.71; × 298.15 ÷ 100 = 24.79; 24.79 ÷ 22.71 = 1.0916 (warm syringe volume factor in
  `s2.tsx` line 22; cold run temperature 0.916 = 273.15 ÷ 298.15). Correct.
- Syringe 49.6 and 99.2 mL; worked example 0.2001 → 0.200 and 0.2184 → 0.218 mol; A1 0.02000 mol, 0.454 L, slip
  0.496 L; A2 1 : 2 : 1 → 80 mL O₂, 40 mL CO₂ (water liquid at 25 °C). All correct.
- 22.4 L mol⁻¹ at 0 °C and 101.3 kPa (1 atm): correct as tagged.

Chemistry and physics statements checked and correct: the movable-boundary account of volume (pushes on the free
plunger, rigid jar "just fills it"); arrows on the plunger point the right way (gas side pushes outward, outside
pushes inward; `s1.tsx` lines 164 to 169); "real gases follow it very closely"; molar volume only for gases;
particles versus atoms; the scene 7 colder box holds 11 particles against 10 (ratio 1.10 against 1.09, fine).
The particle engine scales each species' speed by 1/√mass at one temperature (`particle-box.ts` line 150), so the
H₂ window genuinely moves about 4 times faster than O₂.

### Response holds

- **hook-prediction: the 3 s countdown is missing from the canonical lesson.json.**
  `docs/production/claude-pm/lessons/c-y11-m2-v16/lesson.json` has `hook-prediction` `holdSeconds 0`,
  `holdKind "visual"`; the design (scene 1 heading and "Holds: hook countdown (3 s)") needs 3 s, countdown. The
  provisional file already has it (975 to 1065) and the scene draws `Countdown` from `hold()` (`s1.tsx` line 86), so
  the build will be right once the voiced file carries it. Brief 288
  (`docs/production/claude-pm/codex-prompts/288-y11c-m2-countdown-holds.md` line 26) already asks for this; it is not
  yet applied. The builder note's "For root" line saying the provisional file lacks it is now out of date.
- attempt-1 and attempt-2: 10 s each, full worded question with both data-sheet molar volumes (as an exam gives
  them), untagged plates (gas jar, Bunsen burner); nothing answer-bearing. OK.
- key-notes 1350 frames (45 s) in the canonical file. OK.

### Findings (most severe first)

1. **S2, scene 1: the narration states the rule just before asking the prediction.** Narration: "Back in the molar
   mass practical, we used a rule that equal volumes of gases hold equal numbers of particles, and promised to
   explain it. So, quick prediction. Does the heavy carbon dioxide jar hold fewer particles than the hydrogen jar,
   more, or the same?" The answer is spoken about 8 s before the question, so the 3 s countdown tests recall of the
   last sentence, not intuition against the mass difference (the design's surprise). Not voiced yet, so cheap to fix:
   move the callback to scene 2 after the answer, for example scene 1 "...more than twenty times heavier. So, quick
   prediction. Does the heavy ... or the same?" and scene 2 "The same, about two point four times ten to the
   twenty-two particles in each. That's the rule we used in the molar mass practical, and promised to explain."
   Move the "last time: 24.79 L mol⁻¹ ... explained now" card (`s1.tsx` lines 74 to 81) to scene 2 with it.
   Confidence: medium (a deliberate "you were told it; do you believe it?" framing is possible, but the design's
   own Decisions call it a surprise).

2. **S3, scenes 3 and 4: particles drift slowly and the live hit counters will show very small, noisy numbers.**
   With the engine's rule (speed per axis = `speed` × √(T ÷ 2m)), `speed: 8` for O₂ (mass 32) gives about 1 px per
   frame per axis (about 30 px s⁻¹) and H₂ about 4 px per frame. Expected right-wall hits in the scene 4 counting
   window (`s1.tsx` line 211, from "four times as many" − 30 frames to "cancel" + 20, roughly 4 to 5 s): about 1 for
   O₂ and about 4 for H₂, Poisson-noisy (O₂ shows 0 about a third of the time). These live integers sit beside the
   stated "× 1.00" and "× 3.98" (`s1.tsx` lines 215 and 216), so a "0 against 3" or "2 against 3" frame contradicts the
   ratio the narration states. Scene 3's "hits on the plunger" (line 178; `speed: 9`, mass 32, 12 particles, box about
   440 px) ticks about once every 2 to 3 s. Fix: in scene 4 remove the `live` counts (keep the stated ratios and the
   motion), or raise `speed` in `winCfg` (line 198) and `CFG3` (line 146) to about 24 so O₂ moves about 3 px per frame
   and counts reach tens; re-check the H₂ window does not look like noise at that speed. Confidence: medium
   (computed from the engine source, not watched; judge at playback speed).

3. **S3, scene 5: new particles enter through a capped nozzle.** `s1.tsx` line 299 draws `<Syringe ... />` with the
   default `cap = true`, while `CFG5` (line 265) injects 6 particles on the nozzle side (`region: 'left'`, which the
   mirrored syringe puts at the nozzle) on "Double the moles". Particles appear inside a sealed syringe. Fix: pass
   `cap={!(f >= K5.double - 6 && f < K5.double + 40)}` (uncap for the injection), or keep the cap and add 6 particles
   with a short "+ 2.00 × 10⁻³ mol" tag at the nozzle so the change is explained. Confidence: medium.

4. **S3, scene 7: framed results appear before the numbers are spoken.** `s2.tsx` line 83 frames "0.200 mol" on
   "that's four point" (about 3 s before "zero point two zero zero moles"); line 84 frames "0.218 mol" on "it's over
   twenty-two" (about 2 s before "zero point two one eight"). Fix: give the result segment or the frame its own cue,
   `cue('conditions-decide', 'zero point two zero zero')` and `cue('conditions-decide', 'zero point two one eight')`.
   Confidence: high.

5. **S3, scene 6 (departure, acceptable): the 25 °C syringe is the same size as the 0 °C one until "hit harder".**
   `s2.tsx` line 22 holds the warm syringe at volume 1.6 until `K6.harder`, while "24.79 L mol⁻¹" is written on
   "At twenty-five degrees" (line 44). For about 4 s the bigger number sits beside an equal-sized syringe. It then
   expands, which shows the cause well, so keep it; optionally tag the warm syringe "pushing harder than 100 kPa" until
   it settles. Confidence: low priority.

Departures in the builder notes judged acceptable: the mass bar chart before "molar mass practical"; one framed
"each jar" row; no magnified wall section (hit counter points at the plunger face); H₂ outline; slider order
2.016 → 44.01 → 32.00; reasoning chain before the law card; 22.4 tag on "the gas expands"; equation on screen from
the first frame in scene 8.

## chem-y11-m2-v17 (Boyle's law)

Read: design `docs/production/claude-pm/lessons/chem-y11-m2-v17.md` (Revision 3, scenes 1 to 16); narration in
`docs/production/claude-pm/lessons/c-y11-m2-v17/lesson.json` and `work/chem-prebuild/c-y11-m2-v17/lesson.json`
(identical text, equal to the design); build `src/explainer/lessons/chem-y11-m2-v17/`; notes
`docs/production/claude-pm/builds/chem-y11-m2-v17-notes.md`.

### Arithmetic (all recomputed, all correct)

- Ideal states: 100 × 100 = 50 × 200 = 25 × 400 = 200 × 50 = 10 000 kPa mL.
- Illustrative data from P = 10 200 ÷ (V + 2.0): 100.0, 110.9, 124.4, 141.7, 164.5, 196.2 kPa ("about a hundred
  and ninety-six"); P × V from the shown (rounded) P: 10 000, 9 981, 9 952, 9 919, 9 870, 9 810; drift −1.9% ("about
  two percent"); 1/V column correct to 4 d.p.; least-squares line P = 9 616 (1/V) + 4.07, so "≈ 4 kPa: not zero"
  and the coded fit `9618x + 4.1` (`s2.tsx` line 19) are right. Hidden 2 mL makes the real volume about 52 mL at a
  50.0 mL reading. Correct: hidden volume gives exactly a falling P × V and a positive intercept.
- Two-state: 100.0 × 60.0 ÷ 150.0 = 40.0 mL; flipped 90.0 mL. A1: 120 × 4.00 ÷ 80.0 = 6.00 L; flipped 2.67 L.
- Handoff: 50.0 × 293.15 ÷ 283.15 = 51.77 → 51.8 mL ("about fifty-two"). Correct.

Physics statements checked and correct: the hit-rate account of Boyle's law (same speed and push per hit at
constant T; same particles in half the space give twice the hits per second); conditions fixed n and constant T;
fast squeezing warms the gas; absolute-pressure sensor reads about 100 kPa open to the room; P against 1/V is a
straight line through the origin; leak check by holding the plunger still; the upright syringe with a free plunger
keeps the pressure steady in the handoff.

Scene 4 departure (model pressures instead of noisy run pressures): **accepted.** The model values are right for
what each panel shows: warmed × 1.40 (P ∝ T at fixed V and n), leaking 8 of 10 particles × 0.80, fast squeeze from
volume 1.5 to 1.0 peaking at × 1.875 and settling to × 1.50 as the warmth fades. They are labelled "(relative to
the start)" and every unit-bearing number elsewhere is ideal or illustrative, so nothing false is shown; the noisy
× 0.06 to × 26 readings the builder saw would have taught a wrong idea. See finding 4 for one label to add.

### Response holds

- **hook-prediction: the 3 s countdown is missing from the canonical lesson.json.**
  `docs/production/claude-pm/lessons/c-y11-m2-v17/lesson.json` has `hook-prediction` `holdSeconds 0`,
  `holdKind "visual"`; the design needs 3 s, countdown, after "or double". The provisional file has it (815 to 905)
  and `s1.tsx` line 63 draws `Countdown` from `hold()`. Covered by brief 288 line 27, not yet applied. The builder
  note's "For root" line about the provisional file is out of date.
- attempt-1 and attempt-2: 10 s each; full question; attempt 1 shows only a syringe, attempt 2 a syringe and the
  pressure sensor, no graph. Nothing answer-bearing. OK.
- key-notes 1350 frames (45 s). OK.

### Findings (most severe first)

1. **S2, scene 3: the Boyle's law equation sits in the bottom 12% of the frame.** `s1.tsx` line 176 places the framed
   "P₁V₁ = P₂V₂ (constant T and n)" at baseline y = 1018 (frame 1080; the owner rule keeps everything above
   y ≈ 950, where YouTube captions sit). This is the scene's key result, written on its spoken cue. Fix: move the
   Boyle card (lines 172 to 175, y 844 to 930) up to about y 760 and put the framed equation at about y 900, or
   place the equation under the live readouts at the right (x 1220, y about 520) where the PV table is. The same rule
   is broken in scene 9 (`s2.tsx` line 179, tag at y 1010; line 185, state row at y 960). The sparse-frames agent
   may already be moving these; check after that pass. Confidence: high.

2. **S2, scene 2: the hit counters are the evidence for "twice as many hits every second", and they will be small and
   noisy.** `s1.tsx` lines 73 to 76 run 12 O₂ particles (mass 32, `speed: 8`) in 760 px and 380 px windows. By the
   engine rule (per-axis speed = 8 × √(1 ÷ 64) = 1 px per frame) a particle crosses the 100 mL window in about 20 s,
   and the expected counts on the red walls by "That patch gets" (counting from "particles hitting the", about 20 s)
   are only about 4 and 8, with Poisson spread of about ±2 and ±3, so a "5 against 6" frame is quite possible while
   the tag says "hits per second × 2" (line 110). The gas also looks nearly still, against "particles never stop
   moving". The builder flagged the noise. Fix: raise `speed` to about 30 in both `CFG2` entries (mass unchanged, so
   the two windows stay at one temperature), giving counts of about 15 and 30 by the cue; or show the counters as a
   rate over the same fixed interval for both windows. The same low speed affects v16 (finding 2 there) and every
   other O₂ window here (`CFG1`, `CFG3`, `CFG4`, `CFG5`, all `speed: 8`, mass 32). Confidence: medium (computed from
   the engine source; judge at playback speed).

3. **S3, scene 1: the gas tube plugs straight into the data logger.** `s1.tsx` line 47 draws `<Tube a={nz}
   b={logSocket(LOG1)} />`: the syringe's gas tube ends in the logger's sensor socket, the electrical socket that
   scene 5 (line 263) correctly feeds with a `Cable` from the pressure sensor. A logger does not take gas, and
   scene 5 then teaches a different (correct) rig. The design asked for "a coded tube ... to a coded sensor port".
   Fix: reuse scene 5's arrangement in scene 1: `Tube` from the nozzle to a `Sensor` port (`sensorGeo`), then
   `Cable` from the sensor to `logSocket(LOG1)`. Confidence: high on the drawing, medium on how noticeable it is.

4. **S3, scene 4: the "squeezed fast" panel settles at × 1.50 under a "not Boyle" style tag.** `s1.tsx` line 194 and
   line 198: the third panel peaks near × 1.88, then settles to × 1.50, which is exactly Boyle's value for a squeeze
   from volume 1.5 to 1.0; its tag "fast squeeze warms the gas" sits beside panels tagged "not Boyle". A student may
   read the settled × 1.50 as also wrong. Fix: when the panel settles (after `K4.even + 160`), add a small amber tag
   "after waiting: × 1.50 = 1.5 ÷ 1.0, Boyle's value" or "read it after it settles", which is the point of "wait a
   few seconds". Also line 223's "wait ~10 s" differs from the narration's "a few seconds"; use "wait a few
   seconds". Confidence: medium.

5. **S3, scene 1: re-staging off v16's final frame.** `CFG1` (line 28) starts the run at volume 1 (50 mL, v16's
   pushed state), eases it back to 100 mL over frames 10 to 44, while the logger slides in reading "100 kPa" from
   frame 20. For about a second the logger shows 100 kPa beside a syringe that is still near 50 mL. Fix: start the
   logger's slide at frame 44, or show "? kPa" until the plunger is back at 100 mL. Builder flagged the move for
   playback. Confidence: low priority.

## Ranked list (all three lessons)

No wrong chemistry, physics or arithmetic was found in any of the three: every number on screen and in narration
recomputes, and every gas-law condition (constant T and n for Boyle; same T and P for Avogadro; gases only for volume
ratios; stated conditions for each molar volume) is stated correctly. No question card or response hold reveals its
answer.

1. v16 and v17: the 3 s prediction countdowns are missing from the canonical lesson.json files (see hold corrections).
2. v16 scene 1 (S2): the narration states the equal-volumes rule just before the prediction asks for it; move the
   callback sentence and the "last time" card into scene 2.
3. v17 scene 3 (S2): the framed P₁V₁ = P₂V₂ sits at y 1018, in the bottom 12%; also scene 9 items at y 960 and 1010.
4. v17 scene 2 and v16 scenes 3 and 4 (S2): O₂ particles run at about 1 px per frame per axis (`speed: 8` with mass
   32), so the gas looks almost still and the live hit counters show small, noisy integers beside the stated "× 2"
   and "× 3.98"; raise `speed` (about 24 to 30) or drop the live counts.
5. v15 scene 5 (S2): the "pre-weighed" filter paper already shows the white solid before the beaker is poured.
6. v15 scenes 8 and 11 (S2): framed results (0.02002 mol L⁻¹, 0.3549 g, 5.000 × 10⁻³ mol) write 1.5 to 4 s before
   they are spoken; key the result segments to the spoken numbers.
7. v17 scene 1 (S3): the gas tube plugs straight into the data logger's socket; use scene 5's tube, sensor and cable.
8. v16 scene 5 (S3): new particles appear through a capped nozzle when the moles double.
9. v16 scene 7 (S3): framed 0.200 and 0.218 mol appear 2 to 3 s before they are spoken.
10. v15 scenes 5 and 6 (S3): "not washed" files to "too high" about 3 s before "too high" is said; "still damp" files
    to "too high" in a scene that never says it.
11. v17 scene 4 (S3): the fast-squeeze panel settles at × 1.50 (Boyle's value) with no label saying so; "wait ~10 s"
    on screen against "a few seconds" spoken.
12. v15 scene 13 (S3): feedback 2 names "sodium nitrate" for a generic chloride question; say "other dissolved salts".
13. v15 scene 5 (S3): the tipped beaker plate rotates its painted liquid with the glass.
14. v16 scene 6 (S3, accepted departure): the 25 °C syringe is the same size as the 0 °C one for about 4 s.
15. v17 scene 1 (S3): the logger reads 100 kPa while the plunger is still easing back from 50 mL.
16. v15 scene 4 (S3): "0.501 × 10⁻² mol" readouts are not normalised scientific notation (design's choice).

## lesson.json hold corrections

- `docs/production/claude-pm/lessons/c-y11-m2-v16/lesson.json`, scene `hook-prediction`: `holdSeconds` 0 → 3,
  `holdKind` "visual" → "countdown".
- `docs/production/claude-pm/lessons/c-y11-m2-v17/lesson.json`, scene `hook-prediction`: `holdSeconds` 0 → 3,
  `holdKind` "visual" → "countdown".
- Both are already listed in brief 288 (`docs/production/claude-pm/codex-prompts/288-y11c-m2-countdown-holds.md`,
  lines 26 and 27); the provisional files in `work/chem-prebuild/` already carry them. The builder notes' "For root"
  lines saying the provisional files lack them are out of date.
- v15: no correction (prediction 3 s countdown, attempts 10 s, notes 45 s, all as designed).
- All three: attempts 10 s countdowns, feedback 1 s, handoff 2 s and notes 1350 frames match the designs.

## Counts

- Wrong chemistry, physics or arithmetic: 0 (about 60 values recomputed).
- Answer reveals during a response hold: 0.
- Hold corrections: 2 (both already in brief 288).
- Findings: 16 (v15: 6, v16: 5, v17: 5); S1 0, S2 6, S3 10.
- Builder departures judged harmful: 0. v17's model pressures in scene 4 accepted (one label to add).
