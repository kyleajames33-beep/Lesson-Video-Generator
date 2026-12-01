# Brief 291: Physics held scenes, recogniser rulings and finish-first order

Root, 1 December 2026. Read `00-standing-rules.md`, briefs 282, 284 and 286. Do not spawn sub-agents. No design edits, commits, renders or publication. Never print, log or commit a key. Voicing runs alone. If tonight's run is still going, let it finish first.

## Why

About 20 Google requests are spent per lesson, and the lessons then stop on 1 to 7 held scenes each, so no lesson finishes. Root read every held scene in the P5 hand-in (`work/brief286/hand-in.json`) and the P6 reports (`work/google-batch-voice/phys-y12-m6-v0*/*/report.json`). Most holds are not voice faults:

- **The lead gap.** Brief 282 cleans a lead of 0.08 s or more. Brief 284 ruling 2 cleans a lead under 0.04 s. A lead from 0.04 to 0.079 s (the most common value: 0.06) is cleaned by neither, so it holds.
- **Recogniser echoes.** The recogniser often repeats the last word of a chunk: "kilograms kilograms", "acceleration acceleration", "prediction prediction", "bigger circle circle", "room room", "at all all", "point up up", "pause here to to". Sometimes it repeats only the end of the word: "microseconds seconds", "particle article", "now no", "measurements measurements".
- **Homophones and symbols.** "oh" heard as "zero" (about 15 scenes), "u" as "you", "crewed" as "crude", "Thomson" as "Thompson".

## Root rulings (mark each code change "root ruling, brief 291")

1. **Lead gap.** Brief 284 ruling 2 now applies to any lead under 0.08 s, with the same conditions: every other check passes, and the first recognised word is the expected first word. Mark these "short-lead clean-up, brief 291, listen to onset".
2. **Equivalences** (a spoken match; add each to the listed equivalences):
   - "oh" and "zero";
   - the letter "u" and "you";
   - "too" and "two", only where the expected word is "too";
   - "crewed" and "crude"; "whirled" and "world"; "Thomson" and "Thompson";
   - "travelled" and "traveled" (British and American doubled l, any word);
   - "times" and "x"; "gram" and "g";
   - "put in" and "putting"; "oppose" and "are posed" (the joined or split forms).
3. **Echo rule.** One inserted recognised word directly after expected word W passes when it equals W, or when W ends with it and it has at least 3 letters, or when W is "now" and it is "no". At most one echo per W. Every other inserted, missing or number-mismatched word still fails. Record "echo, brief 291" in the take report.
4. **Finish first.** In each nightly run, spend requests first on fresh takes (up to 3 per scene) for held scenes in lessons already started. Work through them from the fewest holds to the most, so lessons complete. Start new lessons only with the requests left after that. This replaces starting the next P6 lesson while earlier ones are a scene or two short.

## Task

1. Add tests:
   - a 0.06 s lead with all words passing is cleaned, and the same take with a wrong first word fails;
   - "kilograms kilograms" passes, and "microseconds seconds" passes;
   - an inserted "so" after "torques" fails, and a second echo of the same word fails;
   - "oh" and "zero" pass, while "two" for an expected "to" still fails.
2. Re-check every saved take of every held P5 and P6 scene under the new rules before generating anything. Root's estimate is that this frees about 25 of 47 held scenes, and that m5-v15 completes with no new request.
3. Assemble each lesson that is now complete (measured `lesson.json`, as brief 259 did).
4. Fresh-voice the scenes that still fail, in finish-first order, within the nightly cap. Root expects these to need a real take. Some may be recognition errors, but root cannot rule on them without listening:
   - m5-v10 feedback-1 (extra "it"), feedback-2 ("signed" as "sign");
   - m5-v14 feedback-1;
   - m5-v19 memory-aid, feedback-2 ("dish" as "ish");
   - m5-v20 worked-halley; m5-v21 negative-meaning;
   - m6-v01 e-equals-v-over-d ("joule" as "dual"), gravity-check ("weight" as "white");
   - m6-v02 comparison, exit-velocity, plate-hit, feedback-2;
   - m6-v03 qed-limits, memory-aid, handoff;
   - m6-v04 hook; m6-v05 period, attempt-2; m6-v06 crossed-setup, rejected-speeds; m6-v07 inside-the-wire;
   - any scene from tonight's run (m6-v08 onward) that the new rules do not clear.

## Hand-in to `status.md`

- the tests and their results;
- per lesson: scenes cleared by rulings 1 to 3 (these go on the human listening list), scenes still held with the exact difference, and the measured `lesson.json` path and SHA-256 for each completed lesson;
- requests used and the next run's plan.

Human listening stays pending.
