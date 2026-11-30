# chem-y11-m1-v20 build notes (naming inorganic compounds)

Builder: Claude build agent, 30 November 2026. Explainer id `Explainer-chem-y11-m1-v20`, export `config_y11c_m1v20` (18 scenes, 14,533 frames, about 484 s; key notes 1,521 frames = 50.7 s). Design: `docs/production/claude-pm/lessons/chem-y11-m1-v20.md` (Revision 4). No MP4 built. Not committed.

**Built on PROVISIONAL timing.** `common.ts` imports `work/chem-prebuild/c-y11-m1-v20/lesson.json` with `export const PROVISIONAL = true;` and the comment `// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v20/measured/lesson.json when voiced`. Every on-screen change is keyed to a cue phrase (`cuesOf()`).

**Grade pending: stills lock held by voicing.** Per root (30 Nov), no stills, sheet or grade run were made. Root to run `timeout 1500 bash work/tsc-scope/withlock.sh npm run -s grade:explainer -- Explainer-chem-y11-m1-v20 --no-lock`, then the dense 3 s sweep.

## Files
`src/explainer/lessons/chem-y11-m1-v20/`:
- `common.ts`: provisional lookups; plates (V19's copper oxides, rusty nail and salt, plus `y11c-lead-dioxide-v1` [134, 273, 1420, 750] and `y11c-copper-chloride-crystals-v1` [136, 275, 1419, 748], alpha boxes measured here); naming helpers `ionicName` (Stock numeral), `backCharge` (metal charge from the anion total) and `covName` (prefixes, no "mono" on the first element, vowel dropped before "oxide"). Every name and back-worked charge in "Numbers used" is checked at load (throws if not): copper(II)/(I) oxide, Cu₂O, Fe³⁺ from FeCl₃, Fe²⁺ from FeSO₄, Pb⁴⁺ from PbO₂, Fe³⁺ from Fe₂(SO₄)₃, Cu²⁺ from CuCl₂, carbon dioxide/monoxide, sulfur trioxide, dinitrogen tetroxide, phosphorus pentachloride, sulfur hexafluoride.
- `parts.tsx`: V19 parts re-exported read-only (formula markup, ion counter, ion cards, polyatomic tiles, periodic outline). New: `Dial` (charge dial, +1 to +3, needle turns on cue), `MiniStrip` (the four opening formula cards, ticking as each is named), `Lane` (ionic teal, covalent amber), `Mol` (small molecule sketch).
- `s1.tsx` (scenes 1 to 6), `s2.tsx` (7 to 12), `s3.tsx` (13 to 18), `scenes.tsx`, `assets.ts`, `config.ts`.
- Registry: import and entry added after `config_y11c_m1v19` (one scripted edit, re-read first).
- Typecheck: `work/tsc-scope/tsconfig.c11-m1-v20.json`: no errors in this lesson's files (the scoped run also reports seven pre-existing unused-name errors (noUnusedLocals) in kit.tsx, chem-m8-c03a, chem-m8-c04, chem-y11-m1-v01 and v17, which are imported read-only and not mine to edit). Config loads in node (every cue resolves).

## Plates
All design plates exist, including the two "new" card pictures (lead dioxide; copper(II) chloride crystals), so no fallback was needed. Uniform scale only. None missing.

## Simulation: the charge dial
Scene 6: the dial sits at +2 with V19's ion counter (one O²⁻): one Cu²⁺ drops in on "In c u o" (sum 0, black plate ringed); on "In c u two o" the dial turns to +1 (sum −1), a second Cu⁺ drops in on "is shared between" (sum 0, red plate ringed). The formula rewrites CuO to Cu₂O. Scene 7: the dial on iron turns +2 to +3 on "iron three chloride" while the line changes from "FeCl₂: iron(II) chloride" to the framed "FeCl₃: iron(III) chloride". Readouts and counts come from the ion data.

## Opening and final frames
- Opening: V19's exported `SceneHandoff` frozen on its last frame, cross-fading on "Now let's go" to the copper-oxide board; the four opening cards stay as a small strip at the top right (`MiniStrip`) and tick when named (Cu₂O in scene 6, FeCl₃ in scene 7).
- Final frame (scene 17 `handoff`): drawn with chem-y11-m1-v21's `V20` geometry and `V20_NEXT` text (imported read-only from `chem-y11-m1-v21/opening.tsx`) and a copy of `V20Final`'s drawing, with each part arriving on cue (cards from the first frame; "ions" tag after "Sodium chloride is"; "shared pair" after "carbon dioxide is"; "?" on "So why do"; the rope on "pulls on electrons"; the chip on "That's next time"). Its last frame is the same drawing as `V20Final`, so V21's opening matches. Root may now replace V21's `V20Final` with V20's frozen `SceneHandoff` (as V21's notes ask); no V21 file was edited.

## Departures from the design (with reasons)
- Scene 1: the heading writes on with the board ("Now let's go"), not on "do", so the top band is not empty for 20 s.
- Scene 2: the cards start in a row at the bottom and roll up into the lanes; metal or non-metal labels under each card stand in for the "symbol lights" (no periodic outline here).
- Scene 3: the ending swaps sit in a blue-edged panel at the right; a salt plate fills the lower right.
- Scene 4: the K₂O card carries "made from potassium and oxygen" (the spoken condition); nothing answer-bearing.
- Scene 7: the transition block is shaded (amber, the V19 outline's shade) and labelled "Fe, Cu"; Pb and Sn are noted under group 14 ("lower rows") because the mini outline shows periods 2 to 4 only. The dial and iron chloride sit in the lower left instead of beside the strip card.
- Scene 8: the three oxygen-containing tiles stand at the right from the first frame; ammonium carbonate is a built name (no separate ammonium tile).
- Scene 9: the strip is not shown (the lane and prefix row need the top); the "monocarbon monoxide" crossed chip is solid red.
- Scene 12: one formula at a time at the left; finished names collect in a framed column at the right.
- Key notes: five bullets (one line each) with the memory card under them.
- Series pattern kept (Card, QTag, PauseHoldR, Givens, Chip, Framed).

## Cue check
All cue phrases resolve at module load. Spoken formulae are cued as letters ("In c u o", "So f e c l three", "p c l five", "s f six is"). Repeated phrases chosen to be unique: scene 8 "ammonium carbonate" (first), scene 9 "or as c o two", scene 11 "Ionic name the" (the memory line) and "count the atoms" (first). Countdowns: 3 s ring full from "Have a think"; 10 s rings full from "Pause here".

## Checks made without stills
The server-side render harness (`work/tsc-scope/c18/ssr/`) rendered every scene at 11 points (198 frames): no runtime errors. The text-box lint (real font widths, plate boxes) found and I fixed the "Fe, Cu" label over the outline cells; coordinate checks fixed the gate cards touching in the ionic lane and the two copper-oxide plates overlapping in scene 5. Remaining hits are only the frozen V19 heading under the redrawn one during the first 16 frames.

## For root at playback speed (and in the first sheet)
- Scene 1: the cross-fade from V19's frame on "Now let's go".
- Scene 2: the four cards rolling into their lanes (24 frames each, staggered).
- Scene 6: dial turns, card drops and plate rings against the spoken charges.
- Scene 17 into V21: confirm the seam (V20's last handoff frame against V21's first frame).
- Frame fullness: scenes 10 (two covalent names), 13 (attempt 1, short card text with a large plate) and the feedback boards.

## Grade fix pass (30 November 2026, Claude build agent)
The first grade run failed (2 failures: stock-numeral 69% bare; run-through 60% bare). Chemistry and names are unchanged.
- Scene 5 (stock-numeral): the red Cu₂O and black CuO powders now arrive large (260 px) on "But copper", with 44 px "red" and "black" labels. On "could mean either" a red chip asks "'copper oxide': which powder?" Just before "The fix is" both plates step up to the top right (112 px) as "copper(   ) oxide" writes. The red numeral bracket box was on screen, empty, from the first frame. It now appears with its line.
- Scene 12 (run-through): the "named" column was an empty panel. It now holds the work list from the first frame: FeSO₄, PCl₅ and Al(OH)₃ at 56 px, each with "name?". The current formula is highlighted in amber. Each framed name lands under its formula on its cue, and the "name?" goes. Fixed a defect: the hand tag "Fe^{2+}: numeral" was plain text, so the markup showed. It is now rich text (Fe²⁺: numeral, 44 px).
- Scene 9 (covalent-prefixes): the CO and CO₂ sketches are bigger (atom radius 40, formulae 56 px), and "same elements, two ratios" is 48 px.
- Scene 14 (feedback-1): the PbO₂ plate is 170 px with a "PbO₂" label, and an SF₆ sketch (six F around S) with its "SF₆" label arrives on "S F six is".
- Grade runs: 2 of 4.

Final grade: `Result: PASS WITH WARNINGS (0 failures, 2 warnings). Checked 2026-11-30 12:13 UTC.` I looked at the sheet; nothing overlaps or is clipped in the sampled frames.

Remaining (warnings only): sparse frames in covalent-prefixes (54%) and run-through (54%). The "contrast" board's two lane panels are mostly empty at the sampled moment (44%, not flagged), and need a look at playback speed. Not yet done: the dense 3 s sweep.

## Grade A polish pass (30 November 2026, Claude build agent)
Fills the sparse teaching frames root flagged. Chemistry, names and narration cues are unchanged; only layout and pictures changed.
- Scene 9 (covalent-prefixes): CO and CO₂ sketches larger (atom radius 54, formulae 72 px), with amber atom counts "1 C, 1 O" and "1 C, 2 O" on "must count the" (the design's atom counters). Prefix chips are 48 px, and under each prefix that many amber atom dots appear with it (mono 1 to hexa 6). From "must count the", the two names wait with an empty slot ("CO₂ → carbon ? oxide", "CO → carbon ? oxide"); each prefix lands on its existing cue. The crossed "monocarbon monoxide" chip and its tag moved down to match.
- Scene 11 (contrast): the two panels are no longer mostly empty. The ionic panel shows the Cu²⁺ and O²⁻ ion cards beside a larger black CuO plate (140 px) under "copper(II) oxide"; the covalent panel shows the CO₂ molecule sketch (atom radius 52), "CO₂" at 72 px and "1 C, 2 O". The panels are 480 px tall; the "also valid IUPAC" box sits lower in the ionic panel; "our route: the numeral" writes at the top of the ionic panel.
- Scene 12 (run-through): the current formula sits at the left (110 px), and the particles inside it appear beside it: Fe²⁺ (shown as "Fe?" until "Sulfate is minus") and SO₄²⁻ cards for FeSO₄; a P with five Cl sketch for PCl₅ (an atom count, not a shape); one Al³⁺ and three OH⁻ cards for Al(OH)₃.
- Grade runs: 3 of 3 in this pass. After the last run, the prefix dots were recoloured from oxygen red to amber so they read as "count", not "oxygen" (colour only, same positions).

Final grade: `Result: PASS (0 failures, 0 warnings). Checked 2026-11-30 12:23 UTC.` (third run). I looked at the sheet: nothing overlaps or is clipped in the sampled frames. Still to do: the dense 3 s sweep and a playback-speed check, especially the waiting "carbon ? oxide" lines handing over to the final names in scene 9.
