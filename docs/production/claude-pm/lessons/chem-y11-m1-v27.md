# Year 11 Chemistry M1 V27: Solubility. How can attractions explain whether a substance dissolves? (design)

Status: Revision 4 (24 Nov 2026): coherence-audit fixes US1, US3 and US4 (final frame matched to the built `V27Final`; "Module 1 complete" tag removed; first spoken sentence of scene 15 removed). Narration changed in scene 15 only, so this design needs re-preparation of its voicing inputs before voicing. Previously Revision 3 (12 Nov 2026): brief 237 error-check points resolved and visual-standard top-up; visual upgrade to maths-visual-standard.md kept. Narration unchanged from Revision 2, so wave 7 voicing (brief 237) can proceed. Previously Revision 2 (7 Nov 2026): brief 179 findings resolved and visual upgrade to maths-visual-standard.md.

Narration 5,486 characters (sum of scene strings; Revision 3: 5,516), 16 scenes, about 495 s, counted by script with the build parser rules (see "Narration length estimate"). Nothing recorded; human listening pending. Voice: the Google voice (all Year 11).

Scope: twenty-seventh and last video of Year 11 Chemistry (2017 syllabus), Module 1; the solubility video, after `chem-y11-m1-v26.md` (intermolecular forces) and before `chem-y11-m2-v01` (conservation of mass in balanced equations). Templates: `phys-y11-fa1-v01.md` (structure), `chem-y11-m1-v14.md`, `chem-y11-m1-v24.md` and `chem-y11-m1-v26.md` (series conventions). No starter pack exists; the pack work is done here. Route entry: `chem-y11-m1-v27` in `../../programme/chem-y11-route-inputs.json`. Site lesson read in full (5 November, read-only): `C:/Users/kygs/hscscience/subjects/chemistry/year11/module1/lesson12.sa.html` (SHA256 `fc891bb1b48fe54628821bf7809bb06df59a90c5dfef259c51307abb815218e7`, recomputed, matches the route; used: the recall prompt (salt in water but not oil; wax in oil but not water), `l12-why-do-things-dissolve-an-imf-perspective-title` (the three-step energy balance and its "first-pass heuristic, not a law" caution), `l12-water-as-a-polar-solvent-why-it-s-exceptiona-title` (ion–dipole forces, hydration shell, "not all ionic compounds dissolve"), `l12-non-polar-solvents-and-hydrophobic-substance-title` (dispersion with dispersion; iodine in hexane; the lab-safety note), the iodine-extraction short answer, the misconception "polar molecules attract non-polar molecules" framed as "not attracted enough", Activity 2 B ("oil has no intermolecular forces" is wrong) and the drill on ethanol's small non-polar part). Site corrections file checked: no logged item touches lesson 12.

Owner rules applied: as v26 (one learner question; no people, hands or faces; painted plates for the beakers, tubes, candle and balance; coded particle views; 3 s prediction countdown; "Pause here to answer." with a 10 s countdown; brief feedback with one crossed mistake; original HSC-style questions; optional key notes; Australian spelling; no em dashes; nothing in the bottom 12% of the frame).

Syllabus content (Chemistry Stage 6, 2017, Module 1; local ledger ID `C1-IQ4-05`), quoted from `../../programme/syllabus/chem-2017-y11.json`:

- "explore the similarities and differences between the nature of intermolecular and intramolecular bonds and the strength of the forces associated with each, in order to explain the:"
  - "physical properties of compounds (ACSCH020, ACSCH055, ACSCH058)" (solubility of salt, oil, iodine, alcohols, silver chloride)

Source: https://www.nsw.gov.au/sites/default/files/noindex/2025-03/chemistry-stage6-syllabus-word.docx (page 38)

**Boundary:** opens on v26's final frame. Teaches dissolving as a trade of attractions (solute–solute and solvent–solvent attractions given up, solute–solvent attractions formed); salt in water by ion–dipole attraction and hydration; salt not in hexane; oil and water (they attract weakly; water's hydrogen bonds are the bad trade; floating is density, separating is attraction); iodine in hexane against water; "like dissolves like" as a guide; molecules with polar and non-polar parts (methanol against hexan-1-ol); one exception (silver chloride) so the guide is not an exceptionless law, as the route requires; a brief Module 1 close and the handoff to conservation of mass. Stops before the entropy explanation (author notes only, one grey tag), lattice and hydration energies by name, soaps and micelles, solubility curves and quantitative solubility rules (Module 2 and Year 12).

## Decisions

- **Learner question (route wording kept).** "How can attractions explain whether a substance dissolves?" The answer, in order: dissolving trades old attractions for new ones (2); it works when the new attractions are about as strong as those given up (2, 3, 7); it fails when the solvent gives up strong attractions for weak ones (4, 5); like dissolves like is the usual result, not a law (8, 9).
- **Opening frame (equals v26's final frame).** `m5x-unsaturated-beaker-v1.png` at the left, tag "salt + water"; `m7-oil-water-tube-layers-v1.png` at the centre, "oil + water"; `y11c-iodine-hexane-water-tube-v1.png` at the right, "iodine + hexane + water"; the chip "Next: how can attractions explain whether a substance dissolves?".
- **Solute and solvent defined.** Solute: the substance that dissolves; solvent: the liquid it dissolves in (scene 2). "Miscible" is defined once in scene 8 (liquids that mix in any amount).
- **"A fair trade" (the analogy, from the site's energy balance).** Dissolving gives up attractions (energy in) and makes new ones (energy out). The narration says a substance dissolves well "when the new attractions are about as strong as the ones it gives up". It does not say "stronger", because mixing itself favours dissolving (entropy), which is why an "about equal" trade is enough (author note a). Revision 2 (brief 179): the attraction comparison is presented as "a first prediction", not the deciding test, because dissolving can be driven by mixing even when it absorbs energy; the one grey tag (root decision 29) now reads "mixing itself helps" (not "a little"), and scene 10 says once that mixing helps because particles spread out. "Entropy" and "energy balance" stay in author notes. The site's "if and only if hydration energy exceeds lattice energy" is not used (site note 1).
- **Oil and water (site misconception).** Oil and water molecules attract each other by dispersion; they do not repel. Water gives up hydrogen bonds for weak dispersion attractions, a bad trade, so the water molecules stay together and the oil is pushed into its own layer. The site's own "no energy is released" for a non-polar solute in water is softened (site note 2). One sentence separates density (why the oil is on top) from attraction (why it is a separate layer), following the site's multiple-choice explanation.
- **Iodine (site worked example and short answer 6).** Iodine dissolves in hexane (violet) and only slightly in water (pale yellow-brown). Solubility figures stay in author notes (author note c), because the water figure varies between sources; the plate shows the colours.
- **Hexane safety (site lab-safety note).** A grey tag in scenes 4 and 7: "hexane is flammable: teacher demonstration, fume cupboard, no flames". The plate shows a stoppered tube only.
- **Polar and non-polar parts (site drill 5).** Methanol (miscible with water) against hexan-1-ol (about 6 g per litre at 25 °C, PubChem). Ethanol is named in the key notes only.
- **Not a law (route stop).** Silver chloride: about 0.002 g per litre at 25 °C against sodium chloride about 360 g per litre of water (36.0 g per 100 g at 25 °C). The reason is kept qualitative: "its ions hold each other so tightly that water's attractions can't pay for pulling them apart" (author note d). Lattice and hydration energy are not named (Year 12 term load); BaSO₄ is not added.
- **In-teaching prediction (3 s, scene 6).** Iodine: water or hexane?
- **Memory aid:** "Dissolving is a trade: like dissolves like because the trade is fair." Checked in "Memory aid check".
- **Attempts (original wording, HSC style).** A1: paraffin wax dissolves in hexane but not in water; explain using intermolecular forces (3 marks). Crossed: "water repels the wax". A2: glucose, five O–H groups, very soluble in water, hardly at all in hexane; explain (3 marks). Crossed: "glucose dissolves because it is ionic".
- **Mistake scene:** none separate. "Polar and non-polar molecules repel" (5, crossed in 12); "oil floats because it doesn't dissolve" (5, density tag); "all ionic compounds dissolve in water" (9); "like dissolves like is a law" (9); "glucose is ionic" (crossed in 14).
- **Close and handoff (route next: `chem-y11-m2-v01`, "Why must mass be conserved when a chemical equation is balanced?").** Scene 15: dissolving 10 g of salt in 100 g of water gives 110 g of solution, because every particle is still there; a chemical reaction rearranges atoms into new substances and the mass still does not change. Final frame (audit US1, 24 Nov 2026): exactly `V27Final` as built in `src/explainer/lessons/chem-y11-m2-v01/opening.tsx` (the builder imports it; m2-v01 is published and opens on it): heading "Why some things dissolve" top left; under it the navy-outline chip "Next: why must mass be conserved when a chemical equation is balanced?"; the balance plate at `G27 = balGeo(96, 440, 460)` with the salt-solution beaker (`m5x-unsaturated-beaker-v1.png`) on the pan and the display "110.0 g", tag "beaker tared"; rows "water 100.0 g + salt 10.0 g" and "100.0 + 10.0 = 110.0 g"; the ion lens at the right (Na⁺ and Cl⁻ among water molecules), tag "every particle still there". No course label on screen or in speech.
- **Site notes (read 5 November; for root to log in `../site-corrections-chem-y11.md` if accepted):**
  1. `l12` worked example 2, final step: "Ionic compounds tend to dissolve in water if and only if their hydration energy exceeds their lattice energy." This contradicts the site's own caution in the same lesson that entropy matters (some salts, such as ammonium nitrate, dissolve while absorbing energy). Suggest: "tend to dissolve when the energy released on hydration is comparable to, or greater than, the lattice energy; entropy also contributes".
  2. `l12-why-do-things-dissolve-an-imf-perspective-title`: "If the solute is non-polar (hydrophobic), no energy is released, the water network is disrupted for no gain". Some energy is released through dispersion attractions between the solute and water; it is too little to compensate (as the site's own misconception card says). Suggest "little energy is released".
  3. `l12-non-polar-solvents-and-hydrophobic-substance-title` summary: "BaSO₄ and AgCl are insoluble because their lattice energies (from doubly or highly charged ions) are too high". Ag⁺ and Cl⁻ are singly charged; silver chloride's low solubility is usually linked to partly covalent bonding between Ag⁺ and Cl⁻, not to high charges. Suggest separating the two examples.
  4. `l12` drill 3 answer: "its δ+ H and δ, O ends" should read "δ− O". Typo.
- **Cause chain taught, in order:** (1) dissolving pulls solute particles apart and pushes solvent particles apart (energy in) and forms solute–solvent attractions (energy out) (2); (2) water's δ− oxygen and δ+ hydrogens attract ions strongly enough to pull them off the crystal and surround them (3); (3) hexane offers only dispersion, too weak to pull ions apart (4); (4) water would trade hydrogen bonds for weak dispersion to take in oil, so it keeps its hydrogen bonds and the oil separates (5); (5) dispersion traded for dispersion is a fair trade, so iodine dissolves in hexane (7); (6) a growing non-polar part reduces water solubility (8); (7) very strongly held ions can stay undissolved, so "like dissolves like" is a guide (9).
- **Entry knowledge:** v26 (dispersion, dipole–dipole, hydrogen bonding; boiling overcomes attractions); v23 (water is polar; non-polar molecules); v22 (ionic lattice; ions mobile when dissolved); v03 and v06 (salt solution as a mixture; weighing); Stage 5 solutions.
- **Learner-visible vocabulary:** solute (the substance that dissolves, 2); solvent (the liquid it dissolves in, 2); ion–dipole attraction (between an ion and the charged end of a polar molecule, 3); hydration shell (water molecules surrounding a dissolved ion, 3); miscible (liquids that mix in any amount, 8); "like dissolves like" (polar and ionic solutes in polar solvents; non-polar in non-polar, 7).
- **Legacy logic ported:** none.
- **Explainer motion (coded):** **trade ledger** (a two-sided strip: "given up" on the left with grey attraction lines snapping, "formed" on the right with new lines drawing; a small balance-arm icon tilts or levels); **hydration lens** (a NaCl crystal edge in water; water models (v23 kit) rotate oxygen-first toward Na⁺ and hydrogen-first toward Cl⁻, orange ion–dipole lines; an ion lifts off wrapped in a shell); **hexane lens** (zigzag hexane molecules beside an ion, only faint light blue lines); **oil lens** (water molecules linked by violet hydrogen-bond dots; oil chains squeezed into a separate region; light blue lines at the boundary); **iodine lens** (I₂ molecules slipping between hexane chains, light blue lines both sides); **alcohol pair** (methanol and hexan-1-ol skeletal models with the O–H ringed violet and the carbon chain shaded light blue); **solubility bars** (two bars on a log-style split scale, labelled in words); **balance display** (coded digits on the plate's display window); `Countdown`, `QuestionCard`, `Chip` with `cross`, `PenArrow`, scribble circle, `HandText`, `KeyNotes`, `Heading`.
- **Board layout (constant):** heading top left; the real object (plate) at the left; the particle lens at the right; the trade ledger as a strip across the top from scene 2, updated per case.
- **Simulations (Revision 2).** (1) The hydration counter (scene 3): as water molecules turn toward the crystal edge, a readout "ions in solution" (52 px) counts up each time an ion lifts off in its shell; in the hexane lens (scene 4) the same readout stays at 0. (2) The chain slider (scene 8): a slider steps the alcohol from one to six carbons; the skeletal model grows, the light blue non-polar part lengthens, and a readout "solubility in water (about 25 °C)" updates: C1, C2, C3 "mixes in any amount"; C4 "about 70 g/L"; C5 "about 22 g/L"; C6 "about 6 g/L" (author note h). The ledger's balance arm (live, every case) tilts or levels with each trade.
- **Colour roles (Revision 2, fixed for the whole video):** hydrogen bonds violet dotted; dispersion and non-polar parts light blue; ion–dipole orange; Na⁺ purple, Cl⁻ green; δ+ red, δ− blue (root ruling 1 Dec 2026: series convention δ+ red, δ− blue); ledger "given up" grey, "formed" teal; masses on the balance amber; givens strips navy; framed answers dark-ink box with a green tick; crossed slips red strike with a red hand tag; hand tags take the colour of the attraction they mark.
- **Type sizes (Revision 2, 1080p):** the current statement or ledger line at least 44 px; counter, slider and balance readouts about 52 px; tags, chips and supporting lines 32 to 36 px; hand tags at least 30 px; nothing a student must read below 26 px. All text above the bottom 12% of the frame.

Author notes (not learner copy):
(a) Energy and entropy: dissolving is favourable when the Gibbs energy change is negative; the enthalpy of solution can be slightly positive (NaCl about +3.9 kJ/mol; NH₄NO₃ about +25.7 kJ/mol) and dissolving still occurs because mixing increases entropy (OpenStax Chemistry 2e, section 11.1). Hence "about as strong", and the one grey tag. Non-polar solutes in water: the hydrophobic effect is largely entropic (water ordering); the "bad trade of hydrogen bonds for weak dispersion" is the site's and the syllabus-level explanation.
(b) NaCl: 36.0 g per 100 g water at 25 °C (PubChem, CRC), so about 360 g per kilogram (about a litre) of water.
(c) Iodine: 1.73 g per 100 g n-heptane at 25 °C (PubChem, HSDB); in water about 0.03 g per 100 g at 25 °C (CRC; PubChem's NIOSH entry gives 0.01%). Iodine in alkanes is violet; in water pale yellow-brown. Hexane density about 0.66 g/mL, so the hexane layer floats on water (the plate shows it on top).
(d) AgCl: Ksp 1.77 × 10⁻¹⁰ at 25 °C; s = √Ksp = 1.33 × 10⁻⁵ mol/L; × 143.32 g/mol = 1.91 mg/L ("about two thousandths of a gram per litre"). Its low solubility is usually attributed to partial covalent character of the Ag–Cl bond (author's simplification on screen: "ions held very tightly").
(e) Hexan-1-ol: 5.9 g/L at 25 °C (PubChem: "In water, 5,900 mg/L at 25 °C"); methanol miscible with water at 20 and 25 °C (PubChem). Glucose: about 91 g per 100 mL water at 25 °C (CRC); five O–H groups in both the chain and ring forms.
(f) Hexane: water solubility 9.5 mg/L at 25 °C (PubChem), so "hexane and water don't mix" is accurate.
(h) Alcohol solubilities for the chain slider (Revision 2; PubChem values near 20 to 25 °C, rounded; Codex to verify): methanol, ethanol and propan-1-ol miscible; butan-1-ol about 68 to 77 g/L (shown "about 70"); pentan-1-ol about 22 g/L; hexan-1-ol 5.9 g/L (note e).
(i) Ion near hexane (Revision 2, brief 179): an ion polarises a nearby non-polar molecule (ion–induced dipole attraction), so the attraction is not only dispersion; the narration says the ion distorts the hexane's electron cloud but the attractions are far too weak to pull the ions apart. No new force name is used.
(g) Pronunciations: "hexan-one-ol" for hexan-1-ol; "methanol"; "hydration"; "miscible" (MISS-ih-bul).

Main question: *How can attractions explain whether a substance dissolves?*
Entry knowledge: v26, v23, v22, v03, v06; Stage 5 solutions.
Stops after: the trade, salt in water and hexane, oil and water, iodine, polar and non-polar parts, silver chloride, the guide not a law, the close. No entropy, lattice or hydration energy names, soaps or solubility rules.
Handoff: chem-y11-m2-v01, conservation of mass.

## Visual upgrade (Revision 3)

Revision 2 already wrote the visual upgrade into each scene's Visual line (anchor, simulation, colour roles, type sizes, hand tags, framed answers, card pictures, givens strips, five key notes, 45 s notes scene). This section tops it up to the same checklist used for Year 11 Physics and Biology. Where a scene has an "Upgrade (Revision 3)" paragraph, it adds to the Visual and wins wherever the two differ. No narration line changed.

- **Board stages.** (A) three mixtures, scene 1 (about 26 s); (B) the trade ledger, scene 2 (about 39 s); (C) salt in water, scene 3 (about 35 s); (D) salt in hexane, scene 4 (about 19 s); (E) oil and water, scene 5 (about 44 s); (F) iodine, scenes 6 and 7 (about 47 s); (G) the alcohol chain, scene 8 (about 35 s); (H) a guide, not a law, scene 9 (about 32 s); (I) the memory card, scene 10 (about 15 s); question and feedback cards; the handoff; the notes board. No set-up runs past about 47 s, so no cut was needed.
- **Solid ink, no ghosts.** Every tag, line or object the Visual lines call "grey", "faint", "dim", "dimmed", "ghosted" or "soft" is drawn solid in dark ink (or its role colour) at full strength. A "glow" is a solid highlight or a pen ring, never a blur.
- **No video numbers on screen.** Where a Visual line tags something with a video code ("v17", "as in v19", "v22's lattice"), the on-screen words say "last time" or "an earlier video", or the tag is dropped. Video codes in these documents are notes for the builder only.
- **Question cards (confirmed).** Both attempt cards arrive whole with their picture from the first frame and nothing answer-bearing; card sentences are 38 px (Revision 2 said 32 px). Each feedback scene keeps its navy givens strip, frames the answer in green and strikes one classic mistake in red with a red hand tag.
- **Notes scene.** Five one-line bullets, the framed memory card and a 45 s scene, as Revision 2 set them.

## Script and shots

Cue words in **bold** trigger the visual change. Colour key (continues v26; Revision 2 colour roles and type sizes in Decisions): hydrogen bonds violet dotted; dispersion light blue dotted; ion–dipole orange; Na⁺ purple, Cl⁻ green; δ+ red, δ− blue (root ruling 1 Dec 2026: series convention δ+ red, δ− blue); crossed chips red strike.

### 1. hook: three mixtures, three results
> Stir salt into water, and it **disappears**. Pour oil into water, and however hard you shake it, the oil ends up in its own **layer**. Stir salt into hexane, a liquid made of non-polar molecules, and it just sits on the **bottom**. So why does a substance dissolve in one liquid, but not in another? The answer comes from the attractions we met last time.

Visual: opens on v26's final frame (Decisions); the plates are solid at about 420 px tall. On "disappears" the salt-solution beaker's tag adds "dissolves", with a green pen tick. On "layer" the oil tube's tag adds "separate layer", with a pen bracket on the two layers. On "bottom" the iodine tube slides aside and `y11c-salt-hexane-tube-v1.png` (delivered) slides in, tag "salt + hexane: does not dissolve", red pen ring round the crystals on the bottom. The heading writes on: "Why some things dissolve".

### 2. dissolving is a trade
> Dissolving is a trade of attractions. The solute is the substance that dissolves, and the solvent is the liquid it dissolves in. First, solute particles are pulled away from each other. Second, solvent particles move apart to make room. Both steps take **energy**. Third, new attractions form between solute and solvent particles, and that releases **energy**. As a first prediction, a substance dissolves well when the new attractions are about as strong as the ones it gives up. If they're much weaker, it barely **dissolves**.

Visual: board clears to the trade ledger: on the second sentence labels write "solute: the substance that dissolves" and "solvent: the liquid". Step 1 icon: solute particles separate, grey lines snapping. Step 2 icon: solvent particles part. On "energy" (first) both steps tag "energy in" on the "given up" side. Step 3: new lines draw between mixed particles; on "energy" (second) tag "energy out" on the "formed" side. The small balance-arm icon levels as the sixth sentence runs, tag "about equal: dissolves" with a teal hand tag "first prediction" (and the grey tag "mixing itself helps"). On "dissolves" the arm tips heavily to "given up", tag "much weaker: barely dissolves".

### 3. salt in water
> Take salt in water. In the crystal, sodium ions and chloride ions attract each other strongly. But water is polar, with a slightly negative oxygen end, and slightly positive hydrogen ends. Water molecules turn their oxygen ends toward the sodium **ions**, and their hydrogen ends toward the chloride **ions**. These ion dipole attractions are strong enough to pull ions off the crystal, one by one. Each ion ends up wrapped in water molecules, called a hydration **shell**.

Visual: the salt-solution beaker at the left; the hydration lens at the right shows a NaCl crystal edge (v22's lattice) in water molecules (v23's bent models with δ− and δ+). On "ions" (first) several water molecules rotate oxygen-first toward a Na⁺ with orange lines. On "ions" (second) others rotate hydrogen-first toward a Cl⁻. On the fifth sentence a Na⁺ lifts off the edge with its water molecules, then a Cl⁻; tag "ion–dipole attraction". The hydration counter (simulation, Decisions) reads "ions in solution" from 0 and counts up as each ion lifts off. On "shell" a ring of water molecules closes round each lifted ion, tag "hydration shell"; hand tags blue "δ− O to Na⁺" and red "δ+ H to Cl⁻" (series colours, root ruling 1 Dec 2026), each with a pen arrow. The ledger updates: "given up: ion–ion, some hydrogen bonds" against "formed: ion–dipole (strong)", arm level.

### 4. salt in hexane
> Now try hexane. Hexane molecules are non-polar, so they have no charged ends to offer. An ion can distort the electron cloud of a nearby hexane molecule, but those attractions are far too weak to pull the ions **apart**. So salt doesn't dissolve in **hexane**.

Visual: the salt-hexane tube (solid) at the left; the hexane lens shows zigzag hexane molecules beside the crystal edge; the ions stay in place, tag "no charged ends"; the "ions in solution" readout stays at 0. On "apart" a Na⁺ at the edge distorts the nearest hexane cloud (it bulges slightly toward the ion, a faint orange-to-blue line), hand tag "cloud distorted, but weak". On "hexane" the ledger reads "given up: ion–ion (strong)" against "formed: weak attractions", arm tipped, tag "salt: does not dissolve in hexane", red pen ring round the "0" readout. A grey tag: "hexane is flammable: teacher demonstration, fume cupboard, no flames".

### 5. oil and water: a bad trade
> Oil is made of large, mostly non-polar molecules. Here's the surprise. Oil and water molecules do attract each other, through dispersion forces. They don't **repel**. The problem is that water molecules attract each other much more strongly, through hydrogen bonds. For oil to spread through water, the water would have to give up hydrogen bonds, and get only weak dispersion attractions back. That's a bad trade, so the water molecules stay together, and the oil is pushed into its own **layer**. It floats on top because it's less dense, but it stays separate because of the **attractions**.

Visual: the oil tube at the left; the oil lens shows water molecules linked by violet dots and long oil chains among them. On "repel" light blue lines draw between oil chains and water molecules at their contact, and a chip "oil and water repel" fades in and is struck in red, red hand tag "they attract, weakly". On the fifth sentence the violet hydrogen bonds glow; the ledger reads "given up: hydrogen bonds (strong)" against "formed: dispersion (weak)", arm tipped. On "layer" the water molecules close up and the oil chains gather into an upper region, matching the tube. On "attractions" two tags write: "on top: less dense" and "separate layer: attractions", each with a pen arrow to the matching part of the tube; violet hand tag "water keeps its H-bonds".

### 6. prediction (countdown, 3 seconds)
> Quick prediction. Iodine, I two, is a non-polar molecule. Will it dissolve better in water, or in hexane? Have a **think**.

Visual: board clears to an I₂ model with a large light blue cloud, a water lens and a hexane lens either side. Chip "I₂: water or hexane?". On "think" the 3 s `Countdown` ring runs.

### 7. iodine: a fair trade
> Hexane. Iodine molecules attract each other by dispersion forces, and so do hexane molecules. When iodine dissolves in hexane, dispersion is traded for dispersion, a fair trade, so it dissolves easily, and the hexane turns **violet**. In water, iodine dissolves only slightly, because it can't replace the hydrogen bonds the water would give up. That's the idea behind the phrase, like dissolves like. Polar solutes and ionic solids tend to dissolve in polar solvents, and non-polar solutes in non-polar **solvents**.

Visual: the iodine lens: I₂ molecules slip between hexane chains, light blue lines both sides; ledger "given up: dispersion" against "formed: dispersion", arm level. On "violet" `y11c-iodine-hexane-water-tube-v1.png` returns at the left and its top layer glows, tags "hexane layer: violet (iodine dissolved)" and "water layer: pale (only slightly)". On "solvents" the rule writes in two rows: "polar and ionic solutes → polar solvents (water)", "non-polar solutes → non-polar solvents (hexane)", heading chip "like dissolves like". The hexane safety tag stays small. Light blue hand tag "dispersion for dispersion" with a pen ring round the violet layer.

### 8. molecules with both kinds of part
> What about a molecule with both kinds of part? Methanol has an O H group that hydrogen bonds with water, and only a small non-polar end, so it's miscible with water, meaning they mix in any amount. Hexan-one-ol has the same O H group, but a chain of six carbons that can't hydrogen bond. Only about six grams dissolve in a litre of **water**. Watch the chain grow, one carbon at a time. As the non-polar part grows, it takes over, and the substance becomes less **soluble**.

Visual: the alcohol pair: methanol (one carbon) and hexan-1-ol (six carbons) as skeletal models, each O–H ringed violet and the carbon chain shaded light blue. On the second sentence methanol molecules mix into a water lens with violet dots, tag "miscible: mix in any amount". On "water" the hexan-1-ol chain glows, tag "about 6 g per litre (25 °C)", grey Sources tag "PubChem". From "Watch the chain grow" the chain slider (simulation, Decisions) steps from C1 to C6: the model grows, its light blue chain lengthens, and the readout changes "mixes in any amount" (C1 to C3), "about 70 g/L" (C4), "about 22 g/L" (C5), "about 6 g/L" (C6); on "soluble" an arrow writes along it, "bigger non-polar part → less soluble in water" (44 px), light blue hand tag "chain takes over".

Upgrade (Revision 3): Every solubility readout on the chain slider keeps the word "about" (for example "about 70 g/L", "about 22 g/L") and the tag "values from different sources and temperatures" in dark ink at 26 px.

### 9. a guide, not a law
> So like dissolves like is a useful guide, but it isn't a law. Silver chloride is ionic, like sodium chloride. Yet only about two thousandths of a gram dissolves in a litre of water, compared with about three hundred and sixty grams of sodium **chloride**. Its ions hold each other so tightly that water's attractions can't pay for pulling them **apart**. So for any prediction, compare the actual attractions that are broken and **formed**.

Visual: two bars: "NaCl about 360 g per litre of water" (tall) and "AgCl about 0.002 g per litre" (a sliver, the scale break marked), on "chloride" both labelled, grey Sources tag "PubChem; CRC". On "apart" a small AgCl lattice lens shows water molecules turning toward it but no ion lifting off; ledger arm tipped. On "formed" a chip "all ionic compounds dissolve in water" fades in and is struck in red, red hand tag "a guide, not a law"; ink hand tag "×180 000" with a pen bracket between the bars.

Upgrade (Revision 3): The sodium chloride bar is labelled "about 360 g per litre of water" in full; the denominator is never shortened to "per litre".

### 10. one line to remember
> So here's a line to keep. Dissolving is a trade, and like dissolves like because the trade is **fair**. That's a first prediction. Mixing helps too, because particles naturally spread out when they **mix**.

Visual: the ledger shrinks to a small icon beside the memory line, which writes on "fair" in a framed card in hand lettering (48 px): "Dissolving is a trade: like dissolves like because the trade is fair." Under it a two-line check (36 px): "1 strongest attractions in solute? in solvent?", "2 about as strong back when mixed? first prediction: dissolves". On "mix" a small lens shows two kinds of particle spreading into each other, grey tag "mixing itself helps". Hold about 2 seconds.

### 11. attempt 1 (countdown, 10 seconds)
> Your turn. Paraffin wax is made of long molecules containing only carbon and hydrogen. It dissolves in hexane, but not in water. Explain this, using intermolecular forces. Pause here to answer.

Visual: `QuestionCard` (subject "Chemistry", tag "HSC-style question, written for HSCScience") with `m7-paraffin-candle-v1.png` (about 240 px, uniform scale) at the card's right, card text 32 px: "Paraffin wax consists of long-chain molecules containing only carbon and hydrogen. Paraffin wax dissolves in hexane but not in water. Explain this observation in terms of intermolecular forces. (3 marks)" The full question stays on screen. Countdown ring for 10 seconds with "Pause here to answer." Nothing answer-bearing (no lenses, no ledger).

### 12. feedback 1 (brief)
> Wax molecules are non-polar, with only dispersion forces between them. In hexane, dispersion is traded for similar dispersion, so the wax dissolves. To dissolve in water, the water would have to give up its hydrogen bonds for only weak dispersion attractions, so it doesn't. Saying water repels the wax is the classic **slip**. They attract, just too **weakly**.

Visual: card shrinks to the top with its picture kept small. A navy givens strip on the answer side: "wax: C and H only, long chains | hexane: yes | water: no". Rows write at 44 px: "wax: non-polar, dispersion only"; "in hexane: dispersion ↔ dispersion, fair trade: dissolves", framed; "in water: hydrogen bonds given up for weak dispersion: does not dissolve", framed with a green tick. On "slip" a chip "water repels wax" fades in; on "weakly" it is struck in red, red hand tag "attract, too weakly". Hold about 1 second.

### 13. attempt 2 (countdown, 10 seconds)
> Last one. A glucose molecule has five O H groups. Glucose is very soluble in water, but hardly dissolves in hexane. Explain this difference. Pause here to answer.

Visual: `QuestionCard`: "A glucose molecule (C₆H₁₂O₆) contains five –OH groups. Glucose is very soluble in water but almost insoluble in hexane. Explain this difference in terms of intermolecular forces. (3 marks)" Picture on the card's right: `g1-sugar-bowl-v1.png` (about 240 px, uniform scale), captioned "sugars such as glucose are white crystals". Card text 32 px. The full question stays on screen. Countdown ring for 10 seconds with "Pause here to answer." Nothing answer-bearing.

### 14. feedback 2 (brief)
> Each O H group can hydrogen bond with water, so glucose replaces the hydrogen bonds the water gives up with new ones of similar strength, and it dissolves. Hexane can offer only dispersion forces, far weaker than the hydrogen bonds holding glucose molecules together, so it doesn't. Saying glucose dissolves because it's ionic is the **trap**. It's a polar molecule, and it stays whole in solution.

Visual: card shrinks to the top with its picture kept small. A navy givens strip on the answer side: "glucose: 5 –OH groups | water: very soluble | hexane: almost insoluble". A glucose ring (skeletal, five O–H ringed violet) with water molecules joining by violet dots, row (44 px) "–OH groups hydrogen bond with water: fair trade: very soluble", framed; row "hexane: dispersion only, cannot replace glucose's hydrogen bonds: insoluble", framed with a green tick. On "trap" a chip "glucose is ionic" fades in and is struck in red, red hand tag "polar molecule; stays whole". Hold about 1 second.

### 15. handoff: nothing lost
> Here's one more thing about dissolving. Weigh a hundred grams of water, and ten grams of salt, then dissolve the salt. The solution weighs a hundred and ten **grams**. Nothing is lost, because every ion is still there. Dissolving is a physical change. In a chemical reaction, atoms rearrange into new substances, and the mass still doesn't change. Next time, we'll find out why mass must be conserved when a chemical equation is **balanced**.

Visual: board clears to `y11c-top-pan-balance-v1.png` (v06's request) at `G27 = balGeo(96, 440, 460)`, heading "Why some things dissolve" (60 px, hand, dark ink) top left. The empty beaker (`m6-beaker-v1.png`) sits on the pan and the coded display reads "0.0 g", tag "beaker tared". Rows write as spoken and settle as one row (44 px): "water 100.0 g + salt 10.0 g". The beaker cross-fades to `m5x-unsaturated-beaker-v1.png`; on "grams" the display ticks to "110.0 g" and the row "100.0 + 10.0 = 110.0 g" writes. On the fifth sentence (Revision 4 numbering) a lens at the right shows Na⁺ and Cl⁻ ions among water molecules, tag "every particle still there". On "balanced" the chip writes under the heading (navy outline, 44 px): "Next: why must mass be conserved when a chemical equation is balanced?". Hold about 2 seconds. The scene ends exactly on `V27Final` (`src/explainer/lessons/chem-y11-m2-v01/opening.tsx`; imported, not redrawn), which `chem-y11-m2-v01` opens on. No "complete" tag.

### 16. key notes (quiet, hold about 45 seconds)
Heading on screen: "Key notes: what to write in your book".
> Here are the key notes. Pause the video if you need more time to copy them.

1. Dissolving trades attractions: old ones given up, new ones formed.
2. First prediction: dissolves if the new attractions are about as strong.
3. Salt in water: ion–dipole attraction; a hydration shell.
4. Non-polar in non-polar: oil, wax, I₂ dissolve in hexane.
5. "Like dissolves like" is a guide (hexan-1-ol, AgCl).

Memory aid (framed card under the notes, hand lettering as in scene 10): *Dissolving is a trade: like dissolves like because the trade is fair.* Notes 34 px in the attraction colours (ion–dipole orange, dispersion light blue, hydrogen bonds violet); no paragraphs. The quiet hold runs about 45 s after the spoken line.

## Teaching checks

- **Does it explain causes?** Why salt dissolves in water: ion–dipole attractions pull ions off and surround them (3). Why salt doesn't dissolve in hexane: only weak dispersion offered (4). Why oil and water separate: water keeps its hydrogen bonds (5). Why iodine dissolves in hexane: dispersion for dispersion (7). Why hexan-1-ol is less soluble: the non-polar chain (8). Why AgCl barely dissolves: ions held too tightly (9).
- **Misconceptions addressed:** polar and non-polar repel (5, crossed in 12); oil separates because it floats (5, tags); all ionic compounds dissolve (9, crossed); like dissolves like is a law (9); glucose is ionic (crossed in 14).
- **One idea at a time:** the trade (2), then one case per scene (3 to 5, 7 to 9), with the ledger as the constant frame.
- **Video makes it easier:** water molecules visibly rotate to face each ion and wrap it; the ledger's balance arm levels or tips for each case; the plates show the real outcomes (clear solution, two layers, violet hexane).
- **Response opportunity:** prediction (3 s); two unseen tasks with every condition on the card; 10 s each. Feedback about 26 s and 30 s.
- **Avoided double teaching:** the three intermolecular forces from v26, water's polarity from v23, the ionic lattice from v22, weighing from v06, all recalled, not re-taught.
- **Syllabus coverage:** `C1-IQ4-05`, physical properties of compounds (solubility) explained by the strength of intermolecular and ion–dipole attractions.
- **Out of scope by design:** entropy (author note, one grey tag), lattice and hydration energy names, soaps and micelles, solubility curves and rules.

## Practice questions and model answers

**Attempt 1 (scene 11; original wording, HSC style).** "Paraffin wax consists of long-chain molecules containing only carbon and hydrogen. Paraffin wax dissolves in hexane but not in water. Explain this observation in terms of intermolecular forces. (3 marks)"
Model answer: Paraffin wax and hexane are both non-polar, with only dispersion forces between their molecules (1). When wax dissolves in hexane, dispersion forces between wax molecules and between hexane molecules are replaced by similar dispersion forces between wax and hexane, so dissolving occurs (1). Water molecules are held together by strong hydrogen bonds; mixing with wax would replace these with only weak dispersion attractions, so wax does not dissolve in water (1). Classic mistake (crossed): "water repels the wax".

**Attempt 2 (scene 13; original wording, HSC style).** "A glucose molecule (C₆H₁₂O₆) contains five –OH groups. Glucose is very soluble in water but almost insoluble in hexane. Explain this difference in terms of intermolecular forces. (3 marks)"
Model answer: Glucose is a polar molecule whose –OH groups form hydrogen bonds with each other in the solid (1). In water, the –OH groups form hydrogen bonds with water molecules, replacing the hydrogen bonds broken in glucose and in water with attractions of similar strength, so glucose dissolves readily (1). Hexane can form only weak dispersion forces with glucose, which cannot compensate for the hydrogen bonds between glucose molecules, so glucose is almost insoluble in hexane (1). Classic mistake (crossed): "glucose dissolves because it is ionic".

## Numbers used (author note: every value)

| Item | Value or result | Where it appears |
| --- | --- | --- |
| NaCl solubility | 36.0 g per 100 g water at 25 °C; about 360 g per litre of water | 9 |
| AgCl solubility | 1.91 mg per litre (about 0.002 g) at 25 °C | 9 |
| Hexan-1-ol solubility | 5.9 g per litre at 25 °C ("about six grams") | 8 |
| Chain slider readouts (Revision 2) | C1 to C3 miscible; C4 about 70 g/L; C5 about 22 g/L; C6 about 6 g/L (author note h) | 8 |
| AgCl against NaCl (hand tag) | 360 ÷ 0.002 = 180 000 | 9 |
| Carbons in hexan-1-ol | 6 | 8 |
| O–H groups in glucose | 5 | 13, 14 |
| Mass conservation | 100.0 g + 10.0 g = 110.0 g | 15 |

## Numbers to verify (all values, repeated for Codex)

Checked with Python (5 November); Codex to re-check.

- 36.0 g per 100 g × 10 = 360 g per kg of water.
- AgCl: √(1.77 × 10⁻¹⁰) = 1.33 × 10⁻⁵ mol/L; × 143.32 g/mol = 1.91 × 10⁻³ g/L.
- Hexan-1-ol: 5,900 mg/L = 5.9 g/L (PubChem).
- 100.0 + 10.0 = 110.0.

## Memory aid check

- **"Dissolving is a trade: like dissolves like because the trade is fair."** Written for this lesson, from the site's energy-balance card. Meaning, as said in scene 10: as a first prediction, a substance dissolves well when the attractions it forms with the solvent are about as strong as those it gives up; mixing also helps (Revision 2), so the trade is a first prediction, not the deciding test. Assumptions checked: "fair" means about equal, not exactly equal or stronger (entropy helps, author note a); it predicts the common cases (salt, oil, iodine, wax, glucose) and is explicitly not a law (AgCl, scene 9). It helps a new case: A1 and A2.
- **The balance-arm icon:** shows attractions given up against formed; it is not a mass balance, and it never appears at the same time as the real balance plate in scene 15.
- **Considered, not used:** "hydrophobic and hydrophilic" (useful later in biology; adds two terms here).

## Narration length estimate

Revision 4 count (24 November; build parser rules, sum of the 16 scene strings): **5,486 characters** (scene 15: 464 to 434, after removing "That's the end of Module one."), about 495 s. It sits 14 characters under the band floor; kept, not padded.

Revision 2 count (7 November; build parser rules, the total is the sum of the 16 scene strings): **5,516 characters** (Revision 1 was 5,561 as a sum, stated 5,576 with the joining spaces). At 13.3 characters per second the speech is about 415 s; add about 5 s for the hydration lens in scene 3 and the layer forming in scene 5, 3 s for the hydration counter and chain slider to settle (3, 8), 2 s for the scene 10 hold, 3 s for the prediction countdown, 20 s for the two attempt countdowns, 2 s of feedback holds, 2 s for the handoff hold and about 45 s of quiet notes hold: **about 497 s**, inside 5,500 to about 7,000 characters and under 570 s.

Revision 1 estimate (superseded): **5,576 characters**, 16 scenes. At 13.3 characters per second the speech is about 419 s; add about 5 s for the hydration lens in scene 3 and the layer forming in scene 5, 2 s for the scene 10 hold, 3 s for the prediction countdown, 20 s for the two attempt countdowns, 2 s of feedback holds, 2 s for the handoff hold and about 47 s more of the quiet notes hold (about 81 s): **about 500 s**, inside the band and under the cap. Reserve trims: scene 1's last sentence, scene 7's last sentence (keep the rule rows), scene 15's sixth sentence.

## Scene list and build ids

Lesson key `c-y11-m1-v27` (route chem-y11-m1-v27; root to confirm). Suggested explainer folder `src/explainer/lessons/chem-y11-m1-v27`.

In order (16 scene headings, all `### N.`): hook, trade, salt-water, salt-hexane, oil-water, prediction, iodine, two-part-molecules, guide-not-law, memory-line, attempt-1, feedback-1, attempt-2, feedback-2, handoff, key-notes.

Per-scene motion (schema 4): all `motionRole: "explain"` except prediction, attempt-1, attempt-2 and key-notes (`hold`). Transitions: 1 to 2 clear change to the ledger; 2 to 3 camera push into the hydration lens; 3 to 4 lens swap (water to hexane, crystal kept); 4 to 5 clear change; 5 to 6 clear change; 6 to 7 camera continue; 7 to 8 clear change; 8 to 9 clear change; 9 to 10 camera pull back to the ledger; attempts and feedback card shrink to the top; 14 to 15 board clear; 15 to 16 fade to the notes board.

Holds: prediction (3 s), attempt-1, attempt-2 (10 s), key-notes (about 45 s quiet). Revision 2: the longest set-up is scenes 3 and 4 on the crystal-edge lens (about 54 s), with the lens swapping from water to hexane. Review evidence paths: `checks/c-y11-m1-v27-learning-review.md`, `checks/c-y11-m1-v27-science-check.md`.

Revision 3: the stage list is in "Visual upgrade (Revision 3)". No transition or hold changed.

## Assets

Have (inspected 5 November on a paper contact sheet; scaled uniformly only, never stretched):
- `public/assets/chemistry/m5x-unsaturated-beaker-v1.png` (2000 × 2000; clear solution in a beaker): scenes 1, 3, 15.
- `public/assets/chemistry/m7-oil-water-tube-layers-v1.png` (2000 × 2000; stoppered tube, yellow oil on water): scenes 1, 5.
- `public/assets/chemistry/m6-beaker-v1.png` (2048 × 2048; empty beaker): scene 15.
- `public/assets/chemistry/m7-paraffin-candle-v1.png` (2000 × 2000; white pillar candle): attempt 1 card.
- `y11c-top-pan-balance-v1.png` (delivered; inspected for m2-v06): scene 15.
- `y11c-iodine-hexane-water-tube-v1.png` and `y11c-salt-hexane-tube-v1.png` (brief 179, delivered; the salt-hexane tube inspected 7 November: stoppered tube in a wooden block, clear liquid, white crystals on the bottom): scenes 1, 4, 7.
- `g1-sugar-bowl-v1.png` (Revision 2, inspected: a bowl of white sugar crystals with a spoon, no hands): attempt 2 card picture.
- **Inspected, not used:** `public/assets/chemistry/m7-hexane-water-heptane-tubes-v1.png` (two colourless tubes with faint layer lines; at video size it does not show what is dissolved where); `public/assets/chemistry/c1-sealed-flask-iodine-v1.png` (iodine vapour, not a solution); `public/assets/chemistry/c1-salt-jar-crystals-v1.png` (salt under water in a jar: reads as "not dissolved in water", the opposite of scene 3).

Need: none (Revision 2). Both Revision 1 plates were delivered in brief 179.

Coded: the hydration counter and chain slider with their readouts, trade ledger with balance-arm icon, hydration lens, hexane lens, oil lens, iodine lens, alcohol pair, solubility bars, balance display digits, chips, attempt cards, countdowns, key notes board.

## Codex asset brief (Year 11 Chemistry M1 v27; plate 1 also used in v26)

Read `docs/production/claude-pm/codex-prompts/00-standing-rules.md` first; the design is `docs/production/claude-pm/lessons/chem-y11-m1-v27.md`. Paint after the learning review, science check and Codex error check pass and the owner gives the go-ahead. Save to `public/assets/chemistry/`. Every plate: transparent PNG with a true alpha channel and **clean edges with no coloured fringe or halo** (check on a black and a white background), ink and watercolour in the house style, at least 8 per cent clear margin, no text, labels, logos, people, hands, faces or backdrop. No ground shadow. Never stretch; keep the native aspect ratio. **Match both plates to `m7-oil-water-tube-layers-v1.png`** (same stoppered test tube, same wooden block, same scale and viewpoint), so the three tubes sit side by side as one set.

1. `y11c-iodine-hexane-water-tube-v1.png` (2000 × 2000 px): the same stoppered test tube in the same wooden block, two clear liquid layers with a sharp, flat boundary: the upper layer (about the top third of the liquid) transparent violet-purple (iodine in hexane), the lower layer (about two thirds) very pale yellow-brown and nearly clear (water). No solid at the bottom, no bubbles, no vapour.
2. `y11c-salt-hexane-tube-v1.png` (2000 × 2000 px): the same tube and block, filled about halfway with one colourless, clear liquid (hexane), with a small heap of white salt crystals undissolved on the bottom, crisp grains visible. No cloudiness, no layer line.

Report inspection on the paper and dark board backgrounds at about 400 px wide, and a three-tube side-by-side check with `m7-oil-water-tube-layers-v1.png`. Append the hand-in to `status.md`; write `docs/production/claude-pm/assets/chem-y11-m1-v27-provenance.json`.

## Codex error-check brief

Error-only check (report errors; do not restyle or rewrite):
1. Re-check every value under "Numbers to verify" and every number on screen against "Numbers used" and the cited sources.
2. Confirm the science of every learner-visible claim: the three-step trade as a first prediction (Revision 2), with mixing named as also helping; "about as strong" (not "stronger"); an ion distorting a hexane cloud with attractions too weak to separate the ions; ion–dipole orientation (δ− O toward Na⁺, δ+ H toward Cl⁻); hydration shell; salt insoluble in hexane; oil and water attract weakly and separate because water keeps its hydrogen bonds; floating from density; iodine colours in hexane and water; methanol miscible; hexan-1-ol solubility; AgCl and NaCl solubilities; glucose's five –OH groups; mass conservation on dissolving.
3. Confirm the memory aid's assumptions.
4. Confirm both attempt cards are original, carry every condition, and show nothing answer-bearing (the candle on card 1 is an object only).
5. Confirm the syllabus quote matches the ledger.
6. Confirm no person, hand or face is drawn or requested.
7. Confirm no em dash (U+2014) anywhere in this file, and Australian spelling.
8. Confirm the narration character count by script.
9. Confirm the opening frame equals v26's final frame and the final frame matches `chem-y11-m2-v01`'s opening.

Revision 3, also check: the narration lines are identical to Revision 2; every phrase quoted after "On" is in its scene's narration, in spoken order; the Revision 3 changes listed in the last section say what they claim.

## YouTube metadata (draft)

Title: Why Do Some Things Dissolve? Solubility and Intermolecular Forces | Year 11 Chemistry

Description: Full lesson, notes and practice questions: https://hscscience.com.au/subjects/chemistry/year11/module1/lesson12.sa.html

Salt dissolves in water but not in hexane; oil and water separate however hard you shake them; iodine turns hexane violet. Learn why dissolving is a trade of attractions, how water pulls ions out of a salt crystal, why oil and water don't actually repel, what "like dissolves like" means, and why it is a guide rather than a law. Two exam-style questions at the end. The last video of Module 1.

Year 11 Chemistry (2017 syllabus), Module 1: Properties and Structure of Matter.
Syllabus content (NSW Chemistry Stage 6):
"explore the similarities and differences between the nature of intermolecular and intramolecular bonds and the strength of the forces associated with each, in order to explain the:
- physical properties of compounds (ACSCH020, ACSCH055, ACSCH058)"

Previous: Why molecular substances have very different boiling points. Next: Module 2: Why mass is conserved when a chemical equation is balanced.

#Year11Chemistry #Chemistry #HSCChemistry #HSCScience

## Open decisions

- **1. m2-v01 opening (root).** Resolved 24 Nov 2026: the final frame (balance at 110.0 g, built as `V27Final` in m2-v01, with no course tag) is the frame `chem-y11-m2-v01` must open on; m2-v01's design should start from salt water's conserved mass and move to a reaction.
- **2. Entropy (root).** Kept to author notes and one grey tag (decision 29), now "mixing itself helps" (Revision 2, brief 179), plus one spoken sentence in scene 10 that mixing helps because particles spread out. The word "entropy" is not used.
- **3. Silver chloride (root).** Chosen as the "not a law" example over BaSO₄ (site), with a simplified reason (site note 3). Confirm.
- **4. Balance plate dependency (root).** Delivered; closed.
- **5. Site notes 1 to 4 (root).** Log the "if and only if" rule, "no energy is released", the AgCl charge claim and the δ typo if accepted.

## Review notes

- Revision 1 has had no independent review. Next: student learning review (does the trade ledger read without numbers; is scene 5's "they attract" surprise clear; is scene 8 needed at this length), then the science check and Codex error check.
- Checker output (5 November): narration 5,576 characters; per scene (1 to 16): 343, 494, 461, 312, 581, 119, 509, 422, 428, 250, 193, 354, 162, 394, 464, 75; no em dash; every quoted cue found in its scene's narration in spoken order.

## Revision 2 (7 Nov 2026)

Findings from `../checks/c-y11-m1-v27-learning-review.md` and `../checks/c-y11-m1-v27-science-check.md` (brief 179; 0 blockers, 2 should fix). Root decision 29's framing (entropy as one grey tag, AgCl, the final frame) stands.

1. **Energy trade treated as the deciding test (should fix):** scene 2 now says "As a first prediction, a substance dissolves well when..."; the grey tag reads "mixing itself helps" (no "a little"); scene 10's repeated trade sentence ("To predict, name the strongest attractions...") is cut and replaced by "That's a first prediction. Mixing helps too, because particles naturally spread out when they mix." Entropy and energy terms stay in author notes. Memory aid check, the error-check brief and open decision 2 match.
2. **Ion and hexane is not only dispersion (should fix):** scene 4 now says "An ion can distort the electron cloud of a nearby hexane molecule, but those attractions are far too weak to pull the ions apart." The visual shows the cloud bulging toward the ion; the ledger reads "formed: weak attractions". Funded by cutting the final conductivity recall ("That's also why the hexane won't conduct electricity...", already taught in v22). Author note i.

Visual upgrade (`../maths-visual-standard.md`, build-agent-brief root rules):
- Scene 1: the delivered plates (salt solution, oil and water, iodine and salt-hexane tubes) are the solid anchor, with pen ticks, brackets and rings.
- Scene 8 gains one short sentence, "Watch the chain grow, one carbon at a time." (43 characters), to cue the chain slider and keep the narration above 5,500 characters after the two cuts.
- Live simulations: the hydration counter ("ions in solution" counts up in water, stays at 0 in hexane) and the chain slider (C1 to C6 alcohols with a solubility readout, about 6 g/L at C6); the ledger's balance arm stays live for every case.
- Hand tags and pen marks added to scenes 1 to 5 and 7 to 10; framed answers with green ticks in 12 and 14; red-struck slips with red hand tags in 5, 9, 12 and 14; navy givens strips on the answer side of 12 and 14.
- Question cards carry pictures: the paraffin candle (attempt 1, enlarged) and a sugar bowl (attempt 2).
- Memory aid framed in scene 10 and on the notes screen; key notes cut to five short bullets with a 45 s quiet hold.
- Colour roles and type sizes stated in Decisions.
- The final frame (balance reading 110.0 g) is unchanged; `chem-y11-m2-v01` opens on it. (Revision 4, 24 Nov 2026: the "Module 1 complete" tag that stood here is removed.)
- New plates: none.

Narration: 5,516 characters as the sum of the 16 scene strings (Revision 1: 5,561 as a sum, 5,576 stated with joining spaces); about 497 s with holds. Bold cues quoted in spoken order; no em dashes.

## Revision 3 (12 Nov 2026)

Visual-standard top-up after the brief 237 error check. Visuals and notes for the builder only: no narration line changed (checked by hash against Revision 2).

Findings: Brief 237 error check (`checks/c-y11-m1-v27-rev2-error-check.md`): 0 blockers, 0 new should fix. Its two build notes are recorded here: the alcohol solubilities come from sources at different temperatures and stay labelled "about"; the 360 g figure for sodium chloride is per litre of water, not per litre of solution.

Changes:
- Scenes 8 and 9: the "about" labels and the "per litre of water" denominator are fixed in the Visual text (brief 237 build notes).
- New section "Visual upgrade (Revision 3)": the stage list with times, and four standing rules (solid ink with no ghosts, no video numbers on screen, question cards at 38 px, the notes scene).
- Checked against the Year 11 Physics and Biology upgrade checklist: scene 1 anchor plate, hand tags and pen marks, framed answers with crossed slips, a live simulation with readouts, question cards with pictures and givens strips, five key notes with a framed memory card and a 45 s notes scene, type sizes and colour roles. All were already in Revision 2.

New plate requests: none.

Joins: the opening frame and the final frame are unchanged word for word.

Counts: narration unchanged; the time estimate is unchanged.

Calls for root: none beyond root decisions 29, 37 and 38.

## Revision 4 (24 Nov 2026)

Coherence-audit fixes (`../checks/chem-y11-coherence-audit-2026-11-23.md`, US1, US3 and US4; record in `../chem-y11-audit-fixes-2026-11-24.md`).

- US1: scene 15's Visual and the Decisions final-frame line now describe exactly the built `V27Final` (`src/explainer/lessons/chem-y11-m2-v01/opening.tsx`): heading "Why some things dissolve", navy chip under it, balance at `balGeo(96, 440, 460)` reading "110.0 g", "beaker tared", rows "water 100.0 g + salt 10.0 g" and "100.0 + 10.0 = 110.0 g", the lens tagged "every particle still there". The builder imports `V27Final` so the seam is pixel-identical.
- US3: the grey "Module 1 complete" tag is removed everywhere (Decisions, scene 15, open decision 1, Revision 2 note).
- US4 (narration change): scene 15 no longer opens "That's the end of Module one."; it opens "Here's one more thing about dissolving." Scene 15: 464 to 434 characters; total 5,516 to 5,486.

Joins: the opening frame is unchanged; the final frame now equals m2-v01's published opening.
