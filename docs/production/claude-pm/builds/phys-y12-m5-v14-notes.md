# Build notes: phys-y12-m5-v14 (banked roads)

Built 29 November 2026 from the design `../lessons/phys-y12-m5-v14.md` (Revision 3, the 24 Nov coherence fix and the 29 Nov voicing rewording) and the prepared narration `../lessons/p-y12-m5-v14/lesson.json`. Not rendered; no stills or grade run (root).

## Files

- `src/explainer/lessons/phys-y12-m5-v14/`: `common.ts`, `parts.tsx`, `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 11), `s3.tsx` (12 to 17), `scenes.tsx`, `config.ts`, `assets.ts`.
- `src/explainer/registry.ts`: import and `config_phys_y12_m5_v14` listed between v13 and v15.
- `work/physics-prebuild/p-y12-m5-v14/lesson.json`: provisional timing (`python -I work/physics-prebuild/make-provisional.py phys-y12-m5-v14`; the script takes the route id, not the `p-` key). 17 scenes, about 466 s. `common.ts` imports it with `PROVISIONAL = true`.
- `work/tsc-scope/tsconfig.m5-v14.json`.

## Timing

All visual changes are keyed with `cue(id, phrase)`: 106 cue calls, every phrase an exact substring of the prepared narration and found in the provisional captions (checked by script). When the measured take arrives, switch the import in `common.ts` to `docs/production/claude-pm/lessons/p-y12-m5-v14/measured/lesson.json` and set `PROVISIONAL = false`.

The prepared narration and the provisional file still say "three separate trips round the bend"; the 29 Nov rewording says "around the bend". No cue uses that word, so the build works with either take.

## Scenes

1. hook: opens on v13's final frame (`V13FinalFrame` imported from `phys-y12-m5-v13/s3`, faded out over the first 26 frames on top of an identical redraw, so only its right-hand card, pendulum and "Next" chip leave). Adds the 12° arc and "12° bank" tag, a "down towards the centre" arrow, the ice glaze with "ice: no grip", the question, the two chips, an amber ring round the "?" and the 3 s countdown.
2. tilted-normal: the road flattens on "On a flat road" (N straight up) and tilts back on "Tilt the road" with N following at right angles; right-angle mark pulses; paired θ arcs with "same θ"; blue N cos θ and teal N sin θ head to tail; "inward part" replaces the "?"; the "Cos is close" recall chip; a slate ghost flat road flashes on "just can't give".
3. resolve-horizontally: camera push (scale 1.15); violet horizontal a; horizontal and vertical axes ("simpler: a lies along one axis"); slope axes with the two dashed parts of a ("also valid, but a splits into two parts"); crossed chip "along the slope: a = 0" ("a is not zero here"); N and mg pulse; the two equations; last time's pendulum in a card with "push, not pull".
4. design-speed: division with N and m struck, boxed tan θ = v²/(rg); camera change on "called the design speed" to the live bank-angle control (θ 12 to 0 to 20 to 12, readouts θ and v_design from √(784 tan θ)); boxed v_design = √(rg tan θ); "f = 0"; the m's struck for "any vehicle".
5. worked-design-speed: task strip, navy givens, equation strip, √166.6 circled, 12.909 m/s, 12.909 × 3.6 = 46.5 km/h, framed answer; scene 1's chips resolved (Yes ticked, No crossed).
6. friction-saved: flat and banked sections side by side at 12.9 m/s; flat friction arrow and f = 1200 × 12.909² ÷ 80 = 2.50 × 10³ N framed; banked N with its teal inward part, "f = 0: N sin θ does the job".
7, 8. slower, faster: three panels (8, 12.9, 18 m/s); N, mg and friction from the model; red dashed "would slip" arrows; inward-force bars (dashed outline mv²/r needed over the teal bank's push); for the faster car f's inward part joins on and fills the outline (2602 + 2258 = 4860 N).
9. steady-trips: all three lit with "steady speed" tags, a crossed linking arrow ("three separate steady states"); clear change to the friction-magnitude graph (banked amber, flat navy dashed, crossing at 9.1 m/s, shaded where the bank needs less grip), a dot that jumps between the three trips with readouts (1506 N up, 0, 2309 N down; flat 960, 2500, 4860 N), glow near 12.9, "very slow: the bank can need more".
10. ramp-mistake: coded 12° ramp with the wooden block plate (N, mg, f, dashed mg cos θ) beside the banked car (N, blue and teal parts, violet a); "N = mg/cos θ > mg" framed with "> mg" circled; crossed chip "use N = mg cos θ on the bend".
11. memory-aid: slower and faster panels; framed card "Friction fights the slip."; slip arrows flip into friction arrows on "the other way"; direction chips.
12 to 15. attempts (question cards with the answer-free exam picture: road, rear-view car, angle arc, centre) and brief feedback (givens strips; A1 11.34 m/s, 40.8 km/h, crossed "tan 5 (radians) = −3.38"; A2 slip arrow, friction up the slope framed, crossed "no friction: the road is banked").
16. handoff: top view built from v15's own bend parts (`BendRing`, `BendCar`, `FLabel` from `phys-y12-m5-v15/parts`, `CAR` from its common); the car laps three times at a steady rate and stops at 3 o'clock on "why not", right-angle mark, "W = ?" and the "Next" chip.
17. key-notes: five bullets (design list) and the memory card; at least 45 s (config).

Final frame: `V14FinalFrame` exported from `s3.tsx` (`HandoffBoard` with default props) reproduces v15's local `V14FinalFrame` element for element (same parts, positions and text).

## Assets

`y12p-car-rear-v1.png` (scenes 1 to 11, 15, attempt pictures), `phys-y11-car-top-v1.png` (handoff, through v15's parts), `phys-y11-wooden-block-v1.png` (ramp). All at native aspect. Pendulum in scene 3 is coded (a small copy of v13's corner pendulum). No new plates.

## Type check

`node --max-old-space-size=1200 node_modules/typescript/bin/tsc -p work/tsc-scope/tsconfig.m5-v14.json --noEmit`: no errors in v14 files. Remaining errors are pre-existing: `kit.tsx` useMemo, `a11-prob-parts` FONT_HAND, `series-parts` makePlot, and two unused locals in `phys-y12-m5-v13` (s1 `centre`, s3 `HEAD`), pulled in through the opening-frame import.

## Open issues for root

1. v15 still draws its own `V14FinalFrame` in `phys-y12-m5-v15/parts.tsx`. It now matches v14's export; root may switch v15 to import `V14FinalFrame` from `../phys-y12-m5-v14/s3` (no import cycle: v14 imports only v15's `parts` and `common`).
2. The wooden block plate is a long thin beam (about 9:1), so on the ramp it reads as a plank. Accept, or request a short block plate.
3. Force arrows use one scale per stage, so the friction arrows in the panels are short (27 to 42 px). The inward-force bars carry the comparison; check at playback.
4. v13's built final frame already shows this lesson's heading, so the design's heading change in scene 6 does not occur (the heading is constant).
5. Small deviations: scene 11's direction tags appear on "Too slow" and "Too fast" (not both on "down"); scene 2 flattens and re-tilts the road itself rather than showing a ghost flat road behind it (the ghost still flashes on "just can't give").
6. Layout is untested on stills; label positions near arrows (scenes 3, 6, 10) need the grade pass.
7. Open design decisions 1 to 3 (maximum speed with friction, the borrowed 1200 kg mass, the ramp sentence) are unchanged.

## Polish (30 Nov 2026)

- Scene 10 block (open issue 2): the 9:1 wooden-block plate read as a plank. No built Physics lesson shows a block on a ramp (the ramp plates in v07, v08 and v19 are launch ramps). The ramp now carries the painted side-view box plate `phys-y11-box-v1.png` (alpha box 984 x 450, about 2.2:1), drawn at native aspect, 210 px wide, bottom edge on the slope. `BLOCK_SRC` became `BOX_SRC` in `parts.tsx` and `assets.ts`. No new plate request.
- Friction arrows (open issue 3): every friction arrow is now drawn `F_DRAW = 2.6` times the N and mg scale of its stage (`CarForces`, the trip-panel labels, scene 6's flat road and its ring, scene 10's block). Lengths: panels 70 px (8 m/s) and 108 px (18 m/s), scene 6 flat road 104 px, scene 10 block 103 px. Directions, widths and heads are unchanged; friction lengths keep their true ratios to each other, but friction is not to scale against N and mg (it is a small force beside the weight). The inward-force bars still carry the quantitative comparison.
- Scene 6 heading (open issue 4): the design's heading change marked the moment the lesson question is answered. Since v13 already shows the heading, scene 6 now draws an amber hand underline under "reduce reliance on friction" in the heading on "That's how banking", as the chip "Banking cuts the reliance on friction." lands, tying the answer to the question (`HeadingMark` in `parts.tsx`).
- v15 opening (open issue 1): v15's local `V14FinalFrame` matched v14's `HandoffBoard` defaults element for element (same heading text and size, ring, car at k = 0 with both arrows and the right-angle mark, F_net label, lap card with 3 laps and the constant-speed row, "W = ?" and "Next" chips). It is removed from `phys-y12-m5-v15/parts.tsx` (with its now unused imports); v15's scene 1 imports `V14FinalFrame` from `../phys-y12-m5-v14/s3` and returns it on frame 0, as the M6, M7 and M8 v15 openings do. Scoped type check: `work/tsc-scope/tsconfig.m5-v15.json`.
- Label positions (open issue 6), checked on the grade sheet stills: scene 3's "N" sat on the teal inward arrowhead, "only 2 forces" sat on the car and the violet "a" sat on the blue car; N now sits left of the tip, the tag above-right of it in clear paper and "a" beyond the arrow's tip. Scene 6's flat-road "f" sat on the tail light; it now sits left of the car. Scene 10's block labels (N, f, mg, mg cos θ, θ) and the panel labels in scenes 7 to 9 are clear.
- Grade (`--no-lock` under `work/tsc-scope/withlock.sh`; the wrapper and the grade take the same lock, so without the flag the grade waits on itself). v14: 1 failure, 6 warnings, unchanged by this polish: FAIL scene 5 (`worked-design-speed`, frame 3964) "Mostly empty frame", 60% bare paper; warnings scene 10 sparse (54%) and 25 px or 21 px subscript "design" text in scenes 5, 12 (feedback-1) and the key notes. v15: 0 failures, 7 warnings (sparse frames, few pictures), all pre-existing.
- Still open: the scene 5 empty-frame failure (the sheet frame falls while only the first working lines are up); the 21 px "design" subscript in the key notes; the scene 6 heading underline is not on a sheet frame, so check it at playback. v15 still uses the 9:1 wooden-block plate for its own sliding block (scene 2), outside this polish.
