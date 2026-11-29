# Brief 284: clear the second round of Physics P5 holds, and stop stalling on one scene at a time

Read `00-standing-rules.md`, brief 282 and brief 283. Do not spawn sub-agents. Make no design edits and no commits. Never print, log or commit a key. Voicing runs alone.

## Why (root, 29 November 2026)

Brief 283 fixed all eight target scenes. Each lesson then stopped on its next scene, so no lesson finished. Root read every report in `work/brief283/hand-in.md`. The new holds come in three kinds:

| Lesson | Scene | What failed | Fix |
|---|---|---|---|
| m5-v19 | `uses-costs` | Words pass; lead 0 s | Ruling 2 |
| m5-v23 | `memory-aid` | Words pass; lead 0.02 s | Ruling 2 |
| m5-v22 | `burn-vs-state` | "any more" heard as "anymore"; lead 0 s | Rulings 2 and 3 |
| m5-v14 | `steady-trips` | "round" heard as "around"; "too" heard as "to" | Reworded, plus ruling 3 |
| m5-v15 | `feedback-2` | "metre" heard as "metres" | Reworded |
| m5-v10 | `torque-not-force` | Extra word after the final "turn"; "weren't" heard as "won't" | Reworded |
| m5-v20 | `law-3` | "square the other" dropped; "cube" misheard | Reworded |
| m5-v21 | `zero-at-infinity` | "it has" heard as "it is"; extra word after the final "r" | Reworded |

## Root rulings (mark each code change "root ruling, brief 284")

1. **Keep going after a hold.** When a scene fails its allowed takes, record the hold and voice the lesson's remaining scenes anyway, within the nightly request cap. Report every hold in a lesson together. A lesson stays incomplete until every scene passes, and nothing is assembled from a held scene. This replaces stopping the lesson at its first hold.
2. **Lead under 0.04 s.** A take may be cleaned when all of these hold:
   - every other check passes;
   - the first recognised word equals the expected first word.

   Then add 150 ms of digital silence before the audio and a 10 ms linear fade-in from the original first sample. Apply the tail clean-up from brief 282 as before. Re-run the full check. Record "short-lead clean-up, brief 284, listen to onset" in the take report, and list these scenes in the hand-in for human listening.
3. **Equivalences.**
   - "to" and "too" are equivalent. "two" is a number and is not included.
   - A two-word phrase matches its one-word compound when joining the two expected tokens gives exactly the recognised token, for example "any more" and "anymore", or "every day" and "everyday".

   Added, missing and number-mismatched words still fail.
4. **Rewordings.** Each design's last section records the change (`lessons/phys-y12-m5-v10.md`, `v14`, `v15`, `v20`, `v21`, all headed "Revision (29 November 2026, root, brief 284)"). Update the prepared `lesson.json`, the production brief, the voice manifest and the source audit for each changed scene, the same way brief 283 did for v10. Then voice those scenes fresh, with up to 3 takes. Every other scene keeps its passing take.

## Task

1. Add tests:
   - a 0 s lead with all words passing is cleaned, and a wrong first word still fails;
   - "too" for "to" passes, and "two" for "to" fails;
   - "anymore" for "any more" passes;
   - an added trailing word still fails.
2. Re-check the saved takes of `uses-costs`, `memory-aid` and `burn-vs-state` under the new rules first. Allow up to 2 fresh takes only if none passes.
3. Voice the five reworded scenes.
4. Continue each P5 lesson's remaining unvoiced scenes (`work/brief283/pending-scene-inventory.json`) under ruling 1.
5. Build each finished lesson's measured `lesson.json` as brief 259 did. Then continue the Physics nightly order: P5, then P6 with v17a in its place, then P7 and P8.

## Kokoro (brief 281): closed

The owner listened to the pilot and rejected Kokoro. Stop all brief 281 work. Keep its files and records where they are, but do not use Kokoro for any production or plan. Do not delete the venv without asking root.

## Hand-in to `status.md`

For each lesson, report:
- every scene still held, with the exact recogniser difference;
- the scenes cleaned under ruling 2 (these need listening);
- the measured `lesson.json` path and SHA-256 once the lesson is complete.

Also report the test results. Human listening stays pending.
