# Year 12 Physics M6 V16: The split-ring DC motor. How does a split-ring motor keep turning? (design)

Status: Revision 3 (13 Nov 2026): visual-standard top-up (stage list, question-card pictures, givens strips, five-line notes, simulation engines named, root rules R1 to R4), visuals only. Narration unchanged. Needs a Codex error check before plates and voicing. Previously Revision 2 (7 Nov 2026): brief 190 findings resolved and visual upgrade to maths-visual-standard.md.

Narration 6,527 characters (recounted 24 Nov 2026 after the coherence audit U-S2 "Cos is close" recall; was 6,450), 16 scenes, about 556 s, counted by script with the build parser rules (total = sum of scene strings; see "Narration length estimate"). Opens on v15's final frame.

Scope: sixteenth video of Year 12 Physics Module 6 (Electromagnetism, Physics Stage 6, 2017 syllabus), inquiry question "How has knowledge about the Motor Effect been applied to technological advances?". Templates as `phys-y12-m6-v07.md` and `phys-y12-m6-v12.md`; `math-a12-d10.md` for the calculation layout. No pre-design pack exists; the pack work is done here. Site lessons read in full (6 Nov, read-only, through the brief 168 text extracts `work/brief168/module6-lesson09.sa.txt` and `module6-lesson10.sa.txt`, hashes checked against the live files): lesson 09: orient and set convention (prediction, warm-up, intentions with τ = nBAI cos θ, vocabulary, misconceptions), derive and calculate torque (horseshoe-magnet loop, τ = nBAI cos θ, Figure 1, worked example 50 turns, MC), analyse the radial field (Figure 2, commutator, HSC tip, true/false), investigate and map angles (interactive, equivalent conventions τ = nBIA sin α), apply torque calculations (current and resistance condition, Activity 1), respond and consolidate (Activity 2, synthesis, copy into books, odd one out, "Analyse 6 marks", "Account 5 marks"), practice (Q1, Q2 and model answers), review; lesson 10: orient and compare (prediction, warm-up, intentions, vocabulary, misconceptions), DC structure and commutation (motor card, field and coil, contacts and switching, radial-field model, Stop and Check, MC), back emf overview, induction motor overview, compare and select, apply and consolidate, practice, review: `C:/Users/kygs/teaching-app-fix/subjects/physics/year12/module6/lesson09.sa.html`, SHA256 `511aaa66aed6d07ee4cb4a816dfa98a00e6972e247c67cdcb9d1971db16575ff` (stale: hashed against the old C:/Users/kygs/hscscience copy; not re-hashed against teaching-app-fix, 24 Nov 2026), and `.../lesson10.sa.html`, SHA256 `736384e8c6b6ea3e705767d723a0ee76e77ccceae7ab2d40f7f297065de8d36f` (both recomputed 6 Nov; match the route). Route entry: `phys-y12-m6-v16`, sections `derive-and-calculate-torque` (lesson 09) and `dc-structure-and-commutation` (lesson 10). Route start: "Start from the physical case in the learner question; recall only the earlier result needed for it." Route stop: "Connect two wire forces to loop torque nIAB sin theta with the area-normal convention; explain commutator reversal and dead points. Stop before back emf." Next: "phys-y12-m6-v17: Why does a spinning DC motor draw less current?"

Owner rules applied: as v07 and v12 (2017 syllabus quoted exactly; no people, hands, faces or body outlines: no hand rule is drawn, the force direction is given by v07's labelled coded axes and the coil is set turning by the current alone; the demonstration motor and the lab power pack are painted plates (one new, one reused), scaled uniformly, never stretched; the end-on coil, field, current symbols, force arrows, area normal, lever arms, torque graph, commutator close-up and calculation strips are coded, HSC style; B along the screen shown by slate lines, current out of the screen a dot and into the screen a cross; every number recalculated in Python; syllabus and data-sheet symbols τ = nIA⊥B = nIAB sin θ, F = lIB sin θ; a 3 s prediction; "Pause here to answer." with a 10 s countdown; brief feedback with one crossed-out mistake; original attempts; Australian spelling; no em dashes). Recalled, not re-taught: v07 (the motor effect F = lIB sin θ, force at right angles to I and B, direction from the coded axes), v09 (the area normal and θ measured from it; "Face on, full flux. Edge on, no flux."), Module 5 v09 (torque τ = rF sin θ, "Push square, push far."), Year 11 (rotational inertia in words: a turning object keeps turning).

Syllabus content (Physics Stage 6 (2017), Module 6; ledger id `P6-IQ4-01`), quoted from the route JSON `syllabusActions`:

- `P6-IQ4-01`: "investigate the operation of a simple DC motor to analyse:" "the functions of its components", "production of a torque τ=nIA_(⊥)B=nIABsinθ", "effects of back emf (ACSPH108)"

Source: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/physics-stage-6-syllabus-2017.docx (page 57)

This video covers the first two examples; "effects of back emf" is v17's (route split). The ledger marks `P6-IQ4-01` as a practical ("investigate"); the route lists no practical for v16, so the investigation is left to the practical plan (open decision 3).

**Boundary:** starts on v15's final frame (power point, lab power pack, leads to a simple DC motor whose coil spins, "?" over the split ring and brushes). Teaches: the observation (a coil connected straight to the supply rocks and stops face on to the poles; with the split ring it keeps turning); the parts (field magnets, coil, axle, split-ring commutator, brushes) and their functions; the two long sides carry opposite currents, so they feel opposite forces (v07), a pair that turns the coil; the end sides give no turning effect; the torque of the pair from τ = rF sin θ: τ = nIAB sin θ, θ between the area normal and B, A⊥ = A sin θ; maximum edge on, zero face on (the dead point), the contrast with flux; the site worked example (50 turns, 4.0 cm × 3.0 cm, 3.0 A, 0.20 T: 3.6 × 10⁻² N m; plane at 30° to B, so θ = 60°: 3.1 × 10⁻² N m); the plane-angle trap; without a commutator the torque reverses past the dead point, so the coil rocks and stops; the split ring reverses the current every half turn, so the torque keeps the same sense; inertia carries the coil through the dead point; several coils and a radial field smooth the torque (named). Stops before back emf, the current drawn and stall current (v17), and AC motors and generators (v18 onwards).

## Decisions

- **Learner question (route wording kept).** "How does a split-ring motor keep turning?" is causal. The answer, built in order: two opposite forces on the coil's sides make a torque (3, 4); that torque falls to zero face on and would reverse after it (5, 7); the split ring swaps the coil's connections at that moment, reversing the current, so the forces swap and the torque keeps turning the same way (8); the coil's inertia carries it through the zero (8).
- **Hook (site lesson 09 Analyse step 5 and lesson 10 "hidden problem"; original staging).** v15's motor, then the same coil wired straight to the supply (no split ring; coded leads straight to the coil's ends, which can only swing so far). 3 s prediction: "keeps spinning", "rocks then stops", "doesn't move". The coil swings, overshoots, rocks back and settles face on to the poles. Back on the split ring, it spins. This makes the split ring's job the question.
- **Parts and functions (syllabus "the functions of its components"; site lesson 10 "Field and coil", "Contacts and switching").** Named on the new painted demonstration motor plate with pen arrows: field magnets (provide B), coil or armature (carries the current that feels the forces), axle (lets it turn), split-ring commutator (two half rings that turn with the coil), brushes (fixed sliding contacts that carry current to the turning ring). "Armature" given as the other name once.
- **Forces on the sides (v07 recalled).** End-on coded view: the two long sides cross the field at right angles; their currents run opposite ways (one out of the screen, one in), so their forces are opposite (amber, up and down). The short end sides: their forces act along the axle and give no turning effect (site Analyse step 2). Direction from v07's coded axes, "thumb I, fingers B, palm F" named in words only (root decision 3).
- **Torque derivation (route "nIAB sin theta with the area-normal convention"; Module 5 v09 and v09 recalled).** Each long side is r = w/2 from the axle and feels F = nIlB (n turns, v07's F = lIB with n wires). The angle between r and F equals θ, the angle between the area normal and B (shown by rotating both arrows together; author note a). τ = 2 × (w/2) × nIlB × sin θ = nI(lw)B sin θ = nIAB sin θ. On screen also "= nIA⊥B, A⊥ = A sin θ" so the data-sheet form is recognised (author note b).
- **Edge on and face on (new contrast with v09's aid).** θ = 90° (normal across the field, the coil's plane along the field, "edge on"): torque maximum, nIAB. θ = 0° (normal along the field, "face on"): the forces pull along the coil's plane through the axle, torque zero: the dead point. Spoken contrast: in video nine, face on gave full flux; here face on gives no torque. Site misconception: "Maximum flux corresponds to zero torque".
- **Angle convention (site lesson 09 uses the plane angle and cos; open decision 1).** The video uses the syllabus and data-sheet form, θ from the area normal. One sentence in scene 6 warns that some books measure the angle from the coil's plane and use cos, so "always check which angle". The site's worked example (θ = 30° between the plane and B) is presented as "the plane is at thirty degrees to the field, so the normal is at sixty", giving the site's 3.1 × 10⁻² N m.
- **Worked example (site lesson 09, unchanged values).** 50 turns, 4.0 cm × 3.0 cm, 3.0 A, 0.20 T: A = 1.2 × 10⁻³ m², τ_max = 3.6 × 10⁻² N m; plane at 30° to B: θ = 60°, τ = 3.6 × 10⁻² × sin 60° = 3.1 × 10⁻² N m. Two stages, area conversion in the givens.
- **The problem and the fix (route "explain commutator reversal and dead points"; site lesson 10 DC structure; lesson 09 radial field card).** Without a commutator, past the dead point the same current gives the same force directions, but the sides have swapped over, so the torque turns the coil back: it rocks and settles (author note c, friction). With the split ring, each half ring is joined to one end of the coil and turns with it; the brushes stay put; at the dead point the brushes cross the gaps and swap halves, so the current in the coil reverses, the forces reverse, and the torque keeps its sense. A τ against angle graph changes from a sine wave (rock) to a train of positive humps (spin). The coil's inertia carries it across the dead point, while the brushes briefly touch the gaps (no current) (author note d).
- **Smoothing (site HSC tip: radial field and commutator; lesson 10 "multiple coils").** One scene: a coil stopped exactly at the dead point will not start by itself, and the torque pulses; real motors use several coils at different angles (with more commutator segments), and curved pole pieces with an iron core make a radial field that keeps the sides edge on to the field, so the torque stays near maximum. Named and shown, not derived (site lesson 09 `analyse-radial-field` is outside the route sections; open decision 2).
- **Memory aid (scene 10): "Every half turn, flip the current."** See "Memory aid check". The edge on and face on contrast is the scene 5 tag, "Face on, no torque. Edge on, full torque.", and also appears in the key notes as a second line, not as a second aid.
- **Attempts (original, HSC style).** A1 (3 marks): 120 turns, 4.0 cm × 2.5 cm, 1.5 A, 0.25 T, plane at 60° to the field: θ = 30°, τ = 0.045 × 0.50 = 2.3 × 10⁻² N m (2.25 × 10⁻²). Crossed: using sin 60° (3.9 × 10⁻² N m). A2 (3 marks): explain the function of the split-ring commutator. Crossed: "it changes AC into DC" (the site's own MC distractor "Convert AC to DC").
- **Significant figures.** Site values as given (3.6 × 10⁻², 3.1 × 10⁻² N m); A1 to two significant figures (2.3 × 10⁻² N m; 2.25 × 10⁻² shown as the unrounded value).
- **Handoff (route next).** Scene 15 returns to the lab power pack and the spinning motor with a coded ammeter in the supply lead: at switch-on the needle jumps high, and as the coil speeds up the needle settles lower; "?" between. "Why does a spinning DC motor draw less current?". No values, no back emf named. See "Final frame".
- **Colour key (root decision 1):** magnetic field slate lines; current orange (dots and crosses in the end-on view orange); force amber; area normal navy; lever arm r ink dashed; torque graph amber; rotation arrows amber outline; brushes grey; split ring copper.
- **Colour key (Revision 2, fixed for every scene).** As above; θ arcs and n, A givens navy; τ values and the torque readout amber; framed answers in a dark-ink box; crossed chips and their hand tags red. Hand-font tags take the colour of the quantity they mark.
- **Type sizes (Revision 2, 1080p).** Current working line at least 44 px (scene 4's derivation, scene 6 and the feedback rows 52 px; framed "τ = nIAB sin θ" 60 px); live readouts (scene 5 θ, sin θ and τ/τ_max; scene 8 current direction) about 52 px; part labels on the plate 34 px; supporting lines, graph axis labels, givens strips and chips 30 to 36 px; hand-font tags at least 30 px; question text 36 px; nothing a student must read below 26 px. All text above the bottom 12% of the frame.
- **Anchor (Revision 2).** The delivered painted motor `y12p-dc-motor-model-v1.png` (brief 190, inspected: base board, red and blue magnets, copper coil on an axle, two copper half rings with gaps, two brushes) is on screen from the first frame (v15's final frame) and fills scene 2 for the parts; the lab power pack carries the handoff.
- **Simulation (Revision 2).** The core live control is scene 5's angle drag on the end-on coil: θ sweeps 90°, 60°, 30°, 0° while the lever arms shrink, a point rides the τ against θ graph and live readouts update (θ; sin θ 1.00, 0.87, 0.50, 0; τ/τ_max the same). Scenes 1, 7 and 8 keep the rotation model with inertia (rocking without the split ring, spinning with it) and scene 8's linked commutator close-up.
- **Stage changes (Revision 2).** Revision 1 kept the end-on coil for scenes 3 to 5 (about 114 s). Now scene 3 is the end-on coil with forces; scene 4 a clear change to the one-side derivation stage (one side enlarged with r, F and both arcs, algebra at the right); scene 5 the end-on coil with the live graph. Other stages: plate (2), working layout (6), end-on rocking (7), split view (8), three-coil and radial views (9). No set-up runs past about 60 s.
- **Question cards (Revision 2).** Each card arrives with its full text and a small diagram in one move. On the answer side the card shrinks to the top, a givens strip lists the data, the diagram shows the answer, results are framed and one classic slip is crossed.
- **Site sources used:** lesson 09: horseshoe-magnet loop and "couple" (3); vocabulary "Torque", "Number of turns", "Split-ring commutator", "Radial magnetic field" (2, 4, 8, 9); misconceptions 1 and 2 (5, 6); worked example (6); Figure 1's end-on view and force pair at three angles (3, 5); "Equivalent angle conventions" (6); "Analyse 6 marks" steps 2 to 5 (which sides act, the couple, inertia, commutator) (3, 7, 8); "Account 5 marks" (radial field) (9); MC 60° (A1 style). Lesson 10: DC motor card ("hidden problem", half rings, brushes) (1, 2, 8); "Field and coil", "Contacts and switching" (2); MC "purpose of the split-ring commutator" (A2 crossed). Not used: back emf, stall current, induction motors (v17 onwards); the resistance claim in Q2 (v17's territory).
- **Site notes (quoted from site lessons 09 and 10, read 6 Nov; for root to log in `../site-corrections-phys-y12.md` if accepted):**
  1. Error (lesson 09, "Analyse 6 marks" steps 3 and 6): "the torque is $\tau = nIAB\sin\theta$ in the form used here", "with $\theta$ the angle between the plane of the coil and the field". With θ measured from the plane, the torque is nIAB cos θ (the page's own convention); sin θ needs θ from the area normal. The answer then says the torque is maximum "when the plane of the coil lies along the field", where its own formula gives zero. Correction: "τ = nIAB sin θ, with θ the angle between the area normal and the field" (syllabus form), or keep cos θ with the plane angle throughout.
  2. Error (lesson 09, "Account 5 marks" steps 2, 4 and 5): "$\tau = nIAB\sin\theta$, where $\theta$ is the angle between the plane of the coil and the field direction" and "The field is then always in the plane of the coil, so $\theta$ stays at $90^\circ$". If the field lies in the plane, the plane angle is 0°, not 90°. Correction: define θ as the angle between the area normal and the field; then a radial field keeps θ at 90° and sin θ at 1.
  3. Inconsistency (lesson 09, throughout): the page teaches τ = nBAI cos θ with the plane angle, while the syllabus and data sheet give τ = nIA⊥B = nIAB sin θ. The page's "Equivalent angle conventions" note is correct; suggest leading with the syllabus form (θ from the area normal) and giving the cos form as the alternative, so students meet the data-sheet form first.
  4. Mismatch (lesson 09, review): "At the start you were asked about a 50-turn coil of area 2.0 cm² carrying 1.0 × 10⁻¹⁰ A in a 0.15 T field". The opening prediction asks a different, qualitative question, and 1.0 × 10⁻¹⁰ A is implausible for a coil (probably a typing error). The arithmetic for the stated values is correct (1.5 × 10⁻¹³ N m). Correction: align the review with the opening prediction, and use a realistic current (for example 1.0 A gives 1.5 × 10⁻³ N m).
  5. Precision note (lesson 10, `dc-structure-and-commutation`): "the brushes switch from one half-ring to the other ... every half-turn" is right; the card's "as the coil turns through 180°, the forces on its sides would naturally reverse" is loose: without the commutator the forces keep their directions, and the torque reverses because the sides have changed places. Suggest "as the coil turns past the face-on position, the torque would reverse and turn it back".
  6. Checked and correct: worked example (1.2 × 10⁻³ m², 3.6 × 10⁻² N m, 3.1 × 10⁻² N m); MC (0.50 τ_max at a 60° plane angle); Activity 1 (2.4 × 10⁻² N m; 1.7 × 10⁻² N m at 45°; fill-the-gap 10.0 mN m); Q1 (0.12 N m); lesson 10 worked example and practice (1.0 A, 6.0 A; 1.0 A; 5.0 A, 12 V; 9 V and 6 V).
- **Cause chain taught, in order:** (1) without a split ring the coil rocks and stops; with it, it spins (1); (2) the long sides carry opposite currents across the field, so they feel opposite forces (3); (3) the pair of forces, a distance apart, makes a torque, τ = nIAB sin θ (4); (4) the torque is largest edge on and zero face on (5); (5) past face on, the same current would turn the coil back (7); (6) the split ring reverses the current at face on, so the torque keeps its sense, and inertia carries the coil through (8); (7) more coils and a radial field keep the torque large and steady (9).
- **Entry knowledge (route `entryKnowledge`):** v07 (motor effect), v09 (area normal), Module 5 v09 (torque); Year 11: current, circuits, a turning object keeps turning unless something stops it.
- **Learner-visible vocabulary (plain meaning at first use):** DC motor (a device that uses the motor effect to turn electrical energy into rotation, 1); coil or armature (the loop of wire that turns, 2); split-ring commutator (a ring cut into two halves joined to the coil's ends, 2); brushes (fixed contacts that press on the turning ring, 2); torque (the turning effect of a force, recalled, 4); area normal (an arrow at right angles to the coil's face, recalled, 4); dead point (the face-on position where the torque is zero, 5); radial field (a field that points along the coil's plane wherever it turns, 9).
- **Legacy logic ported:** none. The coded family `m6-coil-torque` ("Force pair turns a coil"; limits: "End-on section; angle measured from coil plane; commutator omitted") supplies the end-on section and force pair; its angle readout must be changed to the area-normal convention, and the commutator is added (kit gap 1).
- **New explainer motion:** **end-on coil** (a coded end-on section: the axle as a small circle, the coil as a line through it with a dot side and a cross side, slate field lines left to right, amber force arrows on each side, the navy area normal, ink dashed lever arms, an angle arc for θ between the normal and B, a turning angle driven by a simple rotation model with inertia and a little friction); **commutator close-up** (front view of the split ring: two copper half rings with gaps, two grey brushes, orange current arrows through brush, half ring and coil, the current reversing as the gaps pass the brushes, linked to the end-on coil's angle); **torque graph** (`DataGraph` τ against rotation angle, drawn live with a cursor: a sine wave without the commutator, positive humps with it, a flatter band for several coils); **parts plate with pen arrows**; `AlignedAlgebra`; `NumberTicker`; `Countdown` (3 s in scene 1; 10 s in scenes 11 and 13); `QuestionCard`; `Chip` with `cross`; `KeyNotes`; `Heading`.
- **Board layout:** heading top-left; the end-on coil left of centre; the commutator close-up or graph to the right; everything above the bottom 12% of the frame.
- **Author notes (not learner copy):**
  (a) End-on geometry: axle at the origin, coil plane along unit vector u, area normal n ⟂ u, B along x. The sides sit at ±(w/2)u; the forces are along ±y (⟂ B and ⟂ the current along the axle). The angle between u and y equals the angle between n and x, so each side's torque is (w/2)F sin θ with θ between the normal and B. Two sides: τ = wF sin θ = nIlwB sin θ = nIAB sin θ.
  (b) A⊥ in the data-sheet form τ = nIA⊥B: read as A sin θ, the component of the area vector (A along the area normal) at right angles to B. The narration does not interpret A⊥; the screen shows "A⊥ = A sin θ" only.
  (c) Without a commutator (coil leads free to twist a little, or slip rings on DC), the coil oscillates about the face-on position (θ = 0°, stable) and friction brings it to rest there. θ = 180° is also a zero-torque position but unstable.
  (d) At the dead point the brushes bridge or touch the gaps; with a two-segment commutator the current is briefly zero or the coil briefly short-circuited, depending on brush width. Not taught; the narration says "for a moment no current flows".
  (e) Rotational inertia is not in the Year 12 syllabus as a formula; the narration says "the coil is already turning, so it keeps going through that point".
  (f) Pronunciations: "commutator" (KOM-yoo-tay-tuh); "armature"; "theta"; "N I A B sine theta".
- **Open decisions for root:**
  - **1. Angle convention (root, science check).** This video uses only the syllabus form (θ from the area normal, sin θ), with one warning sentence about the plane angle and cos. The site uses the plane angle and cos throughout lesson 09 (site note 3). Keep (recommended: matches the data sheet and v09), or present both forms equally.
  - **2. Smoothing scene (9) (learning review).** Several coils and the radial field go slightly beyond the route sections but are the site's HSC tip. Keep as one short scene, or cut to a key note if the voiced take runs long.
  - **3. The "investigate" practical (root, coverage check).** `P6-IQ4-01` is flagged as a practical; the route assigns none to v16 or v17. Decide whether a short practical video (building a simple motor, varying current and field) is needed for coverage.
  - **4. New plate `y12p-dc-motor-model-v1` (Codex).** Closed in Revision 2: delivered in brief 190 and inspected.
Main question: *Wire a coil straight to a battery between two magnets, and it rocks and stops. Add a split ring, and it spins. What does the split ring do?*
Entry knowledge: motor effect (v07); area normal (v09); torque (Module 5 v09).
Stops after: parts and functions, the force pair, τ = nIAB sin θ, edge on and face on, the worked example, the plane-angle trap, rocking without a commutator, current reversal every half turn, inertia, smoothing named. No back emf.
Handoff: v17, why a spinning DC motor draws less current.

## Visual upgrade (Revision 3)

The Revision 2 visual upgrade is already written into each scene's Visual line (anchor, simulation, colour roles, hand tags, framed answers). This section tops the design up to the checklist used for Year 11 Physics, Biology and Chemistry, and applies root rules R1 to R4 (`../checks/root-acceptance-y11-upgrade-12-nov.md`). Where a scene has an "Upgrade (Revision 3)" paragraph, it adds to the Visual and wins wherever the two differ. No narration line changed.

- **Board stages.** (A) last time's frame: the painted motor beside the power pack, then the three-quarter schematic, scene 1 (about 38 s); (B) the painted motor filling the stage for its parts, scene 2 (about 34 s); (C) the end-on coil with its two forces, scene 3 (about 40 s); (D) the one-side derivation stage, scene 4 (about 37 s); (E) the end-on coil beside the live torque graph, scene 5 (about 38 s); (F) the working layout, scene 6 (about 53 s); (G) the end-on coil without a split ring, scene 7 (about 31 s); (H) the split view with the commutator close-up, scene 8 (about 41 s); (I) the smoothing view, scene 9 (about 31 s); (J) the memory card, scene 10 (about 12 s); question and feedback cards; the handoff; the notes board. No set-up runs past about 53 s, so no cut was needed.
- **Simulation engines (`src/explainer/sims/`).** No engine fits. The torque readouts and the scene 5 angle drag are exact arithmetic (τ = nIAB sin θ) and stay lesson-coded. The turning coil itself (it rocks and stops without the split ring in scene 7, and keeps turning with it in scene 8) is a lesson animation: no engine turns a body under a torque. The circuits engine can draw the supply, ammeter symbol and motor in the handoff, but its motor is a resistance only, so the needle that jumps high and then settles is not taken from it.
- **Answer frames and mistakes (root rule R1).** Every answer sits in a dark-ink frame with an ink tick. Every mistake takes a slate scribble and a slate hand tag; "not possible" takes a slate cross. This overrides any red crossing, strike, chip or tag in the Visual lines and in "Colour roles". Red and green keep only their subject meanings.
- **Solid ink (root rule R2).** The opening frame and the final frame are drawn solid in full ink wherever a line calls part of them "faint", "ghost", "pale", "dim" or "grey", so both sides of each join match. Text a student must read is never faint: an earlier row that "dims" stays solid at a smaller size, and an earlier path that "stays faint" is a thin solid line in its role colour.
- **No coded drawings of real objects.** Apparatus and real objects are painted plates (the `y12p-` set or existing plates), scaled uniformly and never stretched. Exam-style outlines (ground, walls, cliffs, bench edges), vectors, field lines, graphs and circuit symbols stay coded, as root decision 3 for this course records.
- **No video numbers on screen.** Where a Visual line tags something with a video code, the on-screen words say "last time", "an earlier video" or "next time". Video codes in this document are notes for the builder.
- **Question cards.** Each attempt card arrives whole (sentences 38 px) with a picture from its first frame. The picture is answer-free: nothing on it can be counted, measured or read off to get the answer. Method aids (ledgers, formula strips, memory cards) are hidden while a countdown runs; every supplied value and condition stays on the card. Each feedback scene keeps a navy givens strip from its first frame.
- **Notes scene.** Five one-line bullets (95 characters or fewer, 34 px, role colours), the framed memory card beside them, and a notes scene of 45 s in all.
- **Schematics stay coded; apparatus is painted.** The end-on coil, the pole blocks, the field lines, the ring close-ups and the circuit symbols are exam-style schematics and stay coded. Every real piece of apparatus on a bench (motor, flywheel, meters, supply, pulley, masses, oscilloscope) is its painted plate.

## Script and shots

Cue words in **bold** trigger the visual change. Exact frames are set from the recording's word timings. Screen symbols in italic: *τ*, *n*, *I*, *A*, *B*, *θ*.

### 1. hook (rock or spin?)
> Here's the simple motor from last time, running from the lab power pack. Its coil spins, round and round. Now let's change one thing. Take away the split ring, and connect the coil's two ends straight to the supply. Switch it on. Will it keep spinning, rock back and forth and stop, or not move at all? Make your **prediction**. It swings round, overshoots, swings back, and stops, with its face towards the **magnets**. Put the split ring back, and it spins **again**. So how does a split-ring motor keep turning?

Visual: opens on v15's final frame (see "Opening frame"; the painted motor `y12p-dc-motor-model-v1.png` beside the lab power pack); the chip becomes the heading: "How does a split-ring motor keep turning?". On "Its coil spins" the amber rotation arrow circulates; amber hand tag "spins". On "Take away the split ring" the plate cross-fades to the coded three-quarter motor schematic at the same size (pole blocks "N" left, "S" right, slate field lines, rectangular coil on an axle, split ring and brushes at the front); the split ring and brushes fade out and two coded leads run straight to the coil's ends (red hand tag "no split ring"). On "prediction" a 3 s `Countdown` beside chips "keeps spinning", "rocks and stops", "doesn't move". On "magnets" the coil swings about 120°, overshoots, swings back with smaller swings and settles face on to the poles; the "rocks and stops" chip ticks and a red pen ring circles the settled coil. On "again" the split ring and brushes return, and the coil spins continuously with the amber rotation arrow. No hand appears; the supply switch on the pack changes state.

### 2. the parts
> Let's name the parts. The magnets provide the magnetic field. The coil, also called the armature, carries the current, and it's free to turn on an **axle**. At one end of the axle is the split-ring commutator. It's a ring cut into two halves, and each half is joined to one end of the coil, so the halves turn with the **coil**. Pressing on the ring are two brushes. They stay still, and they carry current from the supply into whichever half they're **touching**.

Visual: clear change: the painted plate `y12p-dc-motor-model-v1.png` fills the stage (about 70% of the frame width). On "The magnets provide the magnetic field" a navy pen arrow and label (34 px) "field magnets: provide B" with a few slate field lines between the poles. On "axle" pen arrows and labels "coil (armature): carries the current" (orange) and "axle". On "coil" a coded close-up inset (about 380 px) of the split ring: two copper half rings with two gaps, each half joined by a short orange line to one end of the coil, label "split-ring commutator: two half rings, turn with the coil"; copper hand tag "turns with the coil". On "touching" two grey brushes press on opposite sides of the ring, label "brushes: fixed contacts", grey hand tag "stay still", orange current arrows from the pack's red lead through one brush into one half ring.

### 3. two forces on the coil
> Now look at the coil end on, along the axle. Its two long sides cross the magnetic field at right angles. Current comes out of the screen in one side, and goes into the screen in the other. As we've seen, each side feels a force at right angles to both the current and the **field**. And because the currents run opposite ways, the forces point opposite ways, one up, one **down**. Two equal, opposite forces, a distance apart. That pair turns the **coil**. The short end sides don't help, because their forces just push along the **axle**.

Visual: camera turns to the end-on coil (coded, a new set-up, about 600 px across): the axle a small circle at the centre, the coil a line through it at θ = 90° (edge on), its left side a dot (orange "current out of the screen"), its right side a cross ("into the screen"), slate field lines left to right ("B"). On "field" v07's coded axes appear small beside the left side ("I", "B", "F"; palm rule named in words only), and an amber force arrow appears on the left side, pointing up. On "down" an amber arrow on the right side points down; labels "F = nIlB" on each; amber hand tag "opposite currents, opposite forces". On "coil" an amber curved arrow round the axle, tag "turning pair", and an amber pen bracket joining the two forces. On "axle" a small three-quarter inset (about 300 px) of the rectangular coil shows the two short end sides with small amber arrows along the axle direction, equal and opposite, tag "no turning effect".

### 4. how big is the torque?
> How strong is that turning effect? You've met torque before: it's r F sine theta. Each long side is half the coil's width from the axle, and with n turns, its force is n I l B. Here's the neat part. The angle that matters turns out to be the angle between the field, and the coil's area normal, the arrow at right angles to its face, the same normal we used for **flux**. Add the two sides, and the width times the length is the area. Cos is close, so the turning part of each force, opposite theta, takes sine. So the torque is n I A B sine **theta**. That's the form we'll **use**, with theta measured from the normal.

Visual: clear change to the one-side derivation stage (a new set-up): the left side of the end-on coil enlarged at the left (about 55% of the frame) with the axle, its amber force arrow and the slate field; algebra at the right. On "it's r F sine theta" a chip "τ = rF sin θ (met before)". On "half the coil's width" an ink dashed lever arm "r = w/2" from the axle to the side; ink hand tag "half the width". On "n I l B" the force label pulses. On "flux" the coil rotates to about 50° and the navy area normal appears at the axle, at right angles to the coil; an angle arc "θ" between the normal and B; as the coil turns, the angle between r and F (shown by a second arc) stays equal to θ (author note a); navy hand tag "same angle". On "Cos is close" the amber force on the enlarged side resolves into a grey part along the coil's face, through the axle, "F cos θ: next to θ, no turning", and an amber part at right angles to the lever arm, "F sin θ: opposite θ, turns", with a small recall chip (the m5-v02 card style) "Cos is close" (coherence audit U-S2, 24 Nov 2026). On the bold "theta" `AlignedAlgebra` (52 px): "τ = 2 × (w/2) × nIlB × sin θ = nI(lw)B sin θ = nIAB sin θ" with "lw = A" circled by a navy pen ring; the result in a dark-ink frame (60 px). On "use" the strip shows the form "τ = nIA⊥B = nIAB sin θ" with a small tag "A⊥ = A sin θ; θ: area normal to B".

### 5. edge on and face on
> So where is the torque biggest? When the coil is edge on to the field, its normal is at ninety degrees to the field, sine theta is one, and the torque is the maximum, n I A **B**. As it turns, the torque gets smaller. When the coil is face on to the field, the normal points along the field, theta is zero, and the two forces pull straight through the axle. The torque is **zero**. This is called the dead **point**. Notice the contrast with flux. Face on gave full flux, but here face on gives no **torque**.

Visual: clear change back to the whole end-on coil (left) with a `DataGraph` "τ against θ" (right, about 800 px wide) drawing live. On "When the coil is edge on to the field" the live angle drag starts at θ = 90°: readouts (52 px) "θ = 90°", "sin θ = 1.00", "τ = 1.00 τ_max". On "B" at θ = 90° the forces' lever arms are longest; graph point "τ_max = nIAB", framed. On "As it turns" the drag sweeps through 60° and 30° (readouts "sin θ = 0.87", "0.50"; "τ = 0.87 τ_max", "0.50 τ_max") while the lever arms shrink and the forces stay vertical; navy hand tag "forces stay vertical, arms shrink". On "zero" at θ = 0° both force arrows lie along the coil line through the axle; readouts "sin θ = 0", "τ = 0"; graph point "τ = 0". On "point" label "dead point (face on)" with a red pen ring. On "torque" a two-row chip: "face on: full flux (video 9), zero torque"; "edge on: zero flux, full torque".

### 6. worked example
> Let's do one. A coil has fifty turns, each four point zero centimetres by three point zero centimetres. It carries three point zero amps in a field of zero point two zero tesla. The area is one point two times ten to the minus three square metres. Multiply n, I, A and B, and the maximum torque is three point six times ten to the minus two newton **metres**. Now the coil's plane is at thirty degrees to the field. Careful, that's the plane, so the normal is at sixty **degrees**. The torque is three point six times ten to the minus two, times sine sixty, three point one times ten to the minus two newton **metres**. Some books and data sheets measure the angle from the plane and use cos. Always check which angle you're **given**.

Visual: board change to the working layout (g01 layout), the end-on coil small at the top left. Task strip (36 px): "Find the maximum torque, then the torque when the coil's plane is at 30° to B." Equation strip: "τ = nIAB sin θ (θ: area normal to B)". Givens card grouped and coloured: navy "n = 50", navy "coil 4.0 cm × 3.0 cm → A = 0.040 × 0.030 = 1.2 × 10⁻³ m²", orange "I = 3.0 A", slate "B = 0.20 T". On the first "metres" `AlignedAlgebra` (52 px) "τ_max = 50 × 3.0 × 1.2 × 10⁻³ × 0.20 = 3.6 × 10⁻² N m" in a dark-ink frame; a chip "A = 4.0 × 3.0 = 12 → τ = 360 N m" fades in and is crossed in red (red hand tag "convert cm to m first"). On "degrees" the small coil shows the plane at 30° to B and the normal at 60°, navy hand tag "θ = 90° − 30° = 60°". On the second "metres" "τ = 3.6 × 10⁻² × sin 60° = 3.1 × 10⁻² N m" in a dark-ink frame. On "given" a small chip (30 px) "plane angle α: τ = nIAB cos α (same answer)".

### 7. why it rocks without a split ring
> Now back to the hook. Without a split ring, the current in each side never changes direction. The coil turns towards face on, and its inertia carries it past the dead point. But now the sides have swapped places. The side on the left is now on the right, still with the same current and the same force. So the torque now turns the coil **back**. It swings back and forth, and friction stops it face on. That's the **rocking**.

Visual: board change back to the end-on coil, no split ring (red tag "no split ring"), with the torque graph at the right. On "never changes direction" the dot side and cross side are tinted so they can be followed; orange hand tag "same current, always". On "carries it past the dead point" the coil turns through θ = 0 to about −40°; the graph continues below the axis (a sine wave crossing zero). On "the sides have swapped places" the dot side, now on the right, still has its force pointing up; the cross side, now on the left, still down; amber pen arrows trace the swap. On "back" a reversed amber turning arrow, tag "torque reverses". On "rocking" the coil oscillates with decreasing swings about face on and stops; the graph shows a damped trace about zero; red hand tag "rocks and stops face on".

### 8. what the split ring does
> The split ring fixes this. Watch the brushes. As the coil reaches the dead point, the gaps in the ring pass the brushes, and each brush moves onto the other half of the **ring**. That swaps the connections, so the current in the coil **reverses**. Now the side on the left has the force upwards again, and the torque keeps turning the coil the same **way**. For a moment, right at the dead point, no current flows. But the coil is already turning, so it keeps going through that point. Every half turn, the same thing happens, so the coil keeps **turning**.

Visual: split view (a new set-up): the end-on coil on the left, the commutator close-up (about 450 px) on the right, linked to the same angle; the torque graph as a strip along the bottom. On "Watch the brushes" the brushes highlight with a grey pen ring. On "ring" the gaps reach the brushes exactly at θ = 0 and each brush passes onto the other half ring. On "reverses" the orange current arrows in the close-up reverse, and in the end-on view the dot side becomes a cross and the cross side a dot; orange hand tag "current flips". On "way" the left side's amber arrow points up again and the turning arrow keeps its sense; the graph now shows a positive hump after zero instead of a negative one (tag "torque keeps its sense"). On "no current flows" at the gap the current arrows vanish for a moment, tag "for a moment: I = 0, τ = 0". On "turning" the coil spins through several half turns, the graph builds a train of positive humps, tag "split ring: reverses the current every half turn".

### 9. smoother motors
> A simple motor like this still has a weak spot. Its torque pulses, and if it stops exactly at the dead point, it won't start by itself. Real motors use several coils at different angles, so one coil is always near its best position. And curved magnets around an iron core keep the coil's sides edge on to the field almost all the way round. That's called a radial field, and it keeps the torque close to its **maximum**.

Visual: the stage changes to the smoothing view (a new set-up). On "Its torque pulses" the hump train pulses; amber hand tag "pulses". On "it won't start by itself" the coil parks at θ = 0, the brushes on the gaps, a tag "stopped at the dead point: τ = 0". On "several coils at different angles" a three-coil end-on view (three lines through the axle at 60° to each other) and a six-segment commutator; the graph's humps overlap into a flatter band. On "curved magnets around an iron core" the pole blocks redraw as curved pole pieces around a coded iron cylinder, slate field lines radial in the gap; the coil sides stay in the radial field as it turns, the normal stays at 90° to the local field; slate hand tag "always edge on". On "maximum" the graph flattens near τ_max with an amber pen bracket; tag "radial field: θ stays near 90°".

### 10. a way to remember
> Here's a way to remember the split ring's job. Every half turn, flip the current. Flip the current, and the forces flip, so the torque keeps turning the same **way**.

Visual: board clears to the commutator close-up beside the end-on coil. On "Every half turn" the coil turns half a turn; on "flip the current" the current arrows reverse; on "the forces flip" the amber arrows swap. On "way" a framed memory card writes in hand lettering (52 px, orange and amber; the same card is reused on the notes screen): "Every half turn, flip the current." with the turning arrow keeping its sense under it. Hold about 2 seconds.

### 11. attempt 1 (countdown, 10 seconds)
> Your turn. A rectangular coil of one hundred and twenty turns measures four point zero centimetres by two point five centimetres. It carries one point five amps in a uniform field of zero point two five tesla. Calculate the torque when the plane of the coil is at sixty degrees to the field. Pause here to answer.

Visual: `QuestionCard` (subject "Physics") arrives with its full text and diagram in one move (question text 36 px), worded as printed: "A rectangular coil of 120 turns measures 4.0 cm × 2.5 cm. It carries a current of 1.5 A in a uniform magnetic field of 0.25 T. Calculate the magnitude of the torque on the coil when the plane of the coil makes an angle of 60° with the magnetic field. (3 marks)" A small coded end-on sketch: the coil line at 60° to the field lines, the plane angle marked "60°", no normal drawn. The full question stays on screen. Countdown ring full from "Pause here to answer." for 10 seconds. Nothing answer-bearing.

### 12. feedback 1 (brief)
> The area is one point zero times ten to the minus three square metres. The plane is at sixty degrees to the field, so the normal is at thirty **degrees**. So the torque is n I A B, times sine thirty, which is two point three times ten to the minus two newton **metres**. The classic slip is putting sine sixty straight into the formula, which gives three point nine times ten to the minus **two**.

Visual: card shrinks to the top; a givens strip (36 px): navy "n = 120, 4.0 cm × 2.5 cm", orange "I = 1.5 A", slate "B = 0.25 T", navy "plane at 60°"; the end-on sketch moves to the right at 300 px. On "degrees" (52 px) "A = 0.040 × 0.025 = 1.0 × 10⁻³ m²; θ (normal to B) = 90° − 60° = 30°" with the navy normal added to the sketch and its 30° arc. On "metres" "τ = 120 × 1.5 × 1.0 × 10⁻³ × 0.25 × sin 30° = 2.25 × 10⁻² ≈ 2.3 × 10⁻² N m" in a dark-ink frame. On "two" a chip "τ = 0.045 × sin 60° = 3.9 × 10⁻² N m" fades in and is crossed in red (caption "θ is measured from the area normal"). Hold about 1 second.

### 13. attempt 2 (countdown, 10 seconds)
> Last one. Explain the function of the split-ring commutator in a simple DC motor. Pause here to answer.

Visual: `QuestionCard` arrives with its full text and diagram in one move (question text 36 px), worded as printed: "Explain the function of the split-ring commutator in a simple DC motor. (3 marks)" A small coded front view of a split ring and two brushes, unlabelled. The full question stays on screen. Countdown ring full from "Pause here to answer." for 10 seconds. Nothing answer-bearing.

Upgrade (Revision 3): The card's picture is the commutator end of the painted motor (`y12p-dc-motor-model-v1.png`, cropped at uniform scale to the two half rings and the brushes, about 300 px wide), unlabelled, in place of the coded front view. It is on screen from the first frame. No current arrows are drawn. The memory card is hidden.

### 14. feedback 2 (brief)
> Without it, the torque on the coil would reverse each time the coil passed face on, so it would rock and stop. The split ring turns with the coil, and every half turn, it swaps which half touches each brush. That reverses the current in the **coil**, so the forces reverse, and the torque keeps acting in the same direction, giving continuous rotation. The classic slip is saying it changes AC into DC. The supply is already **DC**.

Visual: card shrinks to the top; a givens strip (36 px): "simple DC motor", "split-ring commutator", "function"; "function" underlines. The answer-side picture (about 400 px): the commutator close-up linked to a small end-on coil, current arrows reversing as the gaps pass the brushes. On "Without it" (44 px) "without: τ reverses past the dead point → rocks". On "coil" "every half turn: connections swap → I in the coil reverses → forces reverse" and the picture's arrows flip. On "giving continuous rotation" "τ keeps the same sense → continuous rotation" in a dark-ink frame. On "DC" a chip "it changes AC into DC" fades in and is crossed in red (caption "it reverses the current in the coil"). Hold about 1 second.

### 15. handoff
> So a split-ring motor keeps turning because the forces on its coil make a torque, and the split ring flips the current every half turn, so that torque never turns it back. Now put an ammeter in the supply lead, and switch on. At first the current is large. But as the coil speeds up, the current **falls**, even though the supply hasn't changed. So why does a spinning DC motor draw less **current**?

Visual: board clears (camera change) to the final layout: at the left the lab power pack plate (`phys-y11-low-voltage-supply-v1.png`) with red and black coded leads; a coded ammeter symbol (a circle with "A" and a needle) in the red lead; at the right the coded three-quarter motor schematic (pole blocks "N" and "S", slate field lines, the coil on its axle, split ring and brushes at the front), orange current dots in the leads. On "put an ammeter in the supply lead" the ammeter draws into the red lead. On "switch on" the pack's switch changes state (no hand); the ammeter needle jumps high and a ghost copy of the needle stays there, labelled "at switch-on"; the coil starts slowly. On "falls" the coil speeds up (amber rotation arrow speeding up), the current dots thin and the live needle settles at a lower reading, labelled "spinning"; a "?" appears between the two needles. No values. On "current" a chip "Next: why does a spinning DC motor draw less current?". Hold about 2 seconds. This is the final frame (see "Final frame").

### 16. key notes (quiet, hold about 45 seconds)
Heading on screen: "Key notes: what to write in your book".
> Here are the key notes. Pause the video if you need more time to copy them.

1. Split ring: two half rings turn with the coil; brushes stay still.
2. Opposite currents in the long sides: opposite forces, a turning pair.
3. τ = nIAB sin θ, θ from the area normal to B.
4. Edge on: maximum torque. Face on: zero (dead point).
5. Inertia carries the coil through the dead point.

Memory aid (framed card under the notes, hand lettering as in scene 10): *Every half turn, flip the current.* Second line on the card: *Face on, no torque. Edge on, full torque.* Notes in the role colours, 34 px; about 290 characters of bullet text; no paragraphs.

## Teaching checks

- **Does it explain causes?** Why the coil turns: opposite currents, opposite forces, a turning pair (3). Why the torque changes with angle: the lever arm of each force, captured by sin θ (4, 5). Why it rocks without a commutator: the sides swap places while the forces do not (7). Why the split ring works: it reverses the current at the dead point (8). Why it gets through the dead point: it is already turning (8).
- **Misconceptions addressed:** torque is largest face on, where the flux is largest (5, site misconception 1); θ is the plane angle in the sin form (6, 12 crossed); the commutator converts AC to DC (14 crossed); the commutator reverses the direction of rotation (8, 10); the end sides contribute torque (3).
- **One idea at a time:** the observation (1), parts (2), forces (3), torque formula (4), angle dependence (5), the example (6), rocking (7), the split ring (8), smoothing (9).
- **Video makes it easier:** the end-on coil with forces staying vertical while the lever arms shrink (5); the live τ against angle graph changing from a sine wave to positive humps (5, 7, 8); the linked commutator close-up with the current arrows flipping as the gaps pass the brushes (8); the dot and cross swapping (8).
- **Response opportunity:** one prediction (3 s) and two unseen HSC-style tasks with every condition visible, 10 s each; nothing answer-bearing. One crossed mistake each; feedback about 32 s and 30 s.
- **Avoided double teaching:** the motor effect (v07), the area normal (v09) and torque (Module 5 v09) recalled in a clause each; the palm rule named only.
- **Syllabus coverage:** `P6-IQ4-01`: "the functions of its components" (2, 8, 9, 13, 14) and "production of a torque τ=nIA⊥B=nIABsinθ" (3 to 6, 11). "effects of back emf" is v17's.
- **Out of scope by design:** back emf, motor current and stall current (v17); generators and AC induction motors (v18, v19).

## Practice questions and model answers

**Attempt 1 (scene 11; original wording, HSC style, 3 marks suggested, not an official marking scheme).** "A rectangular coil of 120 turns measures 4.0 cm × 2.5 cm. It carries a current of 1.5 A in a uniform magnetic field of 0.25 T. Calculate the magnitude of the torque on the coil when the plane of the coil makes an angle of 60° with the magnetic field."
Model answer: A = 0.040 × 0.025 = 1.0 × 10⁻³ m². The angle between the area normal and B is θ = 90° − 60° = 30°. τ = nIAB sin θ = 120 × 1.5 × 1.0 × 10⁻³ × 0.25 × sin 30° = 2.25 × 10⁻² ≈ 2.3 × 10⁻² N m. Classic mistake (crossed): using sin 60° (3.9 × 10⁻² N m).

**Attempt 2 (scene 13; original wording, HSC style, 3 marks).** "Explain the function of the split-ring commutator in a simple DC motor."
Model answer: The forces on the two long sides of the coil produce a torque. Without a commutator, once the coil turns past the face-on (dead point) position the torque reverses and turns the coil back, so it would rock and stop. The split ring is joined to the ends of the coil and turns with it; every half turn, at the dead point, the halves swap brushes, reversing the current in the coil. The forces on the sides reverse, so the torque keeps acting in the same rotational direction and the coil rotates continuously (its inertia carries it through the dead point). Classic mistake (crossed): "it changes AC into DC".

## Numbers used (author note: every value)

| Item | Value or result | Where it appears |
| --- | --- | --- |
| Worked example (site lesson 09) | A = 0.040 × 0.030 = 1.2 × 10⁻³ m²; τ_max = 50 × 3.0 × 1.2 × 10⁻³ × 0.20 = 3.6 × 10⁻² N m; θ = 90° − 30° = 60°; 3.6 × 10⁻² × sin 60° = 3.118 × 10⁻² ≈ 3.1 × 10⁻² N m; cos 30° gives the same | 6, 16 |
| Derivation check (worked example) | F per side = 50 × 3.0 × 0.040 × 0.20 = 1.2 N; r = 0.015 m; 2 × 1.2 × 0.015 = 3.6 × 10⁻² N m | author check |
| A1 | A = 0.040 × 0.025 = 1.0 × 10⁻³ m²; τ_max = 120 × 1.5 × 1.0 × 10⁻³ × 0.25 = 0.045 N m; × sin 30° = 2.25 × 10⁻² N m; slip × sin 60° = 3.897 × 10⁻² ≈ 3.9 × 10⁻² N m | 11, 12 |
| Smoothing | three coils at 60° to each other; six segments | 9 |
| Angle drag (Revision 2) | θ = 90°, 60°, 30°, 0°: sin θ = 1.00, 0.866 (0.87), 0.500, 0; τ/τ_max the same | 5 |
| Worked-example slip (Revision 2) | A = 4.0 × 3.0 = 12 (cm² taken as m²): 50 × 3.0 × 12 × 0.20 = 360 N m, crossed | 6 |
| Site checks | MC: cos 60° = 0.50; Activity 1: 20 × 0.15 × 2.0 × 10⁻³ × 4.0 = 2.4 × 10⁻² N m, × cos 45° = 1.7 × 10⁻²; 10 × 5.0 × 10⁻³ × 2.0 × 0.10 = 1.0 × 10⁻² N m = 10.0 mN m; Q1: 100 × 0.30 × 2.0 × 10⁻³ × 2.0 = 0.12 N m; review: 50 × 0.15 × 1.0 × 10⁻¹⁰ × 2.0 × 10⁻⁴ = 1.5 × 10⁻¹³ N m; lesson 10: (12 − 10)/2.0 = 1.0 A, 12/2.0 = 6.0 A, (24 − 20)/4.0 = 1.0 A, 15/3.0 = 5.0 A, 15 − 3.0 = 12 V, 12 − 1.5 × 2.0 = 9 V, 12 − 3.0 × 2.0 = 6 V | site notes |

## Numbers to verify (all values, repeated for Codex)

Checked with Python (6 Nov); Codex to re-check.

- 0.040 × 0.030 = 1.2e-3; 50 × 3.0 × 1.2e-3 × 0.20 = 0.036; 0.036 × sin 60° = 0.031177; 0.036 × cos 30° = 0.031177.
- 50 × 3.0 × 0.040 × 0.20 = 1.2; 2 × 1.2 × 0.015 = 0.036.
- 0.040 × 0.025 = 1.0e-3; 120 × 1.5 × 1.0e-3 × 0.25 = 0.045; 0.045 × sin 30° = 0.0225; 0.045 × sin 60° = 0.038971.
- Site: 0.024; 0.016971; 0.010; 0.12; 1.5e-13.
- Revision 2: sin 90° = 1, sin 60° = 0.866, sin 30° = 0.5, sin 0° = 0; 50 × 3.0 × 12 × 0.20 = 360.

## Memory aid check

- **"Every half turn, flip the current."** Meaning, as said in scene 10: the split-ring commutator reverses the current in the coil each half turn, at the dead point, so the forces on the sides reverse and the torque keeps the same rotational sense. Assumptions checked: a two-segment commutator on a single coil (several coils with more segments switch more often, scene 9); the flip happens at the face-on position (θ = 0°), where the torque is zero anyway; it is the current in the coil that flips, not the supply current (the supply stays DC; A2's crossed mistake). It helps a new case: A2 and any "explain the commutator" question; it also predicts what happens without it (no flip, torque reverses, rocking). Introduced after the explanation (7, 8).
- **Second line (not a separate aid): "Face on, no torque. Edge on, full torque."** Checked: face on means the area normal is along B (θ = 0°, τ = 0); edge on means the normal is at 90° to B (τ = nIAB). It deliberately mirrors v09's "Face on, full flux. Edge on, no flux."
- **Considered, not used:** "Split ring, steady spin" (vague about the mechanism).

## Narration length estimate

Revision 2 count (7 Nov; counted by script with the build parser rules: `### N.` headings, only lines starting "> " counted and joined with a space, bold markers removed; total = sum of scene strings, which replaces Revision 1's joined count of 6,413, a scene sum of 6,398): **6,398 characters**, 16 scenes (narration unchanged in Revision 2). Characters per scene (1 to 16): 502, 452, 527, 486, 499, 703, 418, 541, 416, 162, 313, 385, 103, 424, 392, 75. At 13.3 characters per second the speech is about 481 s; add about 3 s for the prediction countdown, 2 s for the memory-aid hold, 20 s for the two attempt countdowns, 2 s of feedback holds, 2 s for the handoff hold and about 40 s more of the quiet notes hold (45 s in all; about 69 s of holds and countdowns): **about 550 s**, inside the 5,500 to 7,000 character band and under the 570 s cap. The scene 5 angle drag rides the existing narration and adds no time. If the voiced take runs over 570 s, trim in this order: scene 9 to two sentences (open decision 2, about 20 s); scene 3's end-side sentence (about 8 s); scene 6's last two sentences, keeping the screen chip (about 8 s).

Revision 3 (13 Nov 2026): narration unchanged (6,398 characters). The notes scene is 45 s in all, so the estimate is about 550 s, unchanged (the notes hold was already 45 s).

Coherence fix (24 Nov 2026): **6,527 characters** (scene sum); scene 4 is 608 characters (was 531). About 556 s.

## Opening frame

v15's final frame (designed in this wave, `phys-y12-m6-v15.md`): paper background; left to right: the power point plate with a tag "230 V"; a coded lead to the lab power pack plate with a small coded cut-away showing a closed-core transformer symbol and a tag "step-down, then DC out"; red and black coded leads from its terminals to the simple DC motor plate (`y12p-dc-motor-model-v1.png`); a coded amber curved arrow circulating round the motor's axle; a "?" over the split ring and brushes; heading "Why does stepping voltage up reduce transmission loss?"; chip "Next: how does a split-ring motor keep turning?". Scene 1 turns the chip into the heading, removes the "?" and the power point.

## Final frame

The last explained frame (end of scene 15, before the key-notes board), for `phys-y12-m6-v17` to open on: paper background; at the left the lab power pack plate (`phys-y11-low-voltage-supply-v1.png`), its switch on, with a red coded lead and a black coded lead; a coded ammeter symbol (circle with "A" and a needle) in the red lead, showing two needles: a pale ghost needle at a high reading labelled "at switch-on" and the live needle at a lower reading labelled "spinning", with a "?" between them; no numerical values or scale numbers; at the right the coded three-quarter motor schematic: two grey pole blocks labelled "N" (left) and "S" (right), slate field lines from N to S, a rectangular coil (orange wire) on a horizontal axle running into the screen, the split-ring commutator (two copper half rings) and two grey brushes at the front end of the axle, joined to the two leads; the coil spinning steadily, shown by an amber curved rotation arrow round the axle; sparse orange current dots moving in the leads; heading unchanged ("How does a split-ring motor keep turning?"); a chip reads "Next: why does a spinning DC motor draw less current?". Back emf is not named or shown. v17 opens on this frame.

## Scene list and build ids

Lesson key `p-y12-m6-v16` (route phys-y12-m6-v16). Suggested explainer folder `src/explainer/lessons/phys-y12-m6-v16` and build folder `docs/production/claude-pm/lessons/p-y12-m6-v16` (root to confirm).

In order (kebab-case; 16 scene headings, all `### N.`): hook, parts, force-pair, torque-formula, edge-face, worked-example, rocking, split-ring, smoother-motors, memory-aid, attempt-1, feedback-1, attempt-2, feedback-2, handoff, key-notes.

Per-scene motion (schema 4): all scenes `motionRole: "explain"` except attempt-1, attempt-2 (`hold`) and key-notes (`hold`). Scene 1 is `explain` with a 3 s prediction countdown. `onScreenChange` per scene is the cue list under each "Visual". `motionTools`: three-quarter motor schematic (with and without split ring, rotation with inertia and friction), parts plate with pen arrows, end-on coil (forces, normal, lever arms, θ arc), commutator close-up linked to the coil angle, torque `DataGraph` with live cursor, `AlignedAlgebra`, `NumberTicker`, `PenArrow`, `Countdown`, `CameraStage`. Transitions (`pickTransition`, Revision 2): 1 to 2 clear change to the plate; 2 to 3 camera turn to end on; 3 to 4 clear change to the one-side derivation stage; 4 to 5 clear change back to the whole coil with the graph; 5 to 6 clear change to the working layout; 6 to 7 clear change back to the end-on coil; 7 to 8 to 9 camera continue (split view added in 8); 9 to 10 clear change; attempts and feedback card shrink to the top; 14 to 15 clear change; 15 to 16 fade to the notes board.

Holds: hook (3 s countdown), memory aid (2 s), attempt-1, attempt-2 (10 s countdown, "Pause here to answer." on screen), key-notes (about 45 s). Review evidence paths: `learning_review` = `checks/p-y12-m6-v16-learning-review.md`, `science_check` = `checks/p-y12-m6-v16-physics-check.md`.

Revision 3: the stage list is in "Visual upgrade (Revision 3)". The key-notes scene is 45 s in all.

## Assets

Have (inspected 6 Nov on a session contact sheet; scaled uniformly only, never stretched):
- `public/assets/physics/phys-y11-low-voltage-supply-v1.png` (1600 × 1000, RGBA): 1, 15.
- **Checked, not used:** `y12p-horseshoe-magnet-v1.png` (v07; a horseshoe magnet alone, the motor plate includes its magnets); `phys-y11-desk-fan-v1.png` and `phys-y11-fan-unit-v1.png` (mains fans usually use AC motors; they would mislead); `phys-y11-axle-wheels-v1.png` (a cart axle, not a motor).

- `public/assets/physics/y12p-dc-motor-model-v1.png` (1536 × 1024, RGBA; delivered in brief 190, inspected 7 Nov on a contact sheet: base board, red and blue magnets, copper coil on an axle, two copper half rings with gaps, two brushes): 1 (opening), 2, and v15's final frame. Codex notes that the coil depth is foreshortened; check the commutator gaps read at scene 2's size.

Need (new plate): none (Revision 2).

Coded: the three-quarter motor schematic, end-on coil, field lines, dots and crosses, force arrows, area normal, lever arms, angle arcs, coded hand-rule axes, commutator close-up, brushes, torque graph, three-coil view, radial pole pieces and iron core, ammeter with ghost needle, leads, current dots, rotation arrows, calculation strips, crossed chips, countdowns, key notes board.

Kit gaps (for the v16 build brief):
1. **End-on coil with the area-normal convention.** Change `m6-coil-torque`'s angle readout from the plane angle to θ between the area normal and B; add the normal, lever arms and a rotation model with inertia and light friction (rocking and settling face on without a commutator).
2. **Commutator close-up linked to the coil angle.** Two half rings with gaps, two brushes, current arrows that reverse as the gaps pass the brushes, the coil's dot and cross swapping in step; an option for six segments and three coils.
3. **Ammeter with a ghost needle** (final frame).

Revision 3 (13 Nov 2026). The motor plate, cropped to its commutator end, is also used on the attempt 2 card. New plate requests: none. Kit gaps (real gaps in `src/explainer/sims/`; not coded around in the engines): no engine turns a body under a torque (a coil with inertia between poles), as recorded for the torque videos in Module 5; and the circuits engine's motor has no back emf.

## Codex asset brief

Revision 2: no open request; item 1 was delivered in brief 190 and is kept here for the record.

1. **`y12p-dc-motor-model-v1.png`** (delivered). A painted school demonstration DC motor, three-quarter view from the front and slightly above: a flat base board; two flat ceramic or steel bar magnets standing on edge on either side, facing each other (one pole face painted red, one blue, no letters); between them a rectangular coil of enamelled copper wire (several visible turns, about twice as long along the axle as it is wide) wound on a light frame, mounted on a thin horizontal metal axle held by two small upright bearings; at the front end of the axle a small split-ring commutator (two copper half rings with two clear gaps, the coil's two wire ends soldered one to each half); two springy carbon or copper strip brushes pressing on opposite sides of the commutator, each with a terminal post on the base. The commutator, its gaps and both brushes must be clearly readable at about 45% frame width. Accurate, uncluttered laboratory equipment; no people, no hands, no text, no brand names, no leads attached. Transparent PNG with alpha channel, about 1800 × 1200, object centred with even margins, soft shadow inside the alpha only. Style: match `phys-y11-low-voltage-supply-v1.png` and `phys-y11-solenoid-coil-v1.png` (painted, neutral lighting, clean edges). Used in v15 scene 16 (beside the lab power pack at the same scale) and v16 scenes 1 and 2.

## Codex error-check brief

Error-only check (report errors; do not restyle or rewrite):
1. Re-check every value under "Numbers to verify", and the values in the narration, screen text and attempts against the "Numbers used" table.
2. Confirm the physics of every learner-visible claim: the parts and their functions; opposite forces on the long sides; no turning effect from the end sides; the torque derivation (author note a) and τ = nIAB sin θ with θ from the area normal; A⊥ = A sin θ; maximum edge on, zero face on; the worked example's angle conversion (plane 30°, normal 60°); the rocking without a commutator (author note c); the current reversal every half turn; "for a moment no current flows" (author note d); inertia carrying the coil through; several coils and a radial field.
3. Confirm no learner-visible text names or implies back emf (v17's).
4. Confirm the memory aid's assumptions (see "Memory aid check").
5. Confirm every visual cue phrase quoted after "On" appears verbatim in its scene's narration, in spoken order.
6. Confirm both attempt cards are original in wording, carry every condition and show nothing answer-bearing (A1's sketch shows the plane angle only, no normal).
7. Confirm the syllabus quote matches the route JSON exactly and is labelled 2017.
8. Confirm no person, hand, face or body outline is drawn or requested (no hand rule drawn; the supply switch changes state).
9. Confirm no em dash (U+2014) and no U+2061 anywhere in this file, and Australian spelling.
10. Confirm the narration character count and per-scene counts by script with the build parser rules.
12. Revision 2: re-check the angle-drag readouts and the crossed 360 N m slip.
11. Report site notes 1 to 5 under Decisions to root.

Revision 3 (visuals only), also check: the narration lines are identical to Revision 2; every phrase quoted after "On" in an "Upgrade (Revision 3)" paragraph is in that scene's narration, in spoken order within the paragraph; the question-card pictures give nothing away; every givens strip repeats the card's values exactly; the key notes agree with the narration and with "Numbers used"; every plate named exists. Confirm the crop of `y12p-dc-motor-model-v1.png` shows both half rings, the gaps and both brushes clearly at 300 px; if not, keep the coded front view.

## YouTube metadata (draft)

Title: The Split-Ring DC Motor: Torque and the Commutator | HSC Physics Module 6

Description: Full lesson, notes and practice questions: https://hscscience.com.au/subjects/physics/year12/module6/lesson10.sa.html

Wire a coil straight to a battery between two magnets and it rocks and stops. Add a split ring and it spins. See how the forces on the coil's two sides make a torque, where τ = nIAB sin θ comes from, why the torque is biggest edge on and zero face on, why the coil would rock without a commutator, and how the split ring flips the current every half turn to keep it turning. A worked example and two exam-style questions at the end.

Year 12 Physics (2017 syllabus), Module 6: Electromagnetism.
Syllabus content (NSW Physics Stage 6, 2017):
"investigate the operation of a simple DC motor to analyse: the functions of its components; production of a torque τ = nIA⊥B = nIAB sin θ; effects of back emf" (back emf is in the next video)
Official syllabus: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/physics-stage-6-syllabus-2017.docx

Previous: high-voltage transmission. Next: why a spinning DC motor draws less current.

#HSCPhysics #Physics #DCMotor #HSCScience

## Review notes

- Revision 1 has had no independent review. Next: student learning review (trace from v07, v09 and Module 5 v09; check that the "angle between r and F equals θ" step in scene 4 is followed at speed or needs a slower beat; that the face-on contrast with flux lands; that the linked commutator and end-on views are readable together; that the attempt cards give nothing away), then the physics check and the Codex error check.
- The rocking coil, the dot and cross swapping as the gaps pass the brushes, and the torque graph changing from a sine wave to positive humps carry the explanation; judge them at playback speed in the voiced preview.
- The final frame is written exactly for the parallel v17 designer; any change here must be passed on.

## Revision 2 (7 Nov 2026)

Brief 190 findings (`checks/p-y12-m6-v16-learning-review.md`, `checks/p-y12-m6-v16-science-check.md`): 0 blocker, 0 should fix, 0 optional. No source finding. The review's keep notes are followed: the smoothing scene stays (open decision 2), and the plane-angle warning stays as one alternative-convention sentence (open decision 1). Open decision 3 (the "investigate" practical) remains a coverage gap for root under root decision 14.

Visual upgrade (to `../maths-visual-standard.md` and the build gate):
- Decisions gain "Colour key (Revision 2)", "Type sizes", "Anchor", "Simulation", "Stage changes" and "Question cards".
- Plate in scene 1: the delivered `y12p-dc-motor-model-v1.png` (inspected) is on screen from the first frame and fills scene 2 at about 70% width; open decision 4 closed.
- Cut: the scenes 3 to 5 end-on run (about 114 s) now has a clear change at scene 4 to a one-side derivation stage and another at scene 5 back to the whole coil with the graph. No set-up runs past about 60 s.
- Live control: scene 5's angle drag with live readouts (θ 90°, 60°, 30°, 0°; Python: sin θ and τ/τ_max 1.00, 0.87, 0.50, 0) and a point riding the τ against θ graph; the rotation model with inertia (1, 7, 8) and the linked commutator close-up (8) remain.
- Hand tags and a pen mark in role colours in every teaching scene ("spins", "no split ring", "turns with the coil", "stay still", "opposite currents, opposite forces", "half the width", "same angle", "forces stay vertical, arms shrink", "θ = 90° − 30° = 60°", "convert cm to m first", "same current, always", "rocks and stops face on", "current flips", "pulses", "always edge on"; pen rings on the settled coil, "lw = A", the dead point and the brushes; pen brackets and arrows on the force pair, the swapped sides and the flattened graph).
- Framed answers: τ = nIAB sin θ (4), τ_max (5), 3.6 × 10⁻² and 3.1 × 10⁻² N m (6), and every feedback result. New crossed slip: "A = 4.0 × 3.0 = 12 → τ = 360 N m" (6, units not converted).
- Question cards arrive with full text and a diagram in one move; the answer side has a givens strip and the sketch or commutator picture.
- Key notes cut from five long items (about 900 characters) to five short bullets (about 290 characters); the framed memory card carries "Every half turn, flip the current." with the edge-on and face-on line; quiet notes hold 60 s to 45 s.
- Type sizes stated; colour roles fixed. Narration unchanged.

New plate requests: none.

Joins: the opening is v15's final frame (unchanged in v15 Revision 2). The final frame (scene 15) is unchanged, so v17's root-reconciled opening still matches.

Counts: 6,413 (joined; scene sum 6,398) to 6,398 characters (scene sum); about 566 s to about 550 s.

## Revision 3 (13 Nov 2026)

Visual-standard top-up to the checklist used for Year 11 Physics, Biology and Chemistry, with root rules R1 to R4. Visuals only: no narration line changed (checked by hash against a baseline taken before the first edit).

Changes:
- New section "Visual upgrade (Revision 3)": the stage list with times, the simulation engines named, and the standing rules (R1 dark-ink answer frames and slate mistakes, R2 solid join frames, no coded real objects, question cards, the notes scene).
- Simulation: recorded that no engine fits; the torque arithmetic and the turning coil stay lesson-coded (kit gaps recorded).
- Question cards: attempt 2's coded split ring becomes a crop of the painted motor; attempt 1 keeps its end-on sketch; both feedback scenes already carried givens strips.
- Key notes: already five one-line bullets with a memory card; the card sits beside them and the notes scene is 45 s.

New plate requests: none.

Kit gaps: no engine turns a body under a torque (a coil with inertia between poles), as recorded for the torque videos in Module 5; and the circuits engine's motor has no back emf.

Joins: the opening frame and the final frame are unchanged word for word; builders draw both solid (R2).

Counts: 6,398 characters, unchanged; about 550 s, unchanged (the notes hold was already 45 s).

Speech changes needed: none.

Calls for root: none.

Root label edit (21 Nov 2026): narration "From Module five, torque is r F sine theta." became "You've met torque before: it's r F sine theta." so one take serves the 2017 and 2025 courses (module numbers do not exist in 2025). Narration now 6,401 characters (was 6,398); bold cues and their order are unchanged.

Root edit (21 Nov 2026, Claude recording-readiness check): earlier videos are no longer named by number in narration (playlist numbers differ between courses); scene 4 now says the form we use measures theta from the normal and scene 6 notes that some data sheets use cos with the plane angle, so one take is true for 2017 and 2025; cues moved from "nine" to "flux" and from "sheet" to "use"; narration now 6,450 characters (was 6,401); bold cues keep their order.

## Coherence audit fix (24 Nov 2026)

From `../checks/phys-y12-coherence-audit-2026-11-23.md` U-S2. Scene 4 gains one clause before the torque result: "Cos is close, so the turning part of each force, opposite theta, takes sine." On screen the force on the enlarged side resolves into F cos θ (along the face, through the axle) and F sin θ (the turning part), with a recall chip. Physics: the angle between each force and its lever arm equals θ, the angle between B and the area normal (author note a), so the turning part is F sin θ. Total 6,527 characters (was 6,450). The prepared inputs in `p-y12-m6-v16/` predate this edit and must be regenerated before voicing.

## Revision (30 November 2026, root, brief 286): pre-voicing rewording

Each change avoids a recogniser trap seen in Physics P5 voicing (work/trap-scan/physics-p6-p8-2026-11-30.md). Every cue phrase is kept at the same occurrence. Meaning and teaching are unchanged or clearer.

- `feedback-1` (scene ends on a bare number): "which gives three point nine times ten to the minus two." becomes "which gives three point nine times ten to the minus two newton metres."
