# Visual review B: phys-y12-m7-v06 to v16, phys-y12-m8-v01 to v22

Reviewer: independent visual design review, 30 November 2026. Method: 16-frame grade sheets, with individual stills (960 x 540) opened where something looked wrong. No renders run. Frame numbers are grade-sheet positions (1 to 16). File paths are under `src/explainer/lessons/<key>/`. A still is one moment; mid-animation caveats are stated.

Severity: blocker (teaches wrong physics or unreadable), fix (should change before render or re-render), polish (optional).

## phys-y12-m7-v06 (interference): needs fix

- Frame 9, `worked-example` (still sheet-08129). Part (b) "Find λ from a measured spacing" is built on top of the part (a) layout. Three problems in one frame: (1) the givens box still lists `λ = 632.8 nm` as a given while the task is to find λ, (2) the bands still carry the label `Δx = 6.1 mm` while the measured value is now 3.8 mm, and that label is half covered by the crossed-mistake chip, (3) the givens box grows with the new measured row and its lower edge sits on the first calculation row `Δx = (632.8 ...)`. Severity: fix (confidence high). Suggested fix: at `back`, fade out the λ given line and the `Δx = 6.1 mm` band label (s2.tsx:132 and s2.tsx:141, add `out={back}`), fade the crossed chip (s2.tsx:148) at `back`, and move the calculation column (s2.tsx:142, `top: 540`) down about 50 px or replace the λ row with the measured Δx row so the box height does not change.

## phys-y12-m7-v07 (diffraction gratings): minor

- Frame 1, `hook` (sheet-00470). The "centre?" label sits on the bottom edge of the two-slit band strip, partly over the band image. It also sits over a band right of centre, not the centre of the strip. Severity: polish (confidence medium). Suggested fix: lift the label above the strip at the strip's mid x (s1.tsx, S01 hook; the label is not a plain string literal so the line was not pinned).

## phys-y12-m7-v08 (polarisation): minor

- Frame 3, `filter-action` (sheet-02390). "transmission axis" label sits on the filter disc rim. Severity: polish. Fix: move up about 30 px and right of the axis top (s1.tsx:166, `y={C3[1] - 240}` to `- 270`).
- Frame 5, `malus-law` (sheet-04302). "syllabus form" label overlaps the base of the sensor plate on the bench. Severity: polish. Fix: move it under `I = I_max cos²θ` instead (s1.tsx:221).

## phys-y12-m7-v09 (black-body radiation): needs fix

- Frame 4, `hotter-shorter-higher` (sheet-03397). The 10 000 K curve is clipped into a flat plateau that runs above the plot box from about 150 nm to 1050 nm. It reads as constant intensity over a wide band, not as "off the top", and its peak dot is not on the drawn curve. The "hotter, shorter λ_max" trend path is drawn in the same blue as the 10 000 K curve and does not pass through the 5800 K peak, so it reads as a second 10 000 K curve. Severity: fix (confidence high; label says "off the top", so the clipping is intended, but the plateau look is misleading). Suggested fix: clip the 10 000 K curve at the plot box top edge with a clipPath and add a small upward "off scale" arrow at the cut; draw the trend path in a different ink (grey or dashed) with an arrowhead and route it through all three peak dots (s1.tsx:162 curves, s1.tsx:163 dot, s1.tsx:164 trend path).

## phys-y12-m7-v10 (photoelectric effect): clean

- Frame 14, `feedback-2`: bars labelled "1.77 eV each" have unequal heights in the still, but source (s3.tsx:126) shows each bar pulses up and down, so at playback they all reach the same height. Not a defect. The timer plate overlaps the panel top edge slightly (s3.tsx:117, `tp.y = 350`); polish only.

## phys-y12-m7-v11 (photoelectric graphs): minor

- Frame 3, `stopping-voltage` (sheet-02331). The "cathode" label collides with the end of the heading ("function?cathode"). Severity: fix (confidence high; text on text). Fix: move the gap panel labels down about 30 px or move the label below the panel (s1.tsx:181).
- Frame 4, `iv-graph` (sheet-03264). "higher f, same photon rate" overlaps "f, dim". Severity: polish/fix. Fix: move the violet label left and up off the plateau, near the violet ramp (s1.tsx:231).
- Frame 9, `worked-intercepts` (sheet-07926). Answer chip wraps "≈ 5.5 ×" / "10¹⁴ Hz" across lines; the f-axis title sits about 190 px below the axis. Severity: polish.

## phys-y12-m7-v12 (Einstein's postulates): clean

No defects seen. Michelson-Morley drawn as a line schematic (acceptable as an abstract diagram).

## phys-y12-m7-v13 (time dilation): clean (one polish)

- Frame 8, `worked-muons` (sheet-07316). "t₀ = 2.2 μs (muon's clock)" label touches the right border of the givens box. Severity: polish. Fix: place it under the clock in the column (s2.tsx:158).

## phys-y12-m7-v14 (length contraction): minor

- Frame 8, `worked-docking` (sheet-07327). Above the ship the live label reads `l = 60 m` while the task is "station measures l = 80 m". Source (s2.tsx:76) shows it is a live value that changes with the slider, so this is probably the start of the animation, but at this moment it shows the old example's number beside the new question. Severity: polish (confidence medium, possibly mid-animation). Fix: start the live label hidden until the slider moves, or start k at the 80 m value.

## phys-y12-m7-v15 (relativistic momentum): clean

Checked the probe table (γβ values), the 0.758c proton calculation and the "35% too small" classical comparison: all consistent. No overlaps seen at sheet resolution.

## phys-y12-m7-v16 (mass and energy): clean

Checked Sun mass loss (4.2 x 10⁹ kg/s), pair rest energy (1.64 x 10⁻¹³ J), log-scale bar positions for combustion, fusion and annihilation, and attempt answers: all consistent. No defects seen.

## phys-y12-m8-v01 (radiation to matter): needs fix

- Frame 11, `timeline-memory-aid` (sheet-10312). The dial is at 380 000 years, about 3000 K, 966 nm, yet the state card reads "now: pairs" and shows e⁻/e⁺ pairs and photons. The card state is driven by the mnemonic cues (`tcp`, `tcn`, `at`), not by the dial time, so it lags the timeline and shows pair production at recombination. Severity: fix (confidence high from source: s2.tsx:276 `state` uses cue order; the dial reaches `yr` before `tcp`). Suggested fix: derive `state` from `t` (pairs while t < TIMES.pa, nuclei while t < TIMES.yr, atoms after), or hold the dial at early times until the mnemonic lines are spoken (s2.tsx:272 and s2.tsx:276).
- Same frame. The T readout value "≈ 3.0 x 10³ K" overflows its 300 px card into the next card (s2.tsx:302, `w={300}`). The below-axis marker "e⁺e⁻ annihilate / seconds, ~10¹⁰ to 10⁹ K" sits on the "1 s" tick label (s2.tsx:285, `up: false`). The red dial stem covers the "10⁶ years" tick label. Severity: fix (text overlap, confidence high). Suggested fix: widen the T card to 340 px and shift the other three cards right about 40 px; move the annihilate marker label above the axis or nudge its label down 40 px; shorten the dial stem (s2.tsx:292, `y2={TL.y + 60}` to `+ 30`).
- Polish: "the galaxy from the start" hand tag runs close to the right edge beside "first stars" (s2.tsx:307).

## phys-y12-m8-v02 (evidence for the Big Bang): minor

- Frame 3, `hubble-graph` (sheet-02468). The chip "dimmer than expected → farther (inverse square law, Year 11)" (600 px wide) covers the "10 000" tick label on the v axis, so the axis reads "000". Severity: fix (confidence high). Fix: narrow the chip to about 500 px so it wraps to three lines, or move the graph right (s1.tsx:124, `w={600}`).
- Frame 9, `helium` (sheet-08392). Bar captions "predicted (last time)" and "observed, least processed gas" run into each other ("last timobserved"). Severity: fix (text on text). Fix: shorten to "predicted" / "observed (least processed gas)" on two lines, or move the second bar right about 60 px (s2.tsx:139 and the following observed label).
- Physics checks passed: Hα 682.6 nm at z = 0.04; z = 0.0884; Andromeda 54 km/s predicted against 300 km/s observed; CMB peak 1.06 mm from 0.97 μm x 1100.

## phys-y12-m8-v03 (stellar spectra and classes): clean

Checked Wien (500 nm → 5800 K; 725 nm → 4.0 x 10³ K, class K), sodium gap 2.11 eV at 589 nm, OBAFGKM temperature ranges and star colours, hydrogen n = 2 population story. No defects seen.

## phys-y12-m8-v04 (HR diagram): needs fix

- Frame 1, `hook` (sheet-00468). The hook draws its two class-M stars, their spectra and the 1 vs 10⁶ luminosity bars on top of the carried-over v03 handoff board, which includes luminosity and temperature axes (10⁻² to 10⁴, 30 000 K to 3 000 K). Result: the small 3500 K star sits over the 25 000 K region of a temperature axis, the luminosity bars sit at 10 000 K, "class M, about 3500 K" sits on the "5 000" tick, "same peak, same class" sits on the "10⁴" tick, and "about 10⁶" sits on the axis line. A student reading the axes gets wrong positions, and the frame is cluttered. Severity: fix (confidence medium-high; s1.tsx:32 renders `HandoffBoard03` unconditionally for the whole hook). Suggested fix: render the board without its axes (or fade the axes out with the rest of the old board at s1.tsx:31), keeping only the two stars and spectra, then bring the real HR axes in at `pg` ("put every star on one graph").
- Physics checks passed elsewhere: Proxima 3000 K, 0.002 L☉; Sun 5800 K, R = 0.99 R☉; Betelgeuse about 760 R☉ drawn beyond the orbit of Mars; same-T radius ratio = √(L ratio).

## phys-y12-m8-v05 (fusion in stars): clean

Checked binding-energy labels (⁴He 7.1, ¹²C 7.7, ¹⁶O 8.0, ⁵⁶Fe 8.8, ²³⁸U 7.6 MeV), pp-chain A and Z balances, Δm = 0.028697 u, 2 x 3.016029 u, CNO step list (frame 9 shows five of six steps, consistent with a build in progress). No defects seen.

## phys-y12-m8-v06 (stellar mass and elements): minor

- Frame 1, `hook` (sheet-00485). The carried-over binding curve (from the v05 final board) places "peak near iron (⁵⁶Fe: 8.8 MeV)" directly under the y-axis title "binding energy per nucleon (MeV)", and the new dashed "?" climb path puts its "?" marks into that title. Severity: polish (confidence high; text touching text but still legible). Fix: raise the axis title or set the 56 label `dy` to about -18 and move it right (label offsets in phys-y12-m8-v05/s3.tsx:122, reused by the v06 hook); keep the "?" marks below the title line.
- Physics checks passed: 15 M☉ stage times (Woosley and Janka 2005) H 11 Myr to Si 18 days; onion order H, He, C, O/Ne, Si, Fe; ⁵⁸Fe + n → ⁵⁹Fe → ⁵⁹Co with Z/N chart positions right; 3 x 4.002603 = 12.007809 u.

## phys-y12-m8-v07 (discovering the electron): clean

Checked plate polarities and field directions (E down with + plate on top, force on the electron up), the crossed-fields force directions for a negative charge with B into the page, q/m = 1.76 x 10¹¹ C/kg from the given L, v, E, y, the 1840 ratio, Millikan |q| = 4.80 x 10⁻¹⁹ C and m = 9.10 x 10⁻³¹ kg. No defects seen.

## phys-y12-m8-v08 (the nuclear atom): clean (one polish)

- Frame 9, `rare-means-tiny` (sheet-07699). The crossed chip "large angles: common" straddles the bottom border of the left panel. Severity: polish. Fix: move the chip fully inside the panel or below it.
- Physics checks passed: relative rate about 240 000 at 5° against 150° (1/sin⁴(θ/2)); alpha keeps about 92% of its energy off gold; log size axis is evenly spaced and the 10⁻¹⁵ to 10⁻¹⁴ m bar sits correctly.

## phys-y12-m8-v09 (the neutron): clean

Checked gold 79 protons / 197 m_p / 118 missing, 55 MeV against 90 MeV photon estimates, recoil rule 2m_n v/(m_n + m), v_p/v_N = 7.02, m_n = 1.16 m_p, and Z + N = A for gold. No defects seen.

## phys-y12-m8-v10 (limits of atomic models): minor

- Frame 4, `line-failure` (sheet-03253). Line labels "410" and "434" print as one token "410434" under the observed strip; "another lab" runs into the start of its strip; "supply, hydrogen tube, spectroscope" sits on the top of the tube plate. Severity: fix for the merged numbers (reads as one wrong number), polish for the other two. Fix: label only 410 or stagger 434 above the strip, or use size 22 with a tick offset (s1.tsx:157 `labels`); move the row labels left of `OS.x` with anchor end or shorten to "lab 2" (s1.tsx:172); move the apparatus caption to y about 600 or below the plates (s1.tsx:171).
- Physics checks passed: radial acceleration and tangential velocity arrows, 1.6 x 10⁻¹¹ s collapse time, 6.6 x 10¹⁵ Hz giving 45 nm, energy-level spacing to scale (n = 2 at 75% of the way from -13.6 eV to 0).

## phys-y12-m8-v11 (hydrogen spectrum): minor

- Frame 1, `hook` (sheet-00458). The glow-tube plate (s1.tsx:40, `GlowTube x={1640} y={520}`) is drawn over the carried-over v10 board caption "nm (measured)" and the top of the "656" label. The same board prints "410" and "434" as one token "410434" (same cause as m8-v10 frame 4). The chip "a formula that fits, no reason" butts into the hand tag "it works, but why?" (s1.tsx:46 to 47). Severity: fix (confidence high; label hidden behind a plate). Fix: move the tube to y about 600 or x about 1700 so it clears the strip captions; fix the 410/434 labels once in the shared strip labels (phys-y12-m8-v10/s1.tsx:157 and the HandoffBoard10 copy); move the hand tag to x about 1480.
- Frame 7, `rydberg-blue-trap` (sheet-05951). The working line "1/4 - 1/16 = 3/16 ..." starts immediately after the "n = 2" level label and reads as "n = 21/4 ...". Severity: fix (can be misread as n = 21). Fix: start the working column about 40 px further right, or move the level labels to the left end of the ladder.
- Physics checks passed: level values -13.60 to -0.38 eV, 1.89 eV = 3.03 x 10⁻¹⁹ J, 486 nm, n = 10 → 379.8 nm, 5 → 2 gives 434 nm and 2.86 eV, arrow colours match lines.

## phys-y12-m8-v12 (matter waves): clean

Checked ball λ = 6.6 x 10⁻³³ m, electron λ = 3.31 x 10⁻¹⁰ m at 2.2 x 10⁶ m/s against 2πr₁ = 3.32 x 10⁻¹⁰ m, Davisson-Germer 54 V → 8.65 x 10⁻¹⁸ J, 4.36 x 10⁶ m/s, 1.67 predicted against 1.65 x 10⁻¹⁰ m measured, attempt 1 values. Frame 9 chip "pattern nee..." is mid-typing. No defects seen.

## phys-y12-m8-v13 (quantum atom): clean

1s cusp at the nucleus, 2s node, three 2p lobes along x, y, z, and the orbit-versus-orbital table read correctly. No defects seen.

## phys-y12-m8-v14 (radioactive decay): clean

Checked magnetic deflection with B into the page (alpha up and less curved, beta-minus down and more curved), N-Z chart regions (too many n above the band, too many p below, Z > 82 top right), U-238 and Ra-226 alpha equations, Ni-60 gamma levels 2.51 and 1.33 MeV. No defects seen.

## phys-y12-m8-v15 (half-life): minor

- Frame 7, `background-data` (sheet-05694). The caption "counts per second, no source" is drawn across the counter plate's face, over the knobs, just under the display. Severity: fix (text on a plate; confidence high). Fix: place it under the plate (s2.tsx:93, `y={disp[3] + 40}` to about `disp[3] + 130`, or anchor it below the plate's bottom edge).
- Frame 10, `crowd-not-individual` (sheet-08322). "2000 nuclei: three runs, close to the curve" runs into the "run 2" result card. Severity: fix (text into a box). Fix: start the label at about gx(CR, 1.4) or wrap it to two lines (s2.tsx:209).
- Polish: frame 14 `handoff` uses a coded line-drawing balance ("mass comparison (diagram)"); acceptable as a diagram, but a painted balance plate would match house style if one exists.
- Physics checks passed: 640 Bq to 80 Bq after three 8-day half-lives, λ = 0.0866 day⁻¹, λt = 0.866, P-32 λ = 0.0485 day⁻¹, fraction bars 1, ½, ¼, ⅛, 1/16.

## phys-y12-m8-v16 (binding energy): clean (one polish)

- Recurring: the "mass comparison (diagram)" beam balance (frames 1, 3, 4, 10, 13) is a coded line drawing of a real object. Tilt directions are right in every frame (the separated nucleons always hang lower). Severity: polish only; a painted balance plate would match the house rule on objects, but the drawing reads clearly and is labelled as a diagram.
- Physics checks passed: C-12 Δm = 0.098937 u, 92.2 MeV, 7.68 MeV per nucleon; atomic-mass trap 89.1 MeV crossed; 378 and 780 proton pairs; Pb-208 N/Z = 1.54; Li-7 Δm = 0.042131 u, 39.2 MeV, 5.61 MeV per nucleon.

## phys-y12-m8-v17 (Q-values): clean (one polish)

- Frame 10, `q-fixed`/`binding-route` region (sheet-08574): two coded balances with empty pans, labelled "after heavier" and "before heavier". Tilts are correct (Rutherford Q < 0, after side lower; Chadwick Q > 0, before side lower). Severity: polish (empty coded object; the nuclei clusters used in frame 6 could sit in the pans).
- Physics checks passed: 18.005677 u against 18.006957 u, Q = -1.19 MeV; K_out = 7.7 - 1.19 = 6.51 MeV; binding route 132.956 against 131.763 MeV; Al-27 attempt Q = -2.64 MeV, X = neutron.

## phys-y12-m8-v18 (fission): minor

- Frame 3, `energy-source` (sheet-02453). The "¹⁴¹Ba 8.33 (≈ 8.3)" label runs into "²³⁵U 7.59 (≈ 7.6)" so the U label loses its mass number ("8.3)⁵U 7.59"). Severity: fix (text on text, confidence high). Fix: put the Ba label above the curve (s1.tsx:133, `dy={86}` to about `dy={-40}`, with `dx` about 0) or move the U label right of its dot (s1.tsx:132, `dx={-40}` to about `dx={20}`, anchor start, if it fits inside the frame) .
- Physics checks passed: reactants 236.052595 u, products 235.866571 u, Δm = 0.186024 u; 200 MeV ÷ 9.2 eV ≈ 2.2 x 10⁷; fast 2 MeV against thermal 0.03 eV neutrons; k = 1 steady bars; rods in lower k.

## phys-y12-m8-v19 (fusion): clean

Checked Coulomb force 25.6 N at 3.0 fm, barrier 0.48 MeV, 1.5 x 10⁸ K typical 19.4 keV (4.0%, matching the on-graph label), 28.30 - (2.22 + 8.48) = 17.6 MeV, neutron 14.0 MeV and ⁴He 3.5 MeV with opposite momenta, Sun's core 1.5 x 10⁷ K, D-D reactants 4.028204 u. No defects seen.

## phys-y12-m8-v20 (quarks): minor

- Frame 8, `positron-track` (sheet-07155). "B into page" (s2.tsx:174) and "schematic" are printed on top of the field crosses, and the bottom row of crosses is cut by the panel border. Severity: polish (legible but cluttered; a track has not been drawn yet in this still). Fix: place the B label above the panel (y = CHB.y - 14) and the "schematic" note below it, and stop the cross grid one row earlier.
- Physics checks passed: λ = hc/E 1.24 x 10⁻¹⁵ m at 1 GeV and 6.20 x 10⁻¹⁷ m at 20 GeV, proton/λ = 27.4; baryon and meson quark content; uuu charge +2; beta spectrum continuous with the two-body single value crossed.

## phys-y12-m8-v21 (Standard Model): needs fix

- Frame 10, `higgs` (sheet-09085). The gold Higgs-coupling lines are drawn on top of the particle board, so the lines to u, c, t, d, s, b and the leptons pass straight through the photon and gluon cells (and across the "photon", "gluon", "Z boson", "W boson" text), right beside the caption "γ and g: massless, no gold line". A student sees gold lines crossing γ and g. Severity: fix (contradicts the narrated point at a glance; confidence high, s2.tsx:214 to 215 render the lines after `SMBoard`). Suggested fix: render the line group before `SMBoard` so cells mask the lines, or end each line at the near edge of its cell and route the quark/lepton lines below the force-carrier column.
- Same frame. The CMS detector plate (s2.tsx:216, `y: 440`) covers the "Higgs" caption under the H circle; "ν mass: origin unknown" (s2.tsx:223) touches the bottom of the neutrino cells. Severity: polish. Fix: move the plate down about 40 px; move the ν note down about 16 px.
- Physics checks passed: quark masses and charges, antiquark charges, π⁺ = u d̄ (+1), π⁻ = d ū (-1), W and Z 86 and 97 proton masses, d → u + W⁻ → u + e⁻ + ν̄, K⁻ = s ū (-1), attempt 2 force carriers.

## phys-y12-m8-v22 (accelerators): clean

- Frame 3, `linac` (sheet-02470): the gap arrows point backwards in this still, but source (s1.tsx:163, `forward={() => inGap || f < fs}`) flips them forward whenever the proton is in a gap, which is the correct shielding story; not a defect. The "energy" label touches the "gaps crossed" readout (s1.tsx:171 against s1.tsx:172); polish.
- Physics checks passed: plate polarity and field direction, centripetal force on the ring, LHC 6.8 + 6.8 TeV, muon through all layers and neutrino undetected, 125 GeV two-photon bump, attempt B = p/(qr) about 8.1 T.

---

## Ranked top fixes across all 33 lessons

1. phys-y12-m8-v21 frame 10 `higgs`: gold Higgs lines cross the photon and gluon cells beside the caption "γ and g: massless, no gold line". Draw lines under the board or end them at cell edges (s2.tsx:214 to 215). Fix, teaches the opposite of the narration at a glance.
2. phys-y12-m8-v01 frame 11 `timeline-memory-aid`: state card shows "now: pairs" (e⁻/e⁺ pairs) while the dial reads 380 000 years and 3000 K. Drive `state` from the dial time (s2.tsx:276). Also T readout overflows its card and the annihilate label sits on "1 s" (s2.tsx:302, 285, 292).
3. phys-y12-m7-v09 frame 4 `hotter-shorter-higher`: 10 000 K curve drawn as a flat plateau above the plot box, peak dot off the curve, trend path in the same blue and missing the 5800 K peak. Clip at the box with an "off scale" mark; recolour and reroute the trend path (s1.tsx:162 to 164).
4. phys-y12-m8-v04 frame 1 `hook`: class-M stars and luminosity bars sit on carried-over HR axes at wrong temperatures; labels on ticks. Hide the old board's axes until "put every star on one graph" (s1.tsx:31 to 32).
5. phys-y12-m7-v06 frame 9 `worked-example`: part (b) keeps λ = 632.8 nm as a given and Δx = 6.1 mm on the bands while finding λ from Δx = 3.8 mm; givens box overlaps the first working row; crossed chip covers the Δx label (s2.tsx:131 to 148).
6. phys-y12-m8-v11 frame 7 `rydberg-blue-trap`: working line reads "n = 21/4 - 1/16 ..." (level label runs into the equation). Shift the working column right.
7. phys-y12-m8-v11 frame 1 and phys-y12-m8-v10 frame 4: "410434" merged line labels (phys-y12-m8-v10/s1.tsx:157 and HandoffBoard10), plus the tube plate covering "nm (measured)" in m8-v11 (s1.tsx:40).
8. phys-y12-m8-v18 frame 3 `energy-source`: Ba-141 label overwrites the U-235 label (s1.tsx:132 to 133).
9. phys-y12-m8-v02 frames 3 and 9: chip hides the "10 000" axis tick (s1.tsx:124); "predicted (last time)" runs into "observed, least processed gas" (s2.tsx:139).
10. phys-y12-m8-v15 frames 7 and 10: caption printed across the counter plate (s2.tsx:93); "2000 nuclei ..." label runs into the run 2 card (s2.tsx:209).
11. phys-y12-m7-v11 frame 3: "cathode" label collides with the heading (s1.tsx:181); frame 4 violet label on "f, dim" (s1.tsx:231).

Polish only (not ranked): m7-v07 "centre?" on band strip; m7-v08 labels on disc rim and sensor plate; m7-v13 muon-clock label on box edge; m7-v14 live `l = 60 m` at start of docking slider; m8-v06 binding-curve labels under the axis title; m8-v08 crossed chip on panel edge; m8-v16 and m8-v17 coded balance drawings; m8-v20 B label on field crosses; m8-v21 CMS plate over "Higgs"; m8-v22 "energy" label on readout.

## Counts

- Lessons reviewed: 33 (m7-v06 to v16: 11; m8-v01 to v22: 22).
- Verdicts: needs fix 5 (m7-v06, m7-v09, m8-v01, m8-v04, m8-v21); minor 11 (m7-v07, m7-v08, m7-v11, m7-v14, m8-v02, m8-v06, m8-v10, m8-v11, m8-v15, m8-v18, m8-v20); clean 17 (m7-v10, m7-v12, m7-v13, m7-v15, m7-v16, m8-v03, m8-v05, m8-v07, m8-v08, m8-v09, m8-v12, m8-v13, m8-v14, m8-v16, m8-v17, m8-v19, m8-v22; m7-v13, m8-v08, m8-v16, m8-v17 and m8-v22 carry one polish note each).
- Findings by severity: blocker 0; fix 16; polish 16.
