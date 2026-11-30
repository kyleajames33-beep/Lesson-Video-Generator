# chem-y11-m1-v22 build notes (built on PROVISIONAL timing)

Builder: Claude build agent, 30 November 2026. Explainer id `Explainer-chem-y11-m1-v22`, export `config_y11c_m1v22` (19 scenes, about 494 s on the provisional word times; key notes 1,521 frames, floor 1,350 = 45 s in `config.ts`). Design: `docs/production/claude-pm/lessons/chem-y11-m1-v22.md` (Revision 3). No MP4, no stills.

**Built on PROVISIONAL timing.** `common.ts` imports `work/chem-prebuild/c-y11-m1-v22/lesson.json` with the comment `// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v22/measured/lesson.json when voiced` and `export const PROVISIONAL = true;` (`config.ts` reads the lesson through `common.ts`, so the switch is one line). Every change is keyed to a cue phrase, never a fixed frame.

**grade pending: stills lock held by voicing.** Not graded and no stills rendered (root instruction: the stills lock `out/explainer/.stills-lock` is held by Codex voicing; it was not touched). Layout was checked by reading every coordinate against the 1920 x 1080 frame and the v21 and v17 patterns, with text widths measured from the real font tables (`tw`, bundled with esbuild); nothing a student reads sits below y 950.

## Files
`src/explainer/lessons/chem-y11-m1-v22/`:
- `common.ts`: provisional lookups (`sc`, `cue`, `hold`, `dur`, `mono`), plates with measured alpha boxes and native anchor points (rod tips, battery terminals, the lamp's lead end), and the one data table: melting points (NaCl 801, MgO 2852 card and "about 2850" spoken, LiF 848, CsI 632), both Celsius ratios (3.558 and 3.561), the 3 x 3 x 3 cube (13 Na⁺, 14 Cl⁻; bonds; the centre and its 6 neighbours), the cross-section and layer slider (`colShift`, `likePairs`, max 7) and the ion drift (`DRIFTERS`, `driftAt`, `arrivalsAt`, the "ions reaching the electrodes" count).
- `parts.tsx`: V21 parts re-exported read-only. New: `Ion`, `Cube` (rock-salt cube, slow turn, extrude, vibration, loosening, a tried escape with stretched amber lines, the lit centre, the attraction web, thicker MgO lines, teal 2+/2− labels), `Thermo` (terracotta, 0 to 3000 °C, marks), `Section` (4 x 8 cross-section: dent, amber pulse, unlike pairs, like pairs in red or blue, repulsion arrows, lift), `Slider`, `Read`, `TesterPanel` (state switch, temperature with heater slider, ions-reaching counter), `Bubble` (zoom bubble with "+" red and "−" blue electrodes), `BubLattice`, `Drift`, `WaterMol`, `WaterRing`, `Lead`, `Crucible` (coded molten salt), `MiniCircuit` (hook sketches), `Impact` (coded blow, no hammer or hand), `PropRow`, `FramedLines`, `MemoryCard`, `DipoleArrow` (crossed tail), `BallAtom`.
- `opening.tsx`: V21's handoff frozen on its last frame (`V21Frame`) over V22's redraw of the same 6 x 4 layer (`Layer`, v21's `GRID`), so the layer slides on without a jump.
- `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 13), `s3.tsx` (14 to 19), `scenes.tsx`, `assets.ts` (adds v21's assets for the frozen frame), `config.ts`.
- `src/explainer/registry.ts`: one import and one entry after `config_y11c_m1v21` (re-read immediately before; LF kept).
- `work/tsc-scope/tsconfig.c11-m1-v22.json` (scoped typecheck, clean for this folder) and `work/tsc-scope/cuecheck-c11.py` (cue checker for any lesson folder).
- Config loads in node (bundled with esbuild): 19 scenes, every cue resolves at module load, 13 assets.

## Plates (all exist; uniform scale only; alpha boxes measured)
`y11c-halite-crystal-v1`, `y11c-halite-cleaved-v1` (same canvas: placed through the canvas origin so the swap does not jump), `y11c-conductivity-salt-dry-v1`, `y11c-conductivity-salt-solution-v1` (same canvas; 0.4 s cross-fade, as the plate check asks), `phys-y11-battery-holder-v1`, `phys-y11-filament-lamp-v1` (unlit) and `y11c-filament-lamp-lit-v1` (lit; same canvas), `y11c-calcium-chloride-v1` (delivered; no fallback needed). The salt jar arrives inside v21's frozen frame. None missing.

## Simulations (numbers read from the same run)
- Lattice heater (scene 3): temperature 25 → 801 °C on cue; vibration amplitude follows the temperature; the cube loosens at 801 °C; slider and 52 px readout show the same value.
- Layer slider (scene 8): the top two rows shift one position as a wave along the row; the readout is `likePairs(g)` (0 → 7), the red/blue like-pair lines and repulsion arrows are drawn only where a shifted ion sits over a like charge.
- Conductivity tester (scenes 10 to 12): the counter is `arrivalsAt(t)`, the sum of each drawn ion's arrivals at its electrode (cations drift to "−", anions to "+"); 0 for the solid, climbing in molten and aqueous; the temperature box reads 25 °C, then 25 → 801 °C (molten), then 25 °C (aqueous).

## Departures from the design (with reasons)
- Property chips run as a teal row under the heading (scenes 3 to 8, and a column in 13) instead of a column at the top right: the cube and cross-section need the right side, and a right column collided with them.
- Scene 1: the cleaved crystal gets a red pen ring and the "brittle" tag rather than pen strokes along two faces (face positions in the painting are not measured; a ring cannot land on the wrong edge). A "charged ions" ring marks the layer on "full of charged ions". The heading writes on with "One structure explains".
- Scene 2: the halite crystal (210 px) stays at the left with a pen arrow "inside" to the cube, so the frame keeps a painted anchor. The formula card arrives on "the formula" (the design's "one" is the scene's last word, 1 s before the cut). A model note "27 ions shown; the real lattice repeats" sits under the cube.
- Scene 3: three short 44 px statements at the left carry the cause chain, then give way to the thermometer at "eight hundred and one". The slider does not reset at the end (801 °C is reached about 1.4 s before the cut).
- Scene 4: the teal "×2 charges" arrow runs over the top of the thermometer; the size tags (LiF, CsI) sit at the lower left.
- Scene 5: the thermometer slides from the centre to the left so the working, the crossed chip and the chain have room; the working shows 2850 ÷ 801 ≈ 3.56 and the crossed chip "about 3.5 times stronger attraction" (matches "about three and a half"). The chain is a two-line framed card.
- Scene 6: the press is a coded arrow and wedge (no tool held). The halite plate returns at the same place and size used in scenes 7 and 8.
- Scene 7: the countdown sits at the left above the plate (the right edge collided with the cross-section's last column).
- Scene 9: arrows on the two ions point to small "−" and "+" signs (the direction each would travel); the halite crystal stands under them as the ionic compound.
- Scenes 10 to 12: the lamp is at the left, its two-core lead splitting to the left rod and the battery; the battery's other terminal goes to the right rod. Left rod "+" (red), right rod "−" (blue); the bubble's electrodes match. "solid: no current" is written as the lamp's own tag ("lamp off: no current"), then "lamp on: current" in 11 and 12. The crossed chip in 10 arrives on "are charged" and is struck on "not free to move" (it had 2 s on screen on the design's cue).
- Scene 13: a crucible sketch thumbnail (scaled coded crucible) heads the molten column, matching scene 11.
- Scene 15: small "solid" (fixed lattice) and "aqueous" (ions wrapped in water, drifting) bubbles fill the right with the calcium chloride picture kept small.
- Scene 17: a small thermometer with both marks fills the right.
- Scene 18 (final frame): drawn as the design's "Final frame" section, solid ink (Revision 3: nothing dimmed); the outline "glow" is a solid amber ring on every atom.
- Scene 19: the memory card sits under the five notes; the cleaved crystal and a small cube fill the right.

## Final frame (scene 18 `handoff`), for the chem-y11-m1-v23 builder
Exported read-only from `src/explainer/lessons/chem-y11-m1-v22/s3.tsx`: `SceneHandoff`, `HF` (geometry) and `NEXT22` from `common.ts`. Heading "Ionic lattices: hard, brittle, and conducting only sometimes"; navy chip at (96, 190), 40 px: "Next: how does molecular shape determine whether bond dipoles cancel?"; small NaCl cube at (330, 560) with "ions: no molecules"; water bent (O at 980, 510, r 54; H at 872 and 1088, 596, r 36) with δ− on O and δ+ under each H, two crossed-tail arrows beside the O–H bonds pointing to O; CO₂ straight (C at 1540, 540; O at 1356 and 1724) with double lines, δ− over each O and δ+ over C, two arrows under it from C outward; "? net?" under each at y 790; tag "bond dipole: a polar bond with δ+ and δ− ends" (30 px, y 890); amber rings on every atom.

## Cue check
`python work/tsc-scope/cuecheck-c11.py src/explainer/lessons/chem-y11-m1-v22 work/chem-prebuild/c-y11-m1-v22/lesson.json`: every phrase found (missing: 0), each 2 to 4 words, spoken order kept in each scene. Re-run it against the measured file when voiced.

## Frames root should inspect first (scene-local frames on the provisional take)
- hook 300 to 460 (impact, swap to the cleaved plate, ring and tag) and 760 (three circuit sketches with the slid layer: check the lamp rays clear the layer's bottom row).
- lattice 200 (extrude and turn), 420 (lit centre with six neighbours and the amber ring), 700 (crossed chip, "no molecules", formula card).
- melting 270 (the tried escape, "pulled back" arrow) and 575 (thermometer and loosened cube with the property chip).
- charge 560 and 700 (thermometer hero, both cubes, bracket "far higher", furnace and size tags).
- ratio-trap 450 and 720 (working, crossed chip, the 0 °C ring and arrow, the framed chain).
- brittleness 330 (like-pair lines and the counter at 7) and 560 (rows lifted, dashed split line, "splits here").
- solid 520 and 690; molten 450 and 700; aqueous 300 and 650 (the busiest frames: rig, panel, bubble, chips).
- whole-answer 700; feedback-1 600; handoff 900; key-notes 400.

## Playback-speed checks for root
- The freeze-to-layer hand-off in scene 1 (should not jump) and the layer slide.
- The cube's turn speed (0.0012 rad per frame) and the vibration amplitude in scene 3 (2 to 9 px).
- The layer slider wave in scene 8 and the counter climbing with it; the repulsion arrows sit beside each like pair.
- Ion drift speed and the counter rate in scenes 11 and 12 (about 4 arrivals per second); ions fade at the electrodes and re-enter at the far side (a picture of continuing current, not electrolysis).
- Water molecules gathering and lifting ions off the lattice in scene 12.
- The dry-to-solution plate cross-fade in scene 12 (the crucible fades out as the solution beaker fades in).

## Grade fix pass (30 November 2026, Claude build agent)
The first grade run failed (8 failures). Hook: no 44 px line, 60% bare. Conducting-needs: 65% bare. Handoff: 75% bare, with 15 px charge signs. Key notes: 13 px "+" signs. Chemistry is unchanged.
- Ion signs (`parts.tsx`, `Ion`): signs still scale with their ion. Two-character charges ("2+", "2−") now use 1.0 r (cation) and 0.8 r (anion), up from 0.62 r. A 26 px floor keeps a sign readable on small or distant ions. Only V22 draws `Ion` or `Cube` (V23 re-exports these parts but does not use them; V24 imports only `common`).
- Scene 1 (hook): the crystal and cleaved plates are 530 px (were 460 px), and the impact, pen ring and tags moved with them. The ion layer settles at 0.85 scale (was 0.72), and its teal ring follows it. The hand tags "one salt crystal", "brittle: breaks along flat faces" and "charged ions" are 50 px (were 42 to 44 px).
- Scene 4 (charge): the NaCl cube is larger (sp 115, s 0.8), and so is the MgO cube (sp 108, s 0.75), so its 2+ and 2− labels read. Their captions are 40 px.
- Scene 5 (ratio-trap): "don't divide temperatures" is 56 px and the working "2850 ÷ 801 ≈ 3.56" is 72 px.
- Scene 9 (conducting-needs): the halite crystal (320 px), captioned "salt crystal: full of ions", is solid from the first frame. Before, it arrived only on "In an ionic".
- Scene 18 (handoff): the salt cube is much larger (sp 135, s 0.95; every sign 26 px or more), with "ions: no molecules" at 44 px. Water and carbon dioxide now arrive on "But many substances" instead of "Last time". The `HF` water and CO₂ geometry that V23 imports is unchanged. Only the cube in the frozen frame is bigger, and that frame fades in V23's opening.
- Scene 19 (key notes): the cleaved plate is 200 px and the turning cube is larger (sp 112, s 0.92), so its signs read.
- Grade runs: 2 of 4.

Final grade: `Result: PASS WITH WARNINGS (0 failures, 5 warnings). Checked 2026-11-30 12:14 UTC.` I looked at the sheet; nothing overlaps or is clipped in the sampled frames.

Remaining (warnings only): sparse frames in hook (56%), charge (54%), ratio-trap (54%), conducting-needs (54%) and feedback-2 (52%). Not yet done: the dense 3 s sweep, in particular the MgO 2+ and 2− labels (not in a sheet frame) and V23's opening seam with the larger cube.

## Grade A polish pass (30 November 2026, Claude build agent)
Fills the five sparse frames. Chemistry, values and narration cues are unchanged. Scene 18 (the handoff V23 opens on), `parts.tsx` and `common.ts` are untouched, so V23's imports and the water and CO₂ positions are as before.
- Scene 1 (hook): the heading writes on with the crystal on "a single salt" (it was on the last sentence; same call as V20's hook). After "faces", a dashed zoom lead (the Bubble's own style: a small circle on the broken pieces, two dashed lines) joins the pieces to the ion layer at the right, so the layer reads as the inside of the crystal; it fades as the circuit sketches arrive on "all".
- Scene 4 (charge): the MgO cube fades in on "The charges" (the question) instead of a sentence later; its label "MgO: Mg²⁺ and O²⁻" still writes on "magnesium two plus".
- Scene 5 (ratio-trap): "don't divide temperatures" is 64 px and the working is 80 px with its units, "2850 °C ÷ 801 °C ≈ 3.56", so the step being warned against is plainly a division of Celsius temperatures.
- Scene 9 (conducting-needs): the wire is longer and thicker (68 px, 120 to 1000) with larger drifting electrons, and the halite plate is 380 px (was 320).
- Scene 17 (feedback-2): one ion pair per compound at the centre: Na⁺ and Cl⁻ with a thin attraction line on "Melting means", then Mg²⁺ and O²⁻ (teal 2+ and 2−) with a thick line on "Magnesium oxide's ions", the same thin/thick code as scene 4.
- Grade runs: 1 of 3 in this pass.

Final grade: `Result: PASS (0 failures, 0 warnings). Checked 2026-11-30 12:27 UTC.` I looked at the sheet: nothing overlaps or is clipped in the sampled frames. Ratio-trap sits exactly at the limit (50%). Still to do: the dense 3 s sweep, the hook zoom lead at playback speed (it is not in a sheet frame) and V23's opening seam.
