# bio-m8-p01 (Biology practical: insulation model, wrapped and bare flasks): new build, 1 Dec 2026

Composition `Explainer-bio-m8-p01`, lesson key m8p01b, design `docs/production/claude-pm/lessons/bio-m8-p01.md` Revision 4.

**Built on PROVISIONAL timing.** `common.ts` imports `work/bio-prebuild/m8p01b/lesson.json` (estimated word times) with `export const PROVISIONAL = true;` and the comment `// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/m8p01b/measured/lesson.json when voiced`. Every change is keyed to a spoken phrase through `cue()`/`K()`; scene lengths come from the lesson file (`dur()`, `hold()`), so the measured import re-times the video. After the switch: set `PROVISIONAL = false`, re-run the cue check below and the grade.

## Files
- `src/explainer/lessons/bio-m8-p01/`: `common.ts` (lookups, `cue`, `K`, `dur`, `hold`; example data with load-time checks that the table is T = 21 + 24e^(-kt) rounded, and that drops, rates, means, spreads, gap and the 39/24 differences follow; the two worded questions; step rail labels), `assets.ts` (10 plates, alpha boxes and feature points measured 1 Dec from gridded views: flask base, lid, probe strip, cable connector, water line, side lines, wool, inner half-width per height; cylinder lip, bore and floor; beaker inner walls and floor), `parts.tsx` (Flask: the bare plate cut into body, lid and probe-plus-cable regions so the lid and probe can drop in on cue, the wrapped plate wiping on over the body, a coded water tint; Readout; SideHeat; StepRail top right; ItemCard; Watch; Clock; VBracket; StillAir magnifier; PenLink), `s1.tsx` (scenes 1 to 6), `s2.tsx` (7 to 12), `s3.tsx` (13a to 15), `scenes.tsx`, `config.ts` (key-notes hold `Math.max(1350, d)`, 45 s).
- Read-only imports: `bio-m8-g01/board` (board pieces), `m8-shared/parts` (HeatArrows, LoopRing, ringPt, EvapDots, WARM), `bio-m5-g01/board` (NotesBoard), `bio-m8-b02/s3` (SceneNotes, for the opening frame).
- `src/explainer/registry.ts`: `import {config_m8p01b} from './lessons/bio-m8-p01/config';` after the m8p02b import, and `config_m8p01b` after `config_m8p02b` in the list.
- `work/tsc-scope/tsconfig.bio-m8-p01.json` (scoped typecheck: 0 errors in this lesson).

## Handoff frames
- Opens on bio-m8-b02's real final frame: b02's key-notes board (`SceneNotes` from `bio-m8-b02/s3`, frozen with `Freeze`), dissolving into the hook board over frames 4 to 22 (first word at frame 11).
- This lesson's final frame is its key-notes board; exported from `s3.tsx` as `FinalFrameP01` (with `NOTES_P01`, `AID_P01`, `AID_TAG_P01`) for bio-m8-b03 to open on.

## Plates
All design-named plates exist under `public/assets/` and were inspected on a gridded paper board: koala, seal and pup, bare and wrapped flasks (one shared 2000 canvas, so they align exactly), sun, heater, measuring cylinder, stopwatch, beaker, conical flask. None missing. All placed at uniform scale (anchor-based `PlateAt` or the board's `Pic`/`PicH`); none stretched. No people, hands or faces: the cylinder pours by a coded tilt about its lip.

## Departures from the design (with reasons)
- **Step rail** sits top right (y 12 to 54) on every method scene, not top left, so the title keeps the top left and nothing sits in the bottom 12% of the frame.
- **Scene 4 set-up:** the bare plate is drawn without its lid and probe until "card lid" and "temperature probe", so water is poured into an open flask and the lid and probe drop into place as narrated ("apparatus behaves as narrated"). The design poured into flasks that already showed lids. A thin gap shows where the probe strip is cut from the plate until the probe drops in.
- **Scenes 5a and 5b (root ruling, 1 Dec: the scene splits).** `same-start-prediction` and `same-start` draw one shared board (`SameStartBoard`). 5a shows the room chip, the two flasks reading 60 and 45 °C, the question card and the Predict chip, then the kit countdown on its `responseHold`, shown full from "or at forty five". Nothing on it gives the answer. 5b starts on the identical board (question already written, no ring). From "The hotter water does" it adds the heat arrows, the difference chips and the answer line. On "start timing" the left 60 °C flask becomes the wrapped flask. Each readout settles to 45.0 on its own cue ("reads forty five", "point oh") with its own "t = 0 at 45.0 °C" chip. The only change at the cut is the explainer shell's standard scene cross-fade and settle.
- **Scene 6:** the 20-minute run ends on "thirty two point nine"; the wrapped readout reaches 38.8 at the same moment (the flasks cool together), but its table cell and ring wait for "thirty eight point eight".
- **Scene 7:** axes are solid from the first frame (main visual filled); tick numbers and axis labels write on "along the bottom" and "up the side".
- **Scene 8:** the drop brackets are shown one at a time (both sit at 20 min); working lines say "bare: 12.1 ÷ 20" and "wrapped: 6.2 ÷ 20" with framed rates.
- **Scene 9:** the drops table has no spread column; spread chips sit beside the rows. The gap bracket sits on the bar pair.
- **Scene 10:** raised and wet are both shown on the koala fur magnifier (the narration says "Real fur can also be raised, or get wet"), not on a wool crop.
- **Scene 11:** one card at a time with collapsed heading chips; the accuracy picture is a coded close-up inset of the probe tip moving to the glass and back (the plate's own probe cannot move), with the flask readout dropping 40.2 to 39.7 and recovering.
- **Scene 12:** row pictures: beaker with a warm tint and wisps; conical flask with its rim ringed on "check flasks"; a small bare flask with a puddle that is mopped away and a green "kept apart" bracket between the puddle and the probe connector.
- **Attempt 2:** shows the two flask plates labelled only "bare" and "wrapped in wool" (no volumes or temperatures, which would point at the answer).
- **Key notes:** six one-line notes at 40 px (design's five longer notes trimmed to their core facts; risk kept as its own line). Memory card as designed.

## Cue check
All 133 cue phrases resolve (19 scenes after the 5a/5b split) in the provisional file (script check, 0 missing). Repeated phrases keyed to the intended occurrence: "still air" (insulation-model, first of three). The measured take must keep the same words; re-run the check after the switch.

## Open issues for root
- None in this build. The same-start countdown issue is resolved by the 5a/5b split. The ring is no longer conditional.

## Check at playback speed
- Hook: b02 board dissolve; koala and seal shrinking left as the wrapped flask enters, then the bare one; readouts counting down with the clock; side heat arrows.
- Scene 2: magnifier hairs, still-air dot pulse, heat arrows slowing; pen links.
- Scene 4: cylinder fill, tilt, stream and return, twice (sped up); wrap wipe; lid and probe drop-in.
- Scenes 5a to 5b: the cut between them (same board, shell cross-fade only); readouts settling on their spoken cues; heat arrows.
- Scene 6: table rows filling during the run; heading ellipses.
- Scene 7: points flying from the table; curves drawing.
- Scene 8: tangents; the marker sliding with the shrinking difference.
- Scene 11: probe tip moving to the glass and back with the readout.

## Grade
Grade: pending (stills lock held by the nightly voicing run). No stills, sheet or dense sweep rendered yet; root runs `npm run -s grade:explainer -- Explainer-bio-m8-p01 --no-lock` through `work/tsc-scope/withlock.sh` after voicing. Not yet an A: layout was checked from source geometry only.

## Look at first on the sheet
- Scene 4: the set-up card height against the crossed thumbnails (y 784 to 922); the cylinder tilt pose; the probe-strip gap before the probe drops in.
- Scene 2: the koala, magnifier, map card and the small flask pair for overlaps and empty space.
- Scene 8: rate working panel width (44 px framed lines in a 534 px panel) and the marker label near the panel.
- Attempt 2: question text at 42 px against the demands at y 680.
- Feedback 2: 36 px table cells against row heights.
- Scene 9: spread chips at the right edge (x to about 1824).
- Hook frames 0 to 22: the b02 board dissolve.
