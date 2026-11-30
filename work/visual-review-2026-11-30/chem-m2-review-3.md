# Chemistry Y11 M2 review 3: m2-v12, v13, v14 (provisional-timing builds)

Reviewer: independent chemistry and teaching review, 1 Dec 2026. Read only. No renders, stills or grades run. Every number was recomputed with `python -I`. Cue frames were resolved from `work/chem-prebuild/c-y11-m2-vNN/lesson.json` captions, using the `cueFrame` rule from `src/explainer/cues.ts`. Frames below are scene-local at 30 fps on provisional timing.

Inputs checked for all three lessons. The narration text in `docs/production/claude-pm/lessons/c-y11-m2-vNN/lesson.json` matches the provisional `work/chem-prebuild/...` copy word for word in every scene. Hold kinds and seconds also match between the two files.

---

## chem-y11-m2-v12 (preparing a standard solution)

Design: `chem-y11-m2-v12.md` Revision 3. Build: `src/explainer/lessons/chem-y11-m2-v12/`.

**Arithmetic, all correct.** The `common.ts` load-time checks and my recomputation agree on these values:
- MM 105.99. n = 0.02500 mol. m = 2.6498, shown as 2.650 g.
- 2.657 g gives 0.025068 mol and 0.10027 mol L⁻¹, shown as 0.1003.
- Slider values: 249.0 mL gives 0.10068 (0.1007), 250.3 gives 0.10015 (0.1002), 251.0 gives 0.09987 (0.0999).
- Withdrawal run: n × (1 − 0.4/250.4) = 0.025028 mol (0.02503). c = 0.10011, the same as at 250.4 mL, which is correct.
- KHP MM 204.22, giving 2.5528 g (shown as 2.553 g). The slip value is 2552.75, shown as 2553 g.
- Handoff: 0.2657 g ÷ 105.99 ÷ 0.2500 = 0.010027, so 0.01003 is consistent. 0.001 ÷ 0.2657 = 0.38%, shown as "about 0.4%".

**Chemistry and technique, correct.** Primary-standard criteria with reasons, NaOH absorbing H₂O and CO₂, weighing into a tared beaker, dissolving in distilled water, rinsing beaker, rod and funnel into the flask, filling to the mark with the meniscus bottom at eye level, inverting, and the error directions (lost solute or over the mark gives lower c; short gives higher c; a wet flask has no effect). Attempt 2 is answered "lower", which is correct.

**Question cards.** Attempt 1 shows the full card with an untagged flask. Attempt 2 shows the full card with an untagged balance and watch glass. Nothing answer-bearing appears during either 10 s hold. Feedback values appear on or after their spoken cue.

**Holds.** These match the design: prediction 3 s (endFrame 287, ring frames 287 to 377), attempts 10 s, feedback 1 s, handoff 2 s and notes 45 s (`config.ts` enforces a minimum of 1350 frames). No hold correction is needed. One cosmetic point: the key-notes `title` says "hold about 60 seconds" while the design says 45 s. The title is not rendered.

### Findings (most severe first)

**V12-1 (medium, confidence high). Scene 10: the c readout rises while the narration says "smaller".**
- Where: `s3.tsx` line 46. The slider keys are `[s, 250.3], [s + 24, 249.0], [s + 110, 251.0]`, with `s = K10.smaller` (provisional frame 221).
- What happens: on "comes out a little smaller", V first drops from 250.3 to 249.0 mL within 0.8 s. The violet readout climbs 0.1002, then 0.1005, then 0.1007 mol L⁻¹ on the word "smaller". Only afterwards does it fall to 0.0999.
- Why it matters: for about a second, screen and speech disagree on direction, at the one step the scene exists to teach.
- Fix: move the 249.0 pre-position earlier, so that only the rising-V and falling-c sweep plays on "bigger" and "smaller". For example: `[0, 250.3], [K10.too + 10, 250.3], [K10.fixed, 249.0], [K10.bigger, 249.0], [s + 60, 251.0], [s + 90, 250.4], ...`. Alternatively, run 250.3 to 251.0 directly from `K10.bigger`.

**V12-2 (low, confidence high). Scene 10: n readout jumps without explanation.**
- Where: `s3.tsx` lines 46 to 49. `removed` returns to 0 when `f >= K10.below`.
- What happens: at "Stopping below the" (provisional 555), the teal readout jumps from 0.02503 back to 0.02507 mol. At the same moment V resets from 250.0 to 250.0.
- Why it matters: the n readout is presented as "n fixed", and the jump is unexplained.
- Fix: show a short tag "new flask, made correctly" at `K10.below`, or cross-fade the readouts at that cue so the jump reads as a fresh case.

**V12-3 (low, confidence medium). Scene 9 opens with the meniscus already over the mark.**
- Where: `s3.tsx` line 28, `NeckLens o={1} dy={46}`, and line 25 `vfLevel(1.03)`. Both apply from frame 0.
- What happens: scene 8 ends with the meniscus on the mark. Scene 9 cuts to it already above the mark before "Suppose one drop too many" is spoken. The DropFall lands at `K9.suppose + 6`, after the level has already risen.
- Fix: animate `dy` and the fill from 0 and 1.00 to 46 and 1.03 over about 10 frames, starting when the drop lands (about `K9.suppose + 26`).

**V12-4 (low, confidence medium). Scene 7: the film lens points at the empty rest position during the second pour.**
- Where: `s2.tsx` line 189. The lens `to` is fixed at `[REST.cx − 92, REST.bottom − 170]`, but the beaker moves to the pour pose from `a + 30` to `b + 30`.
- What happens: while the lens is on screen (`lens = 1` from "still cling" to the end), its leader points at bare bench from provisional frames 625 to 747.
- Fix: fade the lens out at `K7.into + 40` (after "film rinsed: empty" has shown), or set `to` from `bm` so it follows the beaker.

**V12-5 (low, timing risk only). Scene 7's pour uses fixed frames (84 to 262).**
- Where: `s2.tsx` lines 144 to 158.
- What happens: on provisional timing the beaker is back at rest about 70 frames before "But look at the beaker" (332). If the measured take is faster, the pour will still be running when "cling" is spoken and the lens opens.
- Fix: after voicing, confirm `K7.look ≥ 270`, or key the return to `K7.look − 10`.

No wrong chemistry, apparatus misuse, early-revealed answers or bottom-12% intrusions were found in v12. The departures recorded in the builder notes are reasonable: the tared beaker starting at 2.402 g, the cues moved earlier, the withdrawal run with real numbers, and the trays at the left. The scene 10 withdrawal run with live n is a good addition, and its arithmetic is correct.

---

## chem-y11-m2-v13 (dilution, c₁V₁ = c₂V₂)

Design: `chem-y11-m2-v13.md` Revision 3. Build: `src/explainer/lessons/chem-y11-m2-v13/`.

**Arithmetic, all correct.** The `common.ts` load-time checks and my recomputation agree on these values:
- Main case: 0.1003 × 0.02500 = 2.5075 × 10⁻³ mol (shown 2.508 × 10⁻³). Divided by 0.2500 L this gives 0.01003 mol L⁻¹.
- Slider (checked with Node, because the display uses `toPrecision(4)`): 0.1003, 0.05015, 0.02508, 0.01003. The intermediate value seen on the grade sheet (249.4 mL, 0.01005) is also correct.
- Water added: 225.0 mL.
- Worked example: 20.83 mL, shown as 20.8 mL.
- Swapped-volume ghost: 1.003 mol L⁻¹.
- Attempt 1: 100.0 mL total, giving 0.100 mol L⁻¹. The slip value is 0.125.
- Attempt 2: 37.5 mL. The slip value is 6666.7 mL, shown as 6670 mL, which matches "six point six seven litres" in the narration.

**Chemistry and technique, correct.**
- The stock is poured into a clean, dry beaker before pipetting.
- The pipette is rinsed with stock, then drawn above the line with a filler and let down so the meniscus bottom sits on the line.
- It drains with a drain-time tag, the tip touches the glass, and the tip drop is left in.
- A water-rinsed pipette gives lower c₂ (nine drawn dots, not ten). A wet flask has no effect.
- Acid goes into water, never water into acid. "c₂ < c₁" and "V₂ is the total" are both stated.
- Attempt 1 says "Assume the volumes add" on the card.
- The builder's scene 9 change is a good catch: the check-2 example "10.0 + 40.0 ≈ 50.0 mL" replaces the design's 20.0 + 80.0, which would have solved attempt 1 in advance.

**Question cards.** Both are whole from the first frame, with untagged pictures and nothing answer-bearing. Feedback numbers appear on their cues.

### Findings (most severe first)

**V13-1 (high, confidence high). The hook prediction has no countdown hold.** This is the hold correction for Codex.
- Where: `docs/production/claude-pm/lessons/c-y11-m2-v13/lesson.json`, scene `hook-prediction`. It has `holdSeconds 0` and `holdKind "visual"`, with no `planningResponseInterval`. The provisional copy is the same.
- What the design says: scene 1 is "hook and prediction (countdown, 3 seconds at the end)", and the Holds line reads "hook countdown (3 s)".
- Effect: `s1.tsx` line 84 draws the `Countdown` only when a hold exists, so at present the question "more, less, or the same?" is followed immediately by scene 2's "The same.", leaving no response opportunity. The builder flagged this.
- Fix: set `"holdSeconds": 3, "holdKind": "countdown", "planningResponseInterval": {"countdownSeconds": 3}` on `hook-prediction` before voicing. No code change is needed.

**V13-2 (medium, confidence medium). Scene 7 shows 3 inversions, but v12 taught "ten times or more".**
- Where: `s2.tsx` line 94, `90 * (1 − cos(2π·3·t))`. The scene has about 67 provisional frames between "turn it over" (773) and "for the standard" (846).
- Why it matters: the narration says "turn it over to mix, just as you did for the standard". v12 scene 11 taught "ten times or more" with a counter, and its chip reads "stopper in, invert 10+ times". Three visible turns quietly contradict that rule.
- Fix: keep the three animated turns (ten would be too fast here), and add a small chip "invert 10+ times" at `K7.turn`, matching v12's wording.

**V13-3 (low, confidence high). Scene 7's flask jumps from aliquot-only to nearly full at the cut.**
- Where: `s2.tsx` line 91. The level is `0.95` from frame 0. Scene 6 ends with the flask at `vfLevel(0.1)` (the aliquot only), per line 31.
- What happens: on the scene 6 to 7 cut, about 225 mL of water appears with no fill shown. The narration only reaches "make up to the mark" at frame 646.
- Fix: hold the level at 0.1 until `K7.then`, then run a wash-bottle stream to 0.95 by `K7.dropper`, keeping the existing dropper drops to 1.0. Alternatively, make the 0.1 to 0.95 rise visible over the first second with a wash-bottle stream.

**V13-4 (low, confidence medium; optional). The 20.8 mL worked example names no apparatus.**
- Where: `s2.tsx` lines 153 to 155.
- Why it matters: scene 6 has just taught that a bulb pipette delivers one fixed volume. A student may infer that a 20.8 mL pipette exists. The design's own site note 2 raises the same point for 12.5 mL.
- Fix (screen only, no narration change): extend the "then made up to 250 mL" tag to "measure 20.8 mL with a burette or graduated pipette, then make up to 250 mL", or add a second line.

The departures recorded in the builder notes are reasonable: the dilution box with its side proportional to √V₂, the painted cordial glass, cards instead of brackets in scene 3, and the scene 9 example change. No screen-versus-narration disagreements beyond those above, and no bottom-12% risks, were found.

---

## chem-y11-m2-v14 (titration with the standard)

Design: `chem-y11-m2-v14.md` Revision 3. Build: `src/explainer/lessons/chem-y11-m2-v14/`.

**Arithmetic, all correct.** The `common.ts` load-time checks and my recomputation agree on these values:
- Moles of carbonate: 0.1003 × 0.02000 = 2.006 × 10⁻³ mol. Doubled: 4.012 × 10⁻³ mol.
- Mean titre: (18.75 + 18.85 + 18.80) ÷ 3 = 18.80 mL. The spread is 0.10 mL, at the concordance limit.
- c(HCl) = 4.012 × 10⁻³ ÷ 0.01880 = 0.21340, shown as 0.2134. The 1 : 1 slip gives 0.10670, shown as 0.1067.
- Burette readings: 0.50 → 20.10 (19.60), 0.50 → 19.25 (18.75), 0.30 → 19.15 (18.85) and 1.00 → 19.80 (18.80). All differences are correct, and every reading ends in 0 or 5.
- Burette picture readings: 19.30 in scenes 6 and 7 (0.50 + 18.80) and 19.25 in feedback 1 (0.50 + 18.75), both consistent.
- Scrubber "carbonate left": 1.47, 1.00 and 0.41 × 10⁻³ mol at 5.00, 9.40 and 15.00 mL, and 4 × 10⁻⁸ mol (shown as 0) at 18.80 mL.
- Attempt 1: 3.000 × 10⁻³ mol, then 1.500 × 10⁻³ mol, then 0.08000 mol L⁻¹. The slip value is 0.1600.

**Chemistry and technique, correct.**
- Na₂CO₃ + 2HCl is a 1 : 2 ratio, and methyl orange is yellow while carbonate remains.
- The endpoint is the first lasting orange. A brief orange flash where drops land is the cue to go drop by drop.
- The burette is filled through a funnel that is then removed, below eye level. The initial reading of 0.50 mL is read in a lens.
- The rough titre is struck as "guide only".
- A water-rinsed pipette means fewer moles of carbonate, a smaller titre and c(HCl) too high. A wet conical flask has no effect.
- A water-rinsed burette (attempt 2) dilutes the acid, giving a bigger titre and c(HCl) too low. The crossed slip correctly says the no-effect rule applies to the conical flask only.
- The scene 7 crossed "÷ 0.02000 L (the carbonate's volume)" is correct.

**Question cards.** Attempt 1 shows the full card (with the equation) and an untagged burette. Attempt 2 shows the full card and an untagged wash bottle. Nothing answer-bearing appears during the holds. The bridge strip and scene 9's cards are hidden during the countdowns, as the design requires.

### Findings (most severe first)

**V14-1 (high, confidence high). The hook prediction has no countdown hold.** This is the hold correction for Codex.
- Where: `docs/production/claude-pm/lessons/c-y11-m2-v14/lesson.json`, scene `hook-prediction`. It has `holdSeconds 0` and `holdKind "visual"`.
- What the design says: scene 1 is "hook and prediction (countdown, 3 seconds at the end)", with "On 'half' the 3 s Countdown ring runs".
- Effect: the question ("the same, double, or half?", "or half" at provisional frame 954 of 980) runs straight into "Double." with no response time. Also, unlike v13, `s1.tsx` draws no `Countdown` element in this scene at all (lines 60 to 64 have the chips only). Adding the hold alone will give a silent pause with no ring.
- Fix (two parts):
  1. In lesson.json, set `"holdSeconds": 3, "holdKind": "countdown", "planningResponseInterval": {"countdownSeconds": 3}`.
  2. In `s1.tsx` `SceneHook`, add `const h = hold('hook-prediction');` and `{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1700} y={820} r={50} /> : null}`, as in v13 `s1.tsx` line 84. `Countdown` and `hold` must also be imported, and the position should be checked clear of the "half" chip at x 890, y 780.

**V14-2 (medium, confidence high). Scene 4: the readout says 18.85 mL while the main flask stays orange.**
- Where: `s1.tsx` line 151. The `POUR4` keys end `[K4.red − 4, 18.8], [K4.red + 6, 18.85]`, but the main flask is `orange = prog(f, K4.moment + 22, 12)` (line 159) and never turns red. Meanwhile a separate red flask fades in at (1500, 900) (lines 188 to 191).
- What happens: on "turns red" (provisional frame 1011), the burette runs another 0.05 mL into the main flask and the slate readout changes to "acid added: 18.85 mL". That same flask stays orange beside a different red flask.
- Why it matters: the screen says 18.85 mL is still orange, which contradicts "One drop past it, and it turns red". The design put the 18.85 mL readout on the separate overshoot flask, and kept the main flask at the endpoint.
- Fix: delete the last two `POUR4` keys so the main rig stays at 18.80 mL. Add a label "18.85 mL" (slate, about 36 px) on the red flask beside the "overshoot: too far" tag. If the overshoot should stay in the main rig instead, cross-fade the main `FlaskSt` to `red` over the same frames.

**V14-3 (low, confidence medium; optional). The "carbonate left" readout simplifies a two-step reaction.**
- Where: `common.ts` `carbLeft`, and the `s1.tsx` line 180 readout "carbonate left".
- What happens: the readout uses the overall 1 : 2 equation (n = 2.006 × 10⁻³ − c × V ÷ 2). In the flask, CO₃²⁻ is first converted to HCO₃⁻, so at 9.40 mL little carbonate ion remains even though the readout shows 1.00 × 10⁻³ mol.
- Assessment: the design deliberately keeps to the overall equation (route stop: no Year 12 equilibrium theory). A Year 11 student reads this correctly as "sodium carbonate not yet fully reacted", so this is not a learning blocker.
- Fix, only if the readout is touched for V14-2: relabel it "Na₂CO₃ still to react", which is accurate by the overall equation.

The departures recorded in the builder notes are reasonable: the clipped stand base, the token lens opening early, the red overshoot drawn as a separate flask (apart from V14-2), four orange endpoint flasks from the first frame, the "0.1067 × 2" line, and the one-line note that leaves the burette for attempt 2. No result appeared before it was spoken. No bottom-12% intrusions were found from the source; the lowest elements in the content scenes have baselines at or above 930 px.

---

## Ranked list (all three lessons)

1. **V14-1** (high): v14 `hook-prediction` has no 3 s countdown hold, and `s1.tsx` has no `Countdown` element. Fix both the lesson.json and the scene code.
2. **V13-1** (high): v13 `hook-prediction` has no 3 s countdown hold. Fix the lesson.json only; the scene code already draws the ring when a hold exists.
3. **V14-2** (medium): the v14 scene 4 readout shows 18.85 mL on the main flask, which stays orange, beside a separate red flask.
4. **V12-1** (medium): the v12 scene 10 slider drops to 249.0 mL on the word "smaller", so c rises while the narration says it falls.
5. **V13-2** (medium): v13 scene 7 shows three inversions, against v12's taught "ten times or more". Add the chip "invert 10+ times".
6. **V13-3** (low): the v13 flask jumps from aliquot-only to nearly full at the scene 6 to 7 cut.
7. **V12-2** (low): the v12 scene 10 n readout jumps from 0.02503 to 0.02507 at "Stopping below the", with no new-flask cue.
8. **V12-3** (low): v12 scene 9 opens with the meniscus already over the mark, before the drop lands.
9. **V12-4** (low): the v12 scene 7 film lens leader points at the empty bench during the second pour.
10. **V13-4** (low, optional): the v13 20.8 mL worked example could name a burette or graduated pipette.
11. **V14-3** (low, optional): relabel v14's "carbonate left" readout as "Na₂CO₃ still to react".
12. **V12-5** (timing check only): the v12 scene 7 pour uses fixed frames 84 to 262. Confirm `K7.look ≥ 270` after voicing.

## lesson.json hold corrections for Codex

| Lesson | Scene id | Current | Set to |
| --- | --- | --- | --- |
| `c-y11-m2-v13` | `hook-prediction` | `holdSeconds 0`, `holdKind "visual"` | `"holdSeconds": 3, "holdKind": "countdown", "planningResponseInterval": {"countdownSeconds": 3}` |
| `c-y11-m2-v14` | `hook-prediction` | `holdSeconds 0`, `holdKind "visual"` | `"holdSeconds": 3, "holdKind": "countdown", "planningResponseInterval": {"countdownSeconds": 3}` |

Apply both corrections to `docs/production/claude-pm/lessons/c-y11-m2-vNN/lesson.json` and to the provisional `work/chem-prebuild/...` copy before voicing. The v14 correction also needs the `Countdown` code fix in V14-1.

All other holds match their designs:
- v12: prediction 3 s; both attempts 10 s; feedback 1 s; handoff 2 s; notes 45 s.
- v13 and v14: both attempts 10 s; feedback 1 s; handoff 2 s; notes 45 s.

Cosmetic only: all three lesson.json `key-notes` titles say "hold about 60 seconds", while the designs say 45 s. The title is not rendered, and `config.ts` enforces a minimum of 1350 frames.

## Counts

- Findings: 12 in all.
  - v12: 5 (1 medium, 4 low or timing check).
  - v13: 4 (1 high, 1 medium, 2 low).
  - v14: 3 (1 high, 1 medium, 1 low).
- By severity: 2 high, 3 medium, 7 low or optional.
- Wrong chemistry or arithmetic: 0.
- Question cards revealing answers: 0.
- Results shown before they are spoken: 0.
- Hold corrections: 2.
