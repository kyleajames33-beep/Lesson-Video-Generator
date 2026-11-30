# Narration physics and teaching check: Physics Y12 Modules 7 and 8 (P7, P8)

Checker: independent narration review, 30 November 2026. Scope: p-y12-m7-v01 to v16 and p-y12-m8-v01 to v22 (38 lessons).
Narration source: docs/production/claude-pm/lessons/p-y12-m{7,8}-vNN/lesson.json (scenes[].voiceover.text).
Screen source: src/explainer/lessons/phys-y12-m{7,8}-vNN/ (string literals and JSX text). Numbers recomputed with `python -I` (HSC data sheet constants: c = 3.00e8, h = 6.626e-34, e = 1.602e-19, me = 9.109e-31, mp = 1.673e-27, mn = 1.675e-27, u = 931.5 MeV/c^2, b = 2.898e-3 m K, R = 1.097e7 m^-1).
Brief 286 rewordings (work/trap-scan/physics-p6-p8-2026-11-30.md section 2) are already in the docs lesson.json files and are not repeated here.

Cue method: every `cue(id, '...')` call in the source (3,075 calls) was checked by script against the docs (to-be-voiced) narration with the `cueFrame` word-run rule (case and punctuation ignored, occurrence kept). 3,073 resolve. The 2 that fail are both in m7-v16 (below).

Severity: error = wrong physics or a wrong number/answer; risk = likely to misteach or mis-speak; note = minor.

## m7-v01 (Maxwell, EM waves, c = 1/sqrt(mu0 eps0))
Recomputed: 1/sqrt(4 pi e-7 x 8.854e-12) = 2.998e8 m/s; Hertz illustration 5e7 Hz x 6 m = 3e8 m/s; feedback-2 lambda = 3.00e8 / 98.5e6 = 3.05 m; 3 m room in 10 ns. Physics (displacement-current idea via the charging capacitor, transverse in-phase E and B, only accelerating charges radiate, same c for all frequencies) correct. Screen agrees. Cues present.
No findings.

## m7-v02 (measuring c: Romer, Fizeau, Foucault, time of flight, defined c)
Recomputed: Romer 3.0e11 m / 1000 s = 3.0e8, 22 min gives 2.27e8; Fizeau t = 1/(2 x 720 x 12.6) = 5.51e-5 s; time of flight 30 m / 101 ns = 2.97e8; lunar ranging 3e8 x 2.56 / 2 = 3.84e8 m; GPS 1 microsecond gives 300 m; feedback-1 t = 5.0e-5 s, c = 3.0e8; feedback-2 3.76e8 m (3.765e8 with 3.00e8, 3.762e8 with 2.998e8). Io period 42.5 h correct; 1676 to 1849 is 173 years. Screen agrees except the item below. Cues present.

- **m7-v02 / fizeau**, risk (confidence high). Current: "travels to a mirror eight point six kilometres away". Problem: the spoken result, "three point one three times ten to the eight", needs d = 8633 m (the screen shows `d = 8633 m`, s1.tsx lines 188, 202, 206; common.ts line 46). With the spoken 8.6 km, 17 200 m / 5.51e-5 s = 3.12e8, so a student who recomputes from the narration gets a different third figure. Replacement: "travels to a mirror eight point six three kilometres away". Cues checked: Light passes through a gap; returns through the same gap; a tooth blocks it; half of one tooth spacing; turns per second; five point five one times ten to the minus five seconds; three point one three times ten to the eight (none contains the edited words). No source edit.

## m7-v03 (continuous, emission and absorption spectra)
Checked: hydrogen Balmer lines 656, 486, 434, 410 nm; sodium doublet 589.0 and 589.6 nm; helium lines 447, 502, 588 (587.6), 668, 707 nm and the neon 588 nm decoy; helium 1868 to 1895 is 27 years; Kirchhoff's rules; absorption re-emitted in all directions; reflected sunlight carries the solar absorption lines. Screen agrees. Cues present.
No findings.

## m7-v04 (stellar spectra: temperature, Doppler, rotation, pressure broadening)
Recomputed: Ca II 0.9/393.3 x 3e8 = 6.9e5 m/s away; 100 km/s rotation at 656 nm gives 0.22 nm each way; feedback-1 0.7/656.3 x 3e8 = 3.2e5 m/s towards. Doppler derivation (delta lambda = vT, T = lambda/c, v << c, radial only), hydrogen lines strongest near 10 000 K, OBAFGKM order, rotation versus pressure broadening shapes, dwarf versus giant reasoning all correct. Screen agrees (the "+0.9 nm, moving towards us" text is the struck misconception chip). Cues present.
No findings.

## m7-v05 (diffraction, Huygens, Newton versus Huygens)
Checked: doorway 1 m / 500 nm = 2e6 wavelengths; slit about 0.1 mm; narrower slit and longer wavelength widen the pattern; Foucault 1850 water result; Poisson spot (Arago); reflection cannot decide between the models. Screen agrees. Cues present.
No findings.

## m7-v06 (Young's double slit)
Recomputed: worked example 632.8e-9 x 2.4 / 0.25e-3 = 6.07 mm; first band angle 0.145 degrees; reverse 3.8 mm gives 396 nm; feedback-1 3.19 mm, halved 1.60 mm; feedback-2 second dark band 1.5 lambda = 900 nm. Path difference d sin theta, small-angle x = m lambda L / d, coherence (Young's single slit), destructive interference with light arriving all correct. Screen agrees. Cues present.
No findings.

## m7-v07 (diffraction grating)
Recomputed: d = 1/4.00e5 = 2.5e-6 m; theta = atan(0.268) = 15.0 degrees; lambda = 647 nm; second order sin 0.518, 31.2 degrees; d/lambda = 3.86 so m max 3, x3 = 1.23 m (off a 1 m screen); feedback-1 d = 3.33e-6 m, sin 0.319, 18.6 degrees, d/lambda 6.27, highest order 6; feedback-2 theta 19.3 degrees, lambda 661 nm. Pairing argument for sharp lines, overlap of orders 2 and 3, both-sides angle method correct. Screen agrees. Cues present.
No findings.

## m7-v08 (polarisation, Malus's law)
Recomputed: analyser 0, 45, 60, 90 degrees give 1, 0.5, 0.25, 0; chain 80 to 40 to 30 to 22.5 W m^-2, middle removed 10 W m^-2; feedback-1 60 cos^2 35 = 40.3 W m^-2, slip 80.5. Half for unpolarised light, cos for field and cos^2 for intensity, transverse-only polarisation, aether caveat all correct. The hook answer "Half" correctly refers to the light reaching the second filter. Screen agrees. Cues present.
No findings.

## m7-v09 (black body radiation, Wien, UV catastrophe, Planck)
Recomputed: Wien peaks 5800 K 500 nm, 3500 K 828 nm, 10 000 K 290 nm, 1000 K 2.9 micrometres; worked star 2.898e-3 / 2.90e-7 = 9990 K (about 1.0e4 K); feedback-1 6900 K, hotter than the Sun. Mode count (halving lambda gives about 8 times as many standing-wave patterns), equipartition, Planck's 1900 quantised oscillators versus Einstein's 1905 light quanta, Wien's 1893 classical derivation all correct. Screen agrees. Cues present.
No findings.

## m7-v10 (photoelectric effect: threshold, photons)
Recomputed: red 700 nm 2.84e-19 J = 1.77 eV; ultraviolet 250 nm (shown on screen) 7.95e-19 J = 4.96 eV, 0.66 eV spare ("about zero point seven"); wave-model delay 6.89e-19 J / 1e-20 W = 69 s ("over a minute"), ratio to 1 ns about 7e10 ("tens of billions"); feedback-1 600 nm 2.07 eV, 400 nm 3.10 eV, violet ejects. One photon to one electron, threshold h f0 = phi, intensity sets photon rate all correct. Screen agrees. Cues present.
No findings.

## m7-v11 (K max = hf - phi, stopping voltage, Millikan graphs)
Recomputed: gradient 1.65 / 4.0e14 = 4.13e-15 V s; h = 6.6e-34 J s; vertical intercept -2.275 V, f0 = 5.5e14 Hz, phi = 2.28 eV, 3.64e-19 J (from the unrounded 2.275, as the screen shows); feedback-1 h = 6.7e-34 J s, phi = 4.7e-19 J = 2.9 eV. Ten data numbers (5 frequencies, 5 voltages) correct. I-V graph behaviour, parallel lines for different metals, doubled intensity doubles the saturation current only, all correct. Screen agrees. Cues present.
No findings.

## m7-v12 (frames, aether, Michelson-Morley, postulates)
Checked: Galilean addition 20 + 10 = 30 km/s; inertial versus non-inertial examples (roundabout car and slowing lift non-inertial); Michelson-Morley 1887, expected about 0.4 fringe, sensitivity about 0.01 fringe, July runs; null-result limits (contraction rescue is ad hoc); the 1964 CERN pion gamma-ray test (to about 1 part in 10^4). Logic of "same laws, same light" sound. Screen agrees. Cues present.
No findings.

## m7-v13 (time dilation, proper time)
Recomputed: gamma 1.25, 1.67, 10.0 (0.995c), 3.20 (0.95c); jet at 900 km/h gamma - 1 = 3.5e-13 ("about three times ten to the minus thirteen", acceptable to 1 s.f.); muons 0.995c x 2.2 microseconds = 657 m; 22 microseconds, 6.6 km, 15 km is 2.3 lifetimes, survival e^-2.28 = 0.10 ("one in ten"); star trip 15 years Earth, 9 years ship; feedback-1 83 ns, 24 m; feedback-2 10 years and 8.0 years. Hafele-Keating -59 ns east, +273 ns west; CERN storage ring gamma about 29. Light-clock derivation and proper-time definition correct. Screen agrees. Cues present.
No findings.

## m7-v14 (length contraction, proper length)
Recomputed: 12 ly / 1.67 = 7.2 ly; 100 m at 0.8c gives 60 m; docking gamma 1.25, v = 0.60c; muon frame 15 km / 10.0 = 1.50 km, 5.0 microseconds, 2.3 lifetimes (Earth frame 50 microseconds over 22 microseconds, also 2.3); feedback-1 gamma 2.29, 65 m, width 20 m; feedback-2 633 m, 2.1 microseconds. Beacon derivation, simultaneity point, reciprocity, ring argument for perpendicular lengths all correct. Screen agrees. Cues present.

- **m7-v14 / derivation**, note (confidence medium). Current: "The station's length for the ship is v times t zero." Problem: by ear, "the station's length" sounds like the length of the station, but the sentence means the ship's length as measured in the station's frame (screen: "station frame: l = vt0"). A listener can lose the thread of the derivation at its key step. Replacement (keeps the cue phrase whole): "The station's length for the ship, the ship's length as the station measures it, is v times t zero." Cues checked: the nose passes the beacon; then the tail passes; both at the same place; The station's length for the ship; In the ship's frame; the ship's own length; gamma (occurrence 3, unchanged because the added words come before none of the gamma occurrences and contain no "gamma"); dilation. Note: the added words contain "the ship's length", which does not match the cue "the ship's own length". No source edit.

## m7-v15 (relativistic momentum, the speed limit)
Recomputed: probe a = 10 m/s^2, c reached classically in 0.95 years; two years gives p = 2.10 m0c, v = 0.90c; p = m0c, 2, 3, 10 m0c give 0.71c, 0.89c, 0.95c, 0.995c; proton gamma(0.758) = 1.53, p = 5.83e-19, classical 3.80e-19 (35 per cent too small); electron gamma 7.09 and 22.4, speed up 0.91 per cent, momentum ratio 3.18; LHC 6.5 TeV gamma 6.9e3, about 3 m/s short of c, r = 2.8 km versus 0.40 m classically; feedback-1 8.3e-22 and 2.6e-22. Invariant-mass framing correct. Screen agrees. Cues present.
No findings.

## m7-v16 (E = mc^2: fusion, annihilation, combustion)
Recomputed: Sun 3.8e26 / 9e16 = 4.2e9 kg/s; 1 kg rest energy 9e16 J runs 1 GW for 2.85 years; hydrogen fused 4.2e9 / 0.007 = 6.0e11 kg/s; annihilation 1.64e-13 J, 8.2e-14 J = 0.511 MeV per photon; petrol 44e6 / 9e16 = 4.9e-10 kg out of 4.5 kg (1 part in 1e10); feedback-1 1.7e10 kg/s and 2.4e12 kg/s; feedback-2 6.1e-10 kg. Physics (system boundary accounting, photon pair momentum, chemistry versus nuclear scale) correct. Screen numbers agree.

- **m7-v16 / fusion**, error (confidence high; a build or render failure, not a physics error). Current narration (docs lesson.json): "Through several steps, four hydrogen nuclei become one helium nucleus. The helium has about zero point seven per cent less mass than the four hydrogens, ..." The source still calls `cue(id, 'the top number is the mass number')` and `cue(id, 'the atomic number')` (src/explainer/lessons/phys-y12-m7-v16/s1.tsx line 177), which belonged to a sentence that is in work/physics-prebuild but no longer in the docs text: "In these symbols, the top number is the mass number, the protons plus neutrons, and the bottom number is the atomic number, the protons." With the measured import, `cueFrame` throws and the scene will not render. The on-screen tags at lines 206 and 207 ("mass number A: protons + neutrons (2 + 2)", "atomic number Z: protons") also lose their spoken explanation. Two fixes, choose one before voicing:
  - (a) Restore the sentence in the narration, after "one helium nucleus.": "In these symbols, the top number is the mass number, the protons plus neutrons, and the bottom number is the atomic number, the protons." No source edit. All seven fusion cues then resolve.
  - (b) Keep the shorter narration and edit s1.tsx line 177: replace `mn = cue(id, 'the top number is the mass number'), an = cue(id, 'the atomic number')` with `mn = hb + 40, an = hb + 55` (or delete the two HandTags at lines 206 and 207). The remaining cues (Fusion in the Sun's core; four hydrogen nuclei become one helium nucleus; about zero point seven per cent less mass; light, and as tiny particles called neutrinos; every second) are present.
  Option (a) matches the screen as built; nuclide notation is used again throughout Module 8.

## m8-v01 (cooling early Universe, pair threshold, nucleosynthesis, recombination)
Recomputed: electron rest energy 8.2e-14 J, lambda 2.42e-12 m, T 1.2e9 K; proton/electron 1837, T about 2e12 K; 1 neutron to 7 protons gives 4/16 = 25 per cent helium by mass; 2.224 MeV / 13.6 eV = 1.6e5; 3000 K peak 0.97 micrometres; feedback-1 1.69e-11 J, 1.18e-14 m (from the rounded energy, as the screen shows), 2.5e11 K. Threshold logic, baryon excess (about 1 per 1e9), neutron half-life about 10 min, deuterium bottleneck near 1e9 K at about 3 min, recombination at 380 000 years and 3000 K all correct. Screen agrees. Cues present.
No findings.

## m8-v02 (evidence: Hubble's law, CMB, helium, supernova time dilation)
Recomputed: worked z = 0.0884, v = 2.65e4 km/s, d = 379 Mpc; 1/H0 = 14.0 billion years; CMB 2.725 K peak 1.06 mm, 3000 K peak 0.97 micrometres, stretch about 1100; feedback-1 z = 0.0803, v = 2.4e4 km/s, d = 344 Mpc; Andromeda H0 d = 54 km/s versus about 300 km/s approach. Penzias and Wilson 1965, Hubble 1929 with Cepheids, primordial helium 24 to 25 per cent, z = 1 supernova light curves twice as slow all correct. Screen agrees. Cues present.
No findings.

## m8-v03 (classifying stars by spectra)
Recomputed: H-alpha photon 3.03e-19 J = 1.89 eV; Sun 2.898e-3 / 5e-7 = 5800 K; worked 414 nm gives 7000 K (F); feedback-1 725 nm gives 4000 K (K). Level-2 population argument for the hydrogen maximum near 10 000 K, He II in O stars, Ca II in cool stars, TiO below about 3500 K, OBAFGKM with 0 to 9 subclasses (Sun G2), Payne 1925 all correct. Screen agrees. Cues present.
No findings.

## m8-v04 (HR diagram)
Recomputed: 100 L at 4000 K versus 0.1 L on the main sequence gives 1000 times the area, radius ratio 32; million-times luminosity gives 1000 times the radius; feedback-1 area ratio 900, radius ratio 30. Luminosity versus apparent brightness, Rigel about 860 ly, temperature increasing to the left, main sequence about 90 per cent, Betelgeuse past Mars's orbit, Sirius B smaller than Earth, equal-radius lines running down from top left all correct. Screen agrees. Cues present.
No findings.

## m8-v05 (main-sequence fusion: binding energy, pp chain, CNO cycle)
Recomputed: 4 x 1.007825 - 4.002603 = 0.028697 u = 26.7 MeV (0.71 per cent); He-4 binding 28.3 MeV, 7.07 MeV per nucleon; feedback-1 6.032058 - 6.018253 = 0.013805 u = 12.9 MeV. pp-chain steps and charge balance, atomic masses including annihilation energy, CNO catalyst route ending N-15 + p to C-12 + He-4, CNO above about 1.7e7 K and 1.3 solar masses, Sun 99 per cent pp, Borexino 2020 all correct. Screen agrees. Cues present.
No findings.

## m8-v06 (post-main-sequence nucleosynthesis, iron limit, neutron capture)
Recomputed: triple alpha 3 x 4.002603 - 12 = 0.007809 u = 7.27 MeV. Ignition temperatures (He 1e8, C 6e8, O 1.5e9, Si 3e9 K), 8 solar-mass boundary, 15 solar-mass stage times (H 11 Myr, Si 18 days), iron at the binding peak, Fe-58 to Fe-59 to Co-59 capture chain, s and r processes, GW170817 (2017) kilonova all correct. Screen agrees. Cues present.
No findings.

## m8-v07 (cathode rays, Thomson e/m, Millikan)
Recomputed: v = E/B = 2.5e7 m/s; q/m = 2yv^2/(EL^2) = 1.76e11 C/kg; m_p/m_e = 1837; drop E = 6.0e4 V/m, q = 3.20e-19 C = 2e; electron mass 1.602e-19 / 1.76e11 = 9.10e-31 kg; feedback-1 E = 1.0e5 V/m, q = 4.80e-19 C, 3 electrons, V-as-field slip 100 times too big. History (Hertz 1883 null, Thomson 1897 better vacuum, Millikan from 1909) and the ratio-only argument correct. Screen agrees. Cues present.
No findings.

## m8-v08 (Geiger-Marsden scattering, nuclear model)
Recomputed: alpha 7297 electron masses, about 1.9e7 m/s at 7.7 MeV; closest approach about 3e-14 m; 1e-10 / 3e-14 = 3.3e3, squared 1.1e7 ("ten million"); 1 in 20 000 near 90 degrees in thin gold (Rutherford 1911); pea in a cricket oval matches the 2e4 size ratio; gold Z 79, A 197. Logic that the common result does not decide and the rare large angles do is correct. Screen agrees. Cues present.
No findings.

## m8-v09 (Chadwick and the neutron)
Recomputed: proton at 3.3e7 m/s has 5.69 MeV; photon needed for a head-on 5.7 MeV recoil 54.6 MeV ("about fifty five"); reaction energy available about 16 MeV; v_p / v_N = 7.02; (14 - 7.02)/(7.02 - 1) = 1.16 proton masses; data-sheet m_n / m_p = 1.0012. Recoil formula, the two-target cancellation argument, Bothe-Becker 1930, Curie-Joliot 1932, He-4 + Be-9 to C-12 + n all correct. Screen agrees. Cues present.
No findings.

## m8-v10 (failure of Rutherford's model, Bohr's postulates and limits)
Checked: classical collapse time about 1e-11 s; Balmer lines 656, 486, 434, 410 nm; ground state -13.6 eV; hf = Ei - Ef; L = nh/2pi; limits (one-electron only, intensities, fine structure and Zeeman splitting, hybrid assumptions). All correct. Screen agrees. Cues present.
No findings.

## m8-v11 (Balmer series from energy gaps, Rydberg)
Recomputed: levels -3.40, -1.51, -0.85 eV; 3 to 2 gap 1.89 eV = 3.03e-19 J, lambda 656 nm; 13.6 eV / hc = 1.096e7 m^-1; Rydberg lines 656, 486, 434, 410, 397 nm; series limit 365 nm; visible photon band 1.7 to 3.3 eV, Lyman at least 10.2 eV, Paschen at most 1.51 eV; feedback-1 2.30e6 m^-1, 434 nm, 4.58e-19 J, 2.86 eV; feedback-2 103 nm. Balmer 1885 and Bohr 1913 correct. Screen agrees. Cues present.
No findings.

## m8-v12 (de Broglie, Davisson-Germer, electron diffraction)
Recomputed: steel ball 6.6e-33 m; electron at 2.2e6 m/s 3.31e-10 m; 54 eV = 8.65e-18 J, v = 4.36e6 m/s, lambda 1.67e-10 m versus 2.15e-10 sin 50 = 1.65e-10 m (about 1 per cent); hydrogen ground orbit circumference 3.32e-10 m; feedback-1 1.60e-17 J, 5.93e6 m/s, 1.23e-10 m (the joules slip gives 1.5e16 m/s, faster than light). p = h/lambda for photons, the non-relativistic limit, G. P. Thomson 1927, single-spot arrival, and m v r = nh/2pi from 2 pi r = n lambda all correct. Screen agrees. Cues present.
No findings.

## m8-v13 (Schrodinger, orbitals, probability)
Checked: Schrodinger 1926, standing-wave analogy, -13.6/n^2 eV recovered, Born's rule (amplitude squared as probability per unit volume, twice the amplitude gives four times the probability), 1s and 2s spheres and three 2p orbitals, exact solution only for one electron, intensities explained. All correct. Screen agrees. Cues present.

- **m8-v13 / memory-aid**, risk (confidence medium; speakability). Current: "The extra a l is for all the places it might be." Problem: the two letters are written as the separate words "a l". A voice is likely to read the first as the article ("uh") and the second as "el", so the listener hears "the extra uh el". The screen shows "orbit" with "al" highlighted (s2.tsx line 148). Replacement: "The extra letters at the end, A and L, are for all the places it might be." Cues checked: where the electron goes; where it's likely to be; all the places it might be (the new text adds nothing that matches them earlier). No source edit. Listen to this line in the pilot whichever wording is kept.

## m8-v14 (alpha, beta, gamma decay)
Checked: U-238 to Th-234 (238 = 234 + 4, 92 = 90 + 2); C-14 to N-14; Pauli 1930, antineutrino detected 1956; F-18 to O-18 by beta plus; Co-60 to excited Ni-60 with two gammas (1.17, 1.33 MeV); ionisation and penetration ranges; magnetic deflection directions; feedback-1 Ra-226 to Rn-222 and Sr-90 to Y-90 plus antineutrino; feedback-2 data on screen (612, 610, 98, 31 counts per minute, background corrected) supports beta plus gamma, no alpha. Screen agrees. Cues present.
No findings.

## m8-v15 (half-life, decay constant, activity)
Recomputed: I-131 640 Bq to 80 Bq in 24 days; lambda = ln 2 / 8 = 0.0866 per day, 10 days gives 269 Bq; feedback-1 lambda = 0.0485 per day, lambda t = 1.455, N = 1.87e10; 1/sqrt(1e12) = 1e-6 ("one part in a million"); U-238 4.5 billion years. Memoryless decay, A = lambda N, background subtraction, feedback-2 (50 per cent regardless of age) correct. Screen agrees. Cues present.
No findings.

## m8-v16 (mass defect, binding energy, the curve)
Recomputed: C-12 6(1.007276) + 6(1.008665) = 12.095646 u, defect 0.098937 u, 92.2 MeV, 7.68 MeV per nucleon; atomic-mass trap 89.1 MeV, corrected with hydrogen atom masses 92.2 MeV; U-235 total about 1780 MeV; curve values 7.1, 7.7, 8.8, 7.6; feedback-1 Li-7 7.056488 u, defect 0.042131 u, 39.2 MeV, 5.61 MeV per nucleon. Surface and Coulomb explanations of the curve shape, no stable nuclei beyond lead, mass defect as mass of released energy all correct. Screen agrees. Cues present.
No findings.

## m8-v17 (artificial transmutation, Q value)
Recomputed: Rutherford reaction 18.005677 - 18.006957 = -0.001280 u, Q = -1.19 MeV; 7.7 MeV alphas leave about 6.5 MeV; binding-energy route 133.0 - 131.8 = 1.19 MeV; Po-210 Q = 5.41 MeV; Be-9(alpha, n)C-12 13.014786 - 13.008665 = 0.006121 u, Q = +5.70 MeV; feedback-1 Al-27(alpha, n)P-30 -0.002837 u, -2.64 MeV; fission handoff 0.186 u, 173 MeV. Electron cancellation argument with atomic masses, threshold above |Q| because of momentum, Q independent of projectile energy all correct. Screen agrees. Cues present.
No findings.

## m8-v18 (fission, chain reactions, reactors)
Recomputed: U-235 + n to Ba-141 + Kr-92 + 3n, 236.0526 - 235.8666 = 0.1860 u, 173 MeV; about 200 MeV in total versus about 9 eV for methane (2.2e7, "twenty million"); 2^10 = 1024; about 18 collisions with hydrogen to thermalise; feedback-1 two neutrons, 0.1983 u, 185 MeV. Binding per nucleon 7.6 to about 8.3 and 8.5, k regimes, critical mass, moderator versus control rods, OPAL (20 MW, about 13 m pool, five hafnium rods, isotopes not electricity) correct. Screen agrees. Cues present.
No findings.

## m8-v19 (fusion despite repulsion)
Recomputed: Coulomb force at 3 fm 25.6 N (weight of 2.6 kg); (1e-10 / 3e-15)^2 = 1.1e9; barrier about 0.48 MeV; 1.5 kT at 1.5e8 K = 0.019 MeV, about 4 per cent of the barrier; D-T 5.030151 - 5.011268 = 0.018883 u, 17.6 MeV; neutron share 4/5, 14 MeV; 3.5 MeV per nucleon versus about 0.85 for fission (about 4 times); reactor 150 MK is 10 times the Sun's 15 MK; feedback-1 D-D 4.028204 - 4.024694 = 0.00351 u, 3.27 MeV. Tunnelling, neutron contrast, binding-energy route (2.2 + 8.5 to 28.3 MeV), tokamak and ITER correct. Screen agrees. Cues present.
No findings.

## m8-v20 (evidence for quarks; discovery of other particles)
Recomputed: 20 GeV electron wavelength 6.2e-17 m, about 27 times smaller than a 1.7 fm proton ("about thirty"); uud = +1, udd = 0, uuu = +2 (Delta++). SLAC deep inelastic scattering (3 km linac, late 1960s), Gell-Mann and Zweig 1964, Anderson's positron 1932 with the lead plate direction argument, muon 1936 (about 200 electron masses), pion 1947, neutrino 1930 and 1956, hadron and lepton classification, decay alone not proving composition all correct. Screen agrees. Cues present.
No findings.

## m8-v21 (Standard Model)
Checked: 17 kinds (6 quarks, 6 leptons, 4 carriers, 1 Higgs); quark charges by generation; top quark about a gold atom's mass (173 GeV versus 183 GeV); tau about 1.9 proton masses; antiparticles reverse all charge-like numbers (antineutron baryon number -1); pi+ = u anti-d (+1), pi- = d anti-u (-1), antiproton (-1); W and Z 86 and 97 proton masses ("eighty-five to a hundred"); gluon confinement; d to u + W- to e- + antineutrino; weak step in the pp chain; Higgs 2012 at 125 GeV and the proton mass mostly from QCD energy; incompleteness (gravity, dark matter, neutrino mass); feedback-1 K- charge -1, meson, antiparticle anti-s u (K+). All correct. Screen agrees. Cues present.
No findings.

## m8-v22 (accelerators and detectors)
Recomputed: 1 MV gives 1 MeV per proton; 6.8 TeV needs 6.8e12 V; booster p = 3 GeV / c = 1.60e-18 kg m/s, B = p/(qr) = 1.25 T at r = 8.0 m, 100 MeV injection is one thirtieth; feedback-1 B = 3.63e-15 / (1.602e-19 x 2800) = 8.09 T, kilometre slip 8090 T. SLAC 3 km linac, Australian Synchrotron (216 m ring), LHC 27 km, 6.8 TeV per beam, about 8 T, 13.6 TeV head on, detector layers and missing transverse momentum, Higgs predicted 1964 and seen 2012 in diphotons, W and Z 1983 all correct. The momentum for attempt-1 is on screen as a given. Screen agrees. Cues present.
No findings.

## Ranked summary

1. **Error. m7-v16 / fusion: the cue phrases have no matching narration.** `cue(id, 'the top number is the mass number')` and `cue(id, 'the atomic number')` (src/explainer/lessons/phys-y12-m7-v16/s1.tsx line 177) match nothing in the docs narration. With the measured import, `cueFrame` will throw and the lesson will not render. The two on-screen tags (lines 206 and 207) also lose their spoken explanation. Fix before voicing:
   - (a) restore the sentence "In these symbols, the top number is the mass number, the protons plus neutrons, and the bottom number is the atomic number, the protons." This is my recommendation.
   - (b) retime or remove the two cues and tags.
2. **Risk. m7-v02 / fizeau: the spoken distance does not give the spoken answer.** The narration says 8.6 km, but its stated result of 3.13e8 m/s needs the 8633 m shown on screen. Recomputing from 8.6 km gives 3.12e8. Replace "eight point six kilometres" with "eight point six three kilometres". No cue is affected.
3. **Risk. m8-v13 / memory-aid: "The extra a l" is likely to be voiced as "the extra uh el".** Replace it with "The extra letters at the end, A and L, are for all the places it might be." The cue is kept. Listen to this line in the pilot.
4. **Note. m7-v14 / derivation: "The station's length for the ship" is ambiguous by ear.** Insert "the ship's length as the station measures it" after it, which keeps the cue phrase.

All other worked numbers, physics claims, question and feedback pairs, and screen texts that were checked agree in the remaining 34 lessons. Scripted cue check: 3,073 of 3,075 cue calls resolve, and the 2 failures are item 1. No em dashes in the narration or in the proposed text. No term clashes were found.

Counts: 38 lessons checked. 1 error, 2 risks, 1 note. 34 lessons have no findings.
