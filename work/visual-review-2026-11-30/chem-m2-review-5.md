# Chem Y11 M2 review 5: v18, v19, v20 (independent chemistry and teaching review)

Reviewer: independent (source, numbers and the builder's existing still sweeps only; no renders, stills or grades run). 1 Dec 2026.
Scope: designs `docs/production/claude-pm/lessons/chem-y11-m2-v18.md`, `-v19.md`, `-v20.md`; narration `docs/production/claude-pm/lessons/c-y11-m2-vNN/lesson.json`; builds `src/explainer/lessons/chem-y11-m2-vNN/`; builder notes `docs/production/claude-pm/builds/chem-y11-m2-vNN-notes.md`.
Method: every number recomputed with `python -I` (R = 8.314, 0 °C = 273.15 K); narration text compared with the provisional copies in `work/chem-prebuild/` (identical text in all three; only hook hold and durations differ); code read scene by scene; builder montages in `work/tsc-scope/c11m2d/sw18|sw19|sw20/` viewed for the flagged scenes. Motion is not judged here (stills and source only).

Severity: High = wrong science or a misleading picture a student would learn from; Medium = screen/narration or apparatus mismatch, or a misleading cue; Low = polish or process.

---

## chem-y11-m2-v18 (Charles's law, Gay-Lussac's law and kelvin)

### Numbers recomputed (all correct)
- Charles data V = 50.0 × T(K) ÷ 283.15: 50.0, 51.77, 53.53, 55.30, 57.06, 58.83, 60.60, 62.36 mL, which round to the on-screen 50.0 to 62.4. The extrapolated zero is −273.15 °C exactly.
- 293.15 ÷ 283.15 = 1.0353 ("about three and a half percent"); 51.8 ÷ 50.0 = 1.036 (the screen correctly notes "51.8 is rounded").
- Calculation: 45.0 × 333.15 ÷ 293.15 = 51.14, so 51.1 mL. The Celsius slip is 45 × 60 ÷ 20 = 135 mL ("tripled").
- Gay-Lussac rig (builder's chosen values): 100.0 × 333.15 ÷ 293.15 = 113.64, so 113.6 kPa at 60 °C. This is physically sensible: 100 kPa is about atmospheric when sealed, and +14 kPa is a safe rise for a stoppered flask. **The departure is acceptable.**
- OpenStax table (−100 to 150 °C; 36.0, 46.4, 56.7, 67.1, 77.5, 88.0 kPa): least-squares zero at −273.08 °C, matching the code check. The values are internally consistent with P ∝ T(K) (36.0 × 423.15 ÷ 173.15 = 88.0). I did not re-inspect the source; the design records brief 182 as having inspected Atoms First 2e Fig. 8.11.
- A1: 150 × 323.15 ÷ 293.15 = 165.35, so 165 kPa. The slip is 150 × 50 ÷ 20 = 375.
- A2: 313.15 ÷ 293.15 = 1.068, so 1.07 (about 7%).
- Molar-volume temperatures: 0 °C = 273.15 K and 25 °C = 298.15 K. These match the HSC data sheet (22.71 and 24.79 L mol⁻¹ at 100 kPa).

### Builder departures judged
- **Water-bath fallback** (the composite rig made from existing plates, with a coded clamp, water tint and stirring rod): acceptable. The montage at f7580 to f8480 shows a clean bath with no watch-glass cover. The barrel is under the water, matching scene 7's "whole barrel under the water".
- **20 to 60 °C and 100.0 to 113.6 kPa** (scene 9): correct and well chosen, because they stay clear of A1's numbers. Acceptable.
- **50-degree band** (scene 4, with "50" labels on both scales): it shows the same-size step honestly, because a 50 °C step equals a 50 K step. Acceptable.
- **The thought-sequence "push × 2, then V × 2"** (scene 5): it matches the narration's causal order. Acceptable.

### Findings

**V18-1 (Medium, design-level; inherited by v19's opening). The "T in K" tag on the Boyle card is scientifically misleading.**
- Where: `src/explainer/lessons/chem-y11-m2-v18/final.tsx` line 13 (`tk: true` on the Boyle card), drawn at line 40. Design scene 16 asks for it ("deep-orange 'T in K' tags on the Boyle, Charles and Gay-Lussac cards"). The montage at f13520 to f13880 confirms the tag shows on Boyle.
- Why: Boyle's law, P₁V₁ = P₂V₂, contains no temperature. T is only held fixed, so the tag teaches a false requirement. Avogadro (also fixed T) correctly has no tag, so the board is internally inconsistent. The tag also blurs the lesson's message that kelvin matters because T appears in a ratio.
- Fix: set `tk: false` on the Boyle entry of `V18_CARDS`. Update the design line to "on the Charles and Gay-Lussac cards". v19's `LAWS[0].tk` is not drawn, but set it to false too for consistency. v19 scene 1 opens on `V18Final`, so the fix carries through automatically.
- Confidence: high.

**V18-2 (Low to Medium, process). The hook's 3 s prediction countdown exists only in the provisional copy.**
- Where: `docs/production/claude-pm/lessons/c-y11-m2-v18/lesson.json` hook-prediction has `holdSeconds 0` and holdKind "visual"; `work/chem-prebuild/.../lesson.json` has 3.0 and "countdown". The same applies to v19 and v20.
- Why: `s1.tsx` line 72 draws the countdown only if the hold is longer than 6 frames. If the measured lesson.json is built from the docs copy, the prediction gets no response time and no countdown, and nothing fails.
- Fix: before voicing, write holdSeconds 3, holdKind "countdown" and planningResponseInterval into the docs lesson.json for v18, v19 and v20. Alternatively, add a load-time check in each `common.ts` that `hold('hook-prediction')` is at least 80 frames.
- Confidence: high.

**V18-3 (Low). Scene 9 thermometer label is crossed by the thermometer.**
- Where: `parts.tsx` line 231 (`X(1701) + 44`). The montage at f7670 to f8480 shows "20 °C" / "60 °C" with the red column running through the "0".
- Why: it is hard to read on the one readout that carries the temperature change.
- Fix: move the label right of the thermometer stem (for example `X(1701) + 90`), or above the beaker rim with a short leader.
- Confidence: medium (from montage scale).

**V18-4 (Low). The painted thermometer's column does not change while its label climbs 20 → 60 °C (scenes 2, 8, 9).**
- Where: the `THERMO` plate (`c8-thermometer-hot-v1.png`) in `BathRig`/`FlaskRig`. The column already reads "hot" at 20 °C.
- Why: it is a mild picture/label disagreement. The label is the reading, so this is not a blocker.
- Fix (optional): a coded column-height overlay keyed to the label, or accept it.
- Confidence: medium.

**V18-5 (Low). The scene 2 tag "+1.8 mL every 10 °C" overstates the regularity of the illustrative table.**
- Where: `s1.tsx` line 107. The table steps are 1.8, 1.7, 1.8, 1.8, 1.7, 1.8, 1.8, and the model slope is 1.77 mL per 10 °C.
- Fix: write "about +1.8 mL every 10 °C".
- Confidence: high (minor).

**V18-6 (Low). Scene 9's bath starts glowing on "warm the flask", but T and P stay at 20 °C and 100.0 kPa until "Its faster particles".**
- Where: `s2.tsx` lines 102 and 118.
- Why: it is acceptable (heating lag), but the readout sits still for about 2 s of heating.
- Fix (optional): start `temp9` at `K9.warm + 20`.
- Confidence: medium.

No answer reveals during the attempt holds: the A1 and A2 cards hold only the question and a picture. Feedback rows arrive on their spoken numbers. No text sits below y 950 (the lowest are the memory card text at about y 900 and the Next chip at y 924). No wrong chemistry was found.

---
## chem-y11-m2-v19 (the ideal gas law)

### Numbers recomputed (all correct)
- Molar volumes: 8.314 × 298.15 ÷ 100 = 24.788, so 24.79 L; 8.314 × 273.15 ÷ 100 = 22.710, so 22.71 L. Both match the data sheet.
- The kPa × L = J identity is correct: 10³ Pa × 10⁻³ m³ = 1 J.
- Worked example: 0.250 × 8.314 × 303.15 ÷ 95.0 = 6.633, so 6.63 L. The Celsius slip is 0.656 L (10.1 times too small).
- Balloon: 100 × 15.0 × 250.15 ÷ (40.0 × 300.15) = 31.25, so 31.3 L. The factors are 100 ÷ 40 = 2.5 and 250.15 ÷ 300.15 = 0.833. The balloon's linear growth uses the cube root of 31.3 ÷ 15.0, which is correct.
- A1: n = 105 × 2.00 ÷ (8.314 × 295.15) = 0.08558, so 0.0856 mol. The mass is 0.08558 × 28.02 = 2.398, so 2.40 g. The Celsius slip is 32.2 g ("more than ten times", 13.4 times).
- A2: 100 × 500 × 348.15 ÷ (250 × 298.15) = 233.5, so 234 kPa. The slip (volume only) is 200 kPa.
- Significant figures are appropriate throughout (3 s.f. answers from 3 s.f. data).

### Builder departures judged
- Scene 1 "V × ?" panel covering the plunger during the thought experiment: good. It avoids showing a fixed plunger at "same P", and it does not reveal the answer.
- Scene 2's single run with start volume 0.7: fine. The factor readouts are the ideal factors, as narrated.
- Scenes 7 and 9 hold "V = ?" / "V₂ = ?" until the working starts: good.
- Scene 10's three particle runs: the idea is good, but see V19-1 for the placement of one tag.

### Findings

**V19-1 (Medium). "real gases: very close ✓" sits under the "high pressure" window.**
- Where: `src/explainer/lessons/chem-y11-m2-v19/s2.tsx` lines 212 and 213 (Tag at x 690, y 880; TickMark at x 1110). The windows are at x 96 (everyday), 690 (high pressure) and 1284 (low temperature). The montage at f8210 to f8570 confirms it: the tag and green tick appear under the high-pressure window, about 3 s before "own size matters" arrives in the same column.
- Why: a student reads "high pressure: real gases very close ✓", which is the opposite of the narration ("The law breaks down at high pressure").
- Fix: tie the tag to the everyday window. For example, move the three assumption chips (y 720 to 848) down one row, and put "real gases: very close ✓" at x 96, y 740 directly under "everyday conditions". Or place it above that window at y 270, beside its title. Keep the middle column for "own size matters" only.
- Confidence: high.

**V19-2 (Low to Medium, narration not yet voiced). The conclusion says each simple law "describes how the volume depends on one quantity".**
- Where: `c-y11-m2-v19/lesson.json` conclusion-handoff, first sentence.
- Why: Gay-Lussac's law (P against T at fixed V) does not describe volume. Scene 2's multiplication argument used V against n, T and P (Avogadro, Charles, Boyle), so the sentence is defensible for those three. As a general statement about "the simple laws", though, it is loose.
- Fix (cheap now, before paid narration): "...because each one describes how the volume depends on one quantity (n, T or P), and those effects multiply." Or: "...because each simple law links two quantities, and those effects multiply."
- Confidence: medium.

**V19-3 (Low). Unnarrated slip text competes with the worked answer in scene 7.**
- Where: `s2.tsx` lines 75 and 76: the chip "with T = 30: 0.656 L" (struck) and "Celsius: ten times too small". Neither is spoken. The narration ends on "six point six three litres".
- Why: the arithmetic is correct, but it adds reading load during the answer hold. It is the only unspoken slip in the lesson's teaching scenes; the feedback scenes all voice their slips.
- Fix: drop both, or add a short spoken clause before voicing ("Leaving it in Celsius would give a volume ten times too small").
- Confidence: medium.

**V19-4 (Low). Scene 9 givens mix "P₁ = 100 kPa" with "P₂ = 40.0 kPa".**
- Where: `s2.tsx` lines 140 and 141.
- Why: it is only a significant-figure style inconsistency. The answer at 3 s.f. is fine.
- Fix (optional): "P₁ = 100. kPa" is not used in HSC style, so either accept it or write "100.0 kPa" in both the givens and the working.
- Confidence: low.

**V19-5 (Low). Scene 14 chip "V ÷ 2 → P × 2; T ↑ → P ↑ a bit more" is unspoken.** (`s3.tsx` line 86)
- It is correct and short, so keep it or drop it. No fix is needed.

The attempt cards hold only the question and a picture (`s3.tsx` lines 23 to 37 and 58 to 73). There is no answer leak. Feedback results arrive on their spoken numbers. The lowest text is the corner MiniCards at y 902 and the scene 9 label at y ≤ 930. The opening inherits V18-1 (the Boyle "T in K" tag) via `V18Final` in scene 1. The apparatus is consistent with the narration.

---

## chem-y11-m2-v20 (gas volumes in reactions)

### Numbers recomputed (all correct)
- n(CO₂) = 101.3 × 0.0710 ÷ (8.314 × 294.15) = 2.941 × 10⁻³ mol. The mass is × 100.09 = 0.2944 g, so 0.294 g, which is 98.1% of 0.300 g.
- The wrong routes: 24.79 gives 0.287 g (2.6% low, "about three percent out"); 22.71 gives 0.313 g (more than 0.300 g, "impossible"). The molar volume at the room conditions is 24.14 L mol⁻¹.
- Acid: 0.300 g needs 5.99 × 10⁻³ mol HCl, and 20.0 mL × 1.00 M = 0.0200 mol is available. This is still in excess with 0.600 g (1.20 × 10⁻² mol), so "plenty of acid" holds for the prediction.
- The theoretical maximum for 0.300 g at room conditions is 72.4 mL, so 71.0 mL is plausible. For 0.600 g it would be about 145 mL. The screen's "≈ 142 mL, theoretical: would need a bigger syringe" correctly flags that a 100 mL syringe could not hold it. Good catch by the build.
- Progress: 45.0 ÷ 71.0 = 0.634, so 63%.
- A1: 0.0540 ÷ 26.98 = 2.00 × 10⁻³ mol Al. H₂ is × 3/2 = 3.00 × 10⁻³ mol, and × 24.79 = 74.4 mL. The slip (no ratio) is 49.6 mL.
- A2: 101.0 × 0.0480 ÷ (8.314 × 293.15) = 1.989 × 10⁻³ mol O₂. H₂O₂ is × 2 = 3.98 × 10⁻³ mol. The slip with 24.79 is 3.87 × 10⁻³ mol.
- The balanced equations (CaCO₃ + 2HCl; 2Al + 6HCl → 2AlCl₃ + 3H₂; 2H₂O₂ → 2H₂O + O₂) are correct, and the ratios are used correctly.

### Builder departures judged
- **Coded displacement queue** (scene 3): justified, because a random gas run cannot show one-for-one displacement. The logic in `parts.tsx` lines 46 to 76 is right: each new CO₂ particle appears in the flask, the queue shifts by one slot, and the plunger moves out by one slot. Air leads into the syringe. One small issue: the window and its air particles are on screen from the scene's first frame, about 15 s before "air from the flask". This is Low; you could gate the whole `Queue` with a `Fade at={K3.air}`.
- **Scenes 3 and 4 share a timer** (the scrubber continues from scene 3's clock): good.
- **The "theoretical: would need a bigger syringe" note in scene 2**: good and honest.
- **Scene 5 warm-gas +1.5 mL then settling back to 71.0, and the barometer note "local station pressure, not the sea-level value"**: correct and useful.

### Findings

**V20-1 (Medium, design-level). The crossed chip "CO₂ dissolves in water" crosses out a true statement.**
- Where: `src/explainer/lessons/chem-y11-m2-v20/s1.tsx` line 120 (`strike={K3.dissolves + 10}`), as written in design scene 3 ("a chip 'CO₂ dissolves in water', crossed in red"). The montage at f2090 shows the chip.
- Why: in this course a red strike means "wrong" (slips are struck everywhere). Striking the reason a student must remember makes it look false. The thing being rejected is the method (collecting over water), not the fact.
- Fix: put the strike on the method and keep the reason unstruck. For example, use `Chip` "collect over water" with a red strike, plus `RedX` on the burette plate (`Plate BURETTE` at x 1660), and change the tag to "CO₂ dissolves: reads low" (no strike). Update the design line to match.
- Confidence: high.

**V20-2 (Medium). The flask shows the bung already in while the narration adds acid and chips "and push[es] the bung in".**
- Where: `s1.tsx` line 116 (`FL_ACID` → `FL_CHIPS` → `FIZZ`). All three plates are painted with the bung seated; the builder notes this ("the plate already shows the bung"). The "seat" in line 117 is only a teal outline that dips. The montage at f1730 to f1910 shows the bung in place on an "acid only" flask, with chips then appearing inside the sealed flask.
- Why: the apparatus is used other than as narrated. The order (add chips, then seal) is the method point behind scene 8's "a little escapes before the bung goes in". A sealed flask that fills with chips undercuts it.
- Fix: until `K3.bung`, cover the painted bung with a background-coloured patch over the neck (the bung region is about native y 330 to 470, x 460 to 660 per `common.ts` line 43) and draw a coded bung lifted about 60 px above the neck. On "push the bung", slide the coded bung down into the neck, then cross-fade to `FIZZ`. Alternatively, request bung-off variants of the two plates (Codex).
- Confidence: high that the mismatch exists; medium on how much it harms learning.

**V20-3 (Low to Medium). The escaping CO₂ in scene 8 is drawn in the air colour.**
- Where: `src/explainer/lessons/chem-y11-m2-v20/s2.tsx` line 106 (`fill={AIR_C}`).
- Why: scene 3 set the key "air (light) and CO₂ (dark)". Here the gas lost before sealing is CO₂ ("a little escapes before the bung goes in"), but it is drawn light, so it reads as air.
- Fix: `fill={CO2_C}`.
- Confidence: high.

**V20-4 (Low to Medium). Scene 4 scrubs back to t = 60 s, but the flask thumbnail stays spent and the scrub lags the spoken cue.**
- Where: `s1.tsx` lines 139, 145 and 163 to 164. `tAt4` returns to 60 s only from `K4.reacted − 30`, but "at sixty seconds, with forty-five of the seventy-one" is spoken earlier (`K4.sixty`). Also, `spent = prog(f, K4.stops, 16)` never reverses, so at t = 60 s, V = 45.0 mL the thumbnail shows a finished flask with no chips.
- Why: the result appears after it is spoken, and the picture contradicts the 63% state (chips should remain).
- Fix: start the scrub back on `K4.sixty` (for example `lerp(330, 60, smooth((f − K4.sixty) / 24))`), and make the spent opacity follow the scrubbed time `t` (spent only while t ≥ 270 s, with a short fade) rather than the frame.
- Confidence: high.

**V20-5 (Low). Scene 7's unnarrated mL slip ("with V = 71.0: 2.94 mol → 294 g", "mL left in: 1000 × too big").**
- Where: `s2.tsx` lines 77 and 78. Both appear while the narration moves on to the ratio step.
- Why: the arithmetic is correct, but it adds competing text during the narrated reasoning (AGENTS: show only what the current step needs).
- Fix: keep it only if a spoken clause is added before voicing; otherwise drop it.
- Confidence: medium.

**V20-6 (Low). Scene 6's "71.0 mL at 21.0 °C, 101.3 kPa" sits at baseline y 940.**
- Where: `s2.tsx` line 44. The glyphs end at about y 947, just inside the y 950 limit.
- Fix (optional): raise it to y 925 to keep a margin.
- Confidence: high (borderline, not a violation).

**V20-7 (Low). Scene 6 tag "correct only what you need" does not match the narration.**
- Where: `s2.tsx` line 42. The narration says that at exactly 25 °C and 100 kPa, 24.79 would be right and there would be nothing to correct.
- Fix: "at 25 °C, 100 kPa: no correction needed".
- Confidence: medium.

The attempt cards show only the worded question (with the needed constants) and a picture. There is no answer leak. Feedback rows and framed answers arrive on their spoken numbers, and the "V(H₂) = ?" / "n(H₂O₂) = ?" holds clear before the answer. Apparatus is used as narrated apart from V20-2: the syringe stays free to move, and the safety strip names "never a capped vessel". The final frame (two halves, CO₂ bubbles, amber question chip) matches the design.

---

## Ranked list (most severe first)

| Rank | ID | Severity | Lesson / file | Issue |
|---|---|---|---|---|
| 1 | V19-1 | Medium | v19 `s2.tsx` 212 to 213 | "real gases: very close ✓" under the high-pressure window (contradicts the narration) |
| 2 | V18-1 | Medium | v18 `final.tsx` 13 (design scene 16) | "T in K" tag on the Boyle card (Boyle has no T); inherited by v19's opening |
| 3 | V20-1 | Medium | v20 `s1.tsx` 120 (design scene 3) | Red strike through the true fact "CO₂ dissolves in water" |
| 4 | V20-2 | Medium | v20 `s1.tsx` 116 | Bung already seated while acid and chips are added and the bung is "pushed in" |
| 5 | V18-2 | Low to Medium (process) | v18, v19, v20 docs lesson.json | The 3 s hook countdown exists only in the provisional copies; carry it into the measured lesson.json |
| 6 | V20-4 | Low to Medium | v20 `s1.tsx` 139, 163 to 164 | 60 s scrub-back lags its cue; the thumbnail stays spent at 63% |
| 7 | V20-3 | Low to Medium | v20 `s2.tsx` 106 | Escaping CO₂ drawn in the air colour |
| 8 | V19-2 | Low to Medium | v19 conclusion narration | "each one describes how the volume depends on one quantity" (loose for Gay-Lussac); cheap to fix before voicing |
| 9 | V19-3 | Low | v19 `s2.tsx` 75 to 76 | Unnarrated Celsius slip in the worked example |
| 10 | V20-5 | Low | v20 `s2.tsx` 77 to 78 | Unnarrated mL slip during the ratio step |
| 11 | V18-3 | Low | v18 `parts.tsx` 231 | Scene 9 thermometer label crossed by the thermometer |
| 12 | V20-7 | Low | v20 `s2.tsx` 42 | Tag wording does not match the narration |
| 13 | V18-4 | Low | v18 THERMO plate | Painted column static while the label climbs 20 → 60 °C |
| 14 | V18-5 | Low | v18 `s1.tsx` 107 | "+1.8 mL every 10 °C" should say "about" |
| 15 | V18-6 | Low | v18 `s2.tsx` 102 | Scene 9 readout still for about 2 s after the bath starts heating |
| 16 | V20-6 | Low | v20 `s2.tsx` 44 | Text at baseline y 940 (inside the limit, little margin) |
| 17 | V19-4 | Low | v19 `s2.tsx` 140 to 141 | 100 kPa beside 40.0 kPa (s.f. style) |
| 18 | V19-5 | Low | v19 `s3.tsx` 86 | Unspoken but correct summary chip (no fix needed) |

Counts: High 0, Medium 4, Low to Medium 4, Low 10 (18 total). By lesson: v18 6, v19 5, v20 7.

No wrong arithmetic, gas-law condition, unit, R value, molar volume, mole ratio or significant-figure error was found. No question card reveals its answer, and no result appears before it is spoken. The only timing defect is a result shown after its cue (the scene 4 scrub lag, V20-4). No text sits in the bottom 12%. The builder departures (water-bath fallback, 20 to 60 °C and 100.0 to 113.6 kPa, the 50-degree band, the v20 coded displacement queue) are all scientifically sound and acceptable.
