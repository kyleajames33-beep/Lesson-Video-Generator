# Year 12 Physics M6 V07: The motor effect. Why does a current-carrying wire feel a magnetic force? (design)

Status: Revision 3 (13 Nov 2026): visual-standard top-up (stage list, question-card pictures, givens strips, five-line notes, simulation engines named, root rules R1 to R4), visuals only. Narration unchanged. Needs a Codex error check before plates and voicing. Previously Revision 2 (7 Nov 2026): brief 189 findings resolved and visual upgrade to maths-visual-standard.md.

Narration 6,068 characters (recounted 24 Nov 2026 after the coherence audit U-S2 "Cos is close" recall; was 5,996), 14 scenes, about 531 s, counted by script with the build parser rules (see "Narration length estimate"). Opens on v06's final frame (reconciled 6 Nov; see "Opening frame").

Scope: seventh video of Year 12 Physics Module 6 (Electromagnetism, Physics Stage 6, 2017 syllabus), first video of the inquiry question "Under what circumstances is a force produced on a current-carrying conductor in a magnetic field?". Templates: `phys-y12-m5-v09.md` (this run's structure), `phys-y11-fa1-v01.md`, `math-a12-d10.md` (calculation layout), `bio-y11-fa1-v05.md` (plates and asset brief format). No pre-design pack exists; the pack work is done here (2017 wording from the ledger, site givens unchanged, every number recalculated in Python, original attempts, asset reuse). Site lesson read in full (6 Nov, read-only, through the brief 168 text extract `work/brief168/module6-lesson07.sa.txt`, hash checked against the live file): orient and predict (horseshoe-magnet prediction, warm-up, learning intentions, vocabulary), model force magnitude and direction (motor effect, drift-velocity derivation, Figure 1, Stop and Check, MC), reason with variables and angle (four factors, Figure 2, applications, Stop and Check), solve a loudspeaker force problem (worked example, HSC tip on the angle, model limit), investigate force patterns (interactive, Activity 1), apply and consolidate (Activity 2, boundary, misconceptions, copy-into-books, "Analyse 6 marks", "Assess 6 marks"), independent practice (Q1, Q2 and model answers), retrieve and finish: `C:/Users/kygs/teaching-app-fix/subjects/physics/year12/module6/lesson07.sa.html`, SHA256 `1ba6d04173c8eed041862f0fdd4568e96b53c6dd97da3958a88854b085c109f3` (stale: hashed against the old C:/Users/kygs/hscscience copy; not re-hashed against teaching-app-fix, 24 Nov 2026) (recomputed 6 Nov; matches the route). Route entry: `phys-y12-m6-v07` in `../../programme/phys-y12-route-inputs.json`, sections `model-force-and-direction`, `reason-with-variables`, `solve-loudspeaker-force`. Route start: "Start from the physical case in the learner question; recall only the earlier result needed for it." Route stop: "Connect charge motion to I length B sin theta, active length and direction; distinguish field-parallel zero force. Stop before wire-wire interactions." Next: "phys-y12-m6-v08: Why do parallel currents attract or repel?"

Owner rules applied: 2017 syllabus only, quoted exactly; one main learner question; no people, hands, faces or body outlines (the right-hand palm rule is named in narration and shown only as three labelled coded axes, "thumb: I", "fingers: B", "palm faces: F"; no hand is drawn); the horseshoe magnet, the copper rod, the switch, the supply and the loudspeaker are painted plates (one new, the rest reused Year 11 plates), and field symbols, current and force arrows, charges, brackets, graphs and calculation strips are coded; B into the page is a grid of crosses and B out of the page a grid of dots; plates never stretched; one reasoning stage at a time; every number recalculated in Python; HSC data-sheet and syllabus symbols (F = lI⊥B = lIB sin θ); an in-teaching prediction with a 3 s countdown; "Pause here to answer." then a 10 s countdown with the full worded question on screen; brief feedback with one crossed-out mistake; original HSC-style questions; optional key-notes hold; Australian spelling; no em dashes.

Syllabus content (Physics Stage 6 (2017), Module 6 Electromagnetism; ledger id `P6-IQ2-01`), quoted from the route JSON `syllabusActions`:

- `P6-IQ2-01`: "investigate qualitatively and quantitatively the interaction between a current-carrying conductor and a uniform magnetic field F=lI_(⊥)B=lIBsinθ to establish: (ACSPH080, ACSPH081)" "conditions under which the maximum force is produced", "the relationship between the directions of the force, magnetic field strength and current", "conditions under which no force is produced on the conductor"

Source: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/physics-stage-6-syllabus-2017.docx (page 56)

**Boundary:** starts on v06's final frame (a wire across a field into the page, electrons drifting left with upward force arrows, a dashed "F = ?" on the wire). Teaches: the motor effect (a current-carrying conductor in a magnetic field feels a force); why a neutral wire feels it (each drifting charge feels the v04 force and transfers it to the metal); dots and crosses recalled from v04 for the top view; F = BIl from Q = It and v = l/t; the active length; F = lIB sin θ with θ between the current and the field, the maximum at 90° and zero along the field; direction by the right-hand palm rule (coded axes), reversal with I or B; electrons and conventional current give the same direction; the loudspeaker voice coil (site worked example, ideal radial field). Stops before the field of a wire and wire-wire forces (v08), torque on a coil and motors (v16), induction (v10).

## Decisions

- **Learner question (route wording kept).** "Why does a current-carrying wire feel a magnetic force?" is causal. The answer, built in order: a current is moving charge, and every moving charge crossing a field feels a sideways force (2); the charges cannot leave the metal, so the whole wire is pushed (2); adding up the pushes gives F = BIl for the active length (3); only the part of the current running across the field counts, so F = lIB sin θ (5).
- **Hook (site "Before you read, predict", re-staged).** The site's case is kept: a horizontal copper wire between the poles of a horseshoe magnet, north pole above, so the field points down. Here it is a copper rod hanging on two light leads (a "swing"), seen from the front, current left to right; the rod swings away from the viewer. A 3 s prediction asks which way it swings when the current reverses. The surprise that carries the question: the rod has no overall charge, yet the field pushes it.
- **Camera tilt to the top view (links the bench to v04's dots and crosses).** Scene 2 lifts the camera above the magnet: the downward field becomes a grid of slate crosses (into the screen), and "away from us" becomes "up the screen". Dots and crosses were taught in v04 (`phys-y12-m6-v04.md`); here they are recalled in a clause with a small inset. The tilt is a coded transition between the painted front view and a coded top view (the top view of the pole face is a coded outline, not a second plate).
- **Microscopic origin (site Figure 1 text and Stop and Check).** Electrons drift opposite to the conventional current; each feels the v04 force; they are pushed to one side and, unable to leave, push the rest of the rod (author note a). The direction check that electrons and conventional current agree ("two flips cancel") is in scene 6.
- **Derivation (site "From moving charges to current-carrying wires").** Q = It, l = v t, F = QvB = BIl, with v the drift speed; θ = 90° first. The syllabus form F = lI⊥B = lIB sin θ follows in scene 5 by splitting the current direction into components across and along the field.
- **Calculation (site MC, unchanged).** 0.30 m, 4.0 A, 0.050 T: F = 0.060 N (about the weight of a 6 g mass, author note b). Angle values from site Figure 2 (sin 30° = 0.50): 0.030 N.
- **Direction (site Figure 1 and "Copy into your books").** The right-hand palm rule is shown as three coded perpendicular axes with labels; the narration names the fingers, thumb and palm because that is the HSC rule's wording, but no hand or body outline is drawn. On the rod: thumb right, fingers into the screen, palm up the screen.
- **Loudspeaker (site worked example, unchanged, ideal model).** 80 turns, diameter 2.0 cm, 0.40 T, 0.50 A: circumference 0.0628 m, total 5.03 m, F = 1.0 N. The site's "model limit" (whole circumference in a uniform radial field) is kept as a short screen tag "ideal: all the coil in the field" and in the author notes; the narration says "every bit of wire runs at right angles to the field" only for this ideal model.
- **Mistake content (no separate mistake scene).** The site's HSC tip (θ between current and field, not wire and horizontal) and "count only the active length" sit in scene 8 with the memory aid; the cos slip is crossed in feedback 1 and the "force along the field" slip in feedback 2.
- **Memory aid (scene 8, new): "Across the field, full force. Along the field, no force."** See "Memory aid check".
- **Attempts (original, HSC style).** A1: 2.5 A, 0.40 m in 0.15 T, at 90° (0.15 N) and 30° (0.075 N). A2: direction for current into the page with B to the right (down the page), and zero when the wire lies along the field. Crossed: A1 "cos 30° (0.13 N)"; A2 "force along the field".
- **Significant figures.** Site data give 0.060 N, 0.030 N, 5.03 m and 1.0 N as the site does; A1 0.15 N and 0.075 N (two significant figures, like the data).
- **Handoff (route next).** Scene 13 reduces the rod to a straight wire, then adds a second parallel wire, both currents up the screen, with "?" between them (v08: "Why do parallel currents attract or repel?"). See "Final frame".
- **Colour key (Module 6 key, root decision 1, and v06's final frame):** conventional current orange (as v06's "I"); electrons small grey "−" dots; magnetic field slate ink: arrows, dots and crosses; forces amber (`#b87918`, `PHYS.force`); active-length brackets navy; angle arcs ink; crossed chips red.
- **Colour roles (Revision 2, fixed for the whole video).** As the colour key, plus: I⊥ orange and the along-field part I cos θ grey at full ink; givens navy; framed answers in a dark-ink frame; crossed slips and slip tags red; hand-font tags in the colour of the quantity they mark (orange on current, slate on field, amber on force, navy on length).
- **Type sizes (Revision 2, 1080p).** Current working line at least 44 px (scenes 3, 4, 7 and feedback rows 52 px; framed "F = BIl" and "F = lIB sin θ" 60 px); live readouts (scene 5 angle dial: θ, I⊥, F) about 52 px; palm-rule axis labels 36 px; graph labels, givens and chips 30 to 36 px; hand-font tags at least 30 px; question text 36 px, 30 px on the answer-side strip; nothing a student must read below 26 px. All text above the bottom 12% of the frame.
- **Anchor (Revision 2).** Unchanged in substance: the painted horseshoe magnet (`y12p-horseshoe-magnet-v1.png`, now delivered by brief 189 and inspected), copper rod, knife switch and supply make the scene 1 bench; the loudspeaker plates carry scene 7.
- **Simulation (Revision 2).** Core live control in scene 5: an angle dial turns the wire in the flat field panel (B = 0.050 T, I = 4.0 A, l = 0.30 m) with live readouts θ, I⊥ = I sin θ and F updating every frame, the orange current arrow splitting live into I sin θ and I cos θ, and a point riding the F/BIl graph (Python: 0°: 0 A, 0 N; 30°: 2.0 A, 0.030 N; 60°: 3.46 A, 0.052 N; 90°: 4.0 A, 0.060 N). Scene 1's swinging rod remains the opening simulation.
- **Stage changes (Revision 2).** No set-up runs past about 76 s (the scenes 2 to 3 top view); scene 4 cuts to the working layout with the diagram at about 40% of the frame; scenes 5, 6 and 7 each change the stage.
- **Voice-coil views (Revision 2, brief 189).** An end-on view of a circular coil shows its current as tangent arrows round the ring, not dots and crosses. Scene 7 therefore uses two coded views: an end-on ring (radial slate field arrows outwards, orange tangent arrows clockwise round the coil, and an amber dot at every segment for a force out of the screen along the axis), and a side section beside it (the coil cut through its axis: crosses on the top segment and dots on the bottom one, field arrows up at the top and down at the bottom, both amber force arrows along the axis to the right). Directions checked with F = I l × B (author note f).
- **Site sources used:** predict box (1); motor-effect definition and "the wire jumps sideways" (1, 2); vocabulary "Motor effect", "Right-hand palm rule", "Drift velocity", "Loudspeaker" (2, 6, 7); derivation (3); formula card with F_max and F = 0 (5); Figure 1 (6); Figure 2 values (5); MC 0.30 m, 4.0 A, 0.050 T (4); four factors (5, key notes); loudspeaker worked example and model limit (7); HSC tip on the angle (8); misconceptions "depends on the metal" (author note a, key notes) and "θ is the angle between the wire and the horizontal" (8); "Analyse 6 marks" steps 3 to 5 (5, 6); Q1 and Q2 ideas (A1). Not used: the "Assess 6 marks" balance investigation (kept for the practical coverage check; see open decision 4), Activity 1 and Activity 2 calculations, galvanometers, pumps and maglev (enrichment), coil torque (v16).
- **Site notes (quoted from site lesson 7, read 6 Nov; for root to log in `../site-corrections-phys-y12.md` if accepted):**
  1. Coherence: the retrieve section says "At the start you were asked about Faraday's 1821 electromagnetic rotation experiment at the Royal Institution, if you reversed the current in the rotating wire, what happens?", but the lesson's "Before you read, predict" box asks about a wire between the poles of a horseshoe magnet; no Faraday 1821 question appears at the start. Suggest rewriting the revisit to the horseshoe case (reversing the current reverses the force; doubling B and I quadruples it).
  2. Checked and correct: Figure 1 direction (I right, B into the page, F up); predict box (I east, B down: F north); MC 0.30 m, 4.0 A, 0.050 T (0.060 N); Stop and Check voice coil (0.40 A); worked example (0.0628 m, 5.03 m, 1.01 N, 1.0 N); MC "current east, field up" (south); Activity 2 (3.93 m, 0.364 A); Q1 (0.060 N, 0.042 N); Q2 (F' = F).
- **Cause chain taught, in order:** (1) a neutral copper rod in a magnetic field swings when a current flows, and swings back the other way when it reverses (1); (2) the current is drifting electrons, and each moving charge crossing the field feels a sideways force (2); (3) the charges cannot leave the metal, so the rod is pushed with them (2); (4) adding up the pushes on all the moving charge in the active length gives F = BIl (3); (5) only the part of the current running across the field is pushed, so F = lIB sin θ: largest at 90°, zero along the field (5); (6) the force is at right angles to both the current and the field, its sense given by the right-hand palm rule, and it reverses with I or B (6); (7) a loudspeaker uses many turns in a radial field to add the pushes along the axis (7).
- **Entry knowledge (route `entryKnowledge`):** Year 11 charge, current (conventional current; electrons carry it in metals), potential difference, force; v04's F = qvB sin θ and its direction rule (assumed taught as coded axes, recalled here in a sentence); v06's balanced forces (not needed). Sine of 0°, 30°, 90°.
- **Learner-visible vocabulary (plain meaning at first use):** motor effect (the force on a current-carrying conductor in a magnetic field, 1); conventional current (the direction positive charges would move, 2); dots and crosses (recalled from v04, 2); drift (the slow average motion of free electrons along the wire, 2); active length (the length of wire inside the field, 3); right-hand palm rule (the direction rule, 6); radial field (a field pointing outwards from a centre like wheel spokes, 7).
- **Legacy logic ported:** none. The coded family `m6-parallel-wires` (`src/explainer/physics/module6/`) supplies the wire, field-symbol and force-arrow parts (its two-wire limits apply only to v08).
- **New explainer motion:** **magnet stage** (front view: horseshoe plate, rod plate on two coded leads swinging about the lead tops by a small illustrative angle; top view: coded pole-face outline with a slate cross grid, the rod seen from above); **camera tilt** (front view to top view: the down arrows rotate into crosses, author note c); **charge drift** (ions as fixed pale "+" circles, electrons as grey "−" dots drifting left, each with a small amber force arrow, bunching slightly towards the top edge); **current split** (the orange current arrow resolving into components across and along the field, with the along component greying out); `DataGraph` (F/BIl against θ, 0° to 90°, site Figure 2 points); **palm-rule axes** (three labelled perpendicular arrows that rotate into place over a diagram); **voice-coil section** (radial slate arrows from the centre magnet, current dots and crosses on the coil section, axial amber arrows adding); `AlignedAlgebra`; `Countdown` (3 s in scene 1; 10 s in scenes 9 and 11); `QuestionCard`; `Chip` with `cross`; `PenArrow`; `KeyNotes`; `Heading`.
- **Board layout:** heading top-left; the magnet stage or diagram on the left; working on the right (task strip, equation strip, grouped givens, then one step at a time); everything above the bottom 12% of the frame.
- **No human figures.** No hands for the palm rule; the rod is moved only by the current; switches are shown changing state, not operated.
- **Author notes (not learner copy):**
  (a) Mechanism: the magnetic force acts on the drifting electrons; they accumulate slightly on one side, setting up a small transverse (Hall) electric field that pushes on the positive lattice, so the net force is transmitted to the conductor. The narration says "they can't leave the metal, so they push on the rest of the rod", which is correct at this level. The force does not depend on the metal (site misconception): the same I, l, B and θ give the same force.
  (b) 0.060 N ÷ 9.8 m s⁻² = 6.1 × 10⁻³ kg, "about the weight of a six gram mass".
  (c) Geometry: front view x to the right, y up, z towards the viewer. Field down (−y), current +x: F = I l × B along −z, away from the viewer. Top view (looking down): field into the screen (crosses), current to the right, F up the screen. Reversed current: towards the viewer, down the screen. Electron check: v = −x, q = −e, B = −z gives F along +y in the top view (same).
  (d) Illustrative swing: the rod's swing angle is not to scale and no value is shown. Drift speed is only described as "slow" (about 0.3 mm s⁻¹ for 4 A in a 1 mm² copper wire; not shown).
  (e) Pronunciations: "B I L" letter by letter; "sine theta"; "tesla"; "newtons"; "l perpendicular" is not spoken (the screen shows I⊥).
  (f) Voice-coil directions (Revision 2): end-on view, x right, y up, z out of the screen; radial B outwards, clockwise current: top x × y = +z, right (−y) × x = +z, bottom (−x) × (−y) = +z, left y × (−x) = +z, so every segment is pushed out of the screen. Side section, axis along +x: top segment B = +y, I = −z: (−z) × y = +x; bottom segment B = −y, I = +z: z × (−y) = +x. Both views give one axial force.
- **Open decisions for root:**
  - **1. v06 join (root).** Drafted on an assumed v06 frame, then reconciled on 6 Nov to v06's actual final frame once `phys-y12-m6-v06.md` was on disk (see "Opening frame"); v06's own open decision 4 can be closed in favour of v06's frame. Colours (slate field, orange current) follow v01's Module 6 key.
  - **2. Horseshoe magnet plate (root, Codex).** One new plate, `y12p-horseshoe-magnet-v1.png` (front view, poles one above the other). Fallback: two coded pole blocks labelled N and S (weaker; the owner rule asks for plates for real objects).
  - **3. Module 6 colour key extension:** v07 to v12 follow v01's key (field slate, current orange, force amber) and add: area normal navy (v09) and induced emf, induced current and induced field rose (v10 to v12; v06 uses rose for F_B only where F_E and F_B appear together, so no clash in these videos).
  - **4. Practical coverage.** `P6-IQ2-01` is marked practical in the ledger (`depthStudyOrPractical: true`). This video shows the demonstration qualitatively and calculates from site values; the site's "Assess 6 marks" balance investigation is not used. Record for the Module 6 coverage check, or add a short balance-reading beat if the learning review asks.
Main question: *A copper rod has no overall charge, yet it swings when a current flows through it between the poles of a magnet. Why?*
Entry knowledge: current is moving charge; a moving charge crossing a magnetic field feels a sideways force (v04); sine of 0°, 30°, 90°.
Stops after: motor effect, dots and crosses, F = BIl, active length, F = lIB sin θ, maximum and zero, the palm rule, reversal, the loudspeaker. No wire-wire forces.
Handoff: v08, why parallel currents attract or repel.

## Visual upgrade (Revision 3)

The Revision 2 visual upgrade is already written into each scene's Visual line (anchor, simulation, colour roles, hand tags, framed answers). This section tops the design up to the checklist used for Year 11 Physics, Biology and Chemistry, and applies root rules R1 to R4 (`../checks/root-acceptance-y11-upgrade-12-nov.md`). Where a scene has an "Upgrade (Revision 3)" paragraph, it adds to the Visual and wins wherever the two differ. No narration line changed.

- **Board stages.** (A) last time's frame, then the bench: the painted magnet, the copper rod, the knife switch and the supply, scene 1 (about 43 s); (B) the tilt to the top view: inside the wire, then adding up the pushes, scenes 2 and 3 (about 77 s; the charge band and length bracket arrive at about 41 s); (C) the working layout, scene 4 (about 29 s); (D) the flat field panel with the angle dial, scene 5 (about 55 s); (E) the top view with the three palm-rule axes, scene 6 (about 46 s); (F) the loudspeaker cross-section, scene 7 (about 58 s); (G) the field panel again for the two checks and the memory card, scene 8 (about 21 s); question and feedback cards; the handoff; the notes board. No set-up runs past about 77 s, so no cut was needed.
- **Simulation engines (`src/explainer/sims/`).** The bench circuit in scene 1 runs on the circuits engine (`circuits.ts`, drawn with `CircuitView` over the painted parts): a supply, the knife switch and the rod as a resistor, with the switch closed mid-run (`{s: {closed: true}}`), so the current readout steps up at the moment the rod kicks, and the moving charges in the leads follow the same current. The scene 5 angle dial is exact arithmetic (F = BIl sin θ) and stays lesson-coded. The rod's swing and the loudspeaker cone are lesson animations driven by that force.
- **Answer frames and mistakes (root rule R1).** Every answer sits in a dark-ink frame with an ink tick. Every mistake takes a slate scribble and a slate hand tag; "not possible" takes a slate cross. This overrides any red crossing, strike, chip or tag in the Visual lines and in "Colour roles". Red and green keep only their subject meanings.
- **Solid ink (root rule R2).** The opening frame and the final frame are drawn solid in full ink wherever a line calls part of them "faint", "ghost", "pale", "dim" or "grey", so both sides of each join match. Text a student must read is never faint: an earlier row that "dims" stays solid at a smaller size, and an earlier path that "stays faint" is a thin solid line in its role colour.
- **No coded drawings of real objects.** Apparatus and real objects are painted plates (the `y12p-` set or existing plates), scaled uniformly and never stretched. Exam-style outlines (ground, walls, cliffs, bench edges), vectors, field lines, graphs and circuit symbols stay coded, as root decision 3 for this course records.
- **No video numbers on screen.** Where a Visual line tags something with a video code, the on-screen words say "last time", "an earlier video" or "next time". Video codes in this document are notes for the builder.
- **Question cards.** Each attempt card arrives whole (sentences 38 px) with a picture from its first frame. The picture is answer-free: nothing on it can be counted, measured or read off to get the answer. Method aids (ledgers, formula strips, memory cards) are hidden while a countdown runs; every supplied value and condition stays on the card. Each feedback scene keeps a navy givens strip from its first frame.
- **Notes scene.** Five one-line bullets (95 characters or fewer, 34 px, role colours), the framed memory card beside them, and a notes scene of 45 s in all.
- **The support is a plate.** The "coded support bar" in scene 1 is the painted boss and crossbar (`phys-y11-boss-crossbar-v1.png`) on a painted retort stand (`phys-y11-retort-stand-v1.png`). Leads stay plain lines.

## Script and shots

Cue words in **bold** trigger the visual change. Exact frames are set from the recording's word timings. Screen symbols in italic: *F*, *B*, *I*, *l*, *θ*. Paper background and handwritten headline face as the explainer house style.

### 1. hook (the swinging rod)
> Last time ended on this picture. A wire crosses a magnetic field, and every electron drifting inside it feels a sideways push. So does the wire itself get pushed? Here's a real copper rod, hanging on two light leads between the poles of a strong magnet. The north pole is on top, so the field points straight **down**. Close the switch, and a current flows through the rod from left to right. The rod swings away from **us**. Now reverse the current. Which way will it swing this **time**? Towards us. But this rod has no overall charge. So why does a magnetic field push on it at **all**?

Visual: opens on v06's final frame (see "Opening frame"). On "So does the wire itself get pushed?" the dashed amber "F = ?" arrow on the wire pulses. On "copper rod" camera change to the magnet stage: the horseshoe magnet plate (`y12p-horseshoe-magnet-v1.png`, new) seen from the front, poles one above the other, the copper rod plate (`phys-y11-rod-copper-v1.png`) hanging across the gap on two coded leads from a coded support bar; coded leads run to the knife switch (`phys-y11-knife-switch-v1.png` with `phys-y11-knife-switch-blade-v1.png`) and the low-voltage supply (`phys-y11-low-voltage-supply-v1.png`) at the right. Coded "N" on the upper pole, "S" on the lower. On "down" slate field arrows draw down through the gap, label "B". On "Close the switch" the switch blade closes and a orange arrow "I" runs along the rod to the right. On "us" the rod swings back (it shrinks slightly and rises, illustrative, author note d) and an amber arrow "F (away from us)" draws in perspective. On "time" the switch reopens, the rod falls back, the orange arrow flips to point left, and a 3 s `Countdown` runs beside two chips "towards us" and "away from us". On "Towards us." the rod swings forward (it grows slightly); the "towards us" chip ticks. On "all" the heading writes on: "Why does a current-carrying wire feel a magnetic force?" and a chip "the motor effect: a force on a current in a magnetic field". Revision 2: the bench fills the frame (magnet about 520 px wide); hand tags: slate "N above: B down", orange "I →", amber "away from us" with a pen arrow along the swing; ink "no net charge!" with a pen ring round the rod.

Upgrade (Revision 3): The rod hangs on its two leads from the painted boss and crossbar on a painted retort stand, not from a coded bar. The supply's current readout (a chip beside the painted supply, 44 px) reads "0 A" until the switch closes, then the run's value.

### 2. inside the wire
> Let's look from above. From up here, the field points away from us, into the screen, so we draw it as crosses, just as in earlier **videos**. Now zoom into the rod. The metal ions stay put, but free electrons drift slowly along it, the opposite way to the conventional **current**. Each drifting electron is a moving charge in a magnetic field, so each one feels a sideways **push**. The electrons can't leave the metal, so they push on the rest of the rod, and the whole rod **moves**. A neutral wire feels a force because of the moving charges inside it.

Visual: camera tilt (author note c): the front view rotates down to a top view; the slate down arrows turn end-on into a grid of slate crosses over the coded pole-face outline (tag "N pole above"); the rod lies across the stage, orange current arrow to the right (the forward current of scene 1's first close). On "videos" a small inset recalls the convention: one cross "into the screen" and one dot "out of the screen". On "current" camera push into the rod: pale fixed "+" ions in a lattice and grey "−" electrons drifting left; a orange arrow "conventional current" points right above them, tag "electrons drift the other way". On "push" each electron gets a small amber arrow pointing up the screen. On "moves" the electrons bunch slightly towards the top edge, then a single large amber arrow "F" grows on the whole rod, pointing up the screen; the camera pulls back and the rod slides a little up the screen (tag "up the screen = away from us in the front view"). Revision 2: amber hand tag "each one pushed" with a pen bracket over the small arrows; grey-ink hand tag "can't leave the metal"; a chip "the wire is charged" fades in and is crossed in red.

### 3. adding up the pushes
> So how big is the total force? Say a charge Q flows through the rod in a time t. The current is I equals Q over t. In that same time, the charges drift the length of rod that's inside the field, so their speed is l over **t**. Each moving charge gets a push of q v B, so all of them together get Q times v times B. Now swap in Q equals I t, and v equals l over t. The t's cancel, and the force is B I **l**. Here l is only the length of wire inside the field, called the active **length**.

Visual: the top view stays at the left; a navy bracket marks the rod length between the edges of the cross grid, "l". On "Q flows through" a pale band of charge slides along the rod and a small clock "t" ticks. On "I equals Q over t" the equation strip writes "I = Q/t". On "t" a second line "v = l/t". On "q v B" a line "one charge: F = qvB (v at right angles to B)". On "Q times v times B" "all the moving charge: F = QvB". On "l" `AlignedAlgebra` writes "F = (It)(l/t)B" with the two t's struck through, then "F = BIl" (framed, 60 px), ink hand tag "t's cancel". On "active length" the parts of the rod outside the grid grey out and the bracket pulses, tag "active length: only the wire inside the field". Revision 2: navy hand tag "inside only" with a pen ring round the bracket.

### 4. a first calculation
> Let's try it. A rod has thirty centimetres inside a field of zero point zero five zero tesla, and carries four point zero amps straight across the field. F equals B I l, so that's zero point zero five zero times four point zero times zero point three zero, which is zero point zero six zero **newtons**. That's about the weight of a six gram **mass**. Small, but enough to swing a light rod.

Visual: board change to the working layout, the top-view diagram at the left (about 40% of the frame) with its labels. Task strip: "Find the force on the rod." Equation strip: "F = BIl (current at right angles to B)". Givens grouped: "B = 0.050 T", "I = 4.0 A", "l = 0.30 m (inside the field)". On "newtons" `AlignedAlgebra` "F = 0.050 × 4.0 × 0.30 = 0.060 N" (52 px) framed, and the amber arrow on the diagram reads "0.060 N". On "mass" a chip "≈ weight of 6 g (0.060 ÷ 9.8 ≈ 0.0061 kg)" (36 px). Revision 2: crossed classic slip: chip "l = 30 (cm left in): F = 6.0 N" fades in and is crossed in red, red hand tag "cm → m"; navy hand tag "inside the field" with a pen ring round "0.30 m".

### 5. the angle: only the part across the field
> But that's only true when the current runs straight across the field. Let's lay the field flat across the screen, and turn the wire so its current makes an angle theta with the **field**. Split the current's direction into two parts. One part runs across the field, and those charges get pushed. The other part runs along the field, and a charge moving along a field feels no force at **all**. Cos is close, so the part across the field, opposite theta, takes sine. So the force is B I l sine theta, which you'll also see written as F equals l I perpendicular **B**. At thirty degrees, sine is a half, so our force halves to zero point zero three zero **newtons**. At ninety degrees, it's the biggest it can be, B I l. And when the current runs along the field, theta is zero, and there's no force, however big the **current**.

Visual: board change: slate field arrows run left to right across a coded panel, label "B". A straight wire (the rod plate, scaled, in the plane of the screen) with a orange current arrow pointing up the screen lies at right angles to the field, with an amber circled cross "F into the screen" (author note c: I up the screen, B to the right, F into the screen). On "field" the wire rotates to 30° from the field direction; an arc "θ" draws between the current arrow and a field arrow. On "Split the current's direction" the orange arrow resolves into "I sin θ (across B)" (orange) and "I cos θ (along B)" (grey). On "all" the grey component dims, tag "along B: no force". On "Cos is close" a small recall chip (the m5-v02 card style) "Cos is close: along B is next to θ (cos); across B is opposite (sin)" beside the split (coherence audit U-S2, 24 Nov 2026). On "B" the equation strip writes "F = BIl sin θ" and under it the syllabus form "F = lI⊥B = lIB sin θ" (framed) with a grey tag "Physics Stage 6 (2017)". On "newtons" `AlignedAlgebra` "F = 0.060 × sin 30° = 0.030 N". On "B I l" the wire turns to 90°: "F_max = BIl = 0.060 N" and a `DataGraph` "F ÷ BIl" against "θ (degrees)" 0 to 90 draws beside it with points 0, 0.50 (30°), 0.87 (60°), 1.00 (90°). On "current" the wire turns to lie along the field, the force symbol disappears, "θ = 0°: F = 0", and the current arrow lengthens (tag "bigger current, still zero"). Revision 2 (the core live control): the wire's angle is driven by an ink dial under the panel, and a readout panel updates every frame (52 px): ink "θ", orange "I⊥ = I sin θ", amber "F" (Python: 30°: 2.0 A, 0.030 N; 60°: 3.46 A, 0.052 N; 90°: 4.0 A, 0.060 N; 0°: 0 A, 0 N); the orange split updates live with the dial and a point rides the graph. The 0.030 N and 0.060 N results are framed; the syllabus form is framed (60 px). Hand tags: orange "across: pushed", grey-ink "along: ignored", amber "sin, not angle".

### 6. which way: the right-hand palm rule
> Which way is the push? It's always at right angles to both the current and the field. To choose between the two possible directions, use the right-hand palm rule. Thumb along the conventional current, fingers along the field, and the palm pushes in the direction of the **force**. On our rod from above, thumb to the right, fingers into the screen, so the palm faces up the **screen**. Reverse the current, or reverse the field, and the force **reverses**. Reverse both, and it's back where it started. And the electrons give the same answer. They move the opposite way, but their charge is negative too, so the two flips **cancel**.

Visual: board change back to the top view of the rod (crosses, current right). On "right-hand palm rule" three coded perpendicular axes appear beside the diagram (no hand): a orange arrow "thumb: I", a slate arrow "fingers: B" drawn in perspective into the screen, and an amber arrow "palm faces: F". On "force" the axes rotate in place to match the rod: orange right, slate into the screen, amber up the screen; the amber arrow on the rod pulses. On "screen" a chip "F ⟂ I and F ⟂ B". On "reverses" two quick variants side by side: current flipped (orange left, F down the screen); field flipped (dots instead of crosses, F down the screen). On "Reverse both" a third variant: current left and dots, F up the screen (tick). On "cancel" the electron inset from scene 2 returns (about 35% of the frame): a grey "−" dot drifting left, a chip "electron: opposite motion × negative charge = same force direction" and its amber arrow up the screen. Revision 2: "F: up the screen" framed; amber hand tag "flip one: F flips" over the two variants and "flip both: back" over the third; a pen ring round the rotating axes; a note under the axes (30 px) "one common rule; others give the same direction" (root decision 3).

### 7. the loudspeaker
> Here's where this force earns its keep. Inside a loudspeaker, a coil of wire sits in the gap of a ring-shaped magnet. The field points outwards from the centre, like the spokes of a wheel. Say the coil has eighty turns, each two point zero centimetres across, in a field of zero point four zero tesla, carrying zero point five zero amps. In this ideal model, all of the wire is in the field, at right angles to it. One turn is pi times the diameter, about zero point zero six three metres, so eighty turns give about five point zero three metres of **wire**. Then F equals B I l, about one point zero **newton**. Every piece of the coil is pushed the same way, along its axis, so the cone moves in or out. Make the current reverse back and forth, and the cone vibrates. That's **sound**.

Visual: board change: the loudspeaker plate (`phys-y11-loudspeaker-v1.png`, cross-section) at the left, with the cone layer (`phys-y11-loudspeaker-cone-v1.png`) registered to it; two coded views of the voice coil in the magnet gap (Revision 2, brief 189; see Decisions, "Voice-coil views"): an end-on ring, labelled "end-on view", with slate arrows pointing radially outwards ("radial field") and orange tangent arrows running clockwise round the coil; and beside it a side section, labelled "side section (cut through the axis)", with crosses on the top segment and dots on the bottom one, slate field arrows up at the top and down at the bottom. On "ring-shaped magnet" the magnet in the plate highlights; on "spokes of a wheel" the radial arrows pulse. Task strip: "Find the force on the voice coil." Equation strip: "F = BIl (l = total length in the field)". Givens grouped: "N = 80 turns", "d = 2.0 cm", "B = 0.40 T", "I = 0.50 A". On "ideal model" a grey tag "ideal: all the coil in the field". On "wire" `AlignedAlgebra` "one turn: πd = π × 0.020 = 0.0628 m", "l = 80 × 0.0628 = 5.03 m". On "newton" "F = 0.40 × 0.50 × 5.03 = 1.0 N". On "along its axis" the end-on ring gains an amber dot at every segment (each force points out of the screen, along the axis), and in the side section both segments get amber arrows pointing the same way along the axis; they add into one arrow "1.0 N" on the plate's coil, framed. On "back and forth" the orange tangent arrows reverse to anticlockwise and back, the side-section dots and crosses swap, the amber dots become crosses and back, and the cone layer moves in and out with the amber arrow flipping. On "sound" coded arcs spread from the cone (grey at full ink). Revision 2: crossed classic slip under the framed answer: chip "l = one turn: F = 0.013 N" fades in and is crossed in red, red hand tag "× 80 turns"; slate hand tag "spokes: radial" on the end-on view; amber hand tag "all add along the axis" with a pen arrow from the two views to the 1.0 N arrow.

### 8. two checks and a way to remember
> Two quick checks for exam questions. Theta is the angle between the current and the field, not between the wire and the bench. And count only the length of wire that's inside the **field**. Here's a way to remember the angle rule. Across the field, full force. Along the field, no **force**.

Visual: board clears to the scene 5 panel (field arrows across the screen, wire at 30°). On "not between the wire and the bench" a chip "θ = angle to the bench" draws beside a ghost bench line under the wire and is crossed; "θ = angle between I and B" is ticked. On "field" the wire extends beyond the panel edge; the outside part greys, "l = inside only". On "force" the handwritten line writes large above: "Across the field, full force. Along the field, no force." with a line under it "F = lIB sin θ" (44 px), the whole set inside a framed memory card; the wire turns to 90° (amber arrow full), then to 0° (no arrow). Revision 2: red crossing through the chip "θ = angle to the bench" with a red hand tag "I to B"; navy hand tag "inside only" on the greyed part. Hold about 2 seconds.

### 9. attempt 1 (countdown, 10 seconds)
> Your turn. A straight wire carries a current of two point five amps, and forty centimetres of it lies inside a uniform magnetic field of zero point one five tesla. Calculate the force on the wire when the current is at right angles to the field, and when it's at thirty degrees to the field. Pause here to answer.

Visual: `QuestionCard` (subject "Physics"), worded as printed: "A straight wire carrying a current of 2.5 A has 0.40 m of its length inside a uniform magnetic field of 0.15 T. Calculate the magnitude of the force on the wire when the current is (a) perpendicular to the field, (b) at 30° to the field. (2 marks)" A small coded HSC-style diagram: slate field arrows across a rectangle, the wire crossing it with a orange current arrow and an arc "θ" (no value). The full question stays on screen. Countdown ring for 10 seconds with "Pause here to answer." Nothing answer-bearing.

### 10. feedback 1 (brief)
> At right angles, F equals B I l, zero point one five times two point five times zero point four zero, which is zero point one five **newtons**. At thirty degrees, multiply by sine thirty, a half, giving zero point zero seven five **newtons**. The classic slip is using cos thirty, which gives about zero point one three. Theta is between the current and the field, so it's **sine**.

Visual: card shrinks to the top; "perpendicular" and "at 30° to the field" underline. On "zero point one five newtons" `AlignedAlgebra` writes "(a) F = BIl = 0.15 × 2.5 × 0.40 = 0.15 N"; on "zero point zero seven five newtons" "(b) F = BIl sin 30° = 0.15 × 0.5 = 0.075 N". Both results framed. Answer side (Revision 2): a navy givens strip "I = 2.5 A, l = 0.40 m, B = 0.15 T, θ = 90° and 30°" and the card's diagram enlarged at the right with the current split into I sin 30° and I cos 30°. On "sine" a chip "F = 0.15 × cos 30° = 0.13 N" fades in and is crossed in red (caption "θ is between I and B: use sin θ"), red hand tag "sin". Hold about 1 second.

### 11. attempt 2 (countdown, 10 seconds)
> Last one. A wire carries a current into the page, in a uniform magnetic field that points to the right. State the direction of the force on the wire. Then state the force on the wire if it's turned to lie along the field. Pause here to answer.

Visual: `QuestionCard`, worded as printed: "A straight wire carries a current into the page, in a uniform magnetic field directed to the right, as shown. (a) State the direction of the magnetic force on the wire. (b) The wire is turned so that it lies parallel to the magnetic field. State the magnitude of the force on the wire. (2 marks)" A small coded HSC-style diagram: slate field arrows to the right and a wire end-on as a circle with a cross, labelled "I". The full question stays on screen. Countdown ring for 10 seconds with "Pause here to answer." Nothing answer-bearing.

### 12. feedback 2 (brief)
> Thumb into the page, fingers to the right, and the palm faces down the page. So the force is towards the bottom of the **page**. Lying along the field, theta is zero, so the force is zero, however large the **current**. The slip is saying the force points along the field, like an electric force. A magnetic force is always at right angles to the **field**.

Visual: card shrinks to the top; "into the page" and "to the right" underline. The palm-rule axes appear beside the diagram (orange "thumb: I" into the page, slate "fingers: B" right, amber "palm faces: F" down); on "page" "(a) F: towards the bottom of the page" and an amber arrow down from the wire. On "current" the wire turns to lie along the field arrows: "(b) θ = 0°, F = BIl sin 0° = 0". Both answers framed. Answer side (Revision 2): a navy givens strip "I into the page; B to the right" and the card's diagram enlarged (about 420 px) with the axes beside it. On "field" a chip "F to the right, along B" fades in and is crossed in red (caption "magnetic force ⟂ B"), red hand tag "⟂ B, always". Hold about 1 second.

### 13. handoff
> So a current in a magnetic field feels a force, because every moving charge in it does. But a current also makes a magnetic field of its own. Put two current-carrying wires side by side, and each one sits in the other's field. So do they pull together, or push **apart**?

Visual: board clears (camera change) to a coded panel: one long vertical wire with a orange current arrow up the screen. On "magnetic field of its own" faint slate circles draw round it (in perspective, tag "Year 11: a current makes a field"). On "side by side" a second parallel wire with an upward orange current arrow slides in beside it, "I₁" and "I₂". On "other's field" each wire's faint circles reach the other wire. On "apart" a large "?" between the wires with two faint amber double-headed arrows, and a chip "Next: why do parallel currents attract or repel?". Revision 2: slate hand tag "each in the other's field" with a pen arc between the wires (it fades before the hold, so the final frame below is unchanged). Hold about 2 seconds. This is the final frame (see "Final frame").

### 14. key notes (quiet, hold about 45 seconds)
Heading on screen: "Key notes: what to write in your book".
> Here are the key notes. Pause the video if you need more time to copy them.

1. Motor effect: moving charges in a wire are pushed.
2. F = lI⊥B = lIB sin θ (l inside the field).
3. θ is between I and B. Max BIl at 90°; 0 along B.
4. F ⟂ I and B; palm rule; flip I or B, F flips.
5. Loudspeaker: l = N × πd; AC makes the cone vibrate.

Memory aid (framed card under the notes, hand lettering, 44 px): *Across the field, full force. Along the field, no force.* Bullets 36 px in the role colours; no paragraphs. The quiet hold is about 60 s (at least 40 s).

## Teaching checks

- **Does it explain causes?** Why a neutral wire feels a force: its moving charges each feel the v04 force and cannot leave the metal (2). Why F = BIl: adding the pushes on all the moving charge in the active length (3). Why sin θ: only the current's part across the field is pushed (5). Why reversing I or B reverses F (6). Why electrons give the same direction: two sign flips (6). Why the loudspeaker cone moves along its axis and vibrates (7).
- **Misconceptions addressed:** a neutral wire cannot feel a field (1, 2); the force depends on the metal (author note a, key note 1); θ measured from the bench (8, crossed); cos instead of sin (10, crossed); the force points along the field (12, crossed); a big current always gives a force (5).
- **One idea at a time:** the observation (1), the mechanism (2), the size at 90° (3, 4), the angle (5), the direction (6), the application (7).
- **Video makes it easier:** the rod swinging both ways (1); the camera tilt turning down arrows into crosses (2); electrons drifting with tiny force arrows (2); the struck-through t's (3); the current splitting with its along-field part greying out (5); the palm-rule axes rotating into place (6); every coil segment's arrow adding along the axis (7).
- **Response opportunity:** one prediction (3 s countdown) and two unseen HSC-style tasks with every condition visible, 10 s each with the invitation to pause; nothing answer-bearing. One crossed mistake each; feedback about 28 s and 26 s.
- **Avoided double teaching:** v04's force on a moving charge, its direction rule and dots and crosses recalled in a sentence; v06's final picture of drifting electrons reused, not rebuilt; Year 11 conventional current and "a current makes a field" recalled in a clause.
- **Syllabus coverage:** `P6-IQ2-01`: quantitative F = lIB sin θ (3 to 5, 7), maximum force (5), directions of F, B and I (6), zero force (5, 12). The investigation is shown qualitatively (1; open decision 4).
- **Out of scope by design:** the field of a wire and wire-wire forces (v08), torque on a coil and motors (v16), induction (v10).

## Practice questions and model answers

**Attempt 1 (scene 9; original wording, HSC style, 2 marks suggested, not an official marking scheme).** "A straight wire carrying a current of 2.5 A has 0.40 m of its length inside a uniform magnetic field of 0.15 T. Calculate the magnitude of the force on the wire when the current is (a) perpendicular to the field, (b) at 30° to the field."
Model answer: (a) F = lIB = 0.40 × 2.5 × 0.15 = 0.15 N. (b) F = lIB sin 30° = 0.15 × 0.5 = 0.075 N. Classic mistake (crossed): using cos 30° (0.13 N).

**Attempt 2 (scene 11; original wording, HSC style, 2 marks).** "A straight wire carries a current into the page, in a uniform magnetic field directed to the right, as shown. (a) State the direction of the magnetic force on the wire. (b) The wire is turned so that it lies parallel to the magnetic field. State the magnitude of the force on the wire."
Model answer: (a) Right-hand palm rule: thumb into the page (I), fingers to the right (B), palm faces the bottom of the page: the force is towards the bottom of the page. (b) θ = 0°, so F = lIB sin 0° = 0. Classic mistake (crossed): "the force is to the right, along the field".

## Numbers used (author note: every value)

| Item | Value or result | Where it appears |
| --- | --- | --- |
| Site MC (unchanged) | B = 0.050 T, I = 4.0 A, l = 0.30 m: F = 0.060 N | 4, 5, key notes |
| Weight comparison | 0.060 ÷ 9.8 = 0.0061 kg ≈ 6 g | 4 |
| Angle | sin 30° = 0.50: 0.030 N; sin 60° = 0.87; sin 90° = 1; sin 0° = 0 | 5 |
| Loudspeaker (site, unchanged) | 80 turns, d = 0.020 m, B = 0.40 T, I = 0.50 A; πd = 0.0628 m; l = 5.03 m; F = 1.005 N ≈ 1.0 N | 7 |
| A1 | 0.15 × 2.5 × 0.40 = 0.15 N; × 0.5 = 0.075 N; cos slip 0.15 × cos 30° = 0.130 N | 9, 10 |
| A2 | I into the page, B to the right: F towards the bottom of the page; 0 along the field | 11, 12 |
| Directions | front view: B down, I right, F away; top view: B into the screen, I right, F up the screen | 1, 2, 6 |
| Drift speed (author note only) | 4.0 ÷ (8.5 × 10²⁸ × 1.0 × 10⁻⁶ × 1.602 × 10⁻¹⁹) = 2.9 × 10⁻⁴ m s⁻¹ | not shown |

## Numbers to verify (all values, repeated for Codex)

Checked with Python (6 Nov); Codex to re-check.

- 0.050 × 4.0 × 0.30 = 0.060; × sin 30° = 0.030; × sin 60° = 0.051962; 0.060 / 9.8 = 0.0061224.
- π × 0.020 = 0.0628319; × 80 = 5.026548; 0.40 × 0.50 × 5.026548 = 1.005310.
- 0.15 × 2.5 × 0.40 = 0.15; × 0.5 = 0.075; × cos 30° = 0.129904.
- Cross products (x right, y up the screen, z out of the screen): x × (−z) = +y; (−e)(−x × −z) = +y; (−z) × x = −y; front view x × (−y) = −z.
- Site checks: 0.48 / (0.30 × 50 × 0.080) = 0.40 A; 50 × π × 0.025 = 3.927 m; 0.50 / (0.35 × 3.927) = 0.3638 A; 0.080 × 3.0 × 0.25 = 0.060 N; × sin 45° = 0.04243 N.

## Memory aid check

- **"Across the field, full force. Along the field, no force."** Meaning, as said in scene 8: when the current runs at right angles across the field the force is the maximum BIl; when the current runs along the field (parallel or antiparallel) the force is zero; in between it follows sin θ. Assumptions checked: "across" means at right angles to B (90°), not merely "not parallel"; the conductor is straight and the field uniform over the active length; it states size only, not direction (the palm rule gives direction). It helps a new case: A1 (90° gives the larger force), A2 (b) (along the field: zero), and v16's coil sides parallel to the field. Introduced after the explanation (3 to 6).
- **Considered, not used:** "FBI" (force, field, current on thumb, fingers, palm): the letter order does not match the HSC palm rule's thumb-fingers-palm order and invites wrong assignments.

## Narration length estimate

Revision 2 count (7 Nov; counted by script with the build parser rules: `### N.` or `### Na.` headings, only lines starting "> " inside each scene, joined with a space, bold markers removed; total = sum of the scene strings): **5,992 characters**, 14 scenes; narration unchanged from Revision 1, whose stated 6,005 included the 13 joins. Characters per scene (1 to 14): 573, 540, 477, 383, 731, 617, 775, 283, 313, 370, 243, 345, 267, 75. At 13.3 characters per second the speech is about 451 s; add about 2 s for the scene 5 dial sweeps to settle; add about 3 s for the prediction countdown, 2 s for the swings in scene 1, 2 s for the camera tilt, 2 s for the memory-aid hold, 20 s for the two attempt countdowns, 2 s of feedback holds, 2 s for the handoff hold and about 55 s more of the quiet notes hold (about 90 s of holds and countdowns; the notes hold is about 60 s in all): **about 541 s**, inside the 5,500 to 6,800 character band and under the 570 s cap. Reserve trims if the voiced take runs long: scene 6's electron sentences (the point is also in scene 2's inset); scene 7's sound sentence; scene 4's weight comparison.

Revision 3 (13 Nov 2026): narration unchanged (5,992 characters). The notes scene is 45 s in all, so the estimate is about 526 s (it was about 541 s; the notes hold falls from 60 s to 45 s).

Coherence fix (24 Nov 2026): **6,068 characters** (scene sum); scene 5 is 807 characters (was 735). About 531 s.

## Opening frame

v06's final frame (`phys-y12-m6-v06.md`, read on disk 6 Nov after this design was first drafted on an assumed frame; reconciled): paper background; a square region filled with a regular grid of slate crosses, tag "B into page"; a straight horizontal coded copper-coloured wire crossing the region from left to right; an orange arrow "I" above it pointing right, tag "conventional current"; small "−" electrons drifting left inside the wire, each with a small amber arrow pointing up; a large dashed amber outline arrow "F = ?" pointing up on the middle of the wire; heading "How can crossed fields select one particle speed?"; chip "Next: why does a current-carrying wire feel a magnetic force?". Scene 1 turns the chip into the heading (on "all"), pulses the "F = ?" arrow, then changes to the magnet stage. Directions agree: current right, B into the page, force up the page.

## Final frame

The last explained frame (end of scene 13, before the key-notes board): paper background; two long parallel vertical coded wires a short distance apart, each with a orange current arrow pointing up the screen, labelled "I₁" (left) and "I₂" (right); faint slate circles around each wire, drawn in perspective, reaching the other wire; a large "?" between the wires with two faint amber double-headed arrows; heading unchanged ("Why does a current-carrying wire feel a magnetic force?"); a chip reads "Next: why do parallel currents attract or repel?". No values. v08 opens on this frame.

## Scene list and build ids

Lesson key `p-y12-m6-v07` (route phys-y12-m6-v07). Suggested explainer folder `src/explainer/lessons/phys-y12-m6-v07` and build folder `docs/production/claude-pm/lessons/p-y12-m6-v07` (root to confirm when adding the LESSONS entry).

In order (kebab-case; 14 scene headings, all `### N.`): hook, inside-the-wire, adding-pushes, first-calculation, angle, palm-rule, loudspeaker, checks-memory-aid, attempt-1, feedback-1, attempt-2, feedback-2, handoff, key-notes.

Per-scene motion (schema 4): all scenes `motionRole: "explain"` except attempt-1, attempt-2 (`hold`) and key-notes (`hold`). Scene 1 is `explain` with a 3 s prediction countdown. `onScreenChange` per scene is the cue list under each "Visual". `motionTools`: magnet stage (swinging rod layer), camera tilt, charge drift, current split, palm-rule axes, voice-coil section, `DataGraph`, `AlignedAlgebra`, `NumberTicker`, `PenArrow`, `Countdown`, `CameraStage`. Transitions (`pickTransition`): 1 to 2 camera continue (tilt); 2 to 3 camera continue (same top view); 3 to 4 clear change (working layout); 4 to 5 clear change; 5 to 6 clear change back to the top view; 6 to 7 clear change; 7 to 8 clear change; attempts and feedback card shrink to the top; 12 to 13 clear change; 13 to 14 fade to the notes board.

Holds: hook (3 s countdown), memory aid (2 s), attempt-1, attempt-2 (10 s countdown, "Pause here to answer." on screen), key-notes (about 60 s). Review evidence paths: `learning_review` = `checks/p-y12-m6-v07-learning-review.md`, `science_check` = `checks/p-y12-m6-v07-science-check.md`.

Revision 3: the stage list is in "Visual upgrade (Revision 3)". The key-notes scene is 45 s in all.

## Assets

Have (inspected 6 Nov on a session contact sheet; scaled uniformly only, never stretched):
- `public/assets/physics/phys-y11-rod-copper-v1.png` (2172 × 724, RGBA): the rod (1 to 6, 8).
- `public/assets/physics/phys-y11-knife-switch-v1.png` and `phys-y11-knife-switch-blade-v1.png` (1774 × 887 each, RGBA): the switch (1).
- `public/assets/physics/phys-y11-low-voltage-supply-v1.png` (1600 × 1000, RGBA): the supply (1).
- `public/assets/physics/phys-y11-loudspeaker-v1.png` and `phys-y11-loudspeaker-cone-v1.png` (2172 × 724 each, RGBA; sidecars `phys-y11-loudspeaker-v1.json`, `phys-y11-loudspeaker-cone-v1.json`): the loudspeaker cross-section and its moving cone (7). The plate's content is small within its canvas; display it at a size where the magnet and coil gap read clearly, uniformly scaled.
- **Checked, not used:** `phys-y11-bar-magnet-v1.png` (a bar magnet cannot hold the rod between two poles); `phys-y11-retort-stand-electromagnet-v1.png` (an electromagnet on a stand, not a pole gap); `phys-y11-top-pan-balance-v1.png` (the balance investigation is not used, open decision 4; it is used in v08).

Need (new plate, Codex):
1. `y12p-horseshoe-magnet-v1.png`: scenes 1 and 2 (front view; the top view is coded). Essential. **Delivered by brief 189** (1341 × 1173 RGBA, sidecar with pole-face centres, gap rectangle and rod layer origin; inspected 7 Nov: red north pole above, grey south pole below, steel pole faces, the copper rod fits the gap per the brief 189 QA). Moves to "Have" for the build.

Coded: field arrows, dots and crosses, the pole-face outline (top view), leads and support bar, current and force arrows, ions and electrons, brackets, the angle panel, the palm-rule axes, the radial-field coil inset, sound arcs, graph, calculation strips, crossed chips, attempt cards and diagrams, countdowns, key notes board, the two handoff wires.

Kit gaps (for the v07 build brief):
1. **Magnet stage with camera tilt.** The front-view plate stage with a swinging rod layer, and a coded top view whose slate down arrows rotate into a cross grid as the camera tilts.
2. **Charge drift.** Ions fixed, electrons drifting at a set speed, each with a small force arrow; slight bunching to one edge.
3. **Current split and palm-rule axes.** A current arrow resolving into across-field and along-field components; three labelled axes that rotate to match any diagram.
4. **Voice-coil views (Revision 2).** End-on ring with radial field arrows, tangent current arrows and axial force dots; side section with coil crosses and dots, field up and down, axial force arrows; cone layer motion.

Revision 3 (13 Nov 2026). Existing plates newly used in scene 1 (already in this design's list or confirmed by file listing): `phys-y11-boss-crossbar-v1.png`, `phys-y11-retort-stand-v1.png`. New plate requests: none. Kit gaps (real gaps in `src/explainer/sims/`; not coded around in the engines): no engine draws the magnetic field of a magnet or a current, or the force on a wire in it; the field arrows, cross grids and force arrows are lesson-coded.

## Codex asset brief (Year 12 Physics M6 v07: horseshoe magnet)

Read `docs/production/claude-pm/codex-prompts/00-standing-rules.md` first; the design is `docs/production/claude-pm/lessons/phys-y12-m6-v07.md`, route entry phys-y12-m6-v07. Paint after the learning review, physics check and Codex error check pass and the owner gives the go-ahead. Save to `public/assets/physics/`. Every plate: transparent PNG with a true alpha channel and **clean edges with no coloured fringe or halo** (check on a black and a white background), ink and watercolour in the house style, matched to `phys-y11-bar-magnet-v1.png` and `phys-y11-rod-copper-v1.png` in line weight, palette and finish, at least 8 per cent clear margin, no text, labels, letters (no "N" or "S"; they are coded), numbers, scale bars, brand names, logos, people, hands, faces, backdrop, glow or ground shadow. Never stretch to fit; keep the native aspect ratio.

1. `y12p-horseshoe-magnet-v1.png` (1600 × 1400 px): a large school horseshoe (U-shaped) magnet lying on its side on an unseen bench, seen from the front at a slight elevation, so its two pole pieces sit one directly above the other with a clear horizontal gap between their flat faces, and the curved bend is at the back (partly hidden behind the poles). The upper arm painted red and the lower arm painted grey (the conventional colouring; the coded letters will mark N on the red pole and S on the grey pole), with bare steel pole faces. The gap is wide enough for the copper rod plate (`phys-y11-rod-copper-v1.png`) to hang across it at the same scale, with room for it to swing a little. Codex reports, in plate pixels: the gap rectangle between the pole faces, the centre of each pole face, and the scale at which the copper rod plate fits across the gap with about 15 per cent of its length outside on each side.

Report inspection on the paper background and the dark board background at about 400 px wide, and confirm the copper rod reads clearly in the gap at the reported scale. Append the hand-in to `status.md`; write `docs/production/claude-pm/assets/phys-y12-m6-v07-provenance.json`.

## Codex error-check brief

Error-only check (report errors; do not restyle or rewrite):
1. Re-check every value under "Numbers to verify", and the values in the narration, screen text, attempts and key notes against the "Numbers used" table.
2. Confirm the physics of every learner-visible claim: the motor effect; the neutral-wire mechanism (author note a); dots and crosses; Q = It, v = l/t, F = BIl; active length; F = lIB sin θ with θ between the current and the field; maximum at 90° and zero at 0°; the palm rule and every direction in scenes 1, 2, 6 and 12 (author note c); electrons giving the same direction; the ideal loudspeaker model and its axial force.
3. Confirm the scene 1 swing is described as illustrative and no swing angle is shown.
4. Confirm the memory aid's assumptions (see "Memory aid check").
5. Confirm every visual cue phrase quoted after "On" appears verbatim in its scene's narration, in spoken order.
6. Confirm both attempt cards are original in wording, carry every condition and show nothing answer-bearing.
7. Confirm the syllabus quote matches the route JSON exactly and is labelled 2017.
8. Confirm no person, hand, face or body outline is drawn or requested (the palm rule is coded axes only).
9. Confirm no em dash (U+2014) and no U+2061 anywhere in this file, and Australian spelling.
10. Confirm the narration character count and per-scene counts by script with the build parser rules.
11. Report site note 1 under Decisions to root.

Revision 3 (visuals only), also check: the narration lines are identical to Revision 2; every phrase quoted after "On" in an "Upgrade (Revision 3)" paragraph is in that scene's narration, in spoken order within the paragraph; the question-card pictures give nothing away; every givens strip repeats the card's values exactly; the key notes agree with the narration and with "Numbers used"; every plate named exists.

## YouTube metadata (draft)

Title: Why a Current-Carrying Wire Feels a Force: F = lIB sin θ | HSC Physics Module 6

Description: Full lesson, notes and practice questions: https://hscscience.com.au/subjects/physics/year12/module6/lesson07.sa.html

A copper rod has no overall charge, yet it swings when a current flows through it between the poles of a magnet. Why? See how every drifting charge in the wire feels a magnetic push, how those pushes add up to F = BIl, why only the part of the current across the field counts, which way the force points, and how a loudspeaker uses it. Two exam-style questions at the end.

Year 12 Physics (2017 syllabus), Module 6: Electromagnetism.
Syllabus content (NSW Physics Stage 6, 2017):
"investigate qualitatively and quantitatively the interaction between a current-carrying conductor and a uniform magnetic field F = lI⊥B = lIB sin θ to establish: conditions under which the maximum force is produced; the relationship between the directions of the force, magnetic field strength and current; conditions under which no force is produced on the conductor"
Official syllabus: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/physics-stage-6-syllabus-2017.docx

Previous: how crossed fields select one particle speed. Next: why parallel currents attract or repel.

#HSCPhysics #Physics #MotorEffect #HSCScience

## Review notes

- Revision 1 has had no independent review. Next: student learning review (trace from v04's force on a moving charge; check the camera tilt makes the crosses clear; that "they push on the rest of the rod" is enough for the neutral-wire puzzle; that the palm rule reads clearly as axes without a hand; that the attempt cards give nothing away), then the physics check and the Codex error check.
- The swing, the tilt, the drifting electrons, the current split and the coil arrows adding along the axis carry the explanation; judge them at playback speed in the voiced preview.

## Revision 2 (7 Nov 2026)

Brief 189 findings (`checks/p-y12-m6-v07-learning-review.md`, `checks/p-y12-m6-v07-science-check.md`): 0 blocker, 1 should fix, 0 optional.
- **Should fix, S7 voice-coil inset (end-on dots and crosses are a side-section convention).** Resolved: scene 7 now shows two labelled coded views, an end-on ring with radial field arrows, clockwise tangent current arrows and an axial force dot at every segment, and a side section through the axis with crosses on top, dots below, field up and down and both axial force arrows the same way. Directions checked with F = I l × B in author note (f) (every end-on segment gives +z; both side segments give +x). The radial field and the 1.0 N result are kept. Decisions add "Voice-coil views"; the kit gap is updated. No narration change.

Visual upgrade (to `../maths-visual-standard.md` and the build gate):
- Decisions gain "Colour roles", "Type sizes", "Anchor", "Simulation", "Stage changes" and "Voice-coil views"; the colour key cites root decision 1.
- Plates: `y12p-horseshoe-magnet-v1.png` is delivered (brief 189) and inspected 7 Nov; scene 1's bench now fills the frame. The opening frame is v06's final frame (root decision 2), unchanged.
- Core live control (scene 5): an angle dial turns the wire with live θ, I⊥ and F readouts and a live current split (Python: 0.030 N at 30°, 0.052 N at 60°, 0.060 N at 90°, 0 at 0°).
- Hand tags and a pen mark in role colours in every teaching scene (1 to 8 and 13): "N above: B down", "I →", "away from us", "no net charge!", "each one pushed", "can't leave the metal", "t's cancel", "inside only", "cm → m", "inside the field", "across: pushed", "along: ignored", "sin, not angle", "flip one: F flips", "flip both: back", "× 80 turns", "spokes: radial", "all add along the axis", "I to B", "each in the other's field".
- Framed answers: F = BIl (3), 0.060 N (4), 0.030 N, 0.060 N and the syllabus form (5), the direction (6), 1.0 N (7), every feedback result. New crossed slips: "the wire is charged" (2), "l = 30 (cm left in): F = 6.0 N" (4), "l = one turn: F = 0.013 N" (7).
- Scene 6's axes carry "one common rule; others give the same direction" (root decision 3); the scene 4 diagram and scene 6 inset grow to about 40% and 35% of the frame.
- Feedback scenes 10 and 12 keep a full-text strip with a navy givens strip and the enlarged card diagram on the answer side (both cards already carry a picture).
- Scene 8: the memory aid sits in a framed card.
- Key notes: four long items (about 600 characters) cut to five short bullets (about 240 characters) with the framed memory card; quiet hold about 60 s.
- Type sizes stated. Review evidence path corrected to the science-check file.

New plate requests: none (the horseshoe magnet requested in Revision 1 is delivered).

Counts: 6,005 stated (joined; 5,992 scene sum) to 5,992 characters (scene sum, narration unchanged); about 540 s to about 541 s.

## Revision 3 (13 Nov 2026)

Visual-standard top-up to the checklist used for Year 11 Physics, Biology and Chemistry, with root rules R1 to R4. Visuals only: no narration line changed (checked by hash against a baseline taken before the first edit).

Changes:
- New section "Visual upgrade (Revision 3)": the stage list with times, the simulation engines named, and the standing rules (R1 dark-ink answer frames and slate mistakes, R2 solid join frames, no coded real objects, question cards, the notes scene).
- Simulation: the hook circuit (switch closing, current stepping up) is tied to the circuits engine; the angle dial stays lesson-coded.
- Scene 1: the coded support bar becomes the painted boss, crossbar and stand.
- Scene 8: "red crossing on" a chip is now "through the chip" (visual text only, for the checking script).
- Question cards: both already carry diagrams and both feedback scenes already carry givens strips.
- Key notes: already five one-line bullets with a memory card; the card sits beside them and the notes scene is 45 s (it was 60 s).

New plate requests: none.

Kit gaps: no engine draws the magnetic field of a magnet or a current, or the force on a wire in it; the field arrows, cross grids and force arrows are lesson-coded.

Joins: the opening frame and the final frame are unchanged word for word; builders draw both solid (R2).

Counts: 5,992 characters, unchanged; about 526 s (it was about 541 s; the notes hold falls from 60 s to 45 s).

Speech changes needed: none.

Calls for root: none.

Root label edit (21 Nov 2026, Claude recording-readiness check): records root's earlier 21 Nov course-label edit (commit 0d345c3a, "you'll also see it written as ..." in place of a syllabus reference) and corrects the headline count. No module numbers in narration or on-screen chips, so one take serves the 2017 and 2025 courses. Narration now 5,996 characters (headline was 5,992; scene sum before this edit 5,996); bold cues keep their order.

## Coherence audit fix (24 Nov 2026)

From `../checks/phys-y12-coherence-audit-2026-11-23.md` U-S2. Scene 5 gains one clause at the angle step: "Cos is close, so the part across the field, opposite theta, takes sine." with a small recall chip on screen. Total 6,068 characters (was 5,996). The prepared inputs in `p-y12-m6-v07/` predate this edit and must be regenerated before voicing.

## Revision note (root, 25 November 2026): opening frame heading

The built m6-v06 final frame (this video opens on it) carries this lesson's learner question as its heading: "Why does a current-carrying wire feel a magnetic force?". No narration change. This section overrides earlier text.

## Revision (30 November 2026, root, brief 286): pre-voicing rewording

Each change avoids a recogniser trap seen in Physics P5 voicing (work/trap-scan/physics-p6-p8-2026-11-30.md). Every cue phrase is kept at the same occurrence. Meaning and teaching are unchanged or clearer.

- `palm-rule` (too -> two ("so the two" follows)): "but their charge is negative too, so the two flips cancel." becomes "but their charge is also negative, so the two flips cancel."
