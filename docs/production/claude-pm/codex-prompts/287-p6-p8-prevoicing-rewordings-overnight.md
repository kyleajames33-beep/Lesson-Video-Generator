# Brief 287: pre-voicing rewordings from root's overnight narration check (Physics P6 to P8)

Root, 30 November 2026 (overnight). Run this before voicing the lessons it names. It adds to brief 286; it does not replace any part of it.

**P6 started voicing on 30 November at 21:25, before this brief existed.** If m6-v04 `angle`, m6-v19 `feedback-1` or m6-v19 `feedback-2` were already voiced with the old text, re-voice only those three scenes with the new text (3 speech requests); keep every other take. Root's v19 source cues match both wordings, so the lesson builds either way.

## Why

Root ran an independent physics and teaching check on the narration about to be voiced for Module 6. Module 7 and 8 results are added below when they finish. Every worked number was recomputed. No physics or arithmetic errors were found in Module 6. The items below are wording risks that would mislead a student hearing the line once.

## Rewordings (apply to the prepared `lesson.json`, production brief, voice manifest and source audit, as brief 284 did)

| Lesson | Scene | Old text | New text | Why |
| --- | --- | --- | --- | --- |
| p-y12-m6-v19 | feedback-1 | The classic slip is saying friction causes the lag. | The classic mistake is saying friction causes the lag. | In this lesson "slip" is the rotor's lag; using it for a student's error right beside the term confuses the two. |
| p-y12-m6-v19 | feedback-2 | The slip here is saying the rotor speeds back up to its old speed. | The mistake here is saying the rotor speeds back up to its old speed. | Same clash; this scene also says "more slip" and "the extra slip" in the physics sense. |
| p-y12-m6-v04 | angle | At sixty degrees, it's about two point oh eight. | At sixty degrees, it's about two point oh eight times ten to the minus fourteen newtons. | Heard alone, "two point oh eight" sounds like 2.08 N. The screen already shows the full value. |

Root has already updated the matching source cues (`src/explainer/lessons/phys-y12-m6-v19/s3.tsx`: "is saying friction causes", "here is saying the rotor", present in both wordings) and the provisional timing copy. v04 needs no source change; all of its cue phrases are kept.

None of the new text uses an em dash.

## Module 7 and Module 8 (checked; 34 of 38 lessons clean)

**1. Stale prepared input (blocker for m7-v16).** `lessons/p-y12-m7-v16/lesson.json` scene `fusion` lacks the sentence the design added on 24 November (coherence audit U-S3; `lessons/phys-y12-m7-v16.md`, last section: "The prepared inputs in `p-y12-m7-v16/` predate this edit and must be regenerated before voicing"). The built lesson keys two on-screen tags to it, so without it the measured lesson cannot render. Regenerate m7-v16's prepared inputs from the current design. The scene must read, after "one helium nucleus.":

> In these symbols, the top number is the mass number, the protons plus neutrons, and the bottom number is the atomic number, the protons.

Root compared every prepared Physics narration (m5 to m8) with the text the builds were made from. Apart from the brief 283, 284 and 286 rewordings, m7-v16 is the only stale one. (m6-v04's prepared text is the current one; root's build already uses it.)

**2. Rewordings.**

| Lesson | Scene | Old text | New text | Why |
| --- | --- | --- | --- | --- |
| p-y12-m7-v02 | fizeau | travels to a mirror eight point six kilometres away | travels to a mirror eight point six three kilometres away | The stated answer, 3.13 × 10⁸ m s⁻¹, needs 8633 m (on screen). From 8.6 km a student gets 3.12 × 10⁸. |
| p-y12-m8-v13 | memory-aid | The extra a l is for all the places it might be. | The extra letters at the end, A and L, are for all the places it might be. | "a l" is likely to be voiced as "uh el". Keeps the cue "all the places it might be". Listen to this line after voicing. |
| p-y12-m7-v14 | derivation | The station's length for the ship is v times t zero. | The station's length for the ship, the ship's length as the station measures it, is v times t zero. | By ear it sounds like the station's own length. Keeps the cue "The station's length for the ship"; adds no "gamma". |

No source change is needed for these three.

## Hand-in

Append to `docs/production/claude-pm/status.md`: the files changed per lesson, new source hashes, and confirmation that the voiced text matches this table.
