# Narration physics and teaching check: Physics Y12 Module 6 (P6)

Checker: independent narration review, 30 November 2026. Scope: p-y12-m6-v01 to v20 plus v17a.
Narration source: docs/production/claude-pm/lessons/p-y12-m6-vNN/lesson.json (scenes[].voiceover.text).
Screen source: src/explainer/lessons/phys-y12-m6-vNN/. Numbers recomputed with `python -I` (HSC data sheet constants: e = 1.602e-19 C, me = 9.109e-31 kg, mp = 1.673e-27 kg, g = 9.8, mu0 = 4 pi e-7).
Brief 286 rewordings (work/trap-scan/physics-p6-p8-2026-11-30.md section 2) are already in the docs lesson.json files and are not repeated here.

Method note: the source files import `work/physics-prebuild/p-y12-m6-vNN/lesson.json` (provisional timing). That copy still holds the pre-286 wording for the scenes brief 286 changed. This is expected until the measured import replaces it; every cue phrase was checked against the docs (to-be-voiced) text with a script, and only one cue fails (v19, below).

Severity: error = wrong physics or a wrong number/answer; risk = likely to misteach or mis-speak; note = minor.

## v01 (E = V/d, F = qE, a = qE/m)
All numbers recomputed and correct: 5.0e3 V/m, 1.0e4, 2.5e3; F = 8.01e-16 N; a = 8.79e14 m/s^2 (about 9.0e13 g); feedback-1 E = 6.0e3 V/m, a = 5.7e11 m/s^2 toward the negative plate; feedback-2 E = 4.9e5 V/m, V = 7.84e3 V, top plate positive. Directions (electron against the field, negative drop needs downward field) correct. Screen strings agree with narration. All cues present.
No findings.

## v02 (projectile-like motion between plates)
Recomputed: a = 3.52e15 m/s^2, t = 1.67e-9 s, y = 4.89 mm, vy = 5.86e6 m/s, v = 3.06e7 m/s, angle 11.1 degrees, landing 4.4 cm above the centre line at 20 cm (4.9 mm + 39 mm), slow electron hits at 2.4 cm; feedback-1 a = 8.79e14, t = 2.4 ns, y = 2.53 mm, vy = 2.11e6, angle 4.8 degrees, y/L slip 2.4 degrees. Deflection formula qEL^2/(2mv^2) correct. Screen agrees. Cues present.
No findings.

## v03 (work qV, electronvolt, speed from rest)
Recomputed: 5000 eV = 8.01e-16 J; v = 4.19e7 m/s (14 percent of c); 10 kV gives 5.93e7 (not 8.4e7); proton 9.79e5 m/s, ratio 42.9; qEy = 98 eV; entry 2559 eV, exit 2656 eV, 3.06e7 m/s; feedback-1 3.20e-16 J, 2.65e7 m/s; feedback-2 alpha speed 0.71 of the proton (screen uses 6.64e-27 kg, sqrt(2 x 1.673/6.64) = 0.710, consistent with "about four times"). Sign reasoning for potential energy correct. Screen agrees. Cues present.
No findings.

## v04 (F = qvB sin theta, palm rule)
Recomputed: worked electron F = 2.40e-14 N down (positive would be up for v right, B into page); 30 degrees 1.20e-14 N; 60 degrees 2.08e-14 N; feedback-1 1.60e-14 N, cosine slip 2.78e-14 N; feedback-2 electron moving up the page in B out of the page: positive force right, electron left; along B zero. Palm rule (thumb v, fingers B, palm F) correct. "Cos is close" line is supported by the screen chip (s1.tsx line 185). Cues present.

- **v04 / angle**, note (confidence medium). Current: "At sixty degrees, it's about two point oh eight." Problem: the spoken value has no power of ten or unit, so by ear it reads as 2.08 N; the screen (s2.tsx line 116) shows the full value, so this is low risk. Replacement: "At sixty degrees, it's about two point oh eight times ten to the minus fourteen newtons." Cues checked: Now tilt; thirty degrees to the field; minus fourteen newtons (first occurrence unchanged, the new one is later); At sixty degrees; two point oh eight; Lined up with the field; The force depends on sine theta.

## v05 (circular motion in B, r = mv/qB, T = 2 pi m/qB)
Recomputed: electron r = 1.14 mm, proton r = 2.09 m, a = 1.41e16 m/s^2, T electron 1.79 ns, T proton 3.28 microseconds; feedback-1 r = 0.125 m, T = 2.62e-7 s; feedback-2 radius doubles, period unchanged. Physics (no work, centripetal role, satellite r = GM/v^2) correct. Screen agrees (crossed chip "constant speed, so a = 0" is a deliberate struck misconception). Cues present.
No findings.

## v06 (velocity selector)
Recomputed: qE = qvB = 6.41e-16 N, E/B = 2.0e5 m/s; feedback-1 E = 3.0e4 V/m, v = 6.0e5 m/s, slip 1.2e4; feedback-2 positive ion at 2v deflected up (electric down, magnetic up and twice as large). Force directions for electron and proton checked with v x B. Screen agrees. Cues present.
No findings.

## v07 (F = BIl sin theta, motor effect)
Recomputed: 0.060 N (about the weight of 6 g); 0.030 N at 30 degrees; loudspeaker l = 80 x pi x 0.020 = 5.03 m, F = 1.0 N; feedback-1 0.15 N and 0.075 N, cos slip 0.13 N; feedback-2 current into page, B right: force down the page. Hook direction checked with F = I l x B (field down, current left to right, force away from the viewer) and the top view (palm faces up the screen) agrees. Screen agrees. Cues present.
No findings.

## v08 (force between parallel wires, ampere)
Recomputed: worked 2.4e-4 N/m (repel); 1/e = 6.24e18 charges per second; feedback-1 5.0e-4 N/m, repel, equal on both wires; feedback-2 factor 2 (r^2 slip gives no change). Field directions at each wire and the attraction/repulsion directions checked with cross products. Ampere history (until 20 May 2019; e fixed exactly; mu0 now measured) correct. Balance investigation: opposite currents repel, lower rod pushed down, reading rises; 0.10 g at 10 A is plausible for rods a few millimetres apart. Screen agrees. Cues present.
No findings.

## v09 (magnetic flux)
Recomputed: A = 5.03e-3 m^2, flux 1.5e-3 Wb face on; plane at 40 degrees gives theta 50 degrees, 9.7e-4 Wb; feedback-1 0.012 Wb then 0.0060 Wb; feedback-2 A = 5.0e-3 m^2, 1.0e-3 Wb. Normal-angle and plane-angle treatment correct; negative flux after half a turn correct. Screen agrees. Cues present.
No findings.

## v10 (Faraday's law, flux linkage)
Recomputed: graph gradients 3.0 V and 8.0 V (the fall of 0.080 Wb matches the source graph, 0.060 to -0.020 Wb, common.ts line 43); worked BA = 2.0e-3 Wb, emf 2.0 V, 20 V at ten times the rate; sliding rod 0.20 Wb/s, 0.20 V; feedback-1 2.0 V, final-flux slip 3.0 V, then zero; feedback-2 0.30 V then zero. emf definition (energy per coulomb, not a force) correct. Screen agrees. Cues present.
No findings.

## v11 (Lenz's law)
Directions checked with the right-hand grip rule: N pushed in, induced field toward the magnet, anticlockwise seen from the magnet, near end N (repel); N pulled out, clockwise, near end S (attract); falling magnet pushed up on entry and exit; feedback-1 (S pole pulled away) anticlockwise from the magnet, near face N, attracts. Energy argument correct. Screen agrees. Cues present.
No findings.

## v12 (mutual induction)
Recomputed: 500 x 4.0e-5 / 0.020 = 1.0 V; feedback-2 5.0 V (primary-turns slip 2.0 V). Switch on/off emfs, Lenz direction, AC phase statement (ideal coils, no load) and iron-core statement correct. Screen agrees. Cues present.
No findings.

## v13 (ideal transformer)
Recomputed: 0.1 V per turn, 20 V; 10 W in and out; worked Vs = 11.5 V, Is = 10 A, 115 W (20 to 1); feedback-1 ratio 15, 360 V, primary 6.0 A; feedback-2 power unchanged. Physics (same frequency, 50 Hz; load sets the current; ideal primary draws almost no current on no load) correct. Screen agrees. Cues present.
No findings.

## v14 (real transformer losses)
Recomputed: efficiency 104/115 = 90 per cent, 11 W lost; copper losses 5.0 W (10 A, 0.050 ohm) and 1.0 W (0.50 A, 4.0 ohm); laminations ten times thinner give about 1/100 (eddy loss per volume goes with thickness squared, simple model); hysteresis "a hundred times every second" is right for 50 Hz reversals; feedback-2 460 W in, 437 W out, 95 per cent, 23 W lost. Screen agrees. Cues present.
No findings.

## v15 (transmission loss)
Recomputed: 250 kV: 2000 A, 8.0 MW (1.6 per cent); 500 kV: 1000 A, 2.0 MW (0.4 per cent); 25 kV: 20 000 A, 800 MW (impossible, correctly framed); feedback-1 1000 A, 3.0 MW; 400 A, 0.48 MW; ratio 2.5 squared; feedback-2 IR = 1200 V, 0.48 MW, transmission-voltage slip 3.6e4 MW. NSW 500/330 kV, 11 kV, 230 V nominal correct. Screen agrees. Cues present.
No findings.

## v16 (DC motor torque, split ring)
Recomputed: A = 1.2e-3 m^2, max torque 3.6e-2 N m, plane at 30 degrees gives normal at 60 degrees and 3.1e-2 N m; feedback-1 A = 1.0e-3 m^2, normal at 30 degrees, 2.25e-2 rounds to 2.3e-2 N m, sin 60 slip 3.9e-2 N m. Angle convention (theta from the normal, consistent with the 2017 data sheet tau = nIAB sin theta) and the warning about plane-angle conventions are correct. Rocking, dead point and commutator explanations correct. Screen agrees. Cues present.
No findings.

## v17 (back emf)
Recomputed: start 6.0 A, full speed 1.0 A (10 V back emf), half speed 3.5 A; helping-emf contradiction 132 W in, 242 W heat; power ledger 12 = 2 + 10 W (83 per cent); jammed 72 W, 36 times; starting resistor 2.0 A; feedback-1 7.8 V and 6.0 A, IR slip 1.2 V. Screen agrees (crossed chip "all 12 W becomes work" is a deliberate struck misconception). Cues present.
No findings.

## v17a (motor effect and motor practical)
Recomputed: 0.77 g gives 7.5e-3 N; gradient 2.5e-3 N/A, B = 0.050 T with l = 0.050 m; reversal average (0.79 + 0.75)/2 = 0.77 g; 1.0 A gives 0.26 g, so 0.01 g is 3.9 per cent; 5.0 A gives 1.28 g; slanted-wire limit (l grows as 1/sin theta, so F = BIl sin theta is unchanged) is correct; back emf 6.0 - 0.80 x 2.0 = 4.4 V; feedback-1 4.8e-3 N, B = 0.048 T, grams slip 48 T; feedback-2 R = 2.5 ohm, back emf 4.5 V, slip 10 ohm. Screen agrees. Cues present.
No findings.

## v18 (AC and DC generators)
Checked: flux cosine and emf sine a quarter turn out of step; emf zero face on and maximum edge on; split ring swaps when the emf is zero; coil emf alternates in both machines; Lenz opposing torque under load; twice the speed gives twice the peak emf and twice the frequency; two-pole generator at 50 Hz turns 3000 rpm; feedback-1 (plane parallel to field: flux zero, emf maximum) and feedback-2 correct. Screen agrees. Cues present (v19's cue18('handoff', 'what if the field itself turns') reads this lesson's handoff and matches).
No findings.

## v19 (AC induction motor, slip)
Recomputed: synchronous speed 120f/p = 120 x 50 / 4 = 1500 rpm; slip 75 rpm = 5 per cent. Rotating field, cage rotor, Lenz drag direction and the reason the rotor must lag are correct. Screen agrees. Cues present (my script flagged "what if the field itself turns", but that cue is read from v18's handoff via cue18 and matches there).

- **v19 / feedback-1 and feedback-2**, risk (confidence high). Current: feedback-1 "...until the slip, and the torque, returned. The classic slip is saying friction causes the lag." and feedback-2 "...the rotor settles at a lower speed, with more slip. The slip here is saying the rotor speeds back up to its old speed. It can't. It needs the extra slip." Problem: this lesson defines "slip" as the technical term for the rotor's lag, then uses "slip" for "student mistake" in the same breath. In feedback-2, "The slip here is saying the rotor speeds back up" sounds like a statement about the technical slip, sandwiched between "with more slip" and "the extra slip". Students listening once can mishear the feedback. No other M6 lesson has this clash.
  Recommended fix (narration and two cue edits):
  - feedback-1: "The classic mistake is saying friction causes the lag." Source: src/explainer/lessons/phys-y12-m6-v19/s3.tsx line 28, change `cue(id, 'The classic slip')` to `cue(id, 'The classic mistake')`.
  - feedback-2: "The mistake here is saying the rotor speeds back up to its old speed." Source: same file line 56, change `cue(id, 'The slip here is saying')` to `cue(id, 'The mistake here is saying')`.
  Other cues checked and kept: feedback-1 "there'd be no torque", "and the torque, returned", "no push at all"; feedback-2 "so the slip increases", "a bigger rotor current", "at a lower speed", "to its old speed". Neither new phrase appears earlier in its scene.
  Fallback if the cues must not change: feedback-2 "...with more slip. Now a common error. The slip here is saying the rotor speeds back up to its old speed, and it can't. It needs the extra slip." This keeps every cue but only partly reduces the clash; the cue edit is the real fix.

## v20 (eddy current braking)
Recomputed: coaster 1/2 x 3000 x (20^2 - 5^2) = 5.6e5 J (source also guards the squared-difference slip, 3.4e5 J); plastic tube free fall 0.30 m in 0.247 s. Eddy current directions, both tube forces upward, terminal speed, slotted-plate and slotted-tube effects, no braking at rest, and regenerative braking are correct. Handoff (changing B makes a curling E) correct. Screen agrees. Cues present.
No findings.

## On-screen (source) fixes
- src/explainer/lessons/phys-y12-m6-v19/s3.tsx line 28: `cue(id, 'The classic slip')` to `cue(id, 'The classic mistake')` (only if the v19 feedback-1 narration fix is taken).
- src/explainer/lessons/phys-y12-m6-v19/s3.tsx line 56: `cue(id, 'The slip here is saying')` to `cue(id, 'The mistake here is saying')` (only with the v19 feedback-2 fix).
- No on-screen value, equation, label or answer disagrees with the narration in any of the 21 lessons.

## Ranked summary
1. v19 feedback-1 and feedback-2 (risk, high confidence): "slip" used for "mistake" in the lesson that defines slip as the rotor's lag; "The slip here is saying..." is the worst case. Fix needs two narration edits and two cue edits in s3.tsx.
2. v04 angle (note, medium confidence): "about two point oh eight" spoken without "times ten to the minus fourteen newtons"; the screen shows the full value.

Counts: 21 lessons checked; 0 errors; 1 risk (v19, two scenes); 1 note (v04); 2 optional source cue edits (v19). Every worked number in all 21 lessons recomputed and correct; all end-of-video answers match the question asked and the givens supplied; no em dashes in proposed text.
