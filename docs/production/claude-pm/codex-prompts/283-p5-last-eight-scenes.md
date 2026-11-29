# Brief 283: finish the last eight held Physics scenes (three checker rulings, one rewording)

Read `00-standing-rules.md` and brief 282. Do not spawn sub-agents. Make no design edits and no commits. Never print, log or commit a key. Voicing runs alone. This brief comes before the Kokoro pilot (brief 281).

## Why (root, 29 November 2026)

Root read every take report in `work/brief282/round2` to `round5` for the eight held scenes. Six of them are held by checker strictness, not bad speech:

| Lesson | Scene | What actually failed |
|---|---|---|
| m5-v14 | `slower` | Words pass; lead 0.02, 0.06 or 0 s |
| m5-v15 | `feedback-1` | Words pass; lead 0.06, 0.02 or 0.06 s |
| m5-v19 | `equatorial-plane` | Words pass; lead 0.06, 0, 0.06 or 0.04 s |
| m5-v22 | `potential` | Words pass; lead 0.04, 0.061 or 0.04 s |
| m5-v21 | `finite-total` | The recogniser hears the Australian "pull" as "pool" |
| m5-v23 | `assumptions` | The same pull/pool problem, plus the lead |
| m5-v20 | `law-1-ellipse` | The recogniser misspells "aphelion" and "perihelion" (for example "athhelion", "perahelion", "aft helium") |
| m5-v10 | `seesaw-pivot` | Google repeats "uniform" in every take; this one is reworded, see below |

## Root rulings (they extend brief 282; mark each code change "root ruling, brief 283")

1. **Lead threshold for edge clean-up: 0.04 s, down from 0.08 s.** Every other condition from brief 282 still applies: all other checks pass, the fade stays outside words, and 120 ms of silence is added. A lead under 0.04 s still fails.
2. **"pull" and "pool" are equivalent.** Add this to the equivalence list. "pool" is not a word in any Physics design, so a real "pool" cannot be lost.
3. **Recogniser misspellings of named technical terms.**
   - For each word in a short technical-term list, accept recognised tokens if, after joining up to two adjacent tokens, they are within edit distance 3 of the expected word.
   - The list starts with "aphelion", "perihelion", "geostationary", "geosynchronous", "centripetal" and "Kepler".
   - Record each accepted match in the take report.
   - Added or missing ordinary words still fail.
4. **m5-v10 `seesaw-pivot` is reworded** in design Revision 3b (`lessons/phys-y12-m5-v10.md`, last section):
   - Old: "...and the seesaw's own weight, which acts at its centre because it's uniform."
   - New: "...and the seesaw's own weight. The seesaw is uniform, so its weight acts at its centre."

   Update the prepared `lesson.json`, the production brief, the voice manifest and the source audit for this scene, the same way brief 259 prepares text. Then voice the scene fresh. Its other scenes keep their passing takes.

## Task

1. Add tests for rulings 1 to 3:
   - a 0.04 s lead with words passing is cleaned and passes;
   - a 0.03 s lead still fails;
   - "pool" for "pull" passes;
   - "athhelion" and "aft helium" for "aphelion" pass;
   - an added "little" or an added "see you in the next one" still fails.
2. Re-check every saved take of the seven unchanged scenes under the new rules first. Use the best passing take. Only if none passes, allow up to 2 fresh takes.
3. Voice the reworded v10 scene, allowing up to 3 takes.
4. Build each finished lesson's measured `lesson.json` exactly as brief 259 did. Then continue the Physics nightly order (m5 first, then m6 with v17a in its place, then m7 and m8).
5. Then resume brief 281 when production is idle. On its launch failure: the "system cannot find the file" came from the Volta Node launcher. Call the venv's Python directly (`work/brief281/venv/Scripts/python.exe -m pip ...`) rather than going through a Node helper. The routing clarification in `status.md` stands: current Google Physics, Google Maths Standard and one ElevenLabs Biology or Chemistry scene.

## Hand-in to `status.md`

For each of the eight lessons, report:
- the scene's result and which ruling or take passed it;
- the measured `lesson.json` path and SHA-256.

Also report the test results and any scene still held, with the exact recogniser difference. Human listening stays pending.
