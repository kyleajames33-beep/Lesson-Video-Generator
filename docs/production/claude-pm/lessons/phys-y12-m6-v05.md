# Year 12 Physics M6 V05: Charged particles in circles. Why does a perpendicular magnetic field bend a path without increasing speed? (design)

Status: Revision 3 (13 Nov 2026): visual-standard top-up (stage list, question-card pictures, givens strips, five-line notes, simulation engines named, root rules R1 to R4), visuals only. Narration unchanged. Needs a Codex error check before plates and voicing. Previously Revision 2 (7 Nov 2026): brief 189 findings resolved and visual upgrade to maths-visual-standard.md.

Narration 5,598 characters, 17 scenes, about 514 s, counted by script with the build parser rules (see "Narration length estimate").

Scope: Year 12 Physics (Physics Stage 6, 2017 syllabus), Module 6 (Electromagnetism), inquiry question "What happens to stationary and moving charged particles when they interact with an electric or magnetic field?". Templates as `phys-y12-m6-v01.md`; circular-motion language from `phys-y12-m5-v11.md` (recalled, not re-taught). No pre-design pack exists; the pack work is done here. Site lesson read in full (6 Nov, read-only): `C:/Users/kygs/teaching-app-fix/subjects/physics/year12/module6/lesson05.sa.html`, SHA256 `24ff45b4d5154abeb62d80f46730dc81d9d67999c3e006527203146c029f4c0f` (stale: hashed against the old C:/Users/kygs/hscscience copy; not re-hashed against teaching-app-fix, 24 Nov 2026) (recomputed 6 Nov; matches the route). Sections used: `derive-orbit-equations`, `investigate-period`, `compare-particle-orbits`. The zero-work argument is taken from lesson 4's card 1 (`lesson04.sa.html`, read in full for v04, SHA256 `51b78f880d43bb99c4e8c1b34f406db6b3cdd9d9901df24238974584f5e9a2d7`). Route entry: `phys-y12-m6-v05`. Route start: "Start from the physical case in the learner question; recall only the earlier result needed for it." Route stop: "Combine magnetic force and centripetal acceleration; calculate radius and period, explain zero work. Stop before combined-field instruments." Next: "phys-y12-m6-v06: How can crossed fields select one particle speed?"

Owner rules applied: as v01 (2017 syllabus quoted exactly; no people, hands, faces or body outlines; the Earth, satellite and steel ball are existing painted plates; field grids, orbits and vectors are coded; every number recalculated in Python with HSC data sheet constants; "Pause here to answer." with a 10 s countdown; brief feedback; Australian spelling; no em dashes). Recalled, not re-taught: v04 (F = qvB sin θ, direction, always perpendicular to v); m5-v11 (uniform circular motion: constant speed, inward acceleration v²/r, net inward force mv²/r, period T = 2πr/v); m5-v17 and v18 (satellite orbits, v = √(GM/r)); v02 and v03 (the electric force did work and changed the speed); Year 11 work W = Fd cos θ.

Syllabus content (Physics Stage 6 (2017), Module 6; ledger ids `P6-IQ1-03` and `P6-IQ1-04`), quoted from the route JSON `syllabusActions`:

- `P6-IQ1-03`: "analyse the interaction between charged particles and uniform magnetic fields, including: (ACSPH083)" "acceleration, perpendicular to the field, of charged particles", "the force on the charge F=qv_(⊥)B=qvBsinθ"
- `P6-IQ1-04`: "compare the interaction of charged particles moving in magnetic fields to:" "the interaction of charged particles with electric fields", "other examples of uniform circular motion (ACSPH108)"

This video covers the perpendicular acceleration and both comparisons in outline; v06 develops the comparison with electric fields.

Source: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/physics-stage-6-syllabus-2017.docx (page 56)

**Boundary:** starts on v04's final frame (a proton moving right in a cross grid with an upward force and a dashed "?" path). Teaches: zero work, because F ⊥ v at every instant, so constant kinetic energy and speed; constant speed gives a constant-size force, always perpendicular, so uniform circular motion with the magnetic force as the centripetal force; r = mv/(qB) derived and read; the site worked example (electron and proton at 4.0 × 10⁶ m s⁻¹ in 0.020 T: 1.14 mm and 2.09 m, opposite senses); T = 2πm/(qB), independent of speed; comparison with a ball on a string and a satellite (what supplies the force; what adjusts); comparison with the parabola in an electric field. Stops before combined fields (v06), cyclotron design, helices and relativistic speeds.

## Decisions

- **Learner question (route wording kept).** "Why does a perpendicular magnetic field bend a path without increasing speed?" The answer, built in order: the force is always perpendicular to the velocity, so it does no work and the speed cannot change (2); a constant-size force that stays perpendicular turns the path at a steady rate, so the path is a circle (3); the magnetic force is the centripetal force, so qvB = mv²/r and r = mv/(qB) (4); the lap time 2πm/(qB) does not depend on speed (6).
- **Hook (site hook and Think First).** Opens on v04's "?" path; two predictions: what happens to the speed (spiral in, speed up, circle) and whether an electron at the same speed curves more or less tightly. The second is answered in scenes 5 and 10.
- **Zero work first (route stop "explain zero work").** W = Fd cos 90° = 0 at every instant; ΔK = 0. Contrasted with the electric force in v02 and v03, which did work. The "speed readout stays fixed" visual runs throughout scenes 2 to 6.
- **Why a circle (site card 1).** Constant speed → constant |F| = qvB; always perpendicular → the same turning everywhere → circle; "there is no extra force and nothing at the centre" (site "Compare 5 marks": "no object at the centre").
- **Radius and period derived (route stop; route entry "Derive each newly introduced equation").** qvB = mv²/r → r = mv/(qB); T = 2πr/v → T = 2πm/(qB). The site flags period derivations as beyond the core; the route asks for the period, so it stays, in one scene (open decision 2).
- **Worked example (site card 3, exact numbers).** Electron r = 1.14 mm, proton r = 2.09 m (ratio 1837); periods 1.79 ns and 3.28 μs. Opposite senses of rotation (electron clockwise? see author note b for the sense in the drawn field).
- **Cyclotron.** Named in one clause as the use of the speed-independent period, with the necessary condition "well below the speed of light" kept in learner copy, because without it the claim is wrong.
- **Comparison with other circular motion (`P6-IQ1-04`, ACSPH108; site card 4 and "Compare 5 marks").** Three systems, one rule (real force = mv²/r): ball on a string (tension adjusts; the string fixes r), satellite (gravity; faster orbit is smaller, r = GM/v²), charge in B (force set by v; faster takes a bigger circle). Plates: steel ball (m5-v11), Earth and satellite (m5-v17).
- **Comparison with an electric field (`P6-IQ1-04`).** One scene: parabola and changing speed against circle and constant speed. v06 develops the force-by-force comparison.
- **Out of scope by design (site "oblique entry" box).** Helical motion is not narrated (author note c).
- **Memory aid.** "A magnetic force steers; it never speeds." Plus "r = mv/qB: momentum on top, charge and field underneath." See "Memory aid check".
- **Attempts.** A1 (original): proton, 3.0 × 10⁶ m s⁻¹, 0.25 T: r = 0.125 m, T = 2.62 × 10⁻⁷ s; crossed "electron mass: 6.8 × 10⁻⁵ m". A2 (original, after site Activity 2): the proton's speed doubles: r doubles, T unchanged; crossed "T halves".
- **Colour key (v01).** Velocity teal; magnetic force amber (here also the centripetal force: one arrow, labelled "F_B = qvB (centripetal)"); radius navy; slate crosses; speed readout ink.
- **Colour roles (Revision 2, fixed for the whole video).** As the colour key, plus: acceleration violet (scene 6); kinetic energy bars orange; period T and lap timers ink; mass and charge givens navy; framed answers in a dark-ink frame; crossed slips and slip tags red; hand-font tags in the colour of the quantity they mark.
- **Type sizes (Revision 2, 1080p).** Current working line at least 44 px (scene 5, 6 and feedback rows 52 px; framed "r = mv/(qB)" and "T = 2πm/(qB)" 60 px); live readouts (speed, work counter, r, T and lap timers in scenes 2, 4 and 7) about 52 px; panel captions and scale bars 30 to 36 px; hand-font tags at least 30 px; question text 36 px, 30 px on the answer-side strip; nothing a student must read below 26 px. All text above the bottom 12% of the frame.
- **Anchor (Revision 2).** Scene 1 keeps v04's cross grid (the opening frame) and adds the painted horseshoe magnet (`y12p-horseshoe-magnet-v1.png`) as an inset with a tag "looking down through the gap: B into the page", so the crosses stay tied to a real magnet from v04. The steel ball, Earth and satellite plates carry scene 8.
- **Simulation (Revision 2).** Core live control in scene 7: on the orbit stage a proton in 0.020 T with a speed slider and a field slider; live r, T and lap-timer readouts update every frame (Python: 2.0 × 10⁶ m s⁻¹: r = 1.04 m; 4.0 × 10⁶: 2.09 m; 8.0 × 10⁶: 4.18 m, T = 3.28 μs at every speed; B doubled to 0.040 T at 4.0 × 10⁶: r = 1.04 m, T = 1.64 μs). Scene 4 previews the same sliders with only the r readout.
- **Shared launch point (Revision 2, brief 189).** Two circles of different radii cannot be concentric and share a start point. Where two particles start together (scenes 7 and 15), both leave one launch point moving the same way; their centres lie on the same line through that point at r and 2r, so the circles touch at the launch point (internally tangent), and both return to it at the same instant. No learner-visible picture shows concentric orbits sharing a start.
- **Stage changes (Revision 2).** Scene 2's orbit stage and scene 3's pull share one set-up for about 67 s; scene 4 cuts to a full-width algebra column with the orbit at the left; other set-ups run under about 60 s.
- **Site sources used:** lesson 5 hook and Think First (shape; doubling B; doubling speed), learning intentions, vocabulary (radius of curvature, period, centripetal force, charge-to-mass ratio), card 1 (derivation, period, figure description), card 2 (period independence, cyclotron principle, HSC Tip), card 3 (worked example), card 4 (comparison table with a satellite), the Activity 2 question (A2), short-answer Q1 (method for A1), "Analyse 6 marks" (scene 4's reading of r), "Compare 5 marks" (string versus magnetic force, scene 7); lesson 4 card 1 (zero work, scene 2) and misconception 1 (accelerators). Not used: the interactive; cyclotron frequency as a separate formula (named on screen as f = 1/T only); the oblique-entry helix.
- **Site notes (for root to log if accepted):** none. Checked and correct (site constants): worked example r_e = 1.14 mm, r_p = 2.09 m, T_e = 1.79 × 10⁻⁹ s, T_p = 3.28 × 10⁻⁶ s; MC "2.0 × 10⁶ m s⁻¹ in 0.010 T: 1.1 mm"; short-answer Q1 r = 0.174 m, T = 2.19 × 10⁻⁶ s; the satellite comparison r = GM/v². The site's "Beyond the syllabus" note on period derivations is a scope call for root (open decision 2).
- **Cause chain taught, in order:** (1) F ⊥ v at every instant, so the field does no work (2); (2) no work, so K and the speed are constant (2); (3) constant speed, so |F| = qvB is constant (3); (4) a constant-size force always perpendicular to v turns the path at a steady rate: a circle, with F towards the centre (3); (5) qvB = mv²/r gives r = mv/(qB) (4); (6) same v and q: r ∝ m, and the sense of turning follows the sign of q (5); (7) a = qvB/m points to the centre, perpendicular to v and B: velocity changes, speed does not (6); (8) T = 2πr/v = 2πm/(qB): a faster particle's bigger circle takes the same time (7); (9) in each circular system a real force supplies mv²/r; what adjusts differs (8); (10) a uniform E gives a fixed-direction force and a parabola with changing speed; B gives a turning force and a circle at constant speed (9).
- **Entry knowledge:** v04; m5-v11 (centripetal force), m5-v17/v18 (orbits); v02, v03.
- **Learner-visible vocabulary:** centripetal force (the net force towards the centre needed for circular motion, recalled, 3); period (time for one lap, recalled, 6); radius of curvature (6, screen); cyclotron (named, 6).
- **Legacy logic ported:** none. The coded `MagneticOrbit` visual (`m6-magnetic-orbit`, `orbitRadius()` in `module6/model.ts`; limits "positive charge; perpendicular entry; non-relativistic; no helix") is the starting point for the orbit stage, extended to negative charges and to two scales.
- **New explainer motion:** **orbit stage** (kit gap 5: a charge moving on its exact circle in a cross or dot grid at a set speed; tangent v and inward F arrows at chosen moments with right-angle marks; a fixed speed readout and a K bar that never changes; a "work = 0" counter; lap timer; two orbits at different speeds launched from one shared point with separate centres (internally tangent circles, Revision 2) and synchronised lap timers; speed and field sliders with live r and T readouts; side-by-side panels at different scales with scale bars); **three-system comparison board** (ball on a string top view from m5-v11, satellite and Earth from m5-v17, charge in B, each with its force arrow and a "faster →" result); `AlignedAlgebra`; `NumberTicker`; `Countdown`; `QuestionCard`; `Chip` with `cross`; `KeyNotes`; `CameraStage`.
- **No human figures.** The ball on a string is whirled round a fixed coded peg (m5-v11 top view), not by a person.
- **Author notes (not learner copy):**
  (a) Work: P = F · v = 0 at every instant, so K is constant exactly (not just on average).
  (b) Senses of rotation in the drawn field (B into the page, viewer looking at the page): a positive charge moving right is pushed up, so it circulates anticlockwise; an electron circulates clockwise. Checked with F = q(v × B).
  (c) Oblique entry: v∥ unchanged, so a helix with r = mv⊥/(qB); not narrated (site's model box).
  (d) Cyclotron: f = qB/(2πm) is constant only while v ≪ c; the relativistic loss of synchronism is not narrated beyond the condition.
  (e) Pronunciations: "m v over q B"; "two pi m over q B"; "nanoseconds", "microseconds".

- **Open decisions for root:**
  - **1. Opening join (root).** v04's final frame shows a proton with a dashed "?" path; scene 1 completes it into a circle only after the predictions.
  - **2. Period (root).** The site marks period derivations and cyclotron frequency as beyond the core; the route asks for "radius and period". Scene 7 keeps T = 2πm/(qB) (about 40 s). Confirm, or cut to radius only and add a line to scene 4.
  - **3. Comparison board (learning review).** Scene 8 compares three systems in about 30 s. Confirm the load is right for a student meeting it for the first time.

Main question: *A proton moves through a magnetic field, pushed sideways at every instant. The push never stops, so why doesn't it speed up, what path does it follow, and how big is the loop?*
Entry knowledge: v04; m5-v11; v02, v03.
Stops after: zero work and constant speed; the circle; r = mv/(qB); T = 2πm/(qB); comparisons with other circular motion and with an electric field. No combined fields.
Handoff: v06, how crossed fields can select one particle speed.

## Visual upgrade (Revision 3)

The Revision 2 visual upgrade is already written into each scene's Visual line (anchor, simulation, colour roles, hand tags, framed answers). This section tops the design up to the checklist used for Year 11 Physics, Biology and Chemistry, and applies root rules R1 to R4 (`../checks/root-acceptance-y11-upgrade-12-nov.md`). Where a scene has an "Upgrade (Revision 3)" paragraph, it adds to the Visual and wins wherever the two differ. No narration line changed.

- **Board stages.** (A) last time's frame on the cross grid with the painted magnet as an inset, scene 1 (about 24 s); (B) the orbit stage: no work, then the pull back to the whole circle, scenes 2 and 3 (about 67 s; the camera pulls back at about 38 s); (C) the full-width algebra column, scene 4 (about 27 s); (D) the calculation layout, scene 5 (about 48 s); (E) the electron's orbit panel, scene 6 (about 33 s); (F) the live orbit stage with its two sliders and lap timer, scene 7 (about 37 s); (G) the three-system comparison board, scene 8 (about 35 s); (H) the two panels: plates against the magnetic field, scene 9 (about 21 s); (I) the opening frame again with the predictions, scene 10 (about 21 s); (J) the memory card, scene 11 (about 10 s); question and feedback cards; the handoff; the notes board. No set-up runs past about 67 s, so no cut was needed.
- **Simulation engines (`src/explainer/sims/`).** Every circle runs on the field motion engine (`field-motion.ts`, a `magnetic` field, drawn with `FieldMotionView`: field crosses, trail, velocity and acceleration arrows) on one `useMotionTime` clock slowed to a watchable rate. The speed readout stays fixed because the run's speed does. In scene 7 each setting of the speed and field sliders is its own run; "r" and "T" are read from the run, so the lap timer shows the same period at every speed. Scene 8's other two systems are runs too (the ball on a string as a `custom` inward pull, the satellite as a `central` field), and scene 9 sets last time's `uniform` path beside the `magnetic` circle.
- **Answer frames and mistakes (root rule R1).** Every answer sits in a dark-ink frame with an ink tick. Every mistake takes a slate scribble and a slate hand tag; "not possible" takes a slate cross. This overrides any red crossing, strike, chip or tag in the Visual lines and in "Colour roles". Red and green keep only their subject meanings.
- **Solid ink (root rule R2).** The opening frame and the final frame are drawn solid in full ink wherever a line calls part of them "faint", "ghost", "pale", "dim" or "grey", so both sides of each join match. Text a student must read is never faint: an earlier row that "dims" stays solid at a smaller size, and an earlier path that "stays faint" is a thin solid line in its role colour.
- **No coded drawings of real objects.** Apparatus and real objects are painted plates (the `y12p-` set or existing plates), scaled uniformly and never stretched. Exam-style outlines (ground, walls, cliffs, bench edges), vectors, field lines, graphs and circuit symbols stay coded, as root decision 3 for this course records.
- **No video numbers on screen.** Where a Visual line tags something with a video code, the on-screen words say "last time", "an earlier video" or "next time". Video codes in this document are notes for the builder.
- **Question cards.** Each attempt card arrives whole (sentences 38 px) with a picture from its first frame. The picture is answer-free: nothing on it can be counted, measured or read off to get the answer. Method aids (ledgers, formula strips, memory cards) are hidden while a countdown runs; every supplied value and condition stays on the card. Each feedback scene keeps a navy givens strip from its first frame.
- **Notes scene.** Five one-line bullets (95 characters or fewer, 34 px, role colours), the framed memory card beside them, and a notes scene of 45 s in all.

## Script and shots

Cue words in **bold** trigger the visual change. Screen symbols in italic: *F*, *q*, *v*, *B*, *m*, *r*, *T*. Paper background and handwritten headline face as the explainer house style.

### 1. hook (a push that never speeds it up)
> Here's our proton, moving to the right through a field into the page, and pushed upwards. As it turns, the force turns with it, always at right angles to the motion. So, does it speed up, spiral inwards, or go round in a **circle**? And would an electron at the same speed curve more tightly, or less? Make your **predictions**.

Visual: opens on v04's final frame (see "Opening frame"). The proton moves a short way along the dashed path; v and F turn together with the right-angle mark. On "circle" three ghost chips appear on the dashed "?": "speeds up", "spirals in", "circle". On "predictions" an electron ghost appears at the start point with "tighter or wider?", and the 3 s `Countdown` runs. Anchor (Revision 2): from the first sentence an inset at the top left (about 300 px wide) shows the painted horseshoe magnet from v04 (`y12p-horseshoe-magnet-v1.png`, uniform scale) with a pen arrow down through its gap and a slate hand tag "looking down through the gap: B into the page". Hand tags: amber "always 90°" with a pen ring round the right-angle mark; teal "v = ?" ringed.

### 2. no work, so no change in speed
> Start with the speed. Work is done only by the part of a force along the direction of motion. The magnetic force is always at right angles to the velocity, so it has no part along the motion, and it does no work, at any **instant**. No work means no change in kinetic energy, so the speed stays exactly the **same**. The field changes the direction of the velocity, never its size. That's different from the electric field between plates, which pushed partly along the motion, did work, and sped the electron **up**.

Visual: camera continue (orbit stage). Heading writes on: "Why does a perpendicular magnetic field bend a path without increasing speed?". At the proton: "W = F d cos θ" with θ = 90° between the amber F and a short teal displacement step; on "instant" the row resolves "cos 90° = 0 → W = 0", and a "work done" counter beside the stage stays at 0 as the proton moves on. On "same" a fixed speed readout "v = 4.0 × 10⁶ m s⁻¹" and an orange K bar that does not change, tag "K constant → speed constant". On "up" an inset (about 35% of the frame) of v02's plate path with its K bar growing, tag "electric field: does work". Revision 2: "W = 0" framed; ink hand tag "stuck at 0" with a pen ring round the work counter; orange hand tag "no work, same K"; a chip "the push speeds it up" fades in and is crossed in red.

### 3. why the path is a circle
> So the speed is constant, which means the force, q v B, has a constant size too. A force of constant size, always at right angles to the velocity, turns the path by the same amount every moment. That's uniform circular **motion**, which we've met before. The magnetic force points to the centre of the circle. It is the centripetal force. There's no extra force, and nothing at the **centre**.

Visual: camera pull. The proton completes its path: the dashed "?" becomes a solid circle; at four moments the teal v arrows (tangent) and amber F arrows (towards the centre, equal lengths) stay visible with right-angle marks. On "motion" the "circle" chip from scene 1 ticks and a recall tag "m5-v11: net inward force mv²/r" appears. On "centre" the centre is marked with an empty cross-hair, tag "nothing here: the field supplies the force at every point"; a chip "a string or object at the centre" fades in and is crossed in red. Revision 2: amber hand tag "same size, always inward" with a pen arc round the four equal F arrows; teal hand tag "same turn every moment".

### 4. deriving the radius
> Set the magnetic force equal to the centripetal force the circle **needs**. q v B equals m v squared over r. One v cancels, so r equals m v over q **B**. Read what it says. A faster or heavier particle swings out on a bigger circle. A stronger field, or a bigger charge, pulls it into a tighter **one**. The mass is on top because a heavier particle is harder to turn.

Visual: camera push to the right column. `AlignedAlgebra`: on "needs" "F_B = F_centripetal", then "qvB = mv²/r"; "qB = mv/r" with one v struck through; on "B" framed "r = mv/(qB)" (60 px). On "one" (Revision 2, live preview) the orbit at the left (about 40% of the frame) grows and shrinks under a speed slider and a field slider with a live navy "r" readout (52 px), while four chips write beside the formula: "v ↑ → r ↑", "m ↑ → r ↑", "B ↑ → r ↓", "q ↑ → r ↓". Hand tags: teal "one v cancels" with a pen strike through the v; navy "heavier: harder to turn".

### 5. worked example: an electron and a proton
> Try an electron and a proton, both moving at four point zero times ten to the six metres per second, in a field of zero point zero two oh tesla. For the electron, r is nine point one oh nine times ten to the minus thirty-one, times four times ten to the six, over one point six oh two times ten to the minus nineteen, times zero point zero two. That's about one point one four **millimetres**. The proton has the same size of charge, but it's about eighteen hundred times heavier, so its circle is about eighteen hundred times bigger, two point oh nine **metres**. And they turn in opposite directions, because their charges have opposite **signs**.

Visual: calculation layout. Task strip: "Electron and proton, same speed, same field: find each radius." Equation strip: "r = mv/(qB)". Givens grouped: "v = 4.0 × 10⁶ m s⁻¹", "B = 0.020 T", "|q| = 1.602 × 10⁻¹⁹ C", "m_e = 9.109 × 10⁻³¹ kg", "m_p = 1.673 × 10⁻²⁷ kg". `AlignedAlgebra`: "r_e = (9.109 × 10⁻³¹ × 4.0 × 10⁶)/(1.602 × 10⁻¹⁹ × 0.020)"; on "millimetres" "= 1.14 × 10⁻³ m" framed. On "metres" "r_p = 2.09 m (× 1837)" framed. On "signs" two orbit panels side by side (each about 420 px) at different scales with scale bars "1 mm" and "1 m": the proton circulating anticlockwise, the electron clockwise, each with its inward amber force. Revision 2: crossed classic slip under the framed answers: chip "same charge, same radius" fades in and is crossed in red, red hand tag "mass is on top"; navy hand tag "× 1837" with a pen arrow between the two radii; teal hand tags "anticlockwise" and "clockwise" on the panels.

### 6. an acceleration at right angles to the field
> Physicists call this an acceleration perpendicular to the field. The electron's speed isn't changing, but its velocity is, because its direction keeps turning. Its acceleration is the force over the mass, q v B over m, which is about one point four times ten to the sixteen metres per second **squared**. It points to the centre of the circle, at right angles to both the velocity and the field, so it changes the direction, and never the **speed**.

Visual: camera change to the electron's orbit panel (scale bar "1 mm"). A violet "a" arrow joins the amber F arrow, both pointing to the centre; `AlignedAlgebra` at the right: "a = F/m = qvB/m"; on "squared" "= (1.602 × 10⁻¹⁹ × 4.0 × 10⁶ × 0.020)/(9.109 × 10⁻³¹) = 1.4 × 10¹⁶ m s⁻²" framed, with a check row "= v²/r ✓". Revision 2: violet hand tag "turns v, not speed" with a pen ring round the arrow pair; a chip "constant speed, so a = 0" fades in and is crossed in red. On "speed" a small corner triad shows a ⊥ v and a ⊥ B (B into the page as a cross), tag "a ⊥ B and a ⊥ v: direction changes, speed doesn't".

### 7. the lap time doesn't depend on speed
> How long does one lap take? The period is the distance round, two pi r, over the speed. Put in r equals m v over q B, and the v cancels, so T equals two pi m over q **B**. That's surprising. A faster particle goes round a bigger circle, in exactly the same **time**. For the electron here, one lap takes one point seven nine nanoseconds. For the proton, three point two eight **microseconds**. This is what lets a cyclotron keep particles in step, as long as they stay well below the speed of light.

Visual (Revision 2, the core live control): camera change to the orbit stage at the left two-thirds of the frame. `AlignedAlgebra` at the right: "T = 2πr/v = 2π(mv/qB)/v"; on "B" the v's strike through, framed "T = 2πm/(qB)" (60 px). On "time" two protons start together from one launch point on the left of the stage, both moving up the page, one at v and one at 2v; their centres lie on the same horizontal line through the launch point, at r and 2r to the right, so the circles touch only at the launch point (brief 189: not concentric). Their lap timers run together and both arrive back at the launch point at the same instant (tick); ink hand tag "back together" with a pen ring round the launch point. Then the speed slider takes over the larger orbit with a readout panel (52 px): teal "v", navy "r", ink "T" (proton, 0.020 T: 2.0 × 10⁶ m s⁻¹ r = 1.04 m; 4.0 × 10⁶ r = 2.09 m; 8.0 × 10⁶ r = 4.18 m; "T = 3.28 μs" never moves, ink hand tag "T stays put"). The field slider then doubles B to 0.040 T: r = 1.04 m and T = 1.64 μs, slate hand tag "B sets T". On "microseconds" the readouts "electron: T = 1.79 × 10⁻⁹ s", "proton: T = 3.28 × 10⁻⁶ s", both framed. A chip "faster → shorter lap" fades in and is crossed in red. A grey-ink chip "cyclotron: needs v ≪ c" fades in at the end.

### 8. compared with other circular motion
> Let's compare this with other circular motion. In every case, a real force supplies m v squared over r. For a ball whirled on a string, the tension adjusts, and the string fixes the **radius**. For a satellite, gravity supplies the force, and a faster orbit is a smaller one, r equals big G M over v **squared**. For a charge in a magnetic field, the force is set by the speed, and a faster particle takes a bigger **circle**. Same rule, three different causes.

Visual: clear change to the three-system comparison board. Header row: "real force = mv²/r". Panel 1 (on "radius"): the steel ball plate (`phys-y11-steel-ball-v1.png`) on a coded string round a coded peg (top view, from m5-v11), amber "tension" arrow inwards; "faster → more tension, same r". Panel 2 (on "squared"): Earth plate (`phys-y11-earth-v1.png`) with the satellite plate (`y12p-satellite-v1.png`) on a circle, amber "gravity" arrow; "faster → smaller r (r = GM/v²)". Panel 3 (on "circle"): a "+" in a cross grid, amber "qvB"; "faster → bigger r (r = mv/qB)". Revision 2: each panel is about 560 px wide with its plate at least 300 px; hand tags in each panel: amber "string pulls", amber "gravity pulls", amber "field pushes", and ink "same rule: F = mv²/r" with a pen bracket over the header.

### 9. compared with an electric field
> And compare it with an electric field between plates. There, the force always pointed the same way, so the path was a parabola, and the field did work, so the speed changed. Here, the force keeps turning with the motion, so the path is a circle, and the speed never **changes**.

Visual: camera change to two panels: left, v02's plate path with fixed-direction amber force arrows at three strobe images and a growing K bar ("parabola; speed changes"); right, the circle with turning force arrows and a fixed K bar ("circle; speed constant"). On "changes" the two K bars pulse. Revision 2: amber hand tags "same direction" (left) and "turns with v" (right); orange hand tag "grows" on the left K bar and "fixed" on the right one, with a pen arrow between them.

### 10. back to the predictions
> So, back to the predictions. The proton doesn't speed up, and it doesn't spiral in. With no work done, it goes round a circle at a steady **speed**. And the electron at the same speed curves far more tightly, on a circle about eighteen hundred times smaller, turning the other **way**.

Visual: camera change back to scene 1's frame: on "speed" the "circle" chip ticks and "speeds up" and "spirals in" are crossed, the proton circling with its fixed speed readout. On "way" the electron ghost becomes a tiny clockwise circle at the same start point, tag "tighter (× 1/1837), opposite sense"; the "tighter" prediction chip ticks. Revision 2: red crossings through the chips "speeds up" and "spirals in"; teal hand tag "steady speed" with a pen ring round the readout.

### 11. memory aid
> To remember it: a magnetic force steers, it never **speeds**. And the radius is m v over q B, momentum on top, charge and field **underneath**.

Visual: board clears to a framed memory card: "Magnetic force steers. It never speeds." in hand lettering (60 px), beside a proton circling with its fixed speed readout; on "speeds" the readout pulses. On "underneath" the card's second line writes "r = mv/(qB)" (52 px) with "mv" bracketed "momentum" and "qB" bracketed "charge × field". Hold about 2 seconds.

### 12. attempt 1 (countdown, 10 seconds)
> Your turn. A proton travels at three point zero times ten to the six metres per second, at right angles to a uniform magnetic field of zero point two five tesla. Calculate the radius of its path, and its period. Pause here to answer.

Visual: `QuestionCard` (subject "Physics"), worded as printed: "A proton travels at 3.0 × 10⁶ m s⁻¹ perpendicular to a uniform magnetic field of strength 0.25 T. (a) Calculate the radius of the proton's circular path. (b) Calculate the period of its motion. (m_p = 1.673 × 10⁻²⁷ kg, e = 1.602 × 10⁻¹⁹ C)" Countdown ring for 10 seconds with "Pause here to answer." Nothing answer-bearing.

Upgrade (Revision 3): From the first frame the card's right side carries a panel of slate crosses tagged "B = 0.25 T, into the page" with a proton and its teal velocity arrow tagged "3.0 × 10⁶ m s⁻¹". No circle, no force arrow and no lap timer are drawn, because the radius and period are the answers. The memory card is hidden.

### 13. feedback 1 (brief)
> r equals m v over q B. Put in the proton's mass, its speed, its charge and the field, and r is zero point one two five metres, about twelve and a half **centimetres**. The period is two pi m over q B, two point six two times ten to the minus seven **seconds**. The classic slip is using the electron's mass, which gives a radius about eighteen hundred times too **small**.

Visual: card shrinks to a full-text strip at the top (30 px). Answer side (Revision 2): a navy givens strip "proton: m_p = 1.673 × 10⁻²⁷ kg, q = 1.602 × 10⁻¹⁹ C; v = 3.0 × 10⁶ m s⁻¹; B = 0.25 T" and, at the right, a picture: the proton's circle in a cross grid with a navy radius line. Rows (52 px): "r = mv/(qB) = (1.673 × 10⁻²⁷ × 3.0 × 10⁶)/(1.602 × 10⁻¹⁹ × 0.25)"; on "centimetres" "= 0.125 m" framed; on "seconds" "T = 2πm/(qB) = 2π × 1.673 × 10⁻²⁷/(1.602 × 10⁻¹⁹ × 0.25) = 2.62 × 10⁻⁷ s" framed. On "small" a chip "m_e: r = 6.8 × 10⁻⁵ m" fades in and is crossed in red, red hand tag "proton's mass". Hold about 1 second.

### 14. attempt 2 (countdown, 10 seconds)
> Last one. Now the proton's speed is doubled, in the same field. What happens to the radius of its path, and to its period? Explain. Pause here to answer.

Visual: `QuestionCard`, worded as printed: "The proton's speed is doubled while it remains in the same magnetic field, moving perpendicular to it. Describe and explain the effect on (a) the radius of its path and (b) its period. (2 marks)" Picture on the card (Revision 2): the proton's circle from attempt 1 in a cross grid, with its teal v arrow labelled "v → 2v"; no second circle. Countdown ring for 10 seconds with "Pause here to answer." Nothing answer-bearing.

### 15. feedback 2 (brief)
> The radius doubles, because r equals m v over q B is proportional to **v**. The period stays the same, because T equals two pi m over q B has no v in it. The proton goes twice as far round, twice as fast. The classic slip is halving the period, as if a faster particle must finish **sooner**.

Visual: card shrinks to a full-text strip at the top (30 px). Answer side (Revision 2): a navy givens strip "same B; v → 2v" and, at the right, the two circles from one launch point (radii 0.125 m and 0.25 m, touching at the launch point, centres on one line) with synchronised lap timers from scene 7. Rows (52 px): on "v" "r = mv/(qB) ∝ v → r doubles (0.25 m)" framed; "T = 2πm/(qB): no v → T unchanged (2.62 × 10⁻⁷ s)" framed, ink hand tag "twice as far, twice as fast". On "sooner" a chip "T halves" fades in and is crossed in red. Hold about 1 second.

### 16. next: two fields at once
> So an electric field can push a charge along its path and change its speed, while a magnetic field can only steer it. What if we use both at once, pushing in opposite directions? How can crossed fields select one particle **speed**?

Visual: clear change. Two horizontal coded plates (top "+", bottom "−") with blue field lines pointing down, and the space between them also filled with slate crosses (tag "E down, B into page"); at the left an electron "(−)" about to enter at mid-gap with a teal "v" arrow; an amber "F_E" arrow up and a rose "F_B" arrow down on it, both drawn dashed with "?" sizes; a slit drawn in a coded barrier at the far right on the centre line. On "speed" a chip writes: "Next: how can crossed fields select one particle speed?". Revision 2: amber and rose hand tags "push up?" and "push down?" beside the two dashed arrows (they fade before the hold, so the final frame below is unchanged). Hold about 2 seconds. This is the final frame.

### 17. key notes (quiet, hold about 45 seconds)
Heading on screen: "Key notes: what to write in your book".
> Here are the key notes. Pause the video if you need more time to copy them.

1. F ⊥ v: no work, so speed is constant.
2. Perpendicular entry: a circle; qvB = mv²/r.
3. r = mv/(qB); opposite charges turn opposite ways.
4. T = 2πm/(qB): no v in it (v ≪ c).
5. Every circle needs a real force = mv²/r.

Memory aid (framed card under the notes, hand lettering, 44 px): *Magnetic force steers. It never speeds.* Second line in the card: *r = mv/qB.* Bullets 36 px in the role colours; no paragraphs. The quiet hold is about 60 s (at least 40 s).

## Teaching checks

- **Does it explain causes?** Why the speed is constant (no work, 2); why a circle (constant size, always perpendicular, 3); why r = mv/(qB) (force needed equals force supplied, 4); why the proton's circle is bigger (more momentum at the same speed, 5); why the acceleration is perpendicular to B and v (6); why the period has no v (bigger circle at higher speed, 7); why the satellite differs (gravity weakens with r, 8).
- **Misconceptions addressed:** a magnetic field speeds particles up (2, site lesson 4); there is an extra centripetal force or something at the centre (3); faster particles finish a lap sooner (7, A2 crossed); using the electron's mass (13, crossed); the magnetic path is a parabola (9); constant speed means no acceleration (6).
- **One idea at a time:** speed (2), shape (3), radius (4), example (5), acceleration (6), period (7), comparisons (8, 9), hook answers (10).
- **Video makes it easier:** the work counter stuck at zero and the fixed K bar (2); the "?" path closing into a circle with turning arrows (3); two protons at v and 2v leaving one launch point and returning to it together (7); the three-panel board (8); the parabola and circle side by side (9).
- **Response opportunity:** predictions (3 s); two unseen tasks, 10 s each; feedback about 27 s and 21 s.
- **Avoided double teaching:** m5-v11's centripetal force and m5-v17/v18's orbits recalled by name; v04's force law reused.
- **Syllabus coverage:** `P6-IQ1-03` "acceleration, perpendicular to the field, of charged particles" (2 to 7, A1, A2; named in 6); `P6-IQ1-04` "other examples of uniform circular motion" (8) and "the interaction of charged particles with electric fields" (9; developed in v06).
- **Out of scope by design:** combined fields (v06); helical paths; cyclotron design and relativistic loss of synchronism; mass spectrometers (v06 optional preview only).

## Practice questions and model answers

**Attempt 1 (scene 12; original, 3 marks suggested).** "A proton travels at 3.0 × 10⁶ m s⁻¹ perpendicular to a uniform magnetic field of strength 0.25 T. (a) Calculate the radius of the proton's circular path. (b) Calculate the period of its motion. (m_p = 1.673 × 10⁻²⁷ kg, e = 1.602 × 10⁻¹⁹ C)"
Model answer: (a) qvB = mv²/r, so r = mv/(qB) = (1.673 × 10⁻²⁷ × 3.0 × 10⁶)/(1.602 × 10⁻¹⁹ × 0.25) = 0.125 m. (b) T = 2πr/v = 2πm/(qB) = 2π × 1.673 × 10⁻²⁷ / (1.602 × 10⁻¹⁹ × 0.25) = 2.62 × 10⁻⁷ s. Classic mistake (crossed): the electron's mass, r = 6.8 × 10⁻⁵ m.

**Attempt 2 (scene 14; original, after site Activity 2, 2 marks).** "The proton's speed is doubled while it remains in the same magnetic field, moving perpendicular to it. Describe and explain the effect on (a) the radius of its path and (b) its period."
Model answer: (a) r = mv/(qB) ∝ v with m, q and B fixed, so the radius doubles (to 0.25 m). (b) T = 2πm/(qB) does not contain v, so the period is unchanged: the proton travels twice the circumference at twice the speed. Classic mistake (crossed): the period halves.

## Numbers used (author note: every value)

| Item | Value or result | Where it appears |
| --- | --- | --- |
| Constants | e = 1.602 × 10⁻¹⁹ C; m_e = 9.109 × 10⁻³¹ kg; m_p = 1.673 × 10⁻²⁷ kg | throughout |
| Worked example | v = 4.0 × 10⁶ m s⁻¹, B = 0.020 T: r_e = 1.1372 × 10⁻³ m ("one point one four millimetres"); r_p = 2.0886 m ("two point oh nine"); ratio 1836.6 ("about eighteen hundred"; screen "× 1837") | 2, 5, 10 |
| Periods | T_e = 1.7863 × 10⁻⁹ s ("one point seven nine nanoseconds"); T_p = 3.2808 × 10⁻⁶ s ("three point two eight microseconds") | 7 |
| Acceleration | a = qvB/m = 1.40696 × 10¹⁶ m s⁻² ("about one point four") = v²/r_e | 6 |
| A1 | r = 0.12532 m ("zero point one two five"); T = 2.6247 × 10⁻⁷ s ("two point six two"); slip r = 6.82 × 10⁻⁵ m | 12, 13 |
| A2 | r = 0.2506 m; T = 2.62 × 10⁻⁷ s | 14, 15 |

## Numbers to verify (all values, repeated for Codex)

Checked with Python (6 Nov); Codex to re-check.

- r_e = 9.109 × 10⁻³¹ × 4.0 × 10⁶ / (1.602 × 10⁻¹⁹ × 0.020) = 1.13720 × 10⁻³ m; r_p = 2.08864 m; ratio 1,836.65.
- T_e = 2π × 9.109 × 10⁻³¹ / (3.204 × 10⁻²¹) = 1.78632 × 10⁻⁹ s; T_p = 3.28083 × 10⁻⁶ s.
- A1: 1.673 × 10⁻²⁷ × 3.0 × 10⁶ / (1.602 × 10⁻¹⁹ × 0.25) = 0.125318 m; T = 2.62466 × 10⁻⁷ s; with m_e: 6.8232 × 10⁻⁵ m.
- Check of the centripetal identity in the worked example: qvB/m_e = 1.40696 × 10¹⁶ m s⁻² = v²/r_e.
- Site checks (site constants): r_e 1.139 mm, r_p 2.0875 m, T_e 1.789 ns, T_p 3.279 μs; short-answer Q1 (data sheet) r = 0.1741 m, T = 2.187 × 10⁻⁶ s.

## Memory aid check

- **"Magnetic force steers. It never speeds."** From lesson 4's misconception 1 ("Magnetic fields only change the direction of motion, never the speed") and lesson 5's card 1. Meaning, as said in scene 11: a magnetic force alone changes the direction of the velocity but not its size. Assumptions checked: magnetic field only (no electric field); static field (a changing B induces an electric field, not in scope). Helps A2 and the hook.
- **"r = mv/qB: momentum on top, charge and field underneath."** Direct reading of the derived result. Assumptions: perpendicular entry; uniform field; v ≪ c. Helps A1 and A2(a).

## Narration length estimate

Revision 2 count (7 Nov; counted by script with the build parser rules: `### N.` or `### Na.` headings, only lines starting "> " inside each scene, joined with a space, bold markers removed; total = sum of the scene strings): **5,624 characters**, 17 scenes; narration unchanged from Revision 1, whose stated 5,640 included the 16 joins. Characters per scene (1 to 17): 320, 504, 390, 356, 637, 444, 487, 467, 274, 277, 135, 233, 360, 153, 284, 228, 75. At 13.3 characters per second the speech is about 423 s; add 3 s for the prediction countdown, about 4 s for the orbit and lap-timer animations, about 3 s for the scene 7 slider sweeps to settle, 20 s for the two attempt countdowns, 2 s of feedback holds, 2 s for the memory-aid hold, 2 s for the handoff hold and about 54 s more of the quiet notes hold (about 91 s of holds and countdowns, including about 1 s for the scene 10 replay; the notes hold is about 60 s in all): **about 514 s**, inside the band and under the 570 s cap. Reserve trims if the voiced take runs long: scene 7's cyclotron sentence (keep the chip); scene 9 (the comparison with an electric field returns in v06).

Revision 3 (13 Nov 2026): narration unchanged (5,624 characters). The notes scene is 45 s in all, so the estimate is about 499 s (it was about 514 s; the notes hold falls from 60 s to 45 s).

## Opening frame

v04's final frame (`phys-y12-m6-v04.md`, "Final frame"): paper background; a square region of slate crosses (tag "B into page"); a proton "(+)" just left of centre moving right, with a teal "v" arrow and an amber "F" arrow pointing up, a right-angle mark between them; a dashed grey continuation curving upwards and to the left, ending in "?"; a readout "v = ?"; heading "When does a magnetic field exert a force on a moving charge?"; chip "Next: why does a perpendicular magnetic field bend a path without increasing speed?". Scene 1 moves the proton a short way along the dashed path; scene 2 fills the "v = ?" readout with "4.0 × 10⁶ m s⁻¹" and changes the heading.

## Final frame

The last explained frame (end of scene 16): paper background; two horizontal coded plates (top row "+", bottom row "−") with blue field lines pointing down, the gap also filled with a grid of slate crosses, tag "E down, B into page"; at the left entrance an electron "(−)" at mid-gap with a teal "v" arrow pointing right; on the electron a dashed amber "F_E" arrow pointing up and a dashed rose "F_B" arrow pointing down, each labelled with "?" for its size; at the far right a coded barrier with a slit on the centre line; heading "Why does a perpendicular magnetic field bend a path without increasing speed?"; chip "Next: how can crossed fields select one particle speed?". v06 opens on this frame.

## Scene list and build ids

Lesson key `p-y12-m6-v05` (route phys-y12-m6-v05). Suggested explainer folder `src/explainer/lessons/phys-y12-m6-v05`; build folder `docs/production/claude-pm/lessons/p-y12-m6-v05` (root to confirm).

In order (17 scene headings): hook, zero-work, why-circle, radius, worked-orbits, perpendicular-acceleration, period, compare-circular, compare-electric, predictions-answered, memory-aid, attempt-1, feedback-1, attempt-2, feedback-2, handoff, key-notes.

Per-scene motion (schema 4): all `explain` except attempt-1, attempt-2 and key-notes (`hold`); scene 1 ends with a 3 s prediction countdown. `motionTools`: orbit stage (kit gap 5), three-system comparison board, `FieldGrid`, `AlignedAlgebra`, `NumberTicker`, `Countdown`, `CameraStage`. Transitions: v04's final frame continues into scene 1 (camera continue); 1 to 2 camera continue; 2 to 3 camera pull; 3 to 4 camera push; 4 to 5 clear change to the calculation layout; 5 to 6 camera change; 6 to 7 camera change; 7 to 8 clear change; 8 to 9 camera change; 9 to 10 camera change; 10 to 11 clear change; attempts card shrink; 15 to 16 clear change; 16 to 17 fade.

Holds: hook (3 s), attempt-1, attempt-2 (10 s), key-notes (about 60 s). Review evidence paths: `checks/p-y12-m6-v05-learning-review.md`, `checks/p-y12-m6-v05-science-check.md`.

Revision 3: the stage list is in "Visual upgrade (Revision 3)". The key-notes scene is 45 s in all.

## Assets

Have (inspected 6 Nov on a session contact sheet or in earlier designs; scaled uniformly only):
- `public/assets/physics/phys-y11-steel-ball-v1.png`: scene 7 (top view on a string, as m5-v11).
- `public/assets/physics/phys-y11-earth-v1.png`: scene 7.

Requested earlier in this run: `y12p-satellite-v1.png` (m5-v17): scene 8 (delivered; Revision 2 corrects the scene number for all three plates, which appear in scene 8).
- Revision 2, inspected 7 Nov: `public/assets/physics/y12p-horseshoe-magnet-v1.png` (1341 × 1173 RGBA, brief 189): scene 1 inset.

Need (new plates): none.

Coded: cross grids, orbits, vectors, right-angle marks, counters, K bars, lap timers, scale bars, peg and string, plate panels, algebra, chips, cards, countdowns, notes board, the crossed-field set-up (scene 14).

Kit gaps: 5. **Orbit stage** (exact circle for given m, q, v, B on a set scale; tangent v and inward F arrows; fixed speed readout and K bar; zero work counter; lap timers; concentric orbits at v and 2v in step; sense of rotation from the sign of q; side-by-side panels at different scales). Extends `MagneticOrbit` (`m6-magnetic-orbit`).

Revision 3 (13 Nov 2026). No plate added or removed. New plate requests: none.

## Codex asset brief (Year 12 Physics M6 v05)

No new plates. Codex confirms `y12p-satellite-v1.png` has been delivered for m5-v17 (if not, scene 7 uses a coded satellite dot until it is).

## Codex error-check brief

Error-only check:
1. Re-check every value under "Numbers to verify" and every value in narration, screen text, attempts and notes against "Numbers used".
2. Confirm the physics of every learner-visible claim: zero work because F ⊥ v at every instant; constant speed; uniform circular motion with the magnetic force as the centripetal force; r = mv/(qB) and its proportionalities; the senses of rotation for a proton and an electron in a field into the page (author note b); T = 2πm/(qB) independent of v (v ≪ c); the cyclotron condition; the satellite r = GM/v²; the string comparison; the parabola comparison.
3. Confirm the memory aid's assumptions.
4. Confirm every cue phrase quoted after "On" appears verbatim in its scene's narration, in spoken order.
5. Confirm both attempt cards are original, carry every given, and show nothing answer-bearing.
6. Confirm the syllabus quotes match the route JSON exactly and are labelled 2017.
7. Confirm no person, hand, face or body outline is drawn or requested.
8. Confirm no em dash (U+2014), no U+2061, and Australian spelling.
9. Confirm the narration counts by script.

Revision 3 (visuals only), also check: the narration lines are identical to Revision 2; every phrase quoted after "On" in an "Upgrade (Revision 3)" paragraph is in that scene's narration, in spoken order within the paragraph; the question-card pictures give nothing away; every givens strip repeats the card's values exactly; the key notes agree with the narration and with "Numbers used"; every plate named exists.

## YouTube metadata (draft)

Title: Charged Particles in Magnetic Fields: Circles, r = mv/qB and Constant Speed | HSC Physics Module 6

Description: Full lesson, notes and practice questions: https://hscscience.com.au/subjects/physics/year12/module6/lesson05.sa.html

A magnetic field pushes a moving charge sideways at every instant, yet it never speeds it up. See why the force does no work, why the path becomes a circle, derive r = mv/qB and T = 2πm/qB, compare an electron's and a proton's orbits, and compare magnetic circles with a ball on a string, a satellite, and the parabola in an electric field. Two exam-style questions at the end.

Year 12 Physics (2017 syllabus), Module 6: Electromagnetism.
Syllabus content (NSW Physics Stage 6, 2017):
"analyse the interaction between charged particles and uniform magnetic fields, including: (ACSPH083) acceleration, perpendicular to the field, of charged particles; the force on the charge F = qv⊥B = qvB sin θ"
"compare the interaction of charged particles moving in magnetic fields to: the interaction of charged particles with electric fields; other examples of uniform circular motion (ACSPH108)"
Official syllabus: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/physics-stage-6-syllabus-2017.docx

Next: how crossed electric and magnetic fields select one particle speed.

#HSCPhysics #Physics #MagneticField #HSCScience

## Review notes

- Revision 1 has had no independent review. Next: student learning review (is the zero-work argument convincing before the circle; is the period scene worth its time), then the physics check and the Codex error check.
- Judge the turning arrows, the stuck work counter and the two protons finishing together at playback speed.

## Revision 2 (7 Nov 2026)

Brief 189 findings (`checks/p-y12-m6-v05-learning-review.md`, `checks/p-y12-m6-v05-science-check.md`): 0 blocker, 1 should fix, 0 optional.
- **Should fix, S7 and the kit specification (two concentric circles cannot share a start point).** Resolved: scene 7's two protons now leave one launch point moving the same way, with centres on one line through it at r and 2r, so the circles touch only at the launch point; both return there at the same instant ("back together"). The kit gap 5 specification, scene 15's answer picture and the teaching checks are updated, and Decisions add "Shared launch point". The same-lap-time result and the scale comparison (scene 5's separate panels with their own scale bars) are kept. No narration change.

Visual upgrade (to `../maths-visual-standard.md` and the build gate):
- Decisions gain "Colour roles", "Type sizes", "Anchor", "Simulation", "Shared launch point" and "Stage changes".
- Scene 1 anchor: an inset of the painted horseshoe magnet (`y12p-horseshoe-magnet-v1.png`, inspected 7 Nov) with "looking down through the gap: B into the page", tying the cross grid to v04's real magnet. The opening frame is v04's Revision 2 final frame, unchanged.
- Core live control (scene 7): speed and field sliders on the orbit stage with live v, r, T and lap timers (Python values under Decisions): r follows v while T stays at 3.28 μs, and doubling B halves both. Scene 4 previews the sliders with a live r readout in place of the four static mini orbits.
- Hand tags and a pen mark in role colours in every teaching scene (1 to 10 and 16): "always 90°", "stuck at 0", "no work, same K", "same size, always inward", "same turn every moment", "one v cancels", "heavier: harder to turn", "mass is on top", "× 1837", "anticlockwise", "clockwise", "turns v, not speed", "back together", "T stays put", "B sets T", "string pulls", "gravity pulls", "field pushes", "same rule: F = mv²/r", "same direction", "turns with v", "grows", "fixed", "steady speed".
- Framed answers: W = 0 (2), r = mv/(qB) (4), both radii (5), the acceleration (6), T = 2πm/(qB) and both periods (7), every feedback result. New crossed slips: "the push speeds it up" (2), "a string or object at the centre" (3), "same charge, same radius" (5), "constant speed, so a = 0" (6), "faster → shorter lap" (7).
- Larger pictures: scene 2's v02 inset about 35% of the frame; scene 5's panels about 420 px; scene 8's panels about 560 px with plates at least 300 px.
- Question cards: scene 14's card gains a picture (attempt 1's circle with "v → 2v"); feedback scenes 13 and 15 keep a full-text strip with a navy givens strip and an answer-side picture.
- Scene 11: the memory aid becomes a framed card.
- Key notes: four long items (about 560 characters) cut to five short bullets (about 210 characters) with the framed memory card; quiet hold about 60 s.
- Type sizes stated. The Assets scene numbers for the scene 8 plates are corrected; review evidence path corrected to the science-check file.

New plate requests: none.

Counts: 5,640 stated (joined; 5,624 scene sum) to 5,624 characters (scene sum, narration unchanged); about 512 s to about 514 s.

## Revision 3 (13 Nov 2026)

Visual-standard top-up to the checklist used for Year 11 Physics, Biology and Chemistry, with root rules R1 to R4. Visuals only: no narration line changed (checked by hash against a baseline taken before the first edit).

Changes:
- New section "Visual upgrade (Revision 3)": the stage list with times, the simulation engines named, and the standing rules (R1 dark-ink answer frames and slate mistakes, R2 solid join frames, no coded real objects, question cards, the notes scene).
- Simulation: the circles, the two sliders, the comparison board and the plates-against-field panels are tied to the field motion engine.
- Scene 10: "red crossings on" two chips is now "through the chips" (visual text only, for the checking script; R1 makes the crossings slate).
- Question cards: attempt 1 gains a cross-grid panel with the proton and its velocity; attempt 2 and both feedback scenes were already complete.
- Key notes: already five one-line bullets with a memory card; the card sits beside them and the notes scene is 45 s (it was 60 s).

New plate requests: none.

Kit gaps: none new.

Joins: the opening frame and the final frame are unchanged word for word; builders draw both solid (R2).

Counts: 5,624 characters, unchanged; about 499 s (it was about 514 s; the notes hold falls from 60 s to 45 s).

Speech changes needed: none.

Calls for root: none.

Root label edit (21 Nov 2026, Claude recording-readiness check): "which we met in Module five." became "which we've met before.". No module numbers in narration or on-screen chips, so one take serves the 2017 and 2025 courses. Narration now 5,598 characters (headline was 5,624; scene sum before this edit 5,603); bold cues keep their order.

## Revision note (root, 25 November 2026): launch direction

The earlier launch would turn a proton clockwise in this field, which is wrong. The build starts both protons moving down the page so the force and turning sense are correct. Narration is unchanged. This section overrides earlier text.

## Revision (30 November 2026, root, brief 286): pre-voicing rewording

Each change avoids a recogniser trap seen in Physics P5 voicing (work/trap-scan/physics-p6-p8-2026-11-30.md). Every cue phrase is kept at the same occurrence. Meaning and teaching are unchanged or clearer.

- `feedback-1` (too -> two (number nearby); short ending): "about eighteen hundred times too small." becomes "about eighteen hundred times smaller than the right one."
