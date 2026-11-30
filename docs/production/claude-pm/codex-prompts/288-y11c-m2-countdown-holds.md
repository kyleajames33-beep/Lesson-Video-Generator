# Brief 288: Year 11 Chemistry Module 2, three countdown holds in the prepared inputs

Root, 1 December 2026 (overnight). Small data correction before these lessons are voiced. No narration text changes, so no audio is affected.

## Why

Root built chem-y11-m2-v09, v10 and v11 overnight on provisional timing. The builders and an independent review both found that the prepared `lesson.json` holds do not match the designs' prediction countdowns. The built scenes already draw the countdown ring once the hold exists.

## Corrections (in `docs/production/claude-pm/lessons/c-y11-m2-vNN/lesson.json`, and the matching production brief and voice manifest fields if they carry holds)

| Lesson | Scene | Change |
| --- | --- | --- |
| c-y11-m2-v09 | `prediction` | `holdSeconds` 0, `holdKind` "visual", remove `planningResponseInterval` |
| c-y11-m2-v09 | `runs-prediction` | `holdSeconds` 3, `holdKind` "countdown", `planningResponseInterval` {"countdownSeconds": 3} |
| c-y11-m2-v10 | `which-concentrated` | `holdSeconds` 3, `holdKind` "countdown", `planningResponseInterval` {"countdownSeconds": 3} |
| c-y11-m2-v11 | `three-labels` | `holdSeconds` 3, `holdKind` "countdown", `planningResponseInterval` {"countdownSeconds": 3} |

Added after the second review (same night):

| Lesson | Scene | Change |
| --- | --- | --- |
| c-y11-m2-v07 | `hook-prediction` | `holdSeconds` 3, `holdKind` "countdown", `planningResponseInterval` {"countdownSeconds": 3} |
| c-y11-m2-v08 | `hook-prediction` | `holdSeconds` 3, `holdKind` "countdown", `planningResponseInterval` {"countdownSeconds": 3} |
| c-y11-m2-v13 | `hook-prediction` | `holdSeconds` 3, `holdKind` "countdown", `planningResponseInterval` {"countdownSeconds": 3} (if the design asks for a prediction countdown) |
| c-y11-m2-v14 | `hook-prediction` | same as v13 |
| c-y11-m2-v16 | scene 1 (the design's prediction scene) | `holdSeconds` 3, countdown, as above |
| c-y11-m2-v17 | scene 1 (the design's prediction scene) | `holdSeconds` 3, countdown, as above |

One narration rewording (c-y11-m2-v07 `attempt-2`, before voicing): "C u plus two A g N O three makes C u N O three twice, plus two A g." becomes "C u plus two A g N O three makes copper nitrate plus two A g." Heard aloud, "C u N O three twice" sounds like two units of CuNO₃; the full equation stays on the question card. No source cue uses the old words. Update the production brief, voice manifest and source audit as brief 284 did.

Second narration rewording (c-y11-m2-v15 `feedback-2`, before voicing): replace "silver nitrate and sodium nitrate" with "silver nitrate and other dissolved salts" (the question never mentions sodium). Root will confirm the build's cues after your hand-in.

Check each against its design (`lessons/chem-y11-m2-v09.md`, `v10.md`, `v11.md`) before writing. Optional: the `key-notes` scene titles say "about 60 seconds"; the designs and builds use a 45 s hold.

Root has applied the same holds to its provisional copies in `work/chem-prebuild/`.

## Hand-in

Append to `docs/production/claude-pm/status.md`: the files changed and their new hashes.
