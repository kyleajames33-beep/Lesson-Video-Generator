# Year 12 Physics M8 V05: Fusion in main-sequence stars. Why do main-sequence stars release energy by combining light nuclei? (design)

Status: Revision 3 (13 Nov 2026): visual-standard top-up (stage list, question-card pictures, givens strips, five-line notes, simulation engines named, root rules R1 to R4), visuals only. Narration unchanged. Needs a Codex error check before plates and voicing. Previously Revision 2 (7 Nov 2026): brief 192 findings resolved and visual upgrade to maths-visual-standard.md.

Narration 6,309 characters, 17 scenes, about 544 s, counted by script with the build parser rules (total = sum of scene strings; see "Narration length estimate"). Opens on v04's final frame.

Scope: fifth video of Year 12 Physics Module 8 (From the Universe to the Atom, Physics Stage 6, 2017 syllabus), inquiry question "What evidence is there for the origins of the elements?". Templates as `phys-y12-m8-v01.md`; `math-a12-d10.md` for the calculation layout. No pre-design pack exists; the pack work is done here (2017 wording from the ledger, site values kept, every number recalculated in Python with HSC data-sheet constants and AME2020 atomic masses, original attempts, asset reuse). Site lessons read in full (6 Nov, read-only, through the brief 168 text extracts `work/brief168/module8-lesson06.sa.txt` and `module8-lesson07.sa.txt`, hashes checked against the live files):
- `C:/Users/kygs/teaching-app-fix/subjects/physics/year12/module8/lesson06.sa.html`, SHA256 `cf2a1403e34de2b647bcee7a61bcf57585eba0940b559d61d1e700ab707f9653` (stale: hashed against the old C:/Users/kygs/hscscience copy; not re-hashed against teaching-app-fix, 24 Nov 2026) (matches the route): orient and predict, ignite a star and hold it in balance (600 million tonnes, 10 million K, pp net equation, 26.7 MeV, hydrostatic equilibrium, mass bands, Figure 1), follow the two mass tracks, trace where the elements came from, predict fate from mass, argue the origin of heavy elements ("Analyse 7 marks", "Compare 6 marks" pp against CNO), independent practice, retrieve and reflect.
- `C:/Users/kygs/teaching-app-fix/subjects/physics/year12/module8/lesson07.sa.html`, SHA256 `dcc81fe381fc57ca14e7eb9fe34d8d11842f0ebbcc4cfcc71ac9e84f059a107d` (stale: hashed against the old C:/Users/kygs/hscscience copy; not re-hashed against teaching-app-fix, 24 Nov 2026) (matches the route): orient and predict, map the first elements (BBN), read the binding-energy curve (Figure 1, mass defect, 931.5 MeV, 4p → ⁴He check), compare the s- and r-processes, apply mass-defect calculations (HSC tip: Ni-62 note), weigh the evidence ("Analyse 7 marks" binding curve, "Account 6 marks"), independent practice, retrieve and reflect.

Route entry: `phys-y12-m8-v05`, sections `ignite-a-star-and-balance-it` (lesson 6), `map-the-first-elements`, `read-the-binding-energy-curve` (lesson 7). Route start: "Start from the physical case in the learner question; recall only the earlier result needed for it." Route stop: "Trace proton-proton chain and CNO catalyst cycle, conservation and mass-energy release. Stop before post-main-sequence burning details." Next: "phys-y12-m8-v06: How does stellar mass change the elements a star can make?" Entry knowledge asks that each newly introduced equation is derived before use: binding energy and the mass defect are built from E = mc² (m7-v16) in scene 4 before the u-to-MeV conversion is used in scene 8.

Owner rules applied: 2017 syllabus quoted exactly; no people, hands, faces or body outlines (scientists are not named; the underground detector is a coded outline only); nuclei, the binding-energy curve, reaction steps, the CNO ring, force balance and calculation strips are coded, HSC style (nuclear notation with mass number and atomic number); the gas cloud, the Sun and a massive star are painted plates (all delivered and inspected 7 Nov), scaled uniformly, never stretched; the kit's caution "Iron-group maximum, not an exact Fe-56 maximum" is followed ("peaks near iron"); every number recalculated in Python with c = 3.00 × 10⁸ m s⁻¹, 1 u = 1.661 × 10⁻²⁷ kg = 931.5 MeV/c², 1 eV = 1.602 × 10⁻¹⁹ J (data sheet) and AME2020 atomic masses (¹H 1.007825 u, ³He 3.016029 u, ⁴He 4.002603 u, given on the question cards); data-sheet symbols E = mc²; a 3 s prediction; "Pause here to answer." with a 10 s countdown; brief feedback with one crossed-out mistake; original attempts; Australian spelling; no em dashes. Recalled, not re-taught: m7-v16 (E = mc², "energy out, mass down", the Sun's 4.2 × 10⁹ kg s⁻¹ and 0.7%, positron annihilation), v01 (deuterium, Big Bang helium), v04 (the main sequence; mass along the band), Year 11 (nuclear notation, gravitational potential energy, Coulomb repulsion between like charges, pressure).

Syllabus content (Physics Stage 6 (2017), Module 8; ledger ids `P8-IQ1-03`, `P8-IQ1-07`), quoted from the route JSON `syllabusActions` and the ledger:

- `P8-IQ1-03`: "analyse and apply Einstein’s description of the equivalence of energy and mass and relate this to the nuclear reactions that occur in stars (ACSPH031)"
- `P8-IQ1-07`: "investigate the types of nucleosynthesis reactions involved in Main Sequence and Post-Main Sequence stars, including but not limited to:" "proton–proton chain", "CNO (carbon-nitrogen-oxygen) cycle"

Source: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/physics-stage-6-syllabus-2017.docx (page 62)

**Boundary:** starts on v04's final frame (the HR diagram with the main sequence glowing and the Sun's core inset "4 ¹H → ⁴He ?"). Teaches: a star's ignition (gas cloud collapse, gravitational potential energy to thermal energy, about 10⁷ K) and hydrostatic equilibrium as the main-sequence state, with its self-correction; why fusion is hard (Coulomb repulsion; the strong force's short range; hot, dense cores; slow burning); binding energy and the mass defect from E = mc²; the binding-energy-per-nucleon curve (rises steeply, peaks near iron, falls slowly) and why combining light nuclei releases energy; the proton-proton chain, step by step, with conservation of nucleon number and charge; the net reaction; the energy from atomic masses (0.028697 u, 26.7 MeV, 0.7%); the CNO cycle as a catalyst cycle with the same net result; why it needs a hotter core (charge 6: at the same separation, six times the repulsion) and dominates in stars above about 1.3 solar masses; the Sun's 1% CNO share, confirmed by solar CNO neutrinos (2020). Stops before helium burning, later stages, the iron limit as an end point and neutron capture (v06), fission (later Module 8 lessons), lepton number (named only), quantum tunnelling (author note b).

## Decisions

- **Learner question (route wording kept).** "Why do main-sequence stars release energy by combining light nuclei?" The answer: nucleons attract through the strong force, so a nucleus has less mass than its parts (binding energy, 4); light nuclei are loosely bound per nucleon, so joining them climbs the binding-energy curve and the lost mass leaves as energy, E = Δmc² (5, 8); a hot, dense core makes the joining possible against repulsion, and gravity keeps the core there (2, 3); stars do it by two routes, the pp chain and the CNO cycle (6 to 11).
- **Hook (v04's handoff; m7-v16 recalled).** 3 s prediction chips: "more mass", "less mass", "the same". Answer: less, by about 0.7%.
- **Ignition and balance (site lesson 6 `ignite-a-star-and-balance-it`).** Collapse converts gravitational potential energy to thermal energy (Year 11 energy); fusion begins near 10⁷ K (site "~10 million K"); hydrostatic equilibrium (outward pressure of hot gas and radiation against gravity; site "Analyse 7 marks" step 1 wording: "Gravity versus fusion is loose: fusion supplies the energy, pressure resists the collapse") as the definition of a main-sequence star; the self-correcting "thermostat".
- **Why fusion is hard (new causal step).** Like charges repel (Year 11); the strong force reaches only about a proton's width, so protons must almost touch; most collisions fail; so fusion needs a hot, dense core and proceeds slowly. Quantum tunnelling is in author note b only.
- **Binding energy (site lesson 7 `read-the-binding-energy-curve`, vocabulary "Mass defect").** Defined from E = mc² (m7-v16): a nucleus has less mass than its separate nucleons; the binding energy is the energy needed to separate them. Helium-4: 28.3 MeV, 7.1 MeV per nucleon. The "ball dropping into a hole" analogy is used once (author note c).
- **Binding-energy curve (site Figure 1; kit limit).** Coded curve, peak "near iron" (Fe-56 8.79 MeV labelled; Ni-62 noted in author note d, as the site's own HSC tip says); hydrogen-1 at zero; "climbing the curve releases energy". The curve's falling side (fission) is drawn but not narrated beyond one tag (fission is later in Module 8).
- **pp chain (syllabus example; site lesson 6 net equation).** Three steps shown as nuclear equations with mass and atomic numbers: ¹H + ¹H → ²H + e⁺ + ν (slow, a proton becomes a neutron); ²H + ¹H → ³He + γ; ³He + ³He → ⁴He + 2 ¹H; steps 1 and 2 twice. Net: 4 ¹H → ⁴He + 2e⁺ + 2ν. The positrons annihilate with electrons (m7-v16 recalled). This is the main (pp I) branch; other branches in author note e.
- **Conservation (route "conservation").** Nucleon number and charge checked on step 1 in narration and on every step on screen; "the neutrino keeps a third quantity balanced, which you'll meet later in this module" (lepton number; Module 8 particle lessons).
- **Energy (route "mass-energy release"; site Stop and Check uses nuclear masses).** Atomic masses: 4 × 1.007825 − 4.002603 = 0.028697 u; × 931.5 = 26.7 MeV (site 26.7 MeV); 0.71% of the mass. Why atomic masses: they include the electrons, so the positron annihilation energy is included (one sentence; author note f compares with the site's 25.7 MeV from nuclear masses, site note 16). The Sun's rate (8.9 × 10³⁷ reactions s⁻¹) is a screen tag only.
- **CNO cycle (syllabus example; site "Compare 6 marks").** Six steps on a coded ring: ¹²C + ¹H → ¹³N + γ; ¹³N → ¹³C + e⁺ + ν; ¹³C + ¹H → ¹⁴N + γ; ¹⁴N + ¹H → ¹⁵O + γ; ¹⁵O → ¹⁵N + e⁺ + ν; ¹⁵N + ¹H → ¹²C + ⁴He. Net the same as the pp chain; carbon is a catalyst (site "regenerated rather than consumed"). The narration walks the ring in one sentence; the screen shows each equation.
- **Why hotter (site "Compare 6 marks" step 3; Revision 2).** At the same separation, the proton-carbon repulsion is about 6 times the proton-proton repulsion (charge 6); the narration says "at the same distance" and both drawings share one marked separation; the CNO cycle dominates above about 1.3 solar masses (site "p-p chain dominant in stars < 1.3 M☉"), core above about 17 million K (author note g). The Sun's core about 15 million K; CNO about 1% of the Sun's energy, confirmed in 2020 by an underground neutrino detector in Italy (Borexino; named on screen; author note g).
- **Memory aid (scene 12, new): "Four protons in, one helium out, 0.7% lighter. The CNO cycle just borrows carbon."** See "Memory aid check".
- **Attempts (original, HSC style).** A1 (3 marks): the energy released in ³He + ³He → ⁴He + 2 ¹H with atomic masses given: 0.013805 u, 12.9 MeV. Crossed: forgetting the two product protons (Δm = 2 × 3.016029 − 4.002603 = 2.029 u, "1890 MeV"). A2 (3 marks, compare): pp chain against CNO cycle. Crossed: "the CNO cycle uses up carbon".
- **Significant figures.** Masses to six decimal places in u (as given); energies to three figures.
- **Handoff (route next).** Core hydrogen runs out; the core is now helium; more massive stars can climb further up the curve towards iron. "Next: how does stellar mass change the elements a star can make?". See "Final frame".
- **Colour key (as v01 and m7-v16):** protons rose discs, neutrons grey discs, positrons hollow rose rings "e⁺", electrons navy dots, neutrinos small grey "ν" dots, gamma photons amber packets; carbon, nitrogen and oxygen nuclei as larger labelled discs (ink outline, letter inside); gravity arrows navy inwards, pressure arrows amber outwards; the binding curve ink with the climbing arrow amber.
- **Colour key (Revision 2, fixed for every scene).** As above. Mass and Δm teal (mass bars, the mass-defect gap, every Δm line); energy E amber (released energy, the climbing arrow, MeV results); core temperature red (the readout and its tags); A and Z tallies ink, ticking green when balanced; repulsion arrows red; framed answers in a dark-ink box; crossed chips and their hand tags red. Gamma photons are amber as the photon role colour (they are not visible light). Hand-font tags take the colour of the quantity they mark.
- **Type sizes (Revision 2, 1080p).** Current working line at least 44 px (scenes 4 and 8 stages, the reaction equations and feedback rows 52 px; framed answers 56 px); live readouts (the curve marker's A, binding energy per nucleon and nuclide; the core temperature) about 52 px; curve labels, tallies and chips 30 to 36 px; hand-font tags at least 30 px; question text 36 px; key notes 34 px; nothing a student must read below 26 px. All text above the bottom 12% of the frame.
- **Anchor (Revision 2).** v04's final frame with the Sun's core inset is the anchor; the painted Sun `phys-y11-sun-v1.png` sits behind the core inset in scene 1 and returns in 2, 3, 10 and 16. The painted molecular cloud `y12p-molecular-cloud-v1.png` (delivered, 1448 × 1086, RGBA, inspected 7 Nov: dark red-brown dust with three faint glowing knots) opens scene 2; the painted hot-blue star carries 10 and 16.
- **Simulation (Revision 2).** The core live control is the curve marker in scene 5: a marker that slides along the binding-energy curve with live readouts "nuclide", "A" and "binding energy per nucleon" (52 px) and an amber climb bar from ¹H (Python, AME2020: ¹H 0; ²H 1.11; ⁴He 7.07; ¹²C 7.68; ¹⁶O 7.98; ⁵⁶Fe 8.79; ²³⁸U 7.57 MeV per nucleon). Scene 2's collapse has a live core-temperature readout and a self-correcting loop; scene 7's A and Z tallies tick live.
- **Board stages (Revision 2).** Every scene has its own stage: the core inset on the Sun (1), the cloud collapsing (2), colliding protons (3), mass-defect bars (4), the live curve marker (5), reaction steps (6, 7, about 69 s), full-width working (8), the CNO ring (9), the equal-separation Coulomb stage (10). No set-up runs past about 70 s.
- **Question cards (Revision 2).** Each card arrives with its full text and a picture in one move (A1: coded nuclei, two ³He discs meeting, with one ⁴He and two ¹H leaving, no masses written on the picture; A2: a small pp-chain strip and a small CNO ring side by side, with the painted Sun and hot-blue star above them). On the answer side the card shrinks to the top, a givens strip lists the data (A1: "³He 3.016029 u; ⁴He 4.002603 u; ¹H 1.007825 u; 1 u = 931.5 MeV/c²"; A2: "pp chain; CNO cycle; main-sequence stars"), results are framed and one classic slip is crossed.
- **Site sources used:** lesson 6: `ignite-a-star-and-balance-it` (600 million tonnes s⁻¹; collapse to ~10 million K; pp net equation; 26.7 MeV; hydrostatic equilibrium; pp below 1.3 M☉, CNO above) (2, 6 to 8, 11); "Analyse 7 marks" step 1 and 2 (gravity against pressure; equilibrium) (2); "Compare 6 marks" (same net reaction; catalyst; higher Coulomb barrier; both in the Sun) (10, 11, 15, 16). Lesson 7: `map-the-first-elements` (Big Bang helium recalled in scene 5's tag); `read-the-binding-energy-curve` (definition; peak; fusion and fission move towards the peak; Δm and 931.5 MeV; 4p → ⁴He) (4, 5, 8); HSC tip (Ni-62 strictly highest) (author note d); "Analyse 7 marks" (define the ratio, shape, one rule) (4, 5). Not used: mass bands and lifetimes beyond 1.3 M☉, post-main-sequence tracks and element origins (v06), s- and r-process (v06), BBN reaction list (v01; site note 2).
- **Site notes (quoted from the site, read 6 Nov; for root to log in `../site-corrections-phys-y12.md` if accepted; continuing after v04's note 15):**
  16. Mass defect without positrons (lesson 7 Stop and Check, Activity 1 and Q1): "Calculate the energy released when 4 protons fuse to form helium-4. (m_p = 1.007276 u, m_α = 4.001506 u)" with answer "Δm = 0.02760 u, E ≈ 25.7 MeV". With nuclear masses the reaction must include the two positrons (charge conservation: 4 p → α + 2e⁺ + 2ν), so the directly released energy is 25.7 − 1.02 = 24.7 MeV, and 26.7 MeV once the positrons annihilate. Lesson 6 states 26.7 MeV for the same reaction. Suggest using atomic masses (¹H 1.007825 u, ⁴He 4.002603 u, giving 26.7 MeV) or writing the full equation with positrons.
  17. Order of fusion stages (lesson 6 `follow-the-two-mass-tracks`): "Carbon may fuse to oxygen, but low-mass cores never reach carbon ignition temperatures". In helium burning, oxygen forms by carbon capturing a helium nucleus (¹²C + ⁴He → ¹⁶O), not by carbon fusing. Suggest "carbon can capture helium to make oxygen". (Also relevant to v06.)
  18. History (lesson 6 retrieve and reflect): "Hans Bethe's 1939 calculation ... showed that the Sun fuses 600 million tonnes of hydrogen to helium every second via the pp chain". Bethe's 1939 paper described both the pp chain and the CNO cycle and concluded the CNO cycle powers the Sun (later revised); the 600 million tonnes figure follows from the Sun's luminosity, not from his paper. Suggest "showed how fusion could power stars".
  19. Extend task (lesson 7 retrieve and reflect): "in 5 billion years the Sun will have converted roughly 0.07% of its total mass into energy". At 3.83 × 10²⁶ W for 5 × 10⁹ years the mass converted is 6.7 × 10²⁶ kg, 0.034% of 2.0 × 10³⁰ kg. Suggest "about 0.03%" or "over 10 billion years, about 0.07%".
  20. Checked and correct: 26.7 MeV (lesson 6); 600 million tonnes per second; ~10⁷ K ignition; pp dominant below about 1.3 M☉; binding peak ~8.8 MeV; He-4 ~7.1 MeV per nucleon; 931.5 MeV per u.
- **Cause chain taught, in order:** (1) gravity compresses and heats a gas cloud until its core can fuse; pressure then balances gravity, a stable main-sequence star (2); (2) protons repel, and the strong force acts only at touching range, so fusion needs a hot, dense core and is slow (3); (3) nucleons attract, so a nucleus has less mass than its parts: binding energy (4); (4) light nuclei are loosely bound per nucleon, so combining them climbs the curve and releases the mass difference as energy (5); (5) the pp chain does this in steps, conserving nucleon number and charge, and releases 26.7 MeV per helium (6 to 8); (6) the CNO cycle reaches the same result with carbon as a catalyst but needs higher temperatures, so stars above about 1.3 solar masses use it (9, 10).
- **Entry knowledge (route `entryKnowledge`):** v04 (the main sequence); m7-v16 (E = mc², 0.7%, annihilation); v01 (deuterium); m7-v16 (nuclear notation glossed: mass number and atomic number); Year 11 (Coulomb repulsion, gravitational potential energy).
- **Learner-visible vocabulary (plain meaning at first use):** hydrostatic equilibrium (pressure pushing out balances gravity pulling in, 2, said as "that balance"); nucleon (a proton or a neutron, 4); strong nuclear force (the attraction between nucleons, acting only over about a proton's width, 3, 4); binding energy (the energy needed to pull a nucleus apart into its nucleons, 4); mass defect (on screen: the mass a nucleus lacks compared with its parts, 4); binding energy per nucleon (5); proton-proton chain (6); neutrino (recalled from m7-v16, 6); catalyst (helps a reaction but is not used up, 10); CNO cycle (10).
- **Legacy logic ported:** none. Explainer family `m8-nucleosynthesis` (src/explainer/physics/module8: "Relate binding energy to broad fusion and fission energy directions") supplies the curve, within its limits ("Iron-group maximum, not an exact Fe-56 maximum"; "No reaction energetics"): this design adds the reaction steps and the energy calculation.
- **New explainer motion:** **collapse and balance** (a gas cloud plate shrinking, a core temperature readout rising to 10⁷ K, then navy gravity arrows and amber pressure arrows reaching equal length; a perturbation loop showing the thermostat); **near miss** (two rose protons approaching, repelling and turning back; one pair touching and joining); **mass defect bars** (separate nucleons against the bound nucleus, with the gap labelled); **binding curve climb** (the curve with an amber arrow from ¹H to ⁴He); **reaction steps** (nuclear equations building from discs, with A and Z tallies under each side ticking to equality); **CNO ring** (six steps round a circle, the carbon disc returning to the start); **Coulomb comparison** (two repulsion arrows, p-p and p-C, the second six times longer); `AlignedAlgebra`; `NumberTicker`; `Countdown` (3 s in scene 1; 10 s in scenes 13 and 15); `QuestionCard`; `Chip` with `cross`; `KeyNotes`; `Heading`.
- **Board layout:** heading top-left; the particle or curve view in the centre; equations and A/Z tallies at the right; the core temperature readout small at the top right in scenes 2, 3 and 11; everything above the bottom 12% of the frame.
- **Author notes (not learner copy):**
  (a) The Sun's core temperature is about 1.57 × 10⁷ K; fusion of hydrogen becomes significant from about 10⁷ K; the "thermostat" is the negative feedback of core expansion on reaction rate.
  (b) At 1.5 × 10⁷ K the mean proton kinetic energy (about 2 keV) is far below the Coulomb barrier (about 0.5 to 1 MeV); fusion happens through quantum tunnelling for the fastest protons. The pp chain's first step is also slow because it needs a weak interaction (a proton becoming a neutron), with a mean proton waiting time of billions of years. The narration says "most bounce off" and "this step is very slow", both true; tunnelling is not named (not in the syllabus).
  (c) The "ball dropping into a hole" analogy: its limit is that the hole's depth is the binding energy and the energy leaves as photons and kinetic energy of products; the narration says only that the energy leaves.
  (d) Binding energy per nucleon: ⁵⁶Fe 8.790 MeV; ⁶²Ni 8.795 MeV (highest); ⁵⁸Fe 8.792 MeV. The site's HSC tip says the same; the screen labels "peak near iron (iron-56: 8.8 MeV)".
  (e) The pp chain has three main branches: pp I (about 83% in the Sun, shown), pp II (through ⁷Be and ⁷Li) and pp III (through ⁸B). The net reaction and total energy are the same; neutrino energies differ.
  (f) Atomic masses: 4 ¹H atoms = 4p + 4e; ⁴He atom = α + 2e; the reaction gives α + 2e⁺ + 2ν, and the two positrons annihilate with two of the electrons; so 4 ¹H atoms → ⁴He atom + 2ν + energy, and Δm(atomic) × 931.5 = 26.73 MeV is the total energy including annihilation and the neutrinos' share (about 0.5 MeV for pp I). With nuclear masses, 4m_p − m_α = 0.027598 u = 25.71 MeV, which omits the positrons' 1.02 MeV of rest energy (site note 16).
  (g) Borexino (Laboratori Nazionali del Gran Sasso), Nature 2020: first detection of solar CNO neutrinos, CNO about 1% of solar energy. The CNO cycle dominates in main-sequence stars above about 1.3 M☉ (core above about 1.7 × 10⁷ K). The Coulomb barrier scales with Z₁Z₂ (6 for p on ¹²C against 1 for p on p); the "six times as strongly" wording refers to the force at a given separation.
  (h) Step energies (atomic masses, MeV): pp: 1.442 (step 1 including annihilation), 5.494, 12.859; CNO: 1.943, 2.221, 7.551, 7.296, 2.754, 4.966; each set sums to 26.731 MeV with the pp steps 1 and 2 counted twice.
  (i) Pronunciations: "helium three", "helium four"; "nucleon" as "new-clee-on"; "CNO" as "C N O".
  (j) Revision 2 (brief 192 findings). The pp-to-CNO transition is at about 1.3 solar masses; stars slightly heavier than the Sun still run mainly on the pp chain, so scene 9 says "more than about one point three times the Sun's mass". The six-times force ratio holds only at equal separation (Coulomb's law, F ∝ Z₁Z₂/r²), so scene 10 says "at the same distance" and both drawings share one marked separation "d".
- **Open decisions for root:**
  - **1. Atomic or nuclear masses (science check).** The design uses atomic masses throughout (author note f), unlike the site's nuclear-mass Stop and Check (site note 16). Confirm the one-sentence justification in scene 8 is enough for learners.
  - **2. Ignition scene placement (learning review).** Scene 2 (ignition and balance) comes before the fusion mechanism; it could follow scene 8 instead. Kept first because v04 ends on the main sequence.
  - **3. New plate `y12p-molecular-cloud-v1` (Codex).** Delivered in brief 192 and inspected (Revision 2). Its native edge shows a few low-alpha red and yellow fringe pixels when viewed on black; the build checks it on the cream stage (Codex asset brief).
  - **4. Site notes 16 to 19** for the site log.

Main question: *Four hydrogen nuclei go in, one helium nucleus comes out, and the Sun shines. Why does joining light nuclei give out energy?*
Entry knowledge: the main sequence (v04); E = mc², 0.7% and nuclear notation (m7-v16); Coulomb repulsion (Year 11).
Stops after: ignition and balance, binding energy and the curve, the pp chain with conservation and energy, the CNO cycle and why massive stars use it. No helium burning or later stages.
Handoff: v06, how stellar mass changes the elements a star can make.

## Visual upgrade (Revision 3)

The Revision 2 visual upgrade is already written into each scene's Visual line (anchor, simulation, colour roles, hand tags, framed answers). This section tops the design up to the checklist used for Year 11 Physics, Biology and Chemistry, and applies root rules R1 to R4 (`../checks/root-acceptance-y11-upgrade-12-nov.md`). Where a scene has an "Upgrade (Revision 3)" paragraph, it adds to the Visual and wins wherever the two differ. No narration line changed.

- **Board stages.** (A) last time's frame: the core inset on the painted Sun, scene 1 (about 29 s); (B) the painted gas cloud collapsing, scene 2 (about 38 s); (C) the colliding protons, scene 3 (about 30 s); (D) the mass-defect bars, scene 4 (about 34 s); (E) the binding-energy curve with its live marker, scene 5 (about 37 s); (F) the reaction steps, then the A and Z tallies under them, scenes 6 and 7 (about 70 s; the tallies arrive at about 35 s); (G) the working layout, scene 8 (about 36 s); (H) the CNO ring, scene 9 (about 41 s); (I) the Coulomb comparison, scene 10 (about 41 s); (J) the memory card, scene 11 (about 10 s); question and feedback cards; the handoff; the notes board. No set-up runs past about 70 s, so no cut was needed.
- **Simulation engines (`src/explainer/sims/`).** The colliding protons in scene 3 run on the particle box engine (`particle-box.ts`, drawn with `ParticleBoxView`): one species with a two-particle reaction that has an activation energy standing for the electrical repulsion. Drawn with `failed`, most collisions flash as bounces; raising the `temperature` timeline lets a few succeed, so "hotter core, more fusion" is counted (`rateAt`) and not just stated. The first pair that approaches and turns back is a `custom` run on the field motion engine with a repulsive 1/r² force. The binding-energy marker (scene 5) reads the design's table of values and stays lesson-coded.
- **Answer frames and mistakes (root rule R1).** Every answer sits in a dark-ink frame with an ink tick. Every mistake takes a slate scribble and a slate hand tag; "not possible" takes a slate cross. This overrides any red crossing, strike, chip or tag in the Visual lines and in "Colour roles". Red and green keep only their subject meanings.
- **Solid ink (root rule R2).** The opening frame and the final frame are drawn solid in full ink wherever a line calls part of them "faint", "ghost", "pale", "dim" or "grey", so both sides of each join match. Text a student must read is never faint: an earlier row that "dims" stays solid at a smaller size, and an earlier path that "stays faint" is a thin solid line in its role colour.
- **No coded drawings of real objects.** Apparatus and real objects are painted plates (the `y12p-` set or existing plates), scaled uniformly and never stretched. Exam-style outlines (ground, walls, cliffs, bench edges), vectors, field lines, graphs and circuit symbols stay coded, as root decision 3 for this course records.
- **No video numbers on screen.** Where a Visual line tags something with a video code, the on-screen words say "last time", "an earlier video" or "next time". Video codes in this document are notes for the builder.
- **Question cards.** Each attempt card arrives whole (sentences 38 px) with a picture from its first frame. The picture is answer-free: nothing on it can be counted, measured or read off to get the answer. Method aids (ledgers, formula strips, memory cards) are hidden while a countdown runs; every supplied value and condition stays on the card. Each feedback scene keeps a navy givens strip from its first frame.
- **Notes scene.** Five one-line bullets (95 characters or fewer, 34 px, role colours), the framed memory card beside them, and a notes scene of 45 s in all.

## Script and shots

Cue words in **bold** trigger the visual change. Exact frames are set from the recording's word timings. Screen symbols in italic: *E*, *Δm*, *c*, *u*, *A*, *Z*.

### 1. hook (heavier, lighter or the same?)
> Most stars sit on the main sequence, turning hydrogen into helium in their cores. Four hydrogen nuclei go in, and one helium nucleus comes out. Does the helium have more mass than the four hydrogens, less, or the same? Make your **prediction**. Less, by about zero point seven per cent, the figure we used for the Sun. So why do main-sequence stars release energy by combining light **nuclei**?

Visual: opens on v04's final frame (see "Opening frame"); first beat: the five tags round the diagram fade and the core inset grows to fill the centre (about 560 px) in front of the painted Sun `phys-y11-sun-v1.png` (about 700 px, solid), while the HR diagram shrinks to a corner thumbnail. On "Four hydrogen nuclei go in" the four "¹H" discs pulse, rose hand tag "4 in". On "one helium nucleus comes out" the "⁴He" pulses. On "prediction" a 3 s `Countdown` beside chips "more mass", "less mass", "the same". On "Less, by about zero point seven per cent" the "less mass" chip ticks; two teal mass bars "4 × ¹H" and "⁴He" with a sliver gap "0.7%" (m7-v16's bars), teal pen bracket on the gap, teal hand tag "missing mass → energy". On "nuclei" the chip becomes the heading: "Why do main-sequence stars release energy by combining light nuclei?".

### 2. how a star switches on
> First, how a star switches on. A cloud of gas, mostly hydrogen, collapses under its own gravity. As it falls inwards, gravitational potential energy becomes thermal energy, and the core heats **up**. At about ten million kelvin, the core starts fusing hydrogen, and the star **ignites**. Now the hot core pushes outwards with pressure, balancing gravity pulling inwards. That balance makes a main-sequence **star**. And it corrects itself. If fusion runs too fast, the core expands and cools, and fusion slows **down**.

Visual: board change: the painted gas cloud `y12p-molecular-cloud-v1.png` at the centre (about 760 px wide, scaled uniformly, solid from the first frame), with a live red core-temperature readout (52 px) at the top right. On "collapses under its own gravity" navy arrows point inwards and the cloud shrinks into a coded glowing ball. On "up" a core temperature readout at the top right counts up "10⁴ K → 10⁶ K". On "ignites" the readout reaches "≈ 10⁷ K: fusion starts", the core flashes amber. On "pushes outwards with pressure" amber pressure arrows grow outwards until equal in length to the navy gravity arrows, tag "balance: pressure out = gravity in". On "star" the ball becomes the painted Sun `phys-y11-sun-v1.png`, tag "main-sequence star: core hydrogen fusion, balanced". On "down" a loop: the core swells slightly, the readout dips, the amber arrows shorten and the core settles back, tag "self-correcting". Marks (Revision 2): navy hand tag "gravity squeezes" on the inward arrows; red hand tag "squeezing heats"; ink pen ring round the equal-length arrow pair; amber hand tag "a thermostat" on the loop.

### 3. why fusion is hard
> Fusing protons is hard. They're both positive, so they repel each other. Only at millions of kelvin do they move fast enough to get close, and even then, most bounce off. The force that holds a nucleus together only reaches about the width of a proton, so protons must almost **touch**. That's why fusion needs such a hot, dense core, and why the Sun burns slowly enough to last about ten billion **years**.

Visual: board change: two rose "p" discs approach on a dark field. On "they repel each other" repulsion arrows grow as they near; they turn back. On "most bounce off" several pairs replay, nearly all turning back. On "touch" one pair gets within one proton width, a tiny bracket "≈ 10⁻¹⁵ m", and they join (amber flash). On "hot, dense core" the core temperature readout returns "≈ 1.5 × 10⁷ K (Sun)". On "years" a small bar "Sun's main-sequence life ≈ 10 billion years". Marks (Revision 2): the painted Sun (about 240 px) sits at the upper left from the first frame; red hand tag "like charges repel" on the arrows; ink pen bracket over the "≈ 10⁻¹⁵ m" gap with an ink hand tag "must almost touch"; grey hand tag "most bounce off".

### 4. less than its parts
> So why does energy come out? Protons and neutrons, called nucleons, attract each other through the strong nuclear force. When they come together, they drop into a lower energy state, like a ball dropping into a hole, and that energy leaves. So a nucleus has less mass than its separate parts. The energy you'd need to pull it apart again is its binding **energy**. For helium four, that's twenty-eight point three MeV, about seven MeV for every **nucleon**.

Visual: board change: two rose and two grey discs apart at the left, one ⁴He nucleus at the right. On "attract each other through the strong nuclear force" short attraction springs between neighbouring discs. On "like a ball dropping into a hole" a small inset: a ball rolling into a dip, amber energy leaving. On "less mass than its separate parts" mass bars "2p + 2n (separate)" and "⁴He" with a gap labelled "mass defect Δm". On "energy" (first) chip "binding energy = Δm c²: the energy to pull it apart". On "twenty-eight point three MeV" `AlignedAlgebra` "⁴He: binding energy = 28.3 MeV" (framed; from atomic masses; see "Numbers used"). On "nucleon" "28.3 / 4 ≈ 7.1 MeV per nucleon". Marks (Revision 2): teal pen bracket on the mass-defect gap with a teal hand tag "less than its parts"; amber hand tag "energy leaves" on the inset ball.

### 5. climbing the curve
> Now plot binding energy per nucleon against mass number. It climbs steeply for light nuclei, peaks near iron, then slowly falls. Climbing the curve means the nucleons end up more tightly bound, so the products have less mass, and energy is **released**. Hydrogen one is a single proton, with no binding energy at all, and helium four is up at seven MeV per nucleon. So joining hydrogen into helium is a big climb, and a big release of **energy**. That's why combining light nuclei gives out energy.

Visual: board change: the `m8-nucleosynthesis` binding curve with the live curve marker (the lesson's simulation), solid from the first frame: x "mass number A" 0 to 240, y "binding energy per nucleon (MeV)" 0 to 9; the marker sits at ¹H with three live readouts (52 px) "nuclide", "A" and "B.E. per nucleon" at the upper right, and an amber climb bar beside them. On "climbs steeply for light nuclei" the curve draws from the left and the marker rides it: ²H (1.1), ⁴He (7.1, a bump above its neighbours), ¹²C (7.7), ¹⁶O (8.0), the readouts ticking at each label. On "peaks near iron" the marker stops at the label "peak near iron (⁵⁶Fe: 8.8 MeV)", ink pen ring round the peak, ink hand tag "most tightly bound". On "slowly falls" the curve continues to ²³⁸U (7.6), a small grey tag "falling side: fission (later)". On "released" an amber arrow up the curve with the chip "climb the curve: more tightly bound → less mass → energy out (E = Δmc²)". On "with no binding energy at all" a dot at A = 1, value 0. On "energy" (second) the marker jumps back to ¹H and climbs to ⁴He as a big amber arrow draws from ¹H (0) to ⁴He (7.1), the climb bar filling to "7.1 MeV per nucleon", amber hand tag "H → He: a big climb". On "That's why combining light nuclei gives out energy" the heading pulses.

### 6. the proton-proton chain
> In the Sun, the main route is the proton-proton chain. Step one, two protons fuse into deuterium. One proton turns into a neutron, giving out a positron and a neutrino. This step is very slow, and it's the main reason the Sun lasts so **long**. Step two, deuterium fuses with another proton to make helium three, giving out a gamma ray **photon**. Steps one and two happen twice. Step three, two helium three nuclei fuse into helium four, and two protons are set **free**.

Visual: board change to the reaction steps. On "Step one, two protons fuse into deuterium" two rose discs join; one turns grey; equation "¹₁H + ¹₁H → ²₁H + ⁰₊₁e + ν". On "giving out a positron and a neutrino" a hollow rose ring "e⁺" and a grey "ν" leave. On "long" tag "slow step: a proton must turn into a neutron". On "photon" "²₁H + ¹₁H → ³₂He + γ", an amber packet leaving. On "Steps one and two happen twice" the first two steps duplicate in a second column. On "free" "³₂He + ³₂He → ⁴₂He + 2 ¹₁H", two rose discs leaving. Marks (Revision 2): rose hand tag "p → n here" on step 1's grey disc; grey pen ring round the leaving ν; amber hand tag "× 2" on the duplicated column.

### 7. checking the balance
> Every step balances. Take step one. On the left, two nucleons, and a charge of plus two. On the right, deuterium has two nucleons and a charge of plus one, and the positron carries the other plus **one**. The neutrino keeps a third quantity balanced, which you'll meet in a later video. Add up the whole chain, and four hydrogen nuclei become one helium four, two positrons and two **neutrinos**. The positrons soon annihilate with electrons, adding more gamma **rays**.

Visual: the three equations stay; A and Z tallies appear under each side of step 1. On "two nucleons, and a charge of plus two" the left tallies "A: 1 + 1 = 2", "Z: 1 + 1 = 2". On "one" the right tallies "A: 2 + 0 + 0 = 2", "Z: 1 + 1 + 0 = 2", both ticking green; the tallies then tick silently under steps 2 and 3. On "a third quantity balanced" small tag "lepton number (in a later video)". On "neutrinos" the net equation boxed: "4 ¹₁H → ⁴₂He + 2 ⁰₊₁e + 2ν + energy". On "rays" the e⁺ rings meet navy electrons and become amber γ packets (m7-v16 recall). Marks (Revision 2): the net equation is framed; green ticks on every tally; ink hand tag "A and Z both balance" with an ink pen bracket under step 1's two sides.

### 8. how much energy?
> Now the energy. Use atomic masses, which include the electrons, so the annihilation energy is counted too. Four hydrogen atoms have a mass of four point zero three one three u. A helium four atom has four point zero zero two six. The difference is zero point zero two eight seven **u**. One u is worth nine hundred and thirty-one point five MeV, so the energy released is about twenty-six point seven **MeV**. That's zero point seven per cent of the mass, the same figure we used for the **Sun**.

Visual: board change to the working layout. Task strip: "Energy released per helium-4 formed in the pp chain." Equation strip: "Δm = m(reactants) − m(products); E = Δm × 931.5 MeV". Givens grouped: "m(¹H atom) = 1.007825 u; m(⁴He atom) = 4.002603 u"; "1 u = 931.5 MeV/c² (data sheet)". On "include the electrons" tag "atomic masses: 4 H atoms carry 4 electrons; He keeps 2; the other 2 annihilate the positrons". On "u" (first stage) `AlignedAlgebra` "Δm = 4(1.007825) − 4.002603 = 4.031300 − 4.002603 = 0.028697 u". On "MeV" (second stage) "E = 0.028697 × 931.5 ≈ 26.7 MeV" (framed), tag "= 4.28 × 10⁻¹² J"; beside it a small red chip "E = 0.028697 × (3.00 × 10⁸)² = 2.58 × 10¹⁵ J" crossed in red, red hand tag "u is not kg". On "Sun" "0.028697 / 4.0313 = 0.71%", tag "Sun: about 9 × 10³⁷ of these every second". Marks (Revision 2): the full-width working fills the frame from its first frame; teal pen ring round "0.028697 u"; navy hand tag "electrons counted" on the atomic-mass tag.

### 9. a second route
> Stars more than about one point three times the Sun's mass mostly use a second route, the CNO cycle. A carbon twelve nucleus captures a proton, then another, then another, and another, turning into nitrogen and oxygen along the way, with two steps giving out a positron and a **neutrino**. At the last step, the nucleus splits into helium four and carbon twelve, the same carbon it started **with**. Carbon is a catalyst. It helps, but it isn't used up. The net result is the same, four protons into one helium four, and the same twenty-six point seven **MeV**.

Visual: board change to the CNO ring, solid from the first frame: six stations round a circle, each with its equation slot, the painted hot-blue star (about 220 px) at the upper left with a tag "about 1.3 M☉ and above". On "A carbon twelve nucleus captures a proton" "¹²₆C + ¹₁H → ¹³₇N + γ". On "then another" "¹³₇N → ¹³₆C + ⁰₊₁e + ν" then "¹³₆C + ¹₁H → ¹⁴₇N + γ"; on "then another, and another" "¹⁴₇N + ¹₁H → ¹⁵₈O + γ", "¹⁵₈O → ¹⁵₇N + ⁰₊₁e + ν". On "neutrino" the two e⁺ and ν steps pulse. On "with" "¹⁵₇N + ¹₁H → ¹²₆C + ⁴₂He", the carbon disc rolling back to the start of the ring and a ⁴He disc leaving, ink pen arrow round the ring, ink hand tag "same carbon back". On "Carbon is a catalyst" chip "catalyst: helps, not used up". On "MeV" the net equation from scene 7 appears beside the ring, framed, with "26.7 MeV (same Δm)", amber hand tag "same net, same energy".

### 10. why the bigger stars use it
> Why do massive stars use it? Carbon has six protons, so at the same distance, a proton approaching it is repelled about six times as strongly. That needs a hotter core, above about seventeen million kelvin. The Sun's core is about fifteen million kelvin, so the proton-proton chain supplies about ninety-nine per cent of its energy. In twenty twenty, a detector deep under a mountain in Italy caught neutrinos from the Sun's CNO cycle, confirming the last one per **cent**. Massive stars have hotter cores, so for them, the CNO cycle **dominates**.

Visual: camera change (a new stage): the ring shrinks to a thumbnail at the upper left; the Coulomb comparison fills the centre, solid from the first frame: two rows, "p → p" and "p → ¹²C", each with the approaching proton at the same marked separation "d" from its target (one shared dimension line runs through both rows). On "at the same distance" the dimension line "same d" pulses, ink hand tag "same gap". On "repelled about six times as strongly" the red repulsion arrows grow: "p → p" length 1, "p → ¹²C" length 6, red hand tag "× 6 (charge 6)". On "above about seventeen million kelvin" the core temperature readout "CNO dominant: core > 1.7 × 10⁷ K". On "about fifteen million kelvin" the painted Sun (about 240 px) appears with readout "Sun's core ≈ 1.5 × 10⁷ K" and a share bar "pp ≈ 99%, CNO ≈ 1%". On "cent" a coded detector outline (a sphere inside a tank, no people) with grey "ν" dots arriving, tag "Borexino (2020): CNO neutrinos detected", grey pen ring round the CNO sliver. On "dominates" the painted hot-blue star `y12p-star-hot-blue-v1.png` beside the Sun, share bar "massive star (> 1.3 M☉): CNO dominant"; the HR thumbnail highlights the upper main sequence.

### 11. a way to remember
> Here's a way to remember it. Four protons in, one helium out, zero point seven per cent lighter. And the CNO cycle just borrows **carbon**.

Visual: the pp equations and the ring sit side by side (each about 600 px wide, solid). On "Four protons in, one helium out" four rose discs merge to one ⁴He; on "zero point seven per cent lighter" the sliver gap bar; on "carbon" the ring's carbon disc rolls round and back; the handwritten line writes large: "Four protons in, one helium out, 0.7% lighter. The CNO cycle just borrows carbon." Hold about 2 seconds.

### 12. attempt 1 (countdown, 10 seconds)
> Your turn. In the last step of the proton-proton chain, two helium three nuclei fuse to form helium four and two protons. Using the atomic masses given, calculate the energy released, in MeV. Pause here to answer.

Visual: `QuestionCard` (subject "Physics"), worded as printed: "The final step of the proton-proton chain is ³₂He + ³₂He → ⁴₂He + 2 ¹₁H. Atomic masses: ³He 3.016029 u, ⁴He 4.002603 u, ¹H 1.007825 u. Calculate the energy released in this step, in MeV. (3 marks)" Data chip "1 u = 931.5 MeV/c²". The card arrives with its full text and picture in one move (Decisions "Question cards"). The full question stays on screen. Countdown ring for 10 seconds with "Pause here to answer." Nothing answer-bearing.

### 13. feedback 1 (brief)
> Reactants, two helium threes, six point zero three two zero five eight u. Products, a helium four and two hydrogens, six point zero one eight two five three **u**. The difference is zero point zero one three eight zero five u, about twelve point nine **MeV**. The slip is forgetting the two protons on the right, which gives an impossible **answer**.

Visual: card shrinks to the top with its picture; givens strip "³He 3.016029 u; ⁴He 4.002603 u; ¹H 1.007825 u; 1 u = 931.5 MeV/c²"; "2 ¹₁H" and the three masses underline. On "u" (second) "reactants: 2 × 3.016029 = 6.032058 u; products: 4.002603 + 2 × 1.007825 = 6.018253 u". On "MeV" "Δm = 0.013805 u; E = 0.013805 × 931.5 ≈ 12.9 MeV" (framed). On "answer" a chip "Δm = 6.032058 − 4.002603 = 2.029 u → 1890 MeV" fades in and is crossed (caption "count every product"). Hold about 1 second.

### 14. attempt 2 (countdown, 10 seconds)
> Last one. Compare the proton-proton chain and the CNO cycle as ways of releasing energy in main-sequence stars. Pause here to answer.

Visual: `QuestionCard`, worded as printed: "Compare the proton-proton chain and the CNO cycle as processes that release energy in main-sequence stars. (3 marks)" The card arrives with its full text and picture in one move (Decisions "Question cards"). The full question stays on screen. Countdown ring for 10 seconds with "Pause here to answer." Nothing answer-bearing.

### 15. feedback 2 (brief)
> Both turn four protons into one helium four, with the same loss of mass and the same **energy**. The proton-proton chain builds helium directly from protons, while the CNO cycle uses carbon as a catalyst, returned at the **end**. Carbon's bigger charge means the CNO cycle needs hotter cores, so it dominates in massive stars, not the **Sun**. The slip is saying the CNO cycle uses up **carbon**.

Visual: card shrinks to the top with its picture; "Compare" underlines. On "energy" a framed two-column table "pp chain | CNO cycle", row "same: 4 ¹H → ⁴He, 26.7 MeV, Δm = 0.0287 u". On "end" row "pp: directly from protons | CNO: carbon catalyst, returned". On "Sun" row "pp: cooler cores (Sun, ~99%) | CNO: hotter cores (> 1.3 M☉)". On "carbon" (last) a chip "the CNO cycle uses up carbon" fades in and is crossed (caption "catalyst: regenerated"). Hold about 1 second.

Upgrade (Revision 3): A navy givens strip sits under the shrunken card from the first frame: "compare: the proton-proton chain | the CNO cycle | both release energy in main-sequence stars". The card has no numbers, so the strip repeats its demand.

### 16. handoff
> So stars shine by climbing the binding energy curve, from hydrogen to helium. But the core's hydrogen doesn't last forever. When it runs out, the core is mostly helium. Can a star keep climbing, towards carbon, oxygen, even iron? That depends on its mass. So how does stellar mass change the elements a star can **make**?

Visual: board clears (camera change) to the binding curve, full width. On "from hydrogen to helium" the amber arrow from ¹H to ⁴He, solid, tag "main sequence". On "the core is mostly helium" a small round core inset beside the curve fills with ⁴He discs, tag "core hydrogen used up". On "towards carbon, oxygen, even iron" dashed grey arrows step up the curve from ⁴He to ¹²C, ¹⁶O and on to the peak "⁵⁶Fe", each with a "?". On "That depends on its mass" the painted Sun `phys-y11-sun-v1.png` (small, lower left) and the painted hot-blue star `y12p-star-hot-blue-v1.png` (larger, lower right) appear, each tagged "how far up?". On "make" the chip "Next: how does stellar mass change the elements a star can make?". Hold about 2 seconds. This is the final frame (see "Final frame"). Marks (Revision 2): the two "how far up?" tags are hand tags (ink); the final frame is otherwise unchanged.

### 17. key notes (quiet, hold about 45 seconds)
Heading on screen: "Key notes: what to write in your book".
> Here are the key notes. Pause the video if you need more time to copy them.

1. Main sequence: pressure out balances gravity in.
2. Nucleus lighter than its parts: binding energy = Δmc².
3. B.E. per nucleon peaks near iron: light nuclei fuse.
4. pp chain: 4 ¹H → ⁴He + 2e⁺ + 2ν; 26.7 MeV.
5. CNO: carbon catalyst; hotter cores (above ~1.3 M☉).

Memory aid (framed card under the notes, hand lettering as in scene 11): *Four protons in, one helium out, 0.7% lighter. The CNO cycle just borrows carbon.* Notes in the role colours, 34 px; about 240 characters of bullet text; no paragraphs.

## Teaching checks

- **Does it explain causes?** Why a star ignites: gravitational potential energy heats the core (2). Why it stays stable: pressure balances gravity, self-correcting (2). Why fusion needs extreme conditions: repulsion and the short-range strong force (3). Why energy is released: binding makes the product lighter (4, 5). Why the CNO cycle needs hotter cores: carbon's larger charge (10).
- **Misconceptions addressed:** mass is destroyed (4, 8; "energy out, mass down"); "gravity against fusion" as forces (2: pressure against gravity); the CNO cycle consumes carbon (9, 15 crossed); counting only part of the products (13 crossed); the Sun uses only one route (10); u used as kg (8 crossed); any star heavier than the Sun runs on CNO (9); the six-times force without equal separation (10).
- **One idea at a time:** ignition (2), difficulty (3), binding energy (4), curve (5), pp steps (6), conservation (7), energy (8), CNO (9), why hotter (10).
- **Video makes it easier:** the equal-length gravity and pressure arrows and the self-correcting loop (2); the bouncing protons (3); the mass defect bars (4); the arrow up the curve (5); the A and Z tallies ticking (7); the carbon disc rolling round the ring (9); the 1 to 6 repulsion arrows (10).
- **Response opportunity:** one prediction (3 s) and two unseen HSC-style tasks with every condition visible, 10 s each; nothing answer-bearing. One crossed mistake each; feedback about 25 s and 29 s.
- **Avoided double teaching:** E = mc², 0.7% and annihilation (m7-v16), deuterium (v01), the main sequence (v04), nuclear notation (m7-v16) and Coulomb repulsion (Year 11) recalled in a clause.
- **Syllabus coverage:** `P8-IQ1-03`: mass-energy equivalence applied to stellar nuclear reactions (4, 5, 8, 12, 13). `P8-IQ1-07` (main-sequence part): the proton-proton chain (6 to 8) and the CNO cycle (9, 10, 14, 15). Post-main-sequence reactions are v06.
- **Out of scope by design:** helium burning and later stages, the iron end point and neutron capture (v06); fission (later Module 8 lessons); pp II and pp III branches (author note e); quantum tunnelling (author note b); lepton number (named only).

## Practice questions and model answers

**Attempt 1 (scene 12; original wording, HSC style, 3 marks suggested, not an official marking scheme).** "The final step of the proton-proton chain is ³₂He + ³₂He → ⁴₂He + 2 ¹₁H. Atomic masses: ³He 3.016029 u, ⁴He 4.002603 u, ¹H 1.007825 u. Calculate the energy released in this step, in MeV. (1 u = 931.5 MeV/c²)"
Model answer: Mass of reactants = 2 × 3.016029 = 6.032058 u. Mass of products = 4.002603 + 2 × 1.007825 = 6.018253 u. Δm = 6.032058 − 6.018253 = 0.013805 u. E = 0.013805 × 931.5 = 12.9 MeV. Classic mistake (crossed): omitting the two protons, Δm = 2.029 u, "1890 MeV".

**Attempt 2 (scene 14; original wording, HSC style, 3 marks).** "Compare the proton-proton chain and the CNO cycle as processes that release energy in main-sequence stars."
Model answer: Similarity: both convert four protons (hydrogen-1 nuclei) into one helium-4 nucleus, two positrons and two neutrinos, and both release about 26.7 MeV per helium nucleus because the products have less mass than the reactants (E = Δmc²). Differences: the pp chain builds helium directly from protons through a series of steps, while the CNO cycle uses carbon-12 as a catalyst that is regenerated at the end of the cycle. Because carbon has a charge of +6, protons must overcome a larger repulsion, so the CNO cycle requires a higher core temperature; it dominates in main-sequence stars more massive than about 1.3 solar masses, while the pp chain supplies about 99% of the Sun's energy. Classic mistake (crossed): "the CNO cycle uses up carbon".

## Numbers used (author note: every value)

| Item | Value or result | Where it appears |
| --- | --- | --- |
| Constants (HSC data sheet) | 1 u = 1.661 × 10⁻²⁷ kg = 931.5 MeV/c²; 1 eV = 1.602 × 10⁻¹⁹ J; c = 3.00 × 10⁸ m s⁻¹ | 4, 8, 12, 13 |
| Atomic masses (AME2020) | ¹H 1.007825; ²H 2.014102; ³He 3.016029; ⁴He 4.002603; n 1.008665; ¹²C 12.000000; ¹³N 13.005739; ¹³C 13.003355; ¹⁴N 14.003074; ¹⁵O 15.003066; ¹⁵N 15.000109; ⁵⁶Fe 55.934936 u | 4 to 9, 12, 13 |
| Ignition and cores (site; author notes a, g) | ~10⁷ K ignition; Sun's core 1.5 × 10⁷ K; CNO dominant above ~1.7 × 10⁷ K and ~1.3 M☉; Sun ~10 billion years | 2, 3, 10 |
| Strong-force range | ~10⁻¹⁵ m (about a proton width) | 3 |
| Binding energies | ⁴He: 28.30 MeV, 7.07 MeV per nucleon; ²H 2.224 MeV (1.11 per nucleon); ¹²C 7.68; ¹⁶O 7.98; ⁵⁶Fe 8.790; ²³⁸U 7.57 MeV per nucleon | 4, 5 |
| Net pp | 4 × 1.007825 = 4.031300 u; Δm = 0.028697 u; 26.73 MeV = 4.282 × 10⁻¹² J; 0.712% | 8, 11 |
| Sun rate | 3.83 × 10²⁶ W / 4.282 × 10⁻¹² J = 8.9 × 10³⁷ s⁻¹ | 8 |
| Step energies (author note h) | pp 1.442, 5.494, 12.859 MeV; CNO 1.943, 2.221, 7.551, 7.296, 2.754, 4.966 MeV; sums 26.731 MeV | 6, 9 (screen tags optional) |
| CNO share | ~1% (Borexino 2020); pp ~99% | 10 |
| Coulomb ratio | Z = 6 against Z = 1 | 10 |
| A1 | 6.032058 − 6.018253 = 0.013805 u; 12.86 MeV; slip 2.029455 u → 1890 MeV | 12, 13 |
| Scene 8 slip (Revision 2) | 0.028697 × (3.00 × 10⁸)² = 2.58 × 10¹⁵ (u used as kg) | 8 |
| Curve marker (Revision 2) | ¹H 0; ²H 1.11; ⁴He 7.07; ¹²C 7.68; ¹⁶O 7.98; ⁵⁶Fe 8.79; ²³⁸U 7.57 MeV per nucleon (AME2020) | 5 |

## Numbers to verify (all values, repeated for Codex)

Checked with Python (6 Nov, `numbers.py` in the session scratchpad); Codex to re-check.

- 4 × 1.007825 = 4.031300; − 4.002603 = 0.028697 u; × 931.5 = 26.731 MeV; × 1.602e-13 = 4.282e-12 J; 0.028697 / 4.0313 = 0.712%.
- 3.83e26 / 4.282e-12 = 8.94e37.
- 2 × 1.007825 + 2 × 1.008665 − 4.002603 = 0.030377 u = 28.296 MeV; / 4 = 7.074.
- 1.007825 + 1.008665 − 2.014102 = 0.002388 u = 2.224 MeV.
- 26 × 1.007825 + 30 × 1.008665 − 55.934936 = 0.528464 u; × 931.5 / 56 = 8.790 MeV per nucleon.
- 2 × 3.016029 = 6.032058; 4.002603 + 2.015650 = 6.018253; difference 0.013805 u; × 931.5 = 12.859 MeV; 6.032058 − 4.002603 = 2.029455 u; × 931.5 = 1890 MeV.
- Revision 2 (7 Nov): 0.028697 × 9.0e16 = 2.583e15; curve-marker values as the binding-energy row above.
- CNO steps: 12.000000 + 1.007825 − 13.005739 = 0.002086 u (1.943 MeV); 13.005739 − 13.003355 = 0.002384 u (2.221); 13.003355 + 1.007825 − 14.003074 = 0.008106 (7.551); 14.003074 + 1.007825 − 15.003066 = 0.007833 (7.296); 15.003066 − 15.000109 = 0.002957 (2.754); 15.000109 + 1.007825 − 12.000000 − 4.002603 = 0.005331 (4.966); sum 0.028697 u.

## Memory aid check

- **"Four protons in, one helium out, 0.7% lighter. The CNO cycle just borrows carbon."** Meaning, as said in scene 11: the net reaction of both routes is 4 ¹H → ⁴He (with 2e⁺ and 2ν), the products have about 0.7% less mass, and that mass leaves as energy; in the CNO cycle carbon-12 takes part but is returned. Assumptions checked: "0.7% lighter" uses atomic masses and counts the energy carried away (including annihilation and neutrinos), 0.71%; "four protons in" refers to the net reaction, not a four-body collision (scene 6 shows the steps); "borrows" means a catalyst that is regenerated, not created or destroyed overall (nitrogen-14 builds up as a temporary reservoir in real stars; author note not needed for learners). It helps a new case: A2 (compare: same net, catalyst) and any "energy per helium" question. Introduced after the explanation (6 to 10). Revision 2: the aid says nothing about which stars use which route; scene 9 ties CNO dominance to about 1.3 solar masses.
- **Considered, not used:** "Fusion: little nuclei climb the hill to iron" (the curve is a climb in binding energy but a fall in energy, which invites confusion).

## Narration length estimate

Revision 2 count (7 Nov; counted by script with the build parser rules: `### N.` headings, only lines starting "> " counted and joined with a space, bold markers removed; total = sum of scene strings): **6,313 characters**, 17 scenes. Characters per scene (1 to 17): 386, 503, 399, 449, 490, 460, 462, 484, 549, 540, 135, 213, 338, 133, 380, 317, 75. At 13.3 characters per second the speech is about 475 s; add about 3 s for the prediction countdown, 2 s for the memory-aid hold, 20 s for the two attempt countdowns, 2 s of feedback holds, 2 s for the handoff hold and about 40 s more of the quiet notes hold (45 s in all; about 69 s of holds and countdowns; the scene 5 marker runs under its narration): **about 544 s**, inside the 5,500 to 7,000 character band and under the 570 s cap. Revision 1: 6,264 characters (scene sum; 6,280 with inter-scene spaces), about 556 s. Reserve trims if the voiced take runs long: scene 10's detector sentence (keep the share bar); scene 4's analogy clause; scene 3's last clause.

Revision 3 (13 Nov 2026): narration unchanged (6,313 characters). The notes scene is 45 s in all, so the estimate is about 544 s, unchanged (the notes hold was already 45 s).

## Opening frame

v04's final frame (`phys-y12-m8-v04.md`, "Final frame", Revision 2; its "energy?" tag is now a rose hand tag with a pen ring round the core inset): paper background; heading "How does the HR diagram distinguish brightness, temperature and stellar stage?"; the full coded HR diagram with the main-sequence band glowing pale amber and the other regions dimmed; five small tags round the diagram ("temperature", "colour", "luminosity", "size", "stage"); from the Sun's point a small round core inset: four rose "¹H" discs and one "⁴He" nucleus with a dashed arrow and a "?", tag "energy?"; chip "Next: why do main-sequence stars release energy by combining light nuclei?". Scene 1's first beat fades the tags, enlarges the core inset to the centre in front of the painted Sun, shrinks the HR diagram to a corner thumbnail and turns the chip into the heading.

## Final frame

The last explained frame (end of scene 16, before the key-notes board): paper background; heading "Why do main-sequence stars release energy by combining light nuclei?"; the coded binding-energy-per-nucleon curve across the frame (x "mass number A" 0 to 240, y "binding energy per nucleon (MeV)" 0 to 9; labels ¹H, ⁴He, ¹²C, ¹⁶O, "peak near iron (⁵⁶Fe: 8.8 MeV)", ²³⁸U); a solid amber arrow from ¹H to ⁴He tagged "main sequence"; dashed grey arrows stepping from ⁴He to ¹²C, ¹⁶O and on to ⁵⁶Fe, each with a "?"; beside the curve a small round core inset filled with ⁴He discs, tag "core hydrogen used up"; at the lower left the painted Sun `phys-y11-sun-v1.png` (small) and at the lower right the painted hot-blue star `y12p-star-hot-blue-v1.png` (larger), both scaled uniformly, each with an ink hand tag "how far up?"; chip "Next: how does stellar mass change the elements a star can make?". v06 opens on this frame.

## Scene list and build ids

Lesson key `p-y12-m8-v05` (route phys-y12-m8-v05). Suggested explainer folder `src/explainer/lessons/phys-y12-m8-v05` and build folder `docs/production/claude-pm/lessons/p-y12-m8-v05` (root to confirm).

In order (kebab-case; 17 scene headings, all `### N.`): hook, ignition-balance, fusion-hard, binding-energy, binding-curve, pp-chain, conservation, worked-energy, cno-cycle, cno-temperature, memory-aid, attempt-1, feedback-1, attempt-2, feedback-2, handoff-v06, key-notes.

Per-scene motion (schema 4): all scenes `motionRole: "explain"` except attempt-1, attempt-2 (`hold`) and key-notes (`hold`). Scene 1 is `explain` with a 3 s prediction countdown. `onScreenChange` per scene is the cue list under each "Visual". `motionTools`: collapse and balance, near miss, mass defect bars, binding curve climb, reaction steps with A/Z tallies, CNO ring, Coulomb comparison, `m8-nucleosynthesis`, `AlignedAlgebra`, `NumberTicker`, `PenArrow`, `Countdown`, `CameraStage`. Transitions (`pickTransition`, Revision 2): 1 to 2 clear change; 2 to 3 clear change; 3 to 4 clear change; 4 to 5 clear change to the live curve; 5 to 6 clear change to the steps; 6 to 7 camera continue (about 69 s); 7 to 8 clear change to working; 8 to 9 clear change to the ring; 9 to 10 camera change (equal-separation Coulomb stage); 10 to 11 camera change (equations and ring side by side); no set-up runs past about 70 s; attempts and feedback card shrink to the top; 15 to 16 clear change; 16 to 17 fade to the notes board.

Holds: hook (3 s countdown), memory aid (2 s), attempt-1, attempt-2 (10 s countdown, "Pause here to answer." on screen), key-notes (about 45 s). Review evidence paths: `learning_review` = `checks/p-y12-m8-v05-learning-review.md`, `science_check` = `checks/p-y12-m8-v05-physics-check.md`.

Revision 3: the stage list is in "Visual upgrade (Revision 3)". The key-notes scene is 45 s in all.

## Assets

Have (all inspected 7 Nov; scaled uniformly only, never stretched, never above native size):
- `public/assets/physics/phys-y11-sun-v1.png` (1254 × 1254, RGBA): 1, 2, 3, 10, 16, A2 card.
- `public/assets/physics/y12p-star-hot-blue-v1.png` (1254 × 1254, RGBA): 9, 10, 16, A2 card.
- `public/assets/physics/y12p-molecular-cloud-v1.png` (1448 × 1086, RGBA; delivered in brief 192): 2.

Need: no new plates (Revision 2).

Coded: nuclei, particles, photons, gravity and pressure arrows, core temperature readout, mass bars, binding curve, equations with A/Z tallies, CNO ring, Coulomb arrows, detector outline, share bars, calculation strips, crossed chips, countdowns, key notes board.

Kit gaps (for the v05 build brief):
1. **Reaction steps with tallies.** Nuclear equations built from discs, with mass-number and atomic-number tallies that tick when balanced (reused in v06).
2. **CNO ring.** Six stations on a circle, a carbon disc travelling round and returning.
3. **Collapse and balance.** Arrow pairs that reach equal length, with a perturbation loop.
4. **Binding curve with labelled nuclides.** The `m8-nucleosynthesis` curve with tick labels and a climbing arrow (reused in v06).

Revision 3 (13 Nov 2026). No plate added or removed. New plate requests: none.

## Codex asset brief

Revision 2: no new plate. `y12p-molecular-cloud-v1.png` (below) was delivered in brief 192 and is kept here for the record. Before build, composite it on the cream stage at about 760 px wide and confirm that the low-alpha red and yellow edge pixels seen on a black preview do not show as a coloured halo; report rather than edit if they do (the deterministic-cleanup question in brief 222 applies).

1. **`y12p-molecular-cloud-v1.png`** (delivered). A painted cold interstellar gas and dust cloud (a dark molecular cloud): billowing dark brown and deep red-grey dust lanes with a few faint embedded glowing knots where stars are forming, edges fading softly into transparency. No stars drawn as spikes, no text, no people or recognisable shapes. Transparent PNG with alpha channel, about 1600 × 1200, centred with even margins. Style: match `phys-y11-galaxy-v1.png` and `phys-y11-sun-v1.png` (painted astronomical objects on transparent ground).

## Codex error-check brief

Error-only check (report errors; do not restyle or rewrite):
1. Re-check every value under "Numbers to verify", and the values in the narration, screen text and attempts against the "Numbers used" table and AME2020 masses.
2. Confirm the physics of every learner-visible claim: collapse heating and ignition near 10⁷ K; hydrostatic equilibrium and self-correction; repulsion and the strong force's range; binding energy and mass defect; the curve's shape and peak near iron (author note d); pp chain steps and conservation; the net reaction; the atomic-mass method (author note f; site note 16); 26.7 MeV and 0.7%; CNO steps, catalyst and net result; the temperature and mass at which CNO dominates; the Sun's 1% CNO and the 2020 detection (author note g).
3. Confirm the memory aid's assumptions (see "Memory aid check").
4. Confirm every visual cue phrase quoted after "On" appears verbatim in its scene's narration, in spoken order.
5. Confirm both attempt cards are original in wording, carry every condition and show nothing answer-bearing.
6. Confirm the syllabus quotes match the route JSON exactly and are labelled 2017.
7. Confirm no person, hand, face or body outline is drawn or requested (the detector outline has no people).
8. Confirm no em dash (U+2014) and no U+2061 anywhere in this file, and Australian spelling.
9. Confirm the narration character count and per-scene counts by script with the build parser rules.
10. Report site notes 16 to 19 under Decisions to root.
11. Revision 2: confirm "more than about one point three times the Sun's mass" (9) and "at the same distance" with the shared separation "d" (10; author note j); the curve-marker values; the scene 8 crossed slip; stage changes at 9 to 10 and 10 to 11.

Revision 3 (visuals only), also check: the narration lines are identical to Revision 2; every phrase quoted after "On" in an "Upgrade (Revision 3)" paragraph is in that scene's narration, in spoken order within the paragraph; the question-card pictures give nothing away; every givens strip repeats the card's values exactly; the key notes agree with the narration and with "Numbers used"; every plate named exists.

## YouTube metadata (draft)

Title: Fusion in Stars: Binding Energy, the Proton-Proton Chain and the CNO Cycle | HSC Physics Module 8

Description: Full lesson, notes and practice questions: https://hscscience.com.au/subjects/physics/year12/module8/lesson06.sa.html and https://hscscience.com.au/subjects/physics/year12/module8/lesson07.sa.html

Why does joining light nuclei release energy? See how a star switches on and stays balanced, why fusion needs a hot, dense core, what binding energy is and why the binding-energy curve makes hydrogen-to-helium fusion release energy. Follow the proton-proton chain step by step, check conservation, calculate the 26.7 MeV released from atomic masses, and see how the CNO cycle uses carbon as a catalyst in more massive stars. Two exam-style questions at the end.

Year 12 Physics (2017 syllabus), Module 8: From the Universe to the Atom.
Syllabus content (NSW Physics Stage 6, 2017):
"analyse and apply Einstein’s description of the equivalence of energy and mass and relate this to the nuclear reactions that occur in stars (ACSPH031)"
"investigate the types of nucleosynthesis reactions involved in Main Sequence and Post-Main Sequence stars, including but not limited to: proton–proton chain; CNO (carbon-nitrogen-oxygen) cycle"
Official syllabus: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/physics-stage-6-syllabus-2017.docx

Previous: the Hertzsprung-Russell diagram. Next: how stellar mass changes the elements a star can make.

#HSCPhysics #Physics #NuclearFusion #HSCScience

## Review notes

- Revision 1 has had no independent review. Next: student learning review (trace from v04 and m7-v16; check that binding energy is earned from E = mc² before the curve is used; that the atomic-mass sentence in scene 8 does not confuse (open decision 1); that the CNO ring is followable at speech pace with the equations on screen; that "six times as strongly" is not over-read), then the physics check and the Codex error check.
- The balanced arrows and self-correcting loop, the bouncing protons, the climb up the curve, the ticking A/Z tallies and the carbon disc rolling round the ring carry the explanation; judge them at playback speed in the voiced preview.
- Revision 2 (7 Nov): brief 192 findings resolved and visual upgrade; see "Revision 2" below.

## Revision 2 (7 Nov 2026)

Brief 192 findings (`checks/p-y12-m8-v05-learning-review.md`, `checks/p-y12-m8-v05-science-check.md`): 0 blockers, 2 should fix, 0 optional.
- **Should fix, CNO mass threshold (scene 9).** Resolved: "Stars more massive than the Sun mostly use a second route" becomes "Stars more than about one point three times the Sun's mass mostly use a second route"; the ring stage carries the tag "about 1.3 M☉ and above"; Boundary, cause chain and author note (j) match scene 10, the notes and the model answer.
- **Should fix, six-times comparison (scene 10).** Resolved: the narration says "so at the same distance, a proton approaching it is repelled about six times as strongly"; both drawings place the proton at one shared, marked separation "d" ("same gap"), and the arrows are 1 and 6 long. Decisions and author note (j) state the condition.

Visual upgrade (to `../maths-visual-standard.md` and the build gate):
- Decisions gain "Colour key (Revision 2)", "Type sizes", "Anchor", "Simulation", "Board stages" and "Question cards".
- Plates: the painted Sun now sits behind the core inset from scene 1 and returns in 2, 3, 10 and 16; the molecular cloud (delivered in brief 192, inspected; edge fringe to check on cream) opens 2; the hot-blue star carries 9, 10 and 16.
- Live control: the curve marker in scene 5, riding the binding-energy curve with live nuclide, A and binding energy per nucleon readouts and a climb bar (AME2020: 1.11, 7.07, 7.68, 7.98, 8.79, 7.57 MeV per nucleon).
- Hand tags and a pen mark in role colours in every teaching scene ("4 in", "missing mass → energy", "gravity squeezes", "squeezing heats", "a thermostat", "like charges repel", "must almost touch", "most bounce off", "less than its parts", "energy leaves", "most tightly bound", "H → He: a big climb", "p → n here", "× 2", "A and Z both balance", "u is not kg", "electrons counted", "same carbon back", "same net, same energy", "same gap", "× 6 (charge 6)"; pen brackets, rings and arrows on the mass gap, the arrow pair, the 10⁻¹⁵ m gap, the peak, the neutrino, the tallies, Δm, the ring and the CNO sliver).
- Framed answers: 28.3 MeV (4), the net equation (7), 26.7 MeV (8), the CNO net (9), 12.9 MeV (13), the comparison table (15). New crossed slip: "E = 0.028697 × (3.00 × 10⁸)² = 2.58 × 10¹⁵ J" (8, u used as kg).
- Question cards arrive with full text and a picture in one move; the answer side has a givens strip.
- Key notes cut from five long items (about 900 characters) to five short bullets (about 240 characters) with the framed memory card; quiet notes hold 60 s to 45 s.
- Type sizes stated; colour roles fixed. Scene 10 is now its own stage (camera change).

New plate requests: none.

Joins: the opening is v04's Revision 2 final frame (the "energy?" tag is now a rose hand tag). The final frame (scene 16) is unchanged apart from the "how far up?" tags becoming hand tags, recorded in v06's opening.

Counts: 6,264 to 6,313 characters (scene sum); about 556 s to about 544 s.

## Revision 3 (13 Nov 2026)

Visual-standard top-up to the checklist used for Year 11 Physics, Biology and Chemistry, with root rules R1 to R4. Visuals only: no narration line changed (checked by hash against a baseline taken before the first edit).

Changes:
- New section "Visual upgrade (Revision 3)": the stage list with times, the simulation engines named, and the standing rules (R1 dark-ink answer frames and slate mistakes, R2 solid join frames, no coded real objects, question cards, the notes scene).
- Simulation: the colliding protons are tied to the particle box engine (an activation energy standing for the repulsion) and the turning-back pair to the field motion engine; the binding-energy marker stays lesson-coded.
- Question cards: both already carry pictures; feedback 2 gains its navy givens strip (feedback 1 had one).
- Key notes: already five one-line bullets with a memory card; the card sits beside them and the notes scene is 45 s.

New plate requests: none.

Kit gaps: none new.

Joins: the opening frame and the final frame are unchanged word for word; builders draw both solid (R2).

Counts: 6,313 characters, unchanged; about 544 s, unchanged (the notes hold was already 45 s).

Speech changes needed: none.

Calls for root: (1) The particle box stands in for the repulsion with an activation energy and for tunnelling with a small success rate; the on-screen tag says "model".

Root label edit (21 Nov 2026, Claude recording-readiness check): "which you'll meet later in this module. Add" became "which you'll meet in a later video. Add"; ""lepton number (later in Module 8)"" became ""lepton number (in a later video)"". No module numbers in narration or on-screen chips, so one take serves the 2017 and 2025 courses. Narration now 6,309 characters (headline was 6,313; scene sum before this edit 6,313); bold cues keep their order.

## Coherence audit fix (24 Nov 2026)

From `../checks/phys-y12-coherence-audit-2026-11-23.md` U-S3: nuclear notation is relabelled from "Year 11" to the m7-v16 scene 5 gloss (mass number and atomic number) in the entry lines and the double-teaching note. Narration unchanged.

## Revision (30 November 2026, root, brief 286): pre-voicing rewording

Each change avoids a recogniser trap seen in Physics P5 voicing (work/trap-scan/physics-p6-p8-2026-11-30.md). Every cue phrase is kept at the same occurrence. Meaning and teaching are unchanged or clearer.

- `worked-energy` (too -> two ("Four" follows)): "the annihilation energy is counted too. Four hydrogen" becomes "the annihilation energy is counted as well. Four hydrogen"
