# chem-y11-m1-v25 build notes (covalent networks and allotropes)

Built 30 Nov 2026 by a Claude build agent. **Built on PROVISIONAL timing** (`work/chem-prebuild/c-y11-m1-v25/lesson.json`; `common.ts` has `PROVISIONAL = true` and the switch comment to `docs/production/claude-pm/lessons/c-y11-m1-v25/measured/lesson.json`).

**grade pending: stills lock held by voicing.**

Frames (provisional timing, global, 30 fps) root should inspect first: 120 (hook), 1669 (molecular or network), 3624 (graphite), 4443 (heat test), 6947 (silicon dioxide), 12785 (final frame). No `grade:explainer` run and no stills were rendered (root instruction: the lock is Codex's for voicing). Checks done instead are listed under "Verification".

## Files

- `src/explainer/lessons/chem-y11-m1-v25/common.ts`: provisional lesson lookups (`cue`, `K`, `hold`, `dur`, `mono`), plates with measured alpha boxes, the data table (Mohs, bonds and free electrons per carbon, temperatures, the 4 : 8 patch).
- `parts.tsx`: re-exports the V21 parts chain; new `Net3` ball-and-stick for any element (C charcoal, Si tan, O red-brown, H, halogens, S, N; solid at every depth), structure builders (diamond 29 C, graphite 3 AB-stacked sheets 2.36 bond lengths apart, SiO2 17 Si + 16 O, SiC, C60 truncated icosahedron, CO2, water, methane), `Lens`, `MohsBar`/`MohsMark`, `PropTable`, `HSlider`, `BoilStrip`/`StripMark`, `Scratch`, `WeakLine`, `EDot`. V26 and V27 import these read-only.
- `opening.tsx`: v24's final frame itself (v24's exported `SceneHandoff` frozen on its last frame, imported read-only, as V22 does with V21), over V25's redraw of the pencil, diamond and quartz at v24's exact places (`HF24`, same alpha boxes). The frozen frame fades about 1.7 s in; the plates stay. (v24 appeared in the registry while this lesson was being built; a stand-in was used first and replaced. If v24's final frame changes, the import follows it.)
- `s1.tsx` (scenes 1 to 5), `s2.tsx` (6 to 10), `s3.tsx` (11 to 16), `scenes.tsx`, `config.ts` (key notes at least 1350 frames), `assets.ts`.
- Registry: import and `config_y11c_m1v25` added after `config_y11c_m1v23` in `src/explainer/registry.ts`.
- Scoped typecheck: `work/tsc-scope/tsconfig.c11-m1-v25.json` (no errors in v25 files; the only errors are pre-existing unused-import errors in kit.tsx, chem-m8-c03a, chem-m8-c04 and chem-y11-m1-v01/s3).
- No-browser harness copied to `work/tsc-scope/c25/ssr/` (from c18; `build.mjs` gained a `DENSE=1` 40-samples-per-scene mode; new `lint25.py` adds text-vs-lens-rim, text-vs-box-edge and text-vs-atom checks; new `cover.py` is a rough emptiness check). `work/tsc-scope/c25/cuecheck.py` and `reg.py` are the cue check and the registry edit.

## Plates (all exist; uniform scale only)

`y11c-pencil-graphite-v1.png` (alpha box 1512 x 158), `y11c-diamond-v1.png` (945 x 808), `y11c-quartz-crystal-v1.png` (493 x 1104), `y11c-dry-ice-v1.png` (1347 x 808), `y11c-sic-cutting-disc-v1.png` (865 x 594; the requested plate was delivered, so no silicon-sample fallback). Missing plates: none.

## Departures from the design (with reasons)

- Scene 1 labels the three objects ("pencil: graphite", "diamond", "sand: quartz (SiO2)") where v24's tags were, and joins the two carbon lenses with "both pure carbon" and two pen arrows instead of a bracket (v24's chip sits where the bracket would go).
- Property table: shown in scenes 3, 4, 5 and 8 (not 6, 7 and 9, where the board changes to the allotropes, the prediction and CO2). Heating cells are one line each under the header "on strong heating (normal pressure)": diamond "no melting; turns to graphite", graphite "no melting; sublimes above 3500 °C", SiO2 "melts at 1713 °C". The qualifier "at normal pressure" moved into the header so each cell fits on one line at 32 px.
- Scene 3: the tetrahedron outline is solid dashed ink (Revision 3, no faint). The diamond view is held at the yaw that spreads the four bonds furthest apart (1.3 rad) while the bond numbers show, then turns.
- Scene 5: the temperature readout shows the slider value in 100 °C steps and reads "above 3500 °C" in the top zone; "covalent bonds broken (model)" climbs gradually inside the terracotta zone only (Revision 3: no threshold). Readout labelled "(model)".
- Scene 6: the C60 ball is on screen from the first frame (an empty third lens would fail "fill from the first frame"); on "like a soccer" its tag "60 carbons: a hollow ball" writes instead of a ring-by-ring draw-on.
- Scene 8: the Mohs bar and glass pane leave when the table's third row arrives (on "Celsius"), and the lone-pair tag leaves before the 1 : 2 frame, to keep the bottom band clear. The Sources tag reads "CRC via PubChem".
- Scene 9: the quartz plate holds the right half until "Silicon makes four", then the Si-O lens replaces it (the right half would otherwise be empty for about 20 s).
- Handoff (final frame, v26 opens on it): adds two small lenses at the left ("network solid: melting breaks covalent bonds", "molecular: boiling separates whole molecules") so the final frame is not 40% empty; strip 25 °C dashed line, marks "water 100 °C" and "methane −162 °C" with turning models, and the Next chip. v26's opening imports this scene frozen on its last frame.
- Feedback rows split into 3 or 4 framed lines at 42 px (the design's single 44 px rows are too wide for 1080p).
- Key notes: five one-line bullets at 34 px, the framed memory card below; cross-fades to the handoff's final frame.

## Verification (no stills)

- Cue check (`python work/tsc-scope/c25/cuecheck.py v25`): 124 cue phrases, 0 missing. Repeats: "separate molecules," (unused void cue). "Same element" was keyed to the definition's first occurrence; fixed to "Same element, different".
- Layout sweep with the SVG harness at 40 samples per scene (640 frames, every 1 to 2 s): 0 text overlaps, 0 text below 26 px, nothing in the bottom 12%, nothing past the frame edge, 0 text crossing a lens rim, box edge or atom. Fixed on the way: the strip title under the Next chip, the countdown label crossing the question card, the Mohs title over "glass about 5.5", two diamond bond numbers overlapping.
- Emptiness proxy (`cover.py`): mean cover 0.57; only frames below 0.30 are the first 4 s of feedback 2 and the handoff's first frame.

## For root to inspect first (when the lock is free)

1. Hook, about 0 to 8 s: the cross-fade from v24's frozen final frame to the hook (plates must not move).
2. Scene 2 (molecular or network), about 30 s: the two lenses, the struck chip and the two bottom tags together.
3. Scene 4 (graphite), about 105 to 120 s: the stack side view, the delocalised drift, the tester and the 2-row table.
4. Scene 5: the heat slider zone, the "(model)" readout climbing, and the in-sheet bonds disappearing.
5. Scene 8 (silicon dioxide), last 10 s: lone-pair lobes, the green patch box and the 1 : 2 framed line above the 3-row table.
6. Handoff final frame (v26's first frame).

## Playback-speed checks for root

- The structures' turning speed (yaw 0.003 to 0.008 rad per frame) and the CO2 wisp loop.
- The graphite drift: dots stay on their sheet and never cross the gap.
- Scene 4's slide test (top sheet moves 1.3 bond lengths and back) while the readout stays at 0.
- Scene 9: CO2 molecules leaving the lens on "seventy-eight degrees".
- All cue timings once the measured take replaces the provisional file.

## Fix pass, 1 Dec 2026 (review chem-build-review-2 and grade failures)

Rulings applied (root):
- Scene 8 SiO2 (review finding 1, S2/S4): the fixed 190 x 160 px "patch" box and the constant "Si 4, O 8" are gone. Departure from the design wording ("Si 4, O 8"; Numbers used): from "It's the ratio" the lens stops turning (yaw held at the cue frame), zooms in, rings the centre Si (`SIO2_C`, solid green) and its four O (`nbrs(SIO2, SIO2_C)`, dashed green rings), each O with a "½" badge, and the label reads "1 Si : 4 × ½ O = 1 : 2" with "(each O shared by 2 Si)" under it. The lone-pair lobes fade as the count arrives so the ringed atoms stay clear. `PATCH` in common.ts is now {si: 1, o: 2} (the sharing count); the framed "1 : 2, so SiO2 (a ratio, not a molecule)" line is unchanged. Checked on a still at the ratio moment (frame 7079).
- Scene 5 (finding 2): `zone = (T.graphiteZone - 25) / (4000 - 25)` (0.874), so the terracotta zone, the first broken bond and the "above 3500 °C" readout all start at the labelled 3500 °C. Checked on a still (frame 4440).

Grade fix:
- Feedback 2 (frame 13 was 63% bare before the rows arrived): the pencil and diamond plates are replaced by two structure lenses at the right, solid from the first frame: graphite's stacked sheets ("graphite: layers") and diamond's 3D network ("diamond: 3D network"). The rows, chip and red tag are unchanged.

Final grade (2 runs): `Result: PASS WITH WARNINGS (0 failures, 5 warnings)`, 30 Nov 2026 12:09 UTC. Warnings are sparse frames at 52 to 58% (molecular-or-network, diamond, carbon-dioxide, attempt-2, handoff); each has its main lens or plate on screen. Sheet looked at: every frame shows its model or plate.

## Grade A polish pass (30 November 2026, Claude build agent)
Fills the sparse teaching frames (5 warnings before). Chemistry, narration and cues are unchanged; the handoff scene (v26's opening frame) is untouched.
- Scene 2 (molecular-or-network): both lenses larger (r 210 to 230; the network lens's model u 84 to 92). In the middle band, the real substance each lens zooms into, with a dashed zoom line to its lens: dry ice "(solid CO2)" on "like carbon dioxide" (the lens's CO2 molecules) and diamond "(pure carbon)" on "A covalent network". New cue `like`.
- Scene 3 (diamond): the diamond plate is larger (h 270 to 330); the lens is larger (r 220 to 250) and starts as a close-up of one carbon's four bonds (u 136) that pulls back to the network (u 92) as it grows; a methane model ("methane, CH4") stands between the readouts and the lens from "we saw for methane" until just before the Mohs bar, the shape the tetrahedron echoes. The lens tags and the plate label sit lower (772) and leave just before the property table arrives; "scratch stops" moved above the plate.
- Scene 9 (carbon-dioxide): dry ice larger (h 200 to 250), CO2 lens r 220 to 240, quartz plate h 400 to 470, SiO2 lens r 250 to 262 (model u 52 to 56).
- Attempt 2: the diamond plate is larger and lower; a padlock-on-a-box plate ("a lock", `c4-icon-padlock-box-v1`, alpha box measured [160, 182, 1280, 1236], uniform scale) fills the lower card: the question names graphite as a lock lubricant. Not answer-bearing.
- Grade runs: 3 of 3 in this pass, plus one stills check (frames 2235 and 2500). Between runs 2 and 3 the methane model was enlarged (u 74 to 104) and the diamond lens's pulled-back zoom set to 92.

Final grade: `Result: PASS WITH WARNINGS (0 failures, 1 warnings). Checked 2026-11-30 12:55 UTC.` The one warning is the handoff at 58% (sampled 9 s in, before the strip marks and the Next chip arrive). It is left because the handoff is the final frame v26 opens on (anything added that stays would change it). I looked at the sheet: nothing overlaps or is clipped; molecular-or-network 46%, diamond 42%, carbon-dioxide 40%, attempt-2 42%; feedback-2 sits at 50% (not flagged).
