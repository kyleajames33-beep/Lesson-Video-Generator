# Visual review A: Physics Y12 M6 v01 to v20 (plus v17a), M7 v01 to v05

Reviewer: independent visual design review, 30 November 2026. Source: grade sheets in out/explainer/Explainer-<key>/grade/ (16 frames each) plus 2x crops of the matching stills. Frame numbers are the grade sheet positions (1 to 16). Stills are single moments; where an issue might be mid-animation it is said so. Physics on screen (directions, signs, worked numbers) was checked by hand for every frame where it is legible.

Severity: blocker (teaches a wrong idea or unusable), fix (visible defect a student will notice), polish (minor).

---

## phys-y12-m6-v01 (charges between plates)
Verdict: minor

- Frame 14, feedback-2: the "oil drop" label (y 364) sits directly on the downward mg arrow (drawn from y 334 to 394), so the arrow and the word cross each other; "16 mm" also sits across a field line. The |q|E and mg arrows are short and, inside the 0.9-scaled picture, hard to read at a glance. Severity: fix. Suggested fix: in src/explainer/lessons/phys-y12-m6-v01/s3.tsx line 41, move the label to the side of the drop (for example x 400, y 300, anchor start) or fade it out when `arrows` > 0; consider moving the 16 mm bracket (line 42) clear of the last field line. Confidence: high (seen in crop).
- All worked numbers checked (E = 6.0 x 10^3 V/m, a = 5.7 x 10^11, V = 7.8 x 10^3 V, top plate +): correct.

## phys-y12-m6-v02 (paths between plates)
Verdict: needs fix

- Frame 9, factors (still sheet-07901): the readout panel shows "t (if it stayed) 5.0 ns, y 4.89 mm, room 10 mm, result exits" while the diagram already shows the slow electron striking the top plate (sparkle at the plate). With t = 5.0 ns the deflection would be about 44 mm, so the panel pairs the new time with the old y and the old verdict. The rows switch at three separate cues (`third`, `three`, `hits`), so for that window the screen contradicts itself. Severity: fix (physics shown inconsistently, likely only for a few seconds). Suggested fix: src/explainer/lessons/phys-y12-m6-v02/s2.tsx lines 206 to 209, switch t, y and result on the same cue (or hold the strike animation until `hits`). Confidence: medium-high; the lag is visible in the still and confirmed by the staggered cues in source.
- Frame 9: the caption "dashed: the first electron, 3.0 x 10^7 m s^-1" sits on the bottom plate's minus signs (one "-" shows through at its end). Severity: polish. Move the caption down about 30 px (same scene in s2.tsx).
- Frame 3, differences: the hand-drawn violet ring cuts through the digits of "3.5 x 10^15" (it is centred on "m s^-2 >> g"). Severity: polish. src/explainer/lessons/phys-y12-m6-v02/s1.tsx line 157: shift the circle mark cx from 1300 to about 1250 and widen rx to about 250 so it encloses the whole value, or ring only ">> g".

## phys-y12-m6-v03 (work and energy in fields)
Verdict: clean

- All numbers checked (4.19 x 10^7 m/s at 5000 V, 3.76 x 10^6 at 40 V, 2656 eV and 3.06 x 10^7, 3.20 x 10^-16 J and 2.65 x 10^7, v_alpha/v_p = 0.71). Field and force directions correct (frame 10: E from 0 V to -60 V, force on electron back).

## phys-y12-m6-v04 (magnetic force on a charge)
Verdict: minor

- Frame 2, when-force: the "F" label of the moving charge sits on the edge of the N pole piece and the orange hand ring overlaps the top pole, so the force label is partly lost against the magnet. Severity: polish. Move the F label below/left of the arrow tip (src/explainer/lessons/phys-y12-m6-v04/s1.tsx, when-force scene). Confidence: high.
- Directions checked: palm rule frame 5 (+ charge right, B in, F up), electron frame 7 (F down), handoff frame 14 (F up): correct. F = 2.4 x 10^-14 N and 1.6 x 10^-14 N correct.

## phys-y12-m6-v05 (charges in magnetic circles)
Verdict: clean

- Circulation senses checked: proton anticlockwise with force toward centre (frame 3), electron clockwise (frame 6), attempt-2 proton (frames 13 to 14). r = 2.06 m, T = 3.28 us, electron T = 1.79 ns, r = 0.25 m and T = 2.62 x 10^-7 s: correct.
- Frame 6: "1 mm" scale label sits on the dashed panel border. Severity: polish.
- Frame 3: the large moving proton overlaps the bottom ghost proton and its arrows (possibly mid-animation). Severity: polish, low confidence.

## phys-y12-m6-v06 (crossed fields)
Verdict: clean

- Electron force directions (F_E up, F_B down), v = E/B = 2.0 x 10^5, slow electron deflects up, 6.0 x 10^5 m/s, and 2v ion (F_B = 2qE up) all correct.

## phys-y12-m6-v07 (motor effect)
Verdict: clean

- Directions checked: frame 3 (I right, B in, F up), frame 6 (F into screen for wire at 30 deg), frame 8 (electron left, F up), frame 14 (I into page, B right, F down), frame 9 loudspeaker section (radial B, both coil sides pushed the same way). Numbers 0.060 N, 0.030 N, 0.15 N, 0.075 N correct.
- Frame 9: "ring magnet" label sits on the bottom crossbar of the painted cabinet. Severity: polish.

## phys-y12-m6-v08 (forces between parallel wires)
Verdict: clean

- Compass needles (frame 2) follow an anticlockwise field for current out of the screen: correct. Attraction/repulsion arrows, 4.0 x 10^-4 N/m, 2 x 10^-7 N/m definition, 1.96 x 10^-3 N/m from the balance, and the x2 answer are correct. Frame 10 balance reads up for opposite currents (repulsion pushes the lower rod down): consistent.

## phys-y12-m6-v09 (magnetic flux)
Verdict: clean

- Cos graph (1 at 0 deg, 0 at 90 deg, -1 at 180 deg), 0.020 Wb, 1.5 x 10^-3 Wb, 0.012 and 0.0060 Wb, 1.0 x 10^-3 Wb (theta = 90 - 30) all correct; normal and plane angles labelled consistently.

## phys-y12-m6-v10 (Faraday's law)
Verdict: clean

- NPhi-t graph and emf graph agree (rise 0.060 Wb in 0.020 s gives -3.0 V; fall 0.080 Wb in 0.010 s gives +8.0 V). Rod-on-rails 0.20 V and 0.25 V, 2.0 V, 0.30 V correct.
- Frame 13, attempt-2: "Pause here to answ" is cut short. The countdown reads 10, so this is almost certainly the handwriting write-on mid-reveal. No action; confirm at playback speed.

## phys-y12-m6-v11 (Lenz's law)
Verdict: clean

- Pole and current senses checked: approaching N gives coil N facing it, induced B toward the viewer, anticlockwise seen from the magnet (frame 6); going away gives clockwise and attraction (frame 7). Dropped magnet N first (frame 8). Correct.

## phys-y12-m6-v12 (mutual induction)
Verdict: minor

- Frames 8 and 10 (ac-mutual, steady-vs-changing): the rotated y-axis labels of the series graphs are single symbols. Rotated 90 degrees, "I" reads as a dash and "epsilon" reads as "omega", which is itself a physics symbol (angular frequency). Severity: fix (misleading symbol on a physics graph). Suggested fix: in the shared src/explainer/sims/series-views.tsx line 162, do not rotate labels of three characters or fewer (draw them upright beside the axis); this fixes every SeriesGraph use. Uses in this lesson: src/explainer/lessons/phys-y12-m6-v12/s1.tsx lines 209 and 211, s2.tsx lines 128, 129, 191, 226 to 229. Confidence: high.
- Frame 10, steady-vs-changing: the two hand-drawn rings strike through the panel titles "steady current: no emf" and "changing current: induced emf", and their ends cross the top graphs. Severity: polish. Enlarge the ring ry or lower its cy so the titles sit inside it (s2.tsx, scene around lines 221 to 236).
- Frame 8: the box "biggest emf at the current's peak" is the misconception and is not yet struck through in this still; source confirms it is a CrossedChip struck at the `fastest` cue (s2.tsx line 147). No action.
- Average emf 1.00 V (500 turns, 4.0 x 10^-5 Wb in 0.020 s) and 5.0 V (250 turns) correct.

## phys-y12-m6-v13 (ideal transformers)
Verdict: clean

- Turns ratio and power numbers checked (40 V, 0.25 A, 1.0 A; 0.50 A and 1.0 A; 11.5 V and 10 A; 360 V). Flux arrows circulate consistently round the core. The stacked "dPhi/dt" per-turn labels (frame 3) are dense but readable and intentional.
- Frame 9, worked: the hand ring round "Find V_s, I_s and the power delivered" runs off the left edge of the frame (starts at about x 20). Severity: polish.

## phys-y12-m6-v14 (real transformers)
Verdict: clean

- 90 percent efficiency (104/115), copper losses 5.0 W and 1.0 W, 460 W in and 437 W out all correct. Eddy current, lamination and leakage visuals carry the mechanism.
- Frame 1, hook: the "lamp" label sits on the lamp's lower lead wire. Severity: polish.

## phys-y12-m6-v15 (power transmission)
Verdict: clean

- 2000 A and 8.0 MW at 250 kV, 2.0 MW at 500 kV (quarter), 1000 A at 132 kV correct; the inverse-square curve matches.

## phys-y12-m6-v16 (the DC motor)
Verdict: minor

- Torque directions (end-on: out-of-screen side pushed up), face-on dead point (forces in the coil plane), 3.6 x 10^-2 N m, the torque-reversal graph without a split ring and the six-segment overlap are correct.
- Frame 1, hook: the field magnets are plain coded grey slabs and the coil is a thin orange line, while frame 2 uses the painted motor plate. Reads as a schematic, acceptable, but it is the weakest picture in the lesson. Severity: polish (no change required; if touched, reuse the painted motor plate's magnets).

## phys-y12-m6-v17 (back emf)
Verdict: minor

- Frame 2, back-emf (s1 scene): when the flux reverses, the "Phi (reversed)" label grows to about 68 px and collides with the "Phi changing" hand tag (its "changing" overlaps the closing bracket), and the dashed spin arc and its arrowhead run straight through the word "reversed". Severity: fix. src/explainer/lessons/phys-y12-m6-v17/s1.tsx line 90 (label at C2.cy - 250, size 44 + 24|cos|) and line 100 (HandTag at C2.cx + 160, same y). Suggested fix: raise the label to about C2.cy - 320 so it clears the spin arc, cap the size growth, and move the hand tag below it or to x C2.cx + 300. Confidence: high (crop).
- Frame 6, start-current: the panel shows the full-speed state ("e_back = 10 V, I = 1.0 A" and the 10 V / 2 V bar) at the same time as the start-up working "I = (12 - 0)/2.0 = 6.0 A". Two states on screen at once; probably a deliberate contrast, but the full-speed values are not labelled "full speed". Severity: polish. Add "at full speed" to the readout label in the same scene.
- All numbers checked: 6.0 A, 3.5 A, 1.0 A with 2 W heat and 10 W converted, 7.8 V and 6.0 A. Correct.

## phys-y12-m6-v17a (motor investigation)
Verdict: clean

- Current-balance table (F = dm g: 0.0025 to 0.0125 N), gradient 0.0025 N/A and B = 0.050 T, 0.0048 N, 2.5 ohm, and the force pair (wire up, magnet down for current out of the page between N and S) all correct. Painted bench apparatus used throughout.

## phys-y12-m6-v18 (generators)
Verdict: minor

- Frame 6, slip-rings: the definition chip (s1.tsx line 247, y 170) is laid over the top of the magnet block and coil, with the coil edge and field lines running behind it; "one ring for each end" (line 248) sits across the N block's lower edge and the brush lead; the hand tag "always the same end" (line 249, x 400, y 820) is crossed by the black lead wire. Severity: fix (text over drawings in the scene that explains the slip ring). Suggested fix: src/explainer/lessons/phys-y12-m6-v18/s1.tsx lines 247 to 249: move the chip above the magnet (or shorten it to two lines at the right of the oscilloscope), drop the ring label 40 px lower and to the right of the brushes, and move the hand tag to x about 620 clear of the leads. Confidence: high (crop).
- cos 134 deg = -0.70, emf maximum when flux is zero, speed x1.5 gives peak and frequency x1.5, AC/DC output shapes: correct.
- Coded grey magnet slabs and line coil (frames 1, 5, 6, 9) as in v16. Acceptable schematic. No action.

## phys-y12-m6-v19 (induction motors)
Verdict: clean

- Pole field directions (down under N, up under S), induced bar currents and both forces pushing the bars the way the poles slide (frame 5): correct. n_s = 120f/p = 1500 rev/min. Sailboat analogy has no figures.

## phys-y12-m6-v20 (magnetic braking)
Verdict: minor

- Frame 8, worked: the "copper fin" label (s2.tsx line 138) is orange on the grey metal magnet base, low contrast and partly lost; the graph title "speed against time (illustrative)" (s2.tsx line 153, x 1290, y 620) collides with the graph's own "v" axis label. Severity: polish. Move the fin label onto the paper below the base (y + 60) and move the graph title up about 30 px or right of the axis label.
- Lenz direction (magnet in tube repelled from below), braking-force graph, solid versus slotted tube, and the coaster plate (no figures) fine.

## phys-y12-m7-v01 (Maxwell and light)
Verdict: clean

- c = 1/sqrt(mu0 eps0) = 3.00 x 10^8 m/s (1.113 x 10^-17, 3.336 x 10^-9) correct; lambda = 300 m at 1.0 MHz; spectrum order correct. The E and B waves in the model wave (frame 4) are perpendicular and in phase once the oblique depth offset is allowed for. Painted mast, spark-gap transmitter and loop receiver used.

## phys-y12-m7-v02 (speed of light)
Verdict: clean

- Romer 3.0 x 10^11 m / 1000 s, Fizeau t = 1/(2Nf) = 5.51 x 10^-5 s and 3.13 x 10^8 m/s, time-of-flight 30.0 m / 101 ns, Moon distance 3.84 x 10^8 m, attempt answer 3.00 x 10^8 m/s all correct.

## phys-y12-m7-v03 (spectra)
Verdict: clean

- Hydrogen lines 410, 434, 486, 656 nm and the 6 to 2 drop; grating fan sends red furthest (correct); sodium absorption at 589 nm; helium identified from 447, 502, 588, 668, 707 nm. Frames 3 and 4 show an empty white box and an empty black strip, which look like mid-animation states. No action.

## phys-y12-m7-v04 (stellar spectra)
Verdict: minor

- Frame 5, worked radial velocity: the label "rest (grey dashed) and observed (rose)" is cut off at "(ros" by the where / how wide / how strong ledger card, which sits on top of it. Severity: fix (cut-off text). src/explainer/lessons/phys-y12-m7-v04/s1.tsx line 280 (Lbl at Z5.x, Z5.y - 56): shorten to "rest (dashed), observed (rose)" or move it below the strip (Z5.y + 90), clear of the card. Confidence: high (crop).
- Same frame: the observed calcium line is drawn as a rose stripe that is lighter than the violet strip, so it reads as a bright emission line rather than a dark absorption line. Severity: polish. Draw the observed line dark (near black) with a rose outline or rose tick above it.
- 6.9 x 10^5 m/s away, 0.11 nm half-width at 50 km/s, line-profile shapes (spin: rounded; collisions: narrow core, long wings) correct.

## phys-y12-m7-v05 (diffraction)
Verdict: minor

- Frame 5, doorway: the hand ring round the answer (s1.tsx line 220, circle at cx 1300, cy 383, rx 140) cuts through "2 x 10^6 wavelengths" instead of enclosing it. Severity: polish. Widen rx to about 220 and centre on the whole answer box, or ring only "2 x 10^6".
- Physics checked: 1 m / 500 nm = 2 x 10^6 wavelengths, single-slit profile, Newton faster / Huygens slower in water with Foucault 1850, Poisson spot, narrower slit gives wider band. Correct.

---

## Ranked top fixes across all 26 lessons

1. phys-y12-m6-v12, frames 8 and 10 (and any other SeriesGraph use): rotated single-symbol y-axis labels; "epsilon" reads as "omega" and "I" as a dash. Fix once in src/explainer/sims/series-views.tsx line 162 (keep short labels upright). Severity: fix (misleading physics symbol), shared component so it may affect other courses.
2. phys-y12-m6-v02, frame 9 (factors): readout shows t = 5.0 ns with the old y = 4.89 mm and "exits" while the diagram already shows the electron hitting the plate. Switch all rows on one cue: src/explainer/lessons/phys-y12-m6-v02/s2.tsx lines 206 to 209. Severity: fix (on-screen physics contradicts itself).
3. phys-y12-m6-v18, frame 6 (slip rings): definition chip laid over the magnet and coil; ring label and hand tag sit on the magnet edge and lead wires. src/explainer/lessons/phys-y12-m6-v18/s1.tsx lines 247 to 249. Severity: fix.
4. phys-y12-m6-v17, frame 2 (back emf): "Phi (reversed)" label collides with the "Phi changing" tag and the spin arc runs through it. src/explainer/lessons/phys-y12-m6-v17/s1.tsx lines 90 and 100. Severity: fix.
5. phys-y12-m7-v04, frame 5: "rest (grey dashed) and observed (rose)" cut off under the ledger card. src/explainer/lessons/phys-y12-m7-v04/s1.tsx line 280. Severity: fix. Also draw the observed absorption line dark (polish).
6. phys-y12-m6-v01, frame 14 (feedback 2): "oil drop" label on top of the mg arrow. src/explainer/lessons/phys-y12-m6-v01/s3.tsx line 41. Severity: fix.
7. phys-y12-m6-v12, frame 10: hand rings strike through both panel titles. s2.tsx around lines 221 to 236. Severity: polish.
8. phys-y12-m6-v02, frame 3: violet ring cuts through "3.5 x 10^15". s1.tsx line 157. Severity: polish.
9. phys-y12-m6-v20, frame 8: low-contrast "copper fin" label on metal; graph title collides with "v" axis label. s2.tsx lines 138 and 153. Severity: polish.
10. phys-y12-m7-v05, frame 5: ring cuts through the answer. s1.tsx line 220. Severity: polish.

Other polish items (label touching a wire or border, no action required unless the scene is reopened): v02 frame 9 caption on the minus signs; v04 frame 2 F label on the pole piece; v05 frame 6 "1 mm" on the panel border; v07 frame 9 "ring magnet" on the cabinet; v13 frame 9 ring off the frame edge; v14 frame 1 "lamp" on the lead; v16 and v18 coded magnet slabs; v17 frame 6 full-speed readout not labelled.

Counts: 26 lessons reviewed. Verdicts: needs fix 1 (m6-v02), minor 9 (m6-v01, v04, v12, v16, v17, v18, v20, m7-v04, m7-v05), clean 16. Findings by severity: blocker 0, fix 6, polish 14. No wrong vector, field or force directions and no wrong worked numbers found; no human figures; no stretched or mis-subject plates seen.
