# Brief 292: voice bio-m8-p01 (ElevenLabs), the last unvoiced Year 12 Biology lesson

Root, 1 December 2026. Read `00-standing-rules.md` and briefs 194 and 220. Do not spawn sub-agents. No commits, renders or publication. Never print or log keys. Voicing runs alone: run this when the Google Physics run (brief 291) is not using the production lock.

## Why

The owner wants ElevenLabs used only for the remaining Year 12 Chemistry and Biology. bio-m8-p01 (lesson key `m8p01b`, the insulation model practical) is the only prepared Year 12 Chemistry or Biology lesson without measured audio. Brief 220 skipped it for a character-count mismatch (declared 5,829/5,831, actual 5,811). Root has since re-reviewed the script and made Revision 4 of `lessons/bio-m8-p01.md`.

## Revision 4 changes to carry into the prepared inputs

1. **Scene 5 is split in two** (revised after an independent build check: the prediction countdown sat after the spoken answer). Replace scene `same-start` with two scenes, in this order:
   - `same-start-prediction` (title "a quick prediction"): "Here's a quick prediction. In a room at twenty one degrees, which loses heat faster, water at sixty degrees or at forty five?" Hold: **3 s countdown** (`holdSeconds` 3, `holdKind` "countdown", `planningResponseInterval` {"countdownSeconds": 3}, and a `responseHold` in the measured lesson).
   - `same-start` (title "why the same start"): "The hotter water does, because the bigger the difference from the air, the faster heat flows out. So start timing each flask when its probe reads forty five point oh." Hold 1 s. Its last sentence is the only wording change from Revision 3. Old: "So start timing when both probes read forty five point oh." (Each flask is timed from its own 45.0 reading.)
2. Declared narration: **5,820 characters in 19 scenes** (the sum of the scene strings). The older 5,829 and 5,831 figures in the design are history.
3. Other holds: `attempt-1` and `attempt-2` stay 10 s countdowns, with a `responseHold` each, as `m8p02b` had. `key-notes` holds **45 s**. Record all the holds in the production brief's hold fields.

Update `lessons/m8p01b/lesson.json`, the production brief, the voice manifest and the source audit, as brief 284 did. Run `node scripts/check-recording-gate.mjs` for m8p01b and confirm the source comparison and count pass before any request.

## Voice

Use the same ElevenLabs voice, model, settings (`lessons/m8p01b/request-options.json`) and pipeline as briefs 194 and 220, with the billed-character tally. Do not read the account balance. About 5,820 characters. If ElevenLabs refuses for quota, stop: make no retries and no other provider, and report it (it waits for the monthly reset). Write `lessons/m8p01b/measured/` as brief 220 did, and validate the alignment, the cues and the caption export.

Pronunciation (design, Review notes): "forty five point oh" is said as written; "point six", "point three" and "point nine" have no leading zero; "endotherm" is "EN-doh-therm".

## Hand-in to `status.md`

Files changed with hashes, the recording-gate result, characters, seconds, billed characters, the cue result and the measured `lesson.json` path and SHA-256. Human listening stays pending.
