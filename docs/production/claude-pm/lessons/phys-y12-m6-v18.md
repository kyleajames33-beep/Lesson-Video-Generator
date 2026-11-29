# Year 12 Physics M6 V18: AC and DC generators. How do simple AC and DC generators produce different outputs? (design)

Status: Revision 3 (13 Nov 2026): visual-standard top-up (stage list, question-card pictures, givens strips, five-line notes, simulation engines named, root rules R1 to R4), visuals only. Narration unchanged. Needs a Codex error check before plates and voicing. Previously Revision 2 (7 Nov 2026): brief 190 findings resolved and visual upgrade to maths-visual-standard.md.

Narration 6,300 characters, 16 scenes, about 543 s, counted by script with the build parser rules (total = sum of scene strings; see "Narration length estimate"). Opens on v17a's final frame (the same stage as v17's final frame; route insertion 24 Nov 2026).

Scope: eighteenth video of Year 12 Physics Module 6 (Electromagnetism, Physics Stage 6, 2017 syllabus), inquiry question "How has knowledge about the Motor Effect been applied to technological advances?". Templates as `phys-y12-m6-v07.md` and `phys-y12-m6-v11.md`. No pre-design pack exists; the pack work is done here. Site lessons read in full (6 Nov, read-only, through the brief 168 text extracts, hashes checked against the live files): lesson 11 `C:/Users/kygs/teaching-app-fix/subjects/physics/year12/module6/lesson11.sa.html`, SHA256 `9af961b0a91b756b47dc41ca271356aaeef276f2a6b230af0df2df4a1b3fbe9b` (stale: hashed against the old C:/Users/kygs/hscscience copy; not re-hashed against teaching-app-fix, 24 Nov 2026) (orient and retrieve with the rotating-coil prediction and misconceptions, model the generator with Figure 1, slip rings and the energy and load note, the 90° phase relationship with four key positions and Figure 2, the simulator, the worked example 100 turns, 8.0 cm × 5.0 cm, 50 Hz, 0.40 T, apply and consolidate with Activities 1 and 2, "Analyse 6 marks" and "Compare 5 marks", practice Q1 and Q2, review); lesson 10 `.../lesson10.sa.html`, SHA256 `736384e8c6b6ea3e705767d723a0ee76e77ccceae7ab2d40f7f297065de8d36f` (section `dc-structure-and-commutation`, read in full with the rest of the lesson); lesson 16 `.../lesson16.sa.html`, SHA256 `352d49dc5beecf7f5feb79636134a4e6f4a0b4a00e3bda80b9139052d8959eed` (section `separate-generator-operation`: turbine, rotating electromagnet, fixed stator coils, 2-pole 50 Hz at 3000 RPM, comparison table; read in full). All three hashes recomputed 6 Nov and match the route. Route entry: `phys-y12-m6-v18`, sections `dc-structure-and-commutation` (lesson 10), `model-generator`, `represent-phase-relationship`, `calculate-generator-emf` (lesson 11), `separate-generator-operation` (lesson 16). Route start: "Start from the physical case in the learner question; recall only the earlier result needed for it." Route stop: "Connect rotating flux to phase of emf, slip rings and split-ring rectification. Distinguish current direction from torque and flux. Stop before induction motors." Next: "phys-y12-m6-v19: Why must an induction-motor rotor lag the rotating field?"

Owner rules applied: as v07 and v11 (2017 syllabus quoted exactly; one main learner question; no people, hands, faces or body outlines: every coil is turned by a coded amber "outside drive" arrow; the hobby motor, oscilloscope, lamp and power station are painted plates (all reused); the generator models, rings, brushes, field, area normal, graphs and traces are coded HSC-style diagrams, as the kit plan asks ("code ring connections, area normal, flux and emf phase"); every number recalculated in Python; data-sheet symbols Φ = BA cos θ and ε = −NΔΦ/Δt; a 3 s prediction; "Pause here to answer." with a 10 s countdown; brief feedback with one crossed mistake; original attempts; optional key notes; Australian spelling; no em dashes). Recalled, not re-taught: v09 (Φ = BA cos θ with θ between B and the area normal), v10 (emf from the rate of change of flux; reading emf from the steepness of a flux graph), v11 (Lenz's law; a generator under load is harder to turn), v16 (split-ring commutator and brushes), v17 (a turned motor is a generator).

Syllabus content (Physics Stage 6 (2017), Module 6 Electromagnetism; ledger id `P6-IQ4-02`), quoted from the route JSON `syllabusActions`:

- `P6-IQ4-02`: "analyse the operation of simple DC and AC generators and AC induction motors (ACSPH110)"

Source: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/physics-stage-6-syllabus-2017.docx (page 57)

**Boundary:** starts on v17a's final frame (the same stage as v17's: the hobby motor turned by an outside drive, connected to an oscilloscope showing "?"). Teaches: the two outputs (pulsating DC humps from the split-ring machine; an alternating wave from the slip-ring machine) from the same coil, field and speed; flux through a turning coil (maximum face on, zero edge on, reversed after half a turn; a cosine against time); emf from the steepness of the flux graph (zero at maximum flux, largest at zero flux; the physical reason: sides cutting across the field lines; a sine a quarter turn out of step); the coil's emf alternates in both machines; slip rings pass it unchanged (AC, one cycle per turn); the split ring swaps connections every half turn when the coil's emf is zero, so the output keeps one sign (pulsating DC) while the coil's current still alternates; flux, coil current and the opposing torque behave the same in both (route: "distinguish current direction from torque and flux"); faster spin raises both the peak emf and the frequency; the power-station generator (rotating electromagnet, fixed output coils, AC, 50 Hz, 2-pole at 3000 revolutions per minute). Stops before induction motors (v19). No ε = NBAω sin ωt calculation (site: "extension unless an exam question supplies the relationship"; open decision 2).

## Decisions

- **Learner question (route wording kept).** "How do simple AC and DC generators produce different outputs?" The answer, built in order: both coils make the same alternating emf (2 to 4); slip rings pass it unchanged (5); the split ring flips the connections each time the emf flips, so the output keeps one sign (6). The key contrast is stated in scene 1's prediction: "the emf the coil makes" versus "how the coil connects to the outside circuit".
- **Hook (v17's handoff and site lesson 11 "Compare 5 marks").** v17's motor-as-generator is the DC case; camera moves into the simplest single-coil model so the humps are the ideal half-sine humps (a real can motor with several coils gives a ripplier but smoother output; author note a). Swapping only the rings, at the same speed, turns the humps into a wave. This makes the site's top-band point ("the emf generated within the coil itself alternates in both"; "the difference in output is produced entirely by one component") the hook's answer.
- **Flux, then emf (site sections 2 and 3, "Analyse 6 marks" order).** Flux first (BA cos θ recalled from v09, with the area normal named and drawn navy), then emf as the steepness (v10's reading of a flux graph), then the physical reason (sides cutting across the field lines; "Analyse 6 marks" step 4). The site's four key positions are the four coil snapshots on screen.
- **The surprise (site misconception "The emf is maximum when the flux is maximum").** Scene 3 says the emf is biggest when the flux is zero; A1 tests it; the classic slip "zero flux means zero emf" is crossed in feedback 1.
- **Coil emf alternates in both machines (scene 4).** Shown by following one marked side "a" of the coil: rising through the field for one half turn, falling for the next, so the emf in the coil reverses every half turn. Said before the rings so that "both coils make AC inside" is established before the outputs are explained.
- **Rings (site Figure 1, slip-rings vocabulary, lesson 10 commutator).** Slip ring defined in plain words. The split ring is recalled from v16 (same part) and its timing is the key: the gap passes the brushes when the coil is face on, exactly when the coil's emf is zero and about to reverse (site "Compare 5 marks" step 4: "the timing is the mechanism").
- **Current, torque, flux (route stop).** Scene 7 separates three things that are the same in both machines: the flux through the coil reverses every half turn; the current in the coil alternates; under load the motor-effect force on the coil sides opposes the turning (Lenz; site "Energy and load"), so the outside drive does work that becomes electrical energy. Only the outside circuit's current direction differs.
- **Speed (site simulator section and review).** Faster spin: bigger peak and higher frequency; twice as fast gives twice both. Turns, field and area change only the peak. Stated qualitatively; ε₀ = NBAω is not shown (open decision 2).
- **Power station (site lesson 16 `separate-generator-operation`).** One scene: a turbine turns an electromagnet inside fixed coils, so the heavy output current does not pass through sliding contacts; AC at 50 Hz; a 2-pole machine turns at 3000 revolutions per minute (site value, checked). Synchronous operation and load angle are not used.
- **Memory aid (scene 10, new): "Slip rings keep it. Split ring flips it."** See "Memory aid check".
- **Attempts (original, HSC style).** A1: coil plane parallel to the field: flux zero, emf maximum, with the reason. A2: compare the construction and output of simple AC and DC generators. Crossed: A1 "zero flux means zero emf"; A2 "the DC generator's coil makes direct current".
- **Handoff (route next).** Scene 15 contrasts generator (turn a coil, get a current) and motor (current in a coil, get turning), then poses the third arrangement: a turning field round a rotor connected to nothing. The squirrel-cage rotor plate (requested in `phys-y12-m6-v19.md`) appears inside a coded ring of stator coils with a dashed rotating field arrow; the rotor turns slightly behind it; "?". See "Final frame".
- **Colour key (root decision 1):** magnetic field slate; area normal navy; induced emf and its graph rose; flux graph slate; current orange; force and torque amber; outside-drive arrows amber outline.
- **Colour key (Revision 2, fixed for every scene).** As above; side "a" orange outline; slip-ring parts grey, split-ring halves copper; framed results in a dark-ink box; crossed chips and their hand tags red. Hand-font tags take the colour of the quantity they mark.
- **Type sizes (Revision 2, 1080p).** Key result lines at least 44 px (framed results 52 to 60 px; feedback rows 52 px); live readouts (scene 2 angle readouts θ, Φ/Φ_max and ε/ε_max; scene 8 speed readouts) about 52 px; graph axis labels and comparison rows 32 to 36 px; hand-font tags at least 30 px; question text 36 px; nothing a student must read below 26 px. All text above the bottom 12% of the frame.
- **Anchor (Revision 2).** Scene 1 is v17's final frame with the painted hobby motor, flywheel and oscilloscope (delivered and inspected); the oscilloscope plate carries every output trace (1, 5, 6, 8, 10); the lamp holder lights in scene 5; the power station plate carries scene 9; the delivered squirrel-cage rotor plate (side view) carries the handoff.
- **Simulation (Revision 2).** The core live control is scene 2's coil-angle drag: θ steps 0°, 45°, 90°, 135°, 180° while the coil turns, the snapshot fills and live readouts update (Φ/Φ_max 1.00, 0.71, 0, −0.71, −1.00), and in scene 3 the same drag drives the emf readout (ε/ε_max 0, 0.71, 1.00, 0.71, 0) through the sliding tangent. Scene 8 adds a speed slider (× 1, × 1.5, × 2) with live peak and frequency factors. The ring swap with the live oscilloscope trace (1, 5, 6) remains.
- **Stage changes (Revision 2; high-risk redesign).** Revision 1 kept one generator stage for scenes 1 to 4 (about 162 s). Now: scene 1 the bench, then the generator stage with the oscilloscope; scene 2 a clear change to the flux stage (the coil large with field lines and the angle readouts); scene 3 a camera change to the linked-graph stage (graphs fill two-thirds, coil thumbnail); scene 4 a clear change to the side-tracker close-up and the two machine icons; scenes 5 and 6 the rings close-up then the split view with the end-on split ring; scene 7 the comparison board. No set-up runs past about 60 s.
- **Question cards (Revision 2).** Each card arrives with its full text and a small diagram in one move. On the answer side the card shrinks to the top, a givens strip lists the conditions, the diagram or traces show the answer, the key result is framed and one classic slip is crossed.
- **Site sources used:** lesson 11 prediction (1, 2, 3); vocabulary "slip rings" (5); Figure 1 (2, 5); misconceptions (3, 12, 14); four key positions and Figure 2 (2, 3); "Energy and load" (7); simulator section and review "doubling the rotation frequency" (8); "Analyse 6 marks" (2, 3, A1); "Compare 5 marks" (1, 4, 6, A2); Activity 2 (5, 6); Q2 model answer (6, 14). Lesson 10: split-ring commutator description (6). Lesson 16: generation process, table and the 3000 RPM check (9). Not used: the worked example's numbers (checked; site note 1), ε = NBAω sin ωt and ω = 2πf arithmetic (extension), the simulator, MC drills, synchronous load angle.
- **Site notes (for Codex to log in `site-corrections-phys-y12.md`):**
  1. Lesson 11, section `calculate-generator-emf`: "$\varepsilon_0 = (100)(0.40)(4.0 \times 10^{-3})(314) = 50.2$ V." ω was rounded to 314 before multiplying; with ω = 2π × 50 = 314.16 rad/s, ε₀ = 50.27 V, which is 50.3 V to three significant figures. The instantaneous result (29.5 V) and the summary "ε₀ ≈ 50 V" survive. Proposed fix: "= 50.3 V" (keep ω unrounded in the working).
  2. Lesson 11, section `orient-and-retrieve`: "Prerequisite check: Lessons 12–14 established magnetic flux $\Phi=BA\cos\theta$, flux linkage $N\Phi$ and Faraday’s law". Lesson 11 is numbered before lessons 12 to 14 and its footer reads "Previous: Power Transmission and Distribution", so a student following the numbers meets this lesson before its prerequisites. Proposed fix: confirm the intended order in the module overview, or reword to "This lesson uses magnetic flux, flux linkage and Faraday's law (L12 to L14)".
  3. Lesson 16, section `separate-generator-operation`, table row "Brushes needed: No / Yes (for rotor excitation)". Many large generators use brushless exciters. Proposed fix: "Often (slip rings and brushes carry the small DC excitation current; some machines use brushless exciters)".
  Checked and correct: lesson 11 four key positions, Figure 2 description, Q1 (157 rad/s, 37.7 V), the MC (3.0 V), the odd-one-out (flux and emf in phase is false), the 29.5 V instantaneous emf; lesson 16 3000 RPM.
- **Cause chain taught, in order:** (1) the same coil gives humps with a split ring and a wave with slip rings (1); (2) as the coil turns, the flux through it changes as a cosine: maximum face on, zero edge on, reversed after half a turn (2); (3) the emf follows the rate of change: zero at maximum flux, largest at zero flux, because the sides then cut straight across the field (3); (4) every half turn the sides swap, so the coil's emf reverses: both coils make AC (4); (5) slip rings keep each brush on the same end of the coil, so the output alternates (5); (6) the split ring swaps the connections every half turn just as the emf reverses, so the output keeps one sign (6); (7) in both, the load current makes a torque that opposes the turning, and the drive's work becomes electrical energy (7); (8) faster turning makes faster flux change and more turns per second (8); (9) power stations spin the magnet inside fixed coils, giving AC without sliding the large current through brushes (9).
- **Entry knowledge (route `entryKnowledge`):** v17's motor-as-generator; v09's Φ = BA cos θ and area normal; v10's emf from the rate of change of flux (steepness of a flux graph); v11's Lenz's law; v16's split-ring commutator and brushes; v07's motor effect; Year 11 frequency.
- **Learner-visible vocabulary (plain meaning at first use):** area normal (the arrow sticking straight out of the coil's face, 2); slip ring (a continuous metal ring that turns with the coil, with a fixed brush pressing on it, 5); split-ring commutator (recalled from v16: one ring cut into two halves that swap brushes every half turn, 6); pulsating DC (a current that flows one way but rises and falls, 6); AC and DC (alternating: changes direction; direct: one direction, 1).
- **Legacy logic ported:** none. The kit family `m6-generator-flux` (coded rotating area, flux rate and phase-shifted emf; slip rings omitted, graph normalised) is the candidate support for scenes 2 and 3; its limits (ideal constant angular speed) are respected and the rings are added for this video.
- **New explainer motion:** **generator stage** (HSC-style coded single-turn rectangular coil between "N" and "S" pole blocks, slate field arrows left to right, the coil turning about a horizontal axis across the screen, a navy area-normal arrow fixed to the coil, one side marked "a"; at the right end of the shaft either two slip rings or a split ring, with two fixed brushes and coded leads to a load lamp plate; the ring part swaps with a short slide); **linked graphs** (flux-time and emf-time `lineGraph`s stacked, x "time" in quarter turns, a vertical cursor tied to the coil angle; four snapshot thumbnails at 0, ¼, ½, ¾ turn); **output trace** (oscilloscope plate with a coded trace: half-sine humps for the split ring, full sine for slip rings); **steepness tangent** (a short rose tangent sliding along the flux curve with its slope shown as the emf height); **side tracker** (side "a" highlighted orange, its motion arrow up or down through the field); **brush-swap close-up** (end-on view of the split ring with its gap passing the brushes, a rose "ε = 0" tag at the swap); **torque arrows** (amber forces on the coil sides opposing rotation when a load is connected); `Countdown` (3 s in scene 1; 10 s in scenes 11 and 13); `QuestionCard`; `Chip` with `cross`; `KeyNotes`; `Heading`.
- **Board layout:** heading top-left; the generator stage centre-left with the rings at its right end; the linked graphs or the oscilloscope on the right; everything above the bottom 12% of the frame.
- **Author notes (not learner copy):**
  (a) A small can motor has three or more armature coils and a multi-segment commutator, so its real output is DC with small ripple, not ideal humps. The hook moves to the single-coil model before the humps appear ("the simplest version, one coil"), so no claim is made about the can motor's exact waveform.
  (b) Geometry: field B along +x (left to right); coil rotates about a horizontal axis (along the screen's depth direction in the drawn perspective) at constant speed; θ measured between B and the area normal; t = 0 face on (normal along B): Φ = BA cos ωt, ε = NBAω sin ωt with the sign fixed by the chosen normal (site Figure 2 convention). The emf graph is drawn as +sine for this choice. Peaks normalised; no values.
  (c) The split ring's gap is aligned so the brushes change halves when the coil plane is perpendicular to B (face on), where ε = 0. Output = |ε| (ideal brushes).
  (d) Under load, the coil current I and the field give forces on the sides whose torque opposes the rotation (Lenz), in both machines. The orange arrows in the coil reverse every half turn in both; only the outside-circuit arrow differs (always one way for the split ring).
  (e) Power station: rotor is an electromagnet supplied with DC excitation (small current through slip rings or a brushless exciter); stator coils fixed. 50 Hz, 2 poles: 50 revolutions per second, 3000 per minute (site value).
  (f) Pronunciations: "emf" letter by letter; "theta"; "commutator" (KOM-yoo-tay-tor); "A C", "D C" as letters; "fifty hertz".
- **Open decisions for root:**
  - **1. Hook model swap.** The hook moves from v17's can motor to the single-coil model in its first sentences (author note a). Accept, or start the video on the model with v17's bench as a short inset.
  - **2. ε = NBAω sin ωt.** Site lesson 11 calls routine use of this equation and peak-emf arithmetic extension. The design keeps v18 qualitative (faster: bigger peak and higher frequency). If root wants the site's worked example (100 turns, 4.0 × 10⁻³ m², 50 Hz, 0.40 T: 50.3 V; 29.5 V at 2.0 ms), it fits as an optional extension scene after scene 8 (about 450 characters) with site note 1's correction.
  - **3. Cage rotor plate.** Closed in Revision 2: `y12p-squirrel-cage-rotor-v1.png` was delivered in brief 190 and inspected. It is a side view (Codex: "end-on rotation remains coded"), so the handoff shows the plate beside the stator ring with a coded end-on rotor inside the ring, not the plate end-on (v19's opening is updated to match).
  - **4. Optional beats** the learning review may cut: scene 9 (power station), scene 10 (memory aid), scene 8's last sentence.
Main question: *Turn the same coil in the same field at the same speed. With one kind of connection the output is a row of humps; with another it's a wave. How do simple AC and DC generators produce different outputs?*
Entry knowledge: v17's motor as a generator; flux and area normal (v09); emf from the rate of change of flux (v10); Lenz's law (v11); the split-ring commutator (v16).
Stops after: flux and emf through one turn, the coil's emf alternating in both, slip rings and split ring, current, torque and flux in both, speed, the power-station generator. No induction motors.
Handoff: v19, why an induction-motor rotor must lag the rotating field.

## Visual upgrade (Revision 3)

The Revision 2 visual upgrade is already written into each scene's Visual line (anchor, simulation, colour roles, hand tags, framed answers). This section tops the design up to the checklist used for Year 11 Physics, Biology and Chemistry, and applies root rules R1 to R4 (`../checks/root-acceptance-y11-upgrade-12-nov.md`). Where a scene has an "Upgrade (Revision 3)" paragraph, it adds to the Visual and wins wherever the two differ. No narration line changed.

- **Board stages.** (A) last time's frame on the bench, then the generator stage with the oscilloscope, scene 1 (about 48 s); (B) the flux stage with the coil large, scene 2 (about 43 s); (C) the linked flux and emf graphs, scene 3 (about 44 s); (D) the side-tracker close-up, scene 4 (about 28 s); (E) the slip-ring close-up, scene 5 (about 37 s); (F) the split view with the split ring, scene 6 (about 43 s); (G) the three-row comparison, scene 7 (about 43 s); (H) the slip-ring stage with the speed slider and oscilloscope, scene 8 (about 23 s); (I) the power station and its schematic cutaway, scene 9 (about 30 s); (J) the two ring close-ups and the memory card, scene 10 (about 14 s); question and feedback cards; the handoff; the notes board. No set-up runs past about 48 s, so no cut was needed.
- **Simulation engines (`src/explainer/sims/`).** No engine fits: there is no induction engine and no alternating source. The flux and emf of the turning coil are exact formulas of the angle (Φ = BA cos θ and its rate of change), lesson-coded, and the coil, the linked graphs and the oscilloscope traces all read one angle clock. The graphs are drawn with `SeriesGraph` (`series-views.tsx`) with a moving `now`, so the emf trace peaks where the flux line is steepest.
- **Answer frames and mistakes (root rule R1).** Every answer sits in a dark-ink frame with an ink tick. Every mistake takes a slate scribble and a slate hand tag; "not possible" takes a slate cross. This overrides any red crossing, strike, chip or tag in the Visual lines and in "Colour roles". Red and green keep only their subject meanings.
- **Solid ink (root rule R2).** The opening frame and the final frame are drawn solid in full ink wherever a line calls part of them "faint", "ghost", "pale", "dim" or "grey", so both sides of each join match. Text a student must read is never faint: an earlier row that "dims" stays solid at a smaller size, and an earlier path that "stays faint" is a thin solid line in its role colour.
- **No coded drawings of real objects.** Apparatus and real objects are painted plates (the `y12p-` set or existing plates), scaled uniformly and never stretched. Exam-style outlines (ground, walls, cliffs, bench edges), vectors, field lines, graphs and circuit symbols stay coded, as root decision 3 for this course records.
- **No video numbers on screen.** Where a Visual line tags something with a video code, the on-screen words say "last time", "an earlier video" or "next time". Video codes in this document are notes for the builder.
- **Question cards.** Each attempt card arrives whole (sentences 38 px) with a picture from its first frame. The picture is answer-free: nothing on it can be counted, measured or read off to get the answer. Method aids (ledgers, formula strips, memory cards) are hidden while a countdown runs; every supplied value and condition stays on the card. Each feedback scene keeps a navy givens strip from its first frame.
- **Notes scene.** Five one-line bullets (95 characters or fewer, 34 px, role colours), the framed memory card beside them, and a notes scene of 45 s in all.
- **Schematics stay coded; apparatus is painted.** The end-on coil, the pole blocks, the field lines, the ring close-ups and the circuit symbols are exam-style schematics and stay coded. Every real piece of apparatus on a bench (motor, flywheel, meters, supply, pulley, masses, oscilloscope) is its painted plate.

## Script and shots

Cue words in **bold** trigger the visual change. Exact frames are set from the recording's word timings.

### 1. hook (humps or waves?)
> Here's our motor, turned by an outside drive, so it works as a generator. Here's the simplest version, one coil between two magnets, with a split ring and brushes. On the oscilloscope, the output rises and falls in a row of humps, but it never goes below **zero**. It always pushes current the same way, so it's a DC generator. Now swap just one part, the split ring, for two separate rings, and turn it at the same speed. The trace goes up, then **down**, then up again. It alternates, so this is an AC generator. So what's different, the emf the coil makes, or how it connects to the outside circuit? Make your **prediction**. It's the **connection**.

Visual: opens on v17a's final frame (see "Opening frame"; painted hobby motor, flywheel and oscilloscope); the chip becomes the heading: "How do simple AC and DC generators produce different outputs?". On "simplest version" camera change: the hobby motor shrinks to a corner inset (about 300 px) and the generator stage builds (coil, pole blocks "N" and "S", slate field arrows, split ring and brushes, coded leads to the lamp holder plate `phys-y11-lamp-holder-v1.png`); the oscilloscope plate (`phys-y11-oscilloscope-v1.png`, its screen at least 400 px wide) moves to the right with its leads. The coil turns (amber outline arrow "outside drive"). On "zero" the trace draws a row of half-sine humps above a dashed zero line, red hand tag "never below zero". On "DC generator" a chip "DC: one direction". On "swap just one part" the split ring slides out and two slip rings slide in (only that part moves; navy hand tag "same coil, same field, same speed" and a navy pen ring round the rings). On "down" the trace redraws as a full sine wave crossing the zero line. On "AC generator" a chip "AC: alternates". On "prediction" a 3 s `Countdown` beside two chips: "the emf the coil makes" and "how the coil connects to the outside circuit". On "connection" the second chip ticks; the first fades with a small tag "same in both".

### 2. flux through a turning coil
> Start with the coil. As it turns, the flux through it changes. Remember, flux is B A cos theta, where theta is the angle between the field and the coil's area normal, the arrow sticking straight out of the coil's face. When the coil faces the field square on, the normal points along the field, and the flux is a **maximum**. A quarter turn later, the coil is edge on, the field skims along it, and the flux is **zero**. Another quarter turn, and it faces the field the other way round, so the flux is a maximum in the opposite **direction**. Against time, that's a cosine **curve**.

Visual: clear change to the flux stage (a new set-up): the coil large at the left (about 600 px), slate field lines passing left to right, the oscilloscope as a small inset; the coil stops face on. On "B A cos theta" equation strip (44 px) "Φ = BA cos θ" (with a small grey tag "from v09"). On "area normal" a navy arrow "normal" grows straight out of the coil's face; an arc "θ" between it and the field arrows; navy hand tag "sticks straight out". The live angle drag starts: readouts (52 px) "θ", "Φ / Φ_max". On "maximum" (face on, θ = 0°) many slate field lines pass through the coil; readout "Φ / Φ_max = 1.00"; the first snapshot thumbnail "0" fills. On "zero" the drag passes 45° ("0.71") to 90°: the normal at right angles to the field, the field lines skim past the coil's edge; "Φ = 0"; thumbnail "¼"; slate hand tag "skims past". On "direction" the drag passes 135° ("−0.71") to 180°: the normal points against the field; "Φ / Φ_max = −1.00 (reversed)"; thumbnail "½". On "curve" the flux-time `lineGraph` (slate, at the right) draws through the points and on through ¾ turn and a full turn, a cosine, with the cursor tied to the coil; a slate pen ring round the cosine's first peak.

### 3. emf follows the steepness
> From Faraday's law, the emf depends on how fast the flux is changing, not on how big it is. So read the emf from the steepness of the flux graph. At the top of the curve, the flux is at its biggest, but for that instant it isn't changing. So the emf is **zero**. Where the flux crosses zero, the graph is at its steepest, so the **emf is at its biggest**. Edge on, the two sides are cutting straight across the field lines, as fast as they can. Face on, they're sliding along the field lines, cutting **none**. So the emf graph is a sine curve, a quarter of a turn out of step with the **flux**.

Visual: camera change to the linked-graph stage (a new set-up): the flux graph and, under it, the emf-time `lineGraph` axes (rose) fill the right two-thirds, sharing the time axis; the coil as a 300 px thumbnail at the left with the angle drag and a new readout "ε / ε_max" (52 px). On "steepness" a short rose tangent sits on the flux curve; rose hand tag "steepness = emf". On "zero" the tangent sits flat at the top of the curve; a rose dot at zero on the emf axis; the coil face on; readout "ε / ε_max = 0". On "emf is at its biggest" the tangent slides to the zero crossing, steepest (readout steps 0.71, then 1.00); the rose dot jumps to the emf peak; the coil edge on; the result "ε max when Φ = 0" writes in a dark-ink frame (52 px), and a chip "biggest flux, biggest emf" fades in and is crossed in red. On "cutting straight across" the coil thumbnail enlarges for 3 s: the two long sides highlight with short amber-outline motion arrows at right angles to the field lines. On "none" the coil returns face on; its sides' motion arrows lie along the field lines; tag "no cutting, ε = 0". On "flux" the emf curve draws in full (sine), the tangent tracing it; a red pen bracket between a flux peak and the next emf peak "¼ turn".

### 4. both coils make AC inside
> Here's the surprise. Follow one side of the coil, side a. For half a turn, side a moves up through the field. For the next half turn, it moves **down**. The two sides keep swapping places. So the emf in the coil reverses every half turn, in both machines. The coil of a DC generator makes alternating emf too. Everything that's different happens at the end of the **shaft**.

Visual: clear change to the side-tracker close-up (a new set-up): the coil end on (about 550 px), side "a" marked (orange outline), slate field arrows across. On "moves up through the field" an upward motion arrow on side "a" and a rose arrow along the coil "ε"; on "down" side "a"'s arrow points down and the rose arrow in the coil reverses; orange hand tag "a: up, then down". On "swapping places" the rose arrow flips twice more as the coil turns. On "in both machines" two coil icons side by side (about 300 px each; one with slip rings, one with a split ring), each with the same rose alternating arrow and the same small sine graph "ε in the coil", framed together "both: AC inside the coil". On "shaft" a navy pen arrow points to the ring ends and the camera pushes in on the rings.

### 5. slip rings: AC out
> In the AC generator, each end of the coil is joined to its own complete ring, called a slip ring. A slip ring is a continuous metal ring that turns with the coil, while a fixed brush presses on it. Each brush always touches the same ring, so it stays joined to the same end of the coil. Whatever the coil makes, the outside circuit gets, unchanged. The coil's emf alternates, so the output **alternates**. One full turn gives one full **cycle**. Connect a lamp, and an alternating current flows through **it**.

Visual: close-up of the two slip rings (a new set-up, rings about 500 px): one coded lead from each end of the coil to its own ring (lead to the near ring tinted orange, to the far ring tinted grey), two fixed grey brushes pressing on them; the oscilloscope at the right. Tag (34 px) "slip ring: a continuous ring that turns with the coil; a fixed brush presses on it". On "same end of the coil" the near brush's lead and side "a"'s lead pulse together through a full turn (they stay connected); grey hand tag "always the same end". On "alternates" the emf graph copies across to the oscilloscope unchanged: full sine, framed "AC out". On "cycle" a red pen bracket over one wavelength "1 turn = 1 cycle". On "it" the lamp holder plate glows faintly; orange current dots in the outside leads reverse direction each half cycle.

### 6. split ring: DC out
> In the DC generator, both ends of the coil go to one ring, split into two halves. That's the split ring commutator, the same part you met in the motor. Every half turn, the halves swap brushes. And the gap passes the brushes just as the coil is face on, exactly when its emf is zero and about to **reverse**. So as the coil's emf flips, the connections flip too. The two flips cancel, and the output never changes **sign**. You get a row of humps, all one way, called pulsating DC. Inside the coil, the current still alternates. Only the outside circuit sees it flowing one **way**.

Visual: camera change to the split view (a new set-up): the rings swap back to the split ring (a short slide); an end-on close-up of the split ring (about 420 px) at the left, two half rings with gaps and two fixed brushes left and right; the coil stage small at the centre; the oscilloscope at the right. Tag "split-ring commutator (from v16)". On "swap brushes" the halves rotate and each brush passes from one half to the other. On "reverse" the coil stage shows the coil face on at the instant of the swap; a rose tag "ε = 0" over the gap with a rose pen ring; the emf graph's zero crossing pulses at the same instant. On "connections flip too" the leads' tints swap at the brushes; copper hand tag "flip with the emf". On "sign" the oscilloscope trace builds: the first half-sine hump positive, then the second half (which in the coil is negative, drawn at full ink as a dashed outline below the line) flips up to a positive hump (author note c). On "pulsating DC" the label "pulsating DC: one direction, rising and falling" in a dark-ink frame. On "still alternates" the rose arrow in the coil keeps flipping each half turn; a chip "the coil's current is one way" fades in and is crossed in red; on "way" the orange dots in the outside leads keep flowing one way.

### 7. what the rings don't change
> Three things don't depend on the rings. First, the flux through the coil reverses every half turn in both generators. Second, the current in the coil alternates in both. Third, the **torque**. When a current flows, the coil's sides feel a force from the field, the motor effect. By Lenz's law, that force opposes the turning, in both machines. That's why a generator gets harder to turn when a load is connected. The outside drive does work against that force, and the work becomes the electrical **energy**. The rings only decide which way the current flows in the outside **circuit**.

Visual: board change to a three-row comparison (rows 36 px) beside the two coil icons (slip rings left, split ring right, about 300 px each). On "flux through the coil reverses" row 1 "flux through the coil: reverses every ½ turn" with ticks under both icons. On "current in the coil alternates" row 2 "current in the coil: alternates" with ticks under both. On "torque" row 3 "torque from the load current: opposes the turning" with amber force arrows on both coils' sides forming a couple against the amber outline drive arrow; amber hand tag "fights the drive". On "harder to turn" the drive arrows thicken (tag "load connected: harder to turn"). On "energy" small energy bars under each icon: "work by the drive" (amber) → "electrical energy" (orange). On "outside circuit" a fourth row in a different colour, framed: "current in the outside circuit: AC (slip rings) or one way (split ring)", the only row that differs; a navy pen bracket marks it "the only difference".

### 8. turn it faster
> What if the coil turns faster? Each change in flux happens in less time, so the flux changes faster, and the peak emf gets **bigger**. The turns also come more often, so there are more cycles every second, and the frequency goes **up**. Turn it twice as fast, and you get twice the peak emf, at twice the **frequency**.

Visual: the slip-ring stage and the oscilloscope (screen about 600 px wide), with a navy speed slider under the coil. On "turns faster" the slider moves × 1 → × 1.5 and the coil spins faster; readouts (52 px) "speed × 1.5", "peak × 1.5", "frequency × 1.5". On "bigger" the trace's peaks rise. On "up" the trace's cycles crowd closer. On "twice the frequency" the slider reaches × 2: readouts "peak × 2", "frequency × 2"; the old trace (dashed, full ink) and the new trace overlay, framed "twice as fast: × 2 peak, × 2 frequency"; a small grey chip (30 px) "more turns, stronger B, bigger A: peak only" (screen only).

### 9. power-station generators
> Power-station generators use the same idea, turned around. A turbine spins a large electromagnet inside fixed coils, so the flux through the coils keeps reversing, and they produce AC. Because the output coils don't move, the huge output current never passes through sliding brushes. On a fifty hertz grid, a two pole generator turns fifty times a second, three thousand revolutions per **minute**.

Visual: board change: the power station plate (`phys-y11-power-station-v1.png`, about 500 px wide) at the left. On "turbine spins a large electromagnet" a coded cutaway at the right (about 550 px): a ring of fixed stator coils (grey) around a rotating electromagnet (slate "N" and "S" poles) turned by an amber outline arrow "turbine"; slate hand tag "magnet turns, coils stay". On "coils keeps reversing" the slate field sweeps round; the stator coils pulse rose in turn; a small sine trace beside them. On "sliding brushes" tag "output coils fixed: no heavy current through brushes" with a grey pen ring round the fixed coils. On "minute" chips (36 px) "50 Hz → 50 turns each second (2-pole)", "= 3000 revolutions per minute", framed.

### 10. a way to remember
> Here's a way to remember the difference. Slip rings keep it. Split ring flips it. Slip rings keep the coil's alternating emf. The split ring flips the connections, so the output stays one **way**.

Visual: board clears to the two ring close-ups side by side, each with its output trace beneath: slip rings with a full sine, split ring with humps. On "Slip rings keep it" the left pair pulses; on "Split ring flips it" the right pair pulses (the dashed negative half flips up). On "way" a framed memory card writes above in hand lettering (52 px, grey and copper; the same card is reused on the notes screen): "Slip rings keep it. Split ring flips it." Hold about 2 seconds.

### 11. attempt 1 (countdown, 10 seconds)
> Your turn. A rectangular coil rotates at a steady rate in a uniform magnetic field. At one instant, the plane of the coil is parallel to the field. State whether the flux through the coil is a maximum or zero at that instant, and whether the induced emf is a maximum or zero. Explain your answers. Pause here to answer.

Visual: `QuestionCard` (subject "Physics") arrives with its full text and diagram in one move (question text 36 px), worded as printed: "A rectangular coil rotates at a constant rate in a uniform magnetic field. At one instant the plane of the coil is parallel to the magnetic field. (a) State whether the magnetic flux through the coil is a maximum or zero at this instant. (b) State whether the induced emf is a maximum or zero at this instant. Explain both answers. (3 marks)" A small coded diagram: slate field arrows left to right and the coil drawn edge on to them (no normal arrow, no flux tag). The full question stays on screen. Countdown ring full from "Pause here to answer." for 10 seconds. Nothing answer-bearing.

### 12. feedback 1 (brief)
> Parallel to the field means edge on. The field skims along the coil, so the flux is **zero**. But here the flux is changing fastest, because the sides are cutting straight across the field lines. So the emf is a **maximum**. The classic slip is saying zero flux means zero **emf**. It's the rate of change that counts.

Visual: card shrinks to the top; a givens strip (36 px): "constant rate", "uniform B", "plane ∥ B"; "parallel to the magnetic field" underlines; the diagram moves to the right at 360 px. On "zero" the diagram's coil shows field lines skimming past, framed "(a) Φ = 0" (52 px). On "maximum" amber-outline motion arrows on the sides at right angles to the field lines, and a mini flux graph with the steepest point marked: framed "(b) ε maximum: Φ changing fastest". On "emf" a chip "zero flux means zero emf" fades in and is crossed in red (caption "ε depends on the rate of change"). Hold about 1 second.

### 13. attempt 2 (countdown, 10 seconds)
> Last one. Compare the construction and the output of a simple AC generator and a simple DC generator. Describe the shape of each output against time. Pause here to answer.

Visual: `QuestionCard` arrives with its full text and diagram in one move (question text 36 px), worded as printed: "Compare the construction and the output of a simple AC generator and a simple DC generator. In your answer, describe the shape of each output when plotted against time. (4 marks)" A small coded coil between two poles with its ring end hidden behind a grey "?" box. The full question stays on screen. Countdown ring full from "Pause here to answer." for 10 seconds. Nothing answer-bearing.

### 14. feedback 2 (brief)
> Both have a coil turning in a magnetic field, and in both, the coil's emf alternates. The AC generator uses slip rings, so the output alternates, a sine wave above and below **zero**. The DC generator uses a split ring commutator, which swaps the connections every half turn, just as the emf reverses. So its output is a row of humps, all one **way**. The slip is saying the DC generator's coil makes direct current. Its coil still makes **AC**.

Visual: card shrinks to the top; a givens strip (36 px): "construction", "output against time"; "construction" and "output" underline. A two-column answer builds (44 px) under "both: coil turning in B; ε in the coil alternates", with the two ring close-ups (300 px each) above their columns: on "zero" left column "AC: slip rings → sine wave (above and below 0)" with a small sine, framed; on "way" right column "DC: split ring swaps every ½ turn when ε = 0 → humps, one direction" with small humps, framed. On "AC" a chip "the DC generator's coil makes direct current" fades in and is crossed in red (caption "the coil's emf alternates in both"). Hold about 1 second.

### 15. handoff
> So the same turning coil makes an alternating emf, and the rings decide what the outside circuit gets. Now, what if the field itself turns, round a metal rotor that isn't connected to anything at **all**? The turning field drags the rotor round with it. That's an induction motor. But the rotor never quite keeps **up**.

Visual: board clears (camera change). On "the field itself turns" two small chips at the upper left, "generator: turning → current" and "motor: current → turning", and a coded ring of six stator coils (grey) appears at the centre with a dashed slate field arrow across its middle that starts to rotate. On "all" the squirrel-cage rotor plate (`y12p-squirrel-cage-rotor-v1.png`, side view, about 360 px wide) appears at the left of the ring, and a coded end-on cage rotor (a circle with bar dots round its rim and an index mark) appears inside the ring, joined to the plate by a navy pen arrow "same rotor, end on"; a navy bracket "no wires to the rotor". On "drags the rotor round" the end-on rotor's index mark starts turning in the field's direction. On "up" the field arrow and the rotor mark are shown as two moving markers, the rotor's falling slightly behind; a "?" between them and a chip "Next: why must an induction-motor rotor lag the rotating field?". Hold about 2 seconds. This is the final frame (see "Final frame").

### 16. key notes (quiet, hold about 45 seconds)
Heading on screen: "Key notes: what to write in your book".
> Here are the key notes. Pause the video if you need more time to copy them.

1. Φ = BA cos θ: maximum face on, zero edge on.
2. ε is biggest when Φ = 0, where Φ changes fastest.
3. Both generators make AC inside the coil.
4. Slip rings: AC out. Split ring: one-way humps.
5. Under load the coil's force opposes the turning (Lenz).

Memory aid (framed card under the notes, hand lettering as in scene 10): *Slip rings keep it. Split ring flips it.* Notes in the role colours, 34 px; about 240 characters of bullet text; no paragraphs.

## Teaching checks

- **Does it explain causes?** Why flux varies: the angle between the field and the normal changes (2). Why the emf is biggest at zero flux: the rate of change, and the sides cutting across the field (3). Why the coil's emf alternates: the sides swap every half turn (4). Why slip rings give AC: the connection never changes (5). Why the split ring gives DC: it flips the connection exactly when the emf flips (6). Why a loaded generator is harder to turn: Lenz (7). Why faster gives more and quicker cycles (8).
- **Misconceptions addressed:** the emf is largest when the flux is largest (3; crossed in 12); the DC generator's coil makes DC (4; crossed in 14); AC generators use a split ring, slip rings reverse the current (5, 6, memory aid); the rings change the torque or the flux (7); a generator gives energy for free (7).
- **One idea at a time:** outputs (1), flux (2), emf (3), coil emf (4), slip rings (5), split ring (6), what's shared (7), speed (8), power station (9).
- **Video makes it easier:** the rings swapping with the trace changing (1); the linked graphs with a cursor tied to the coil (2, 3); the sliding tangent (3); side "a" rising and falling (4); the end-on split ring with the "ε = 0" tag at the swap (6); the faint negative half flipping up (6); the comparison rows with only the last differing (7).
- **Response opportunity:** one prediction (3 s) and two unseen HSC-style tasks with every condition visible, 10 s each; nothing answer-bearing. One crossed mistake each; feedback about 26 s and 29 s.
- **Avoided double teaching:** Φ = BA cos θ recalled from v09; emf from steepness recalled from v10; Lenz's law from v11; the split ring from v16; the motor-as-generator from v17.
- **Syllabus coverage:** `P6-IQ4-02` simple DC and AC generators (1 to 9); AC induction motors in v19.
- **Out of scope by design:** induction motors (v19), ε = NBAω sin ωt calculations (open decision 2), synchronous load angle, multi-coil commutators.

## Practice questions and model answers

**Attempt 1 (scene 11; original wording, HSC style, 3 marks suggested, not an official marking scheme).** "A rectangular coil rotates at a constant rate in a uniform magnetic field. At one instant the plane of the coil is parallel to the magnetic field. (a) State whether the magnetic flux through the coil is a maximum or zero at this instant. (b) State whether the induced emf is a maximum or zero at this instant. Explain both answers."
Model answer: (a) Zero: with the plane parallel to B, the area normal is perpendicular to B, so Φ = BA cos 90° = 0 (no field lines pass through the coil). (b) Maximum: by Faraday's law the emf depends on the rate of change of flux; at this instant the flux is passing through zero and changing fastest, because the coil's sides move at right angles to the field lines and cut them at the greatest rate. Classic mistake (crossed): "zero flux, so zero emf".

**Attempt 2 (scene 13; original wording, HSC style, 4 marks).** "Compare the construction and the output of a simple AC generator and a simple DC generator. In your answer, describe the shape of each output when plotted against time."
Model answer: Both consist of a coil rotated in a magnetic field; in both the changing flux induces an emf in the coil (Faraday's law), and this emf alternates in both, reversing every half turn. The AC generator connects the coil to the external circuit through two slip rings, each always in contact with the same brush, so the alternating emf reaches the circuit unchanged: a sinusoidal output that alternates above and below zero, one cycle per revolution. The DC generator uses a split-ring commutator, which reverses the coil's connections to the brushes every half turn at the instant the coil's emf is zero and reversing, so the output never changes sign: a series of half-sine humps in one direction (pulsating DC). Classic mistake (crossed): "the DC generator's coil produces direct current".

## Numbers used (author note: every value)

| Item | Value or result | Where it appears |
| --- | --- | --- |
| Graphs | normalised; quarter-turn marks only | 2, 3, 5, 6, 8 |
| Speed | twice as fast: peak × 2, frequency × 2; slider × 1.5: peak × 1.5, frequency × 1.5 (Revision 2) | 8 |
| Angle drag (Revision 2) | θ = 0°, 45°, 90°, 135°, 180°: Φ/Φ_max = cos θ = 1.00, 0.71, 0, −0.71, −1.00; ε/ε_max = |sin θ| = 0, 0.71, 1.00, 0.71, 0 (sign per author note b) | 2, 3 |
| Power station (site lesson 16, unchanged) | 50 Hz, 2 poles: 50 turns per second, 3000 revolutions per minute | 9 |
| Not used (site lesson 11 worked example, checked) | ω = 2π × 50 = 314.16 rad/s; ε₀ = 100 × 0.40 × 4.0 × 10⁻³ × 314.16 = 50.27 V (site 50.2 V); ωt at 2.0 ms = 0.628 rad; sin = 0.588; ε = 29.5 V | open decision 2, site note 1 |

## Numbers to verify (all values, repeated for Codex)

Checked with Python (6 Nov); Codex to re-check.

- 3000 / 60 = 50; 120 × 50 / 2 = 3000.
- ε₀ = NBAω: doubling ω doubles ε₀; frequency f = rotations per second doubles.
- Revision 2: cos 45° = 0.707; cos 135° = −0.707; sin 45° = sin 135° = 0.707.
- Site checks: 0.080 × 0.050 = 4.0 × 10⁻³; 2π × 50 = 314.159; 100 × 0.40 × 4.0 × 10⁻³ × 314.159 = 50.265 (site 50.24 with 314, printed 50.2); 314.159 × 0.0020 = 0.6283; sin(0.6283) = 0.5878; 50.265 × 0.5878 = 29.55 (prints 29.5 or 29.6 depending on rounding; site 29.5 acceptable); 2π × 25 = 157.08; 80 × 0.50 × 6.0 × 10⁻³ × 157.08 = 37.70; 50 × 0.30 × 0.020 × 10 = 3.0.

## Memory aid check

- **"Slip rings keep it. Split ring flips it."** Meaning, as said in scene 10: slip rings pass the coil's alternating emf to the outside circuit unchanged (AC out); the split ring flips the coil's connections every half turn, so the output stays one direction (DC out). Assumptions checked: simple single-coil generators; the split ring's gap aligned so the flip happens when the coil's emf is zero (the standard design; a misaligned commutator would chop rather than rectify); "it" is the coil's alternating emf, which is the same in both machines (scene 4). It also matches v16's motor: the split ring flips the current in the motor's coil every half turn. It helps a new case: A2 directly, and any "explain why a commutator is not used in an AC generator" question. Introduced after the explanation (5, 6).
- **Considered, not used:** "Split for straight, slip for swing" (less clear about what is kept or flipped).

## Narration length estimate

Revision 2 count (7 Nov; counted by script with the build parser rules: `### N.` headings, only lines starting "> " counted and joined with a space, bold markers removed; total = sum of scene strings, which replaces Revision 1's joined count of 6,315, a scene sum of 6,300): **6,300 characters**, 16 scenes (narration unchanged in Revision 2). Characters per scene (1 to 16): 637, 567, 579, 366, 498, 570, 574, 307, 394, 192, 319, 306, 171, 433, 312, 75. At 13.3 characters per second the speech is about 474 s; add about 3 s for the prediction countdown, 2 s for the memory-aid hold, 20 s for the two attempt countdowns, 2 s of feedback holds, 2 s for the handoff hold and about 40 s more of the quiet notes hold (45 s in all; about 69 s of holds and countdowns): **about 543 s**, inside the 5,500 to 7,000 character band and under the 570 s cap. Reserve trims if the voiced take runs long: scene 9 (open decision 4); scene 7's energy sentence; scene 1's DC and AC chips' narration (keep the chips).

Revision 3 (13 Nov 2026): narration unchanged (6,300 characters). The notes scene is 45 s in all, so the estimate is about 543 s, unchanged (the notes hold was already 45 s).

## Opening frame

v17a's final frame (`phys-y12-m6-v17a.md`, route insertion 24 Nov 2026; the same stage as v17's final frame, only the heading differs): paper background; the hobby motor plate with its flywheel turning steadily, a curved amber outline arrow round the flywheel "turned by an outside drive"; no supply, switch or ammeter; coded leads from the motor's terminals to the oscilloscope plate at the right, its screen showing a flat coded trace with a "?"; a rose tag "ε (output)" and a chip "motor → generator"; heading "How can we test the motor effect and a DC motor at the bench?"; chip "Next: how do simple AC and DC generators produce different outputs?". Scene 1 turns the chip into the heading and moves into the single-coil model.

## Final frame

The last explained frame (end of scene 15, before the key-notes board): paper background; two small chips at the upper left "generator: turning → current" and "motor: current → turning"; at the centre a coded ring of six grey stator coils with a dashed slate field arrow across the middle, rotating; inside it a coded end-on cage rotor (a circle with bar dots round its rim) with an index mark turning slightly behind the field arrow; at the left of the ring the squirrel-cage rotor plate in side view (Revision 2), joined to the end-on rotor by a navy pen arrow "same rotor, end on"; a navy bracket "no wires to the rotor"; a "?" between the field arrow and the rotor's mark; heading unchanged ("How do simple AC and DC generators produce different outputs?"); a chip reads "Next: why must an induction-motor rotor lag the rotating field?". v19 opens on this frame.

## Scene list and build ids

Lesson key `p-y12-m6-v18` (route phys-y12-m6-v18). Suggested explainer folder `src/explainer/lessons/phys-y12-m6-v18` and build folder `docs/production/claude-pm/lessons/p-y12-m6-v18` (root to confirm).

In order (kebab-case; 16 scene headings, all `### N.`): hook, flux-turning-coil, emf-steepness, both-make-ac, slip-rings, split-ring, what-rings-dont-change, turn-faster, power-station, memory-aid, attempt-1, feedback-1, attempt-2, feedback-2, handoff, key-notes.

Per-scene motion (schema 4): all scenes `motionRole: "explain"` except attempt-1, attempt-2 (`hold`) and key-notes (`hold`). Scene 1 is `explain` with a 3 s prediction countdown. `onScreenChange` per scene is the cue list under each "Visual". `motionTools`: generator stage (ring swap, side tracker, torque arrows), linked graphs with cursor and snapshots, steepness tangent, output trace on the oscilloscope plate, brush-swap close-up, comparison rows, stator ring with rotating field (handoff), `PenArrow`, `Countdown`, `CameraStage`. Transitions (`pickTransition`, Revision 2): 1 camera change (bench to model); 1 to 2 clear change to the flux stage; 2 to 3 camera change to the linked-graph stage; 3 to 4 clear change to the side-tracker close-up; 4 to 5 camera push-in on the rings; 5 to 6 camera change to the split view; 6 to 7 clear change; 7 to 8 camera change; 8 to 9 clear change; 9 to 10 clear change; attempts and feedback card shrink to the top; 14 to 15 clear change; 15 to 16 fade to the notes board.

Holds: hook (3 s countdown), memory aid (2 s), attempt-1, attempt-2 (10 s countdown, "Pause here to answer." on screen), key-notes (about 45 s). The scene 2 and 3 angle drag and the scene 8 slider ride the narration. Review evidence paths: `learning_review` = `checks/p-y12-m6-v18-learning-review.md`, `science_check` = `checks/p-y12-m6-v18-physics-check.md`.

Revision 3: the stage list is in "Visual upgrade (Revision 3)". The key-notes scene is 45 s in all.

## Assets

Have (inspected 6 Nov on a session contact sheet; scaled uniformly only, never stretched):
- `public/assets/physics/phys-y11-oscilloscope-v1.png` (2172 × 724; the instrument occupies a small central part of the canvas, so scale it up uniformly and crop by placement, never stretch): 1, 5, 6, 8.
- `public/assets/physics/phys-y11-lamp-holder-v1.png` (1536 × 1024): the load (1, 5).
- `public/assets/physics/phys-y11-power-station-v1.png` (1774 × 887): 9.
- `public/assets/physics/y12p-hobby-motor-v1.png` and `y12p-motor-flywheel-v1.png` (delivered in brief 190, inspected 7 Nov): the opening inset (1).
- `public/assets/physics/y12p-squirrel-cage-rotor-v1.png` (1568 × 1003, RGBA; delivered in brief 190, inspected 7 Nov: bare cage, straight bars, end rings, shaft; side view only): the handoff (15), beside a coded end-on rotor.
- **Checked, not used:** `phys-y11-filament-lamp-v1.png` (the lamp holder reads as a bench load at small size); `phys-y11-power-station-v2.png` (v1 kept for consistency with earlier physics videos; either is fine).

Need: no new plates for v18.

Coded: the generator stage (coil, pole blocks, field, normal, rings, brushes, leads), the linked graphs and tangent, the oscilloscope traces, the split-ring close-up, comparison rows, the power-station cutaway, the stator ring and field arrow, crossed chips, attempt cards and diagram, countdowns, key notes board.

Kit gaps (for the v18 build brief):
1. **Generator stage.** v16's coded motor model with interchangeable slip rings or split ring, a navy normal fixed to the coil, a marked side, and outside-circuit current dots whose direction follows either the coil's emf (slip rings) or its magnitude (split ring).
2. **Linked graphs.** Flux and emf `lineGraph`s sharing a time axis, a cursor tied to the coil angle, a sliding tangent on the flux curve.
3. **Output trace on the oscilloscope plate.** A coded trace in the plate's screen region (coordinates from the plate), sine or rectified sine, with amplitude and frequency parameters for scene 8.

Revision 3 (13 Nov 2026). No plate added or removed. New plate requests: none. Kit gaps (real gaps in `src/explainer/sims/`; not coded around in the engines): no engine for flux and induction, as recorded for the flux video; a turning-coil generator (slip rings or split ring, with speed and load) would serve this video and the motor videos either side of it.

## Codex asset brief

No new plates for v18. The hobby motor, flywheel and squirrel-cage rotor were delivered in brief 190. Codex reports the oscilloscope plate's screen rectangle in plate pixels (for the coded trace) if not already recorded.

## Codex error-check brief

Error-only check (report errors; do not restyle or rewrite):
1. Re-check every value under "Numbers to verify", and the values in the narration, screen text, attempts and key notes against the "Numbers used" table.
2. Confirm the physics of every learner-visible claim: flux maximum face on and zero edge on; emf zero at maximum flux and largest at zero flux, with the cutting reason; a quarter turn out of step; the coil's emf alternates in both machines; slip rings pass AC unchanged, one cycle per turn; the split ring swaps at the emf zero, giving pulsating DC while the coil's current still alternates; the opposing torque under load in both; faster turning raises peak and frequency; turns, field and area change only the peak; power-station generators (rotating electromagnet, fixed coils, 50 Hz, 3000 revolutions per minute for 2 poles).
3. Confirm the hook's move to the single-coil model before any waveform claim (author note a).
4. Confirm the memory aid's assumptions (see "Memory aid check").
5. Confirm every visual cue phrase quoted after "On" appears verbatim in its scene's narration, in spoken order.
6. Confirm both attempt cards are original in wording, carry every condition and show nothing answer-bearing.
7. Confirm the syllabus quote matches the route JSON exactly and is labelled 2017.
8. Confirm no person, hand, face or body outline is drawn or requested (every coil is turned by a coded drive arrow).
9. Confirm no em dash (U+2014) and no U+2061 anywhere in this file, and Australian spelling.
10. Confirm the narration character count and per-scene counts by script with the build parser rules.
12. Revision 2: re-check the angle-drag readouts and speed-slider factors; confirm the handoff shows the cage plate in side view with a coded end-on rotor (no end-on use of the plate).
11. Log the three site notes in `site-corrections-phys-y12.md`.

Revision 3 (visuals only), also check: the narration lines are identical to Revision 2; every phrase quoted after "On" in an "Upgrade (Revision 3)" paragraph is in that scene's narration, in spoken order within the paragraph; the question-card pictures give nothing away; every givens strip repeats the card's values exactly; the key notes agree with the narration and with "Numbers used"; every plate named exists.

## YouTube metadata (draft)

Title: AC and DC Generators: Slip Rings vs Split Ring | HSC Physics Module 6

Description: Full lesson, notes and practice questions: https://hscscience.com.au/subjects/physics/year12/module6/lesson11.sa.html

Turn the same coil in the same field at the same speed, and one generator gives a row of humps while the other gives a wave. See how the flux through a turning coil changes, why the emf is biggest when the flux is zero, why both coils actually make AC, and how slip rings and a split-ring commutator decide what reaches the outside circuit. Plus why a loaded generator is harder to turn, and how power-station generators work. Two exam-style questions at the end.

Year 12 Physics (2017 syllabus), Module 6: Electromagnetism.
Syllabus content (NSW Physics Stage 6, 2017):
"analyse the operation of simple DC and AC generators and AC induction motors"
Official syllabus: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/physics-stage-6-syllabus-2017.docx

Previous: why a spinning DC motor draws less current. Next: why an induction-motor rotor must lag the rotating field.

#HSCPhysics #Physics #Generators #HSCScience

## Review notes

- Revision 1 has had no independent review. Next: student learning review (trace from v17; check that the hook's single-part swap makes "the connection" the obvious answer; that the linked graphs and tangent carry the quarter-turn shift at speed; that side "a" makes the coil's alternating emf convincing; that the split-ring timing is clear in the end-on close-up; that the attempt cards give nothing away), then the physics check and the Codex error check.
- The ring swap with the changing trace, the linked graphs, the brush-swap close-up and the comparison rows carry the explanation; judge them at playback speed in the voiced preview.

## Revision 2 (7 Nov 2026)

Brief 190 findings (`checks/p-y12-m6-v18-learning-review.md`, `checks/p-y12-m6-v18-science-check.md`): 0 blocker, 0 should fix, 0 optional. No source finding. The review's keep notes are followed: the hook's move from the can motor to the one-coil model, the flux graph, tangent and linked emf graph before the rings, and the power-station scene. Under root decision 13 no peak-emf scene is added (open decision 2 stays qualitative).

Visual upgrade (to `../maths-visual-standard.md` and the build gate; high-risk design, scene-level redesign):
- Decisions gain "Colour key (Revision 2)", "Type sizes", "Anchor", "Simulation", "Stage changes" and "Question cards".
- Plates: scene 1 is v17's painted bench (hobby motor, flywheel, oscilloscope; delivered and inspected); the oscilloscope carries every trace. The delivered squirrel-cage rotor plate is a side view, so the handoff now shows it beside the stator ring with a coded end-on rotor inside the ring (Revision 1 placed the plate end-on); the final frame is updated and v19's opening matches it. Open decision 3 closed.
- Cuts: Revision 1's scenes 1 to 4 on one generator stage (about 162 s) become four set-ups (bench to generator stage; flux stage with the angle drag; linked-graph stage; side-tracker close-up with the two machine icons); scene 6 becomes a split view with the end-on split ring. No set-up runs past about 60 s.
- Live control: scene 2 and 3's coil-angle drag with live readouts (Python: Φ/Φ_max 1.00, 0.71, 0, −0.71, −1.00 and ε/ε_max 0, 0.71, 1.00, 0.71, 0 at 0°, 45°, 90°, 135°, 180°), driving the snapshots, the flux cosine and the sliding tangent; scene 8's speed slider (× 1, × 1.5, × 2 with live peak and frequency factors); the ring swap with the live oscilloscope trace (1, 5, 6).
- Hand tags and a pen mark in role colours in every teaching scene ("never below zero", "same coil, same field, same speed", "sticks straight out", "skims past", "steepness = emf", "a: up, then down", "always the same end", "flip with the emf", "fights the drive", "the only difference", "magnet turns, coils stay"; pen rings on the rings, the cosine peak, the ε = 0 gap and the fixed coils; pen brackets and arrows on the quarter-turn shift, the cycle, the ring ends and the differing row).
- Framed results (no calculation in this video): "ε max when Φ = 0" (3), "both: AC inside the coil" (4), "AC out" (5), "pulsating DC" (6), the differing comparison row (7), "× 2 peak, × 2 frequency" (8), "3000 revolutions per minute" (9), and every feedback answer. New crossed slips: "biggest flux, biggest emf" (3) and "the coil's current is one way" (6).
- Question cards arrive with full text and a diagram in one move (A2 gains a coil with its ring end hidden behind a "?" box); the answer side has a givens strip and the diagram or ring close-ups with traces.
- Key notes cut from six long items (about 790 characters) to five short bullets (about 240 characters) with the framed memory card; quiet notes hold 60 s to 45 s.
- Type sizes stated; colour roles fixed. Narration unchanged.

New plate requests: none.

Joins: the opening is v17's final frame (unchanged in v17 Revision 2). The final frame changes only in how the cage rotor is shown (plate side view beside a coded end-on rotor); v19 Revision 2's opening frame is written to match.

Counts: 6,315 (joined; scene sum 6,300) to 6,300 characters (scene sum); about 559 s to about 543 s.

## Revision 3 (13 Nov 2026)

Visual-standard top-up to the checklist used for Year 11 Physics, Biology and Chemistry, with root rules R1 to R4. Visuals only: no narration line changed (checked by hash against a baseline taken before the first edit).

Changes:
- New section "Visual upgrade (Revision 3)": the stage list with times, the simulation engines named, and the standing rules (R1 dark-ink answer frames and slate mistakes, R2 solid join frames, no coded real objects, question cards, the notes scene).
- Simulation: recorded that no engine fits; the coil, graphs and traces share one lesson clock and `SeriesGraph` draws the graphs (kit gap recorded).
- Question cards: both already carry schematics and both feedback scenes already carry givens strips.
- Key notes: already five one-line bullets with a memory card; the card sits beside them and the notes scene is 45 s.

New plate requests: none.

Kit gaps: no engine for flux and induction, as recorded for the flux video; a turning-coil generator (slip rings or split ring, with speed and load) would serve this video and the motor videos either side of it.

Joins: the opening frame and the final frame are unchanged word for word; builders draw both solid (R2).

Counts: 6,300 characters, unchanged; about 543 s, unchanged (the notes hold was already 45 s).

Speech changes needed: none.

Calls for root: none.

## Route insertion (24 Nov 2026)

The investigation video `phys-y12-m6-v17a` now sits between v17 and this video (coherence audit U-S1, owner approved 24 Nov). Its final frame is v17's final stage with its own heading, so only the opening references changed: the summary line, the Boundary line, scene 1's Visual ("opens on v17a's final frame") and "Opening frame" (heading now "How can we test the motor effect and a DC motor at the bench?"). Narration unchanged: scene 1's "Here's our motor, turned by an outside drive, so it works as a generator." matches v17a's final frame. Other mentions of v17's frame in Revision notes (Decisions "Anchor", the Revision 2 "Joins" note) are history and were left as written. The prepared inputs in `p-y12-m6-v18/` must be regenerated before the build.

## Revision (30 November 2026, root, brief 286): pre-voicing rewording

Each change avoids a recogniser trap seen in Physics P5 voicing (work/trap-scan/physics-p6-p8-2026-11-30.md). Every cue phrase is kept at the same occurrence. Meaning and teaching are unchanged or clearer.

- `split-ring` (too -> two (the next word is "two")): "the connections flip too. The two flips cancel" becomes "the connections flip as well. The two flips cancel"
