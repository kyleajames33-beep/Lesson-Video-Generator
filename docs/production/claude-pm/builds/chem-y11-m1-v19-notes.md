# chem-y11-m1-v19 build notes (ion charges and ionic formulae)

Builder: Claude build agent, 30 November 2026. Explainer id `Explainer-chem-y11-m1-v19`, export `config_y11c_m1v19` (19 scenes, 15,727 frames, about 524 s; key notes 1,521 frames = 50.7 s). Design: `docs/production/claude-pm/lessons/chem-y11-m1-v19.md` (Revision 3). No MP4 built. Not committed.

**Built on PROVISIONAL timing.** `common.ts` imports `work/chem-prebuild/c-y11-m1-v19/lesson.json` with `export const PROVISIONAL = true;` and the comment `// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v19/measured/lesson.json when voiced`. Every on-screen change is keyed to a cue phrase (`cuesOf()`).

**Grade pending: stills lock held by voicing.** Per root (30 Nov), no stills, sheet or grade run were made while Codex voicing holds the lock. Root to run `timeout 1500 bash work/tsc-scope/withlock.sh npm run -s grade:explainer -- Explainer-chem-y11-m1-v19 --no-lock`, then the dense 3 s sweep.

## Files
`src/explainer/lessons/chem-y11-m1-v19/`:
- `common.ts`: provisional lookups, plates with alpha boxes measured here (alpha > 8): `y11c-watch-glass-salt-v1` [145, 225, 1515, 728], `y11c-rusty-nail-v1` [249, 316, 1420, 662], `y11c-sample-magnesium-ribbon-v1` [127, 384, 1122, 935], `y11c-copper-oxide-black-v1` [136, 276, 1419, 748], `y11c-copper-oxide-red-v1` [136, 278, 1419, 747]. Data table: every ion (charge, polyatomic flag, name), group charges, the mini periodic outline, `ratio()` (smallest neutral counts) and `formula()` (brackets for a polyatomic ion with count > 1). All 15 formulae in "Numbers to verify" are generated and checked neutral at load (throws if not).
- `parts.tsx`: V18 parts re-exported read-only. New: `Fm`/`fseg` (formula with amber "how many" subscripts, ink inside brackets, teal charges), `Atom2` (shell atom with fixed electron slots; an electron leaves or arrives without the others moving), `IonCard` (cation warm red edge, anion cool blue edge, polyatomic violet), `Counter` (the ion counter: level bar with two pans, cards dropping in, live "total +", "total −", "sum" readouts, sum green at 0 with a tick, the bar tilting toward the larger charge, "cations × n" and "anions × n" steppers), `GroupTable` (groups 1, 2, 13 to 18, periods 2 to 4, transition-block gap), `Tile` (polyatomic tile with a small atom sketch).
- `s1.tsx` (scenes 1 to 7), `s2.tsx` (8 to 13), `s3.tsx` (14 to 19), `scenes.tsx`, `assets.ts`, `config.ts`.
- Registry: import and entry added after `config_y11c_m1v18` (one scripted edit, re-read first).
- Typecheck: `work/tsc-scope/tsconfig.c11-m1-v19.json`: no errors in this lesson's files (the scoped run also reports seven pre-existing unused-name errors (noUnusedLocals) in kit.tsx, chem-m8-c03a, chem-m8-c04, chem-y11-m1-v01 and v17, imported read-only). The config loads in node (every cue resolves).

## Plates
All design plates exist: salt on a watch glass (1, 4), rusty nail (1, 8, 9), magnesium ribbon (attempt 1, feedback 1), black and red copper oxides (attempt 2, feedback 2). Uniform scale only. None missing.

## Simulation: the ion counter
Readouts, tilt and card counts are computed from each state's ions and counts (no posed values). Scene 4: Na⁺ then Cl⁻ (levels), then Mg²⁺ with one, then two Cl⁻. Scene 5 searches live: 1 : 1 (sum +1), 1 : 2 (−1), 2 : 2 (+2), 2 : 3 (0, level, green). Scene 9: 2 Fe³⁺ : 3 O²⁻ levels; the cation flips to Fe²⁺ (sum −2, tips), then falls to 1 : 1 (FeO). Scene 10 runs backwards: the cation reads "Fe?" with "total + ?" until the anions are in, then resolves to +3 (and +2 for FeCl₂). Scene 12: Ca²⁺ with two nitrate tiles.

## Opening and final frames
- Opening: V18's exported `SceneHandoff` frozen on its last frame (read-only import) until "Put them together", then it cross-fades to the salt board ("Na⁺ + Cl⁻ → NaCl", "+1 − 1 = 0", the salt plate, amber "1 : 1"). V18's heading is redrawn until then; the V19 heading writes on "charges on the".
- Final frame (scene 18 `handoff`), exported for v20: `SceneHandoff` and `CARDS18` ({y 420, w 380, h 230, xs [96, 540, 984, 1428]}). Heading "Ion charges: how they decide a formula" (solid); navy chip "Next: how do we name an inorganic compound from its formula?" (x 96, y 188, 40 px); four cards "FeCl₃", "Cu₂O", "Ca(NO₃)₂", "CO₂" (72 px) with "name?" (44 px) under each; teal tags above the first three ("Fe³⁺", "Cu⁺", "Ca²⁺ with NO₃⁻") and "no ions?" above CO₂; amber "( III ) ?" with a pen arrow above FeCl₃; hand line "formula → name: what does each part tell you?" at y 860.

## Departures from the design (with reasons)
- Scene 1: the nucleus is not faded separately; the whole V18 frame cross-fades on "Put them together" (the frozen frame cannot be split). The salt plate sits under the equation at 230 px tall (its 2.7 : 1 shape makes 360 px wide too small to read).
- Scene 2: neon is drawn solid (solid-ink rule), between sodium and oxygen.
- Scene 3: the group strip is a mini outline (periods 2 to 4) with the transition block as a labelled gap; the strip does not shrink to the top right (scene 4 needs the full width for the counter).
- Scene 4: the counter starts empty with "?" readouts (nothing to total yet); the salt plate is a small thumbnail beside "no overall charge".
- Scene 8: the counter scene for CaCl₂ and the group outline are two stages in one scene (stage change on "back to rust"); the rusty nail sits as a thumbnail above the transition block.
- Scene 9: the "2 : 3, why?" hook chip is not re-ticked (it is not on this board); the closing chip is one line.
- Scene 11: the sulfate example tile is on the board from the first frame (fill rule); the six tiles write in on cue.
- Scene 13: the three steps are hand-written lines; the crossed examples are solid ink, struck in red.
- Scene 18: the "( III )" tag is solid amber, not faint; a hand line under the cards fills the lower board.
- Key notes: the memory card sits under the notes (full width) with an Al³⁺ O²⁻ → Al₂O₃ example at the right.
- Series pattern kept (Card, QTag, PauseHoldR, Givens, Chip, Framed), as V17 and V21.

## Cue check
All cue phrases resolve at module load. Spoken letter formulae are cued as words ("m g c l two", "f e two o three", "In f e c l three", "close bracket three"). Repeated phrases chosen to be unique: scene 3 "and plus three", "and minus one"; scene 6 "cross them over" vs "Cross over, cancel" (the memory line); scene 11 "charge of minus one" vs "plus one". Countdowns: 3 s ring full from "Have a think"; 10 s rings full from "Pause here".

## Checks made without stills
The server-side render harness (`work/tsc-scope/c18/ssr/`) rendered every scene at 11 points (209 frames): no runtime errors. The text-box lint (real font widths, plate boxes) found and I fixed: the rust closing chips over the counter's stepper label, and the copper-oxide plates touching each other and the right edge. Remaining hits are only the frozen V18 heading under the redrawn identical heading in the first 16 frames. Shape-against-shape overlaps (counter pans against left-column text) were checked by coordinates, not by image.

## For root at playback speed (and in the first sheet)
- Scene 1: the cross-fade from V18's frame to the salt board on "Put them together".
- Scene 2: the sodium electron lifting off and the outer ring vanishing; oxygen's two electrons arriving.
- Scenes 4, 5, 9, 10, 12: card drops and bar tilts (16-frame ease); the 2 : 3 search pace in scene 5 (steps 10 and 50 frames after "We need the total", then "give minus six").
- Scene 8: the stage change on "back to rust".
- Frame fullness: scene 13 (method) and the feedback boards are text-led; check the bare-paper measure.

## Grade fix pass (30 November 2026, Claude build agent)
The first grade run failed (4 failures: hook with no 44 px line and 65% bare; variable-charge 65% bare; feedback-1 67% bare). Chemistry is unchanged, and the applied fixes from the independent science review are kept (the attempt and feedback wording, the rust closing chips).
- Scene 1 (hook): the salt board is larger: "Na⁺ + Cl⁻ → NaCl" at 72 px, the tally at 52 px, salt plate 300 px tall, the caption at 46 px, and "1 : 1" moved under NaCl so it is clear of the tally. The rust side now writes "rust contains an iron oxide" (48 px) on "Rust is different". The rusty nail is 240 px tall (about 810 px wide), "Fe₂O₃" is at 72 px with the red pen ring round it, then "rust also holds water" and the "2 : 3, why?" chip. The closing line is centred at 48 px.
- Scene 8 (variable-charge, rust board): the group outline is narrower (cell 112 px), so the rusty nail now stands at the top right at 195 px with "iron oxide in rust" (44 px), solid from the board's first frame (it was a 70 px sliver). The iron card ("iron (Fe)", "transition metal") sits at the lower left and arrives on "Iron is a transition metal". Its "lose 2" and "lose 3" arrows and the Fe²⁺ and Fe³⁺ cards still land on their cues. The tags and chips sit in the right column, and the red pen ring follows the new transition block.
- Scene 15 (feedback-1): the ion counter re-levels each answer: Mg²⁺ against N³⁻ steps to 3 : 2 ("sum 0" with a tick on "M g three N two"), then Al³⁺ against SO₄²⁻ steps to 2 : 3. The 140 px magnesium ribbon was dropped because the counter's readouts need that space, and the counter is the better picture for this feedback. The amber tag is now "3 of the whole ion" (42 px), and the red tag "brackets around the whole ion" moved to y 910 (44 px) so it clears the stepper label.
- Scene 16 (attempt-2): the two copper oxide plates are 180 px tall (were 130 px), with 36 px captions, and stay clear of the ring.
- Grade runs: 2 of 4.

Final grade: `Result: PASS WITH WARNINGS (0 failures, 4 warnings). Checked 2026-11-30 12:13 UTC.` I looked at the sheet; nothing overlaps or is clipped in the sampled frames.

Remaining (warnings only): sparse frames in hook (54%), shortcut (58%) and brackets (52%), plus "few pictures" (6 of 14 teaching frames). Shortcut and brackets are formula boards, and the memory card or slip in each only arrives on its late cue. Not yet done: the dense 3 s sweep, a check of the new layouts at playback speed, and timing against the measured take once it is voiced.

## Grade A polish pass (30 November 2026, Claude build agent)
Fills the sparse frames and adds pictures. Chemistry and narration cues are unchanged. Scene 18 (the handoff that V20 opens on) is untouched.
- Scene 1 (hook): the new heading writes on with the board on "Put them together" (it was on the last word, so the top band sat empty for most of the hook; same call as V20's hook). The rust plate is 250 px (was 240) with its labels moved down to match.
- Scene 6 (shortcut): under "Al₂O₃" the ions it stands for drop in (two Al³⁺ and three O²⁻ cards) with "2 × (+3) = +6   3 × (−2) = −6   sum 0": the "check for zero" step shown on the aluminium case. The MgO tags "simplest ratio of ions: 1 : 1" and "+2 − 2 = 0" now sit under MgO (they were placed at x 1480 and would have run off the right edge when they appeared). The memory card is lower (y 892).
- Scene 12 (brackets): the counter is higher (pivot y 440, readouts y 262). Below it, a nitrate tile (the NO₃⁻ group with its atom sketch) is on screen from the first frame; a second tile drops in on "need two nitrate"; on "two outside" the second fades and amber brackets with an outside "2" close round the first, tagged "two whole nitrate ions" (the design's merge into one bracketed tile). The red "not 32 oxygens" tag moved under "CaNO₃₂".
- Scene 17 (feedback-2): the CuO and Cu₂O plates are 124 px (were 84 px), labelled "CuO (black)" and "Cu₂O (red)", so the frame carries a picture.
- Grade runs: 2 of 3 in this pass.

Final grade: `Result: PASS (0 failures, 0 warnings). Checked 2026-11-30 12:26 UTC.` Picture share now 7 of 14 teaching frames (the threshold). I looked at the sheet: nothing overlaps or is clipped in the sampled frames. Still to do: the dense 3 s sweep and a playback-speed check of the bracket merge in scene 12 and the shortcut ion row in scene 6.
