# Brief 286: clear the third round of Physics P5 holds by class, not one scene at a time

Read `00-standing-rules.md` and briefs 282 to 284. Do not spawn sub-agents. Make no design edits and no commits. Never print, log or commit a key. Voicing runs alone. This brief comes before brief 285 (Azure pilot); if brief 285 is already running, let it finish first.

## Why (root, 30 November 2026)

Brief 284 finished v22 and v23 (root has switched both to measured timing). It left 21 scenes held across v10, v14, v15, v19, v20 and v21. Root read every difference in `work/brief284/hand-in.md`. Most are recurring recogniser habits, not speech faults, so this brief rules on whole classes. The rest are real voice faults (an inserted or repeated word), which get fresh takes or a rewording.

## Root rulings (mark each code change "root ruling, brief 286")

1. **Spoken algebra symbols.**
   - An expected single-letter token `u` matches a recognised `you`.
   - Two or three consecutive expected single-letter tokens match one recognised token that equals their join, for example `g m t` and `gmt`. This extends brief 284 ruling 3.
   - A recognised `little` inserted directly before an expected single-letter `m` passes. The voice is saying "little m", which is correct physics speech.
2. **Units.** After a spoken number, a unit name matches its SI symbol (`gram` and `g`, `kilogram` and `kg`, `metre` or `metres` and `m`, `second` or `seconds` and `s`, `newton` or `newtons` and `n`, `joule` or `joules` and `j`). The singular and plural of the same unit name also match each other. Number checks are unchanged: a changed number still fails.
3. **`round` and `around` are equivalent.**
4. **Articles.** A single substitution among `a`, `an` and `the` passes. An inserted or missing article still fails.
5. **No transcript.** When a scene has no recognised transcript because boundary alignment failed (v21 `negative-meaning`), allow up to 3 fresh takes.
6. **Real voice faults get fresh takes.** Allow up to 3 fresh takes for each scene below. Pick the first take that passes. Brief 282's tail clean-up and brief 284 ruling 2 (short lead) still apply.

7. **Rules for P6 to P8, from root's trap scan** (`work/trap-scan/physics-p6-p8-2026-11-30.md`, section 3). Each applies only where the expected word is the one named, as an aligned substitution.
   - **"too" and "two".** "too" matches a recognised "two", and that aligned "two" is left out of the number check. The words sound the same. This extends brief 284 ruling 3.
   - **"slip".** "slip" matches "flip" or "sleep", and "slips" matches "flips". List each scene passed this way for listening.
   - **Letter runs, generalised.** Any run of two or more expected single-letter tokens matches the same letters joined into one recognised token, in either direction. This replaces the fixed list from brief 282 and covers ruling 1's `g m t`.
   - **Acronyms.** An acronym matches its letters spelled out: emf, MeV, GeV, AC, DC, CNO, PET. This hasn't been seen yet, so confirm it on the first m6 night and report it.
   - **Lone symbol letters.** `u` matches "you", `c` matches "see" or "sea", `q` matches "queue" or "cue", `k` matches "kay", `x` matches "ex", `y` matches "why", and `i` matches "eye". Do not add r/are, b/be, t/tea, or n/and or n/in.
   - **Near homophones.** "rule" matches "roll", "rules" matches "rolls", "root" matches "route", and "roots" matches "routes".
   - **"tan".** "tan" matches "ten" or "thousand", and that aligned word is left out of the number check. List these scenes for listening.
   - **Units.** A singular SI unit word matches its plural (newton, volt, watt, amp, tesla, kelvin, joule, gram, metre, ohm).
   - **Accents.** Strip accents in `tokenize` before matching (Unicode NFKD, then remove the marks). For example, "Rømer" matches "Romer".
   - **Compounds, reversed.** One expected token matches two consecutive recognised tokens that join to it (antimatter and "anti matter", redshift and "red shift"). It never applies when either piece is a number word.
   - **Names and terms.** Add these to brief 283's term list: Broglie, Huygens, Fizeau, Foucault, Rømer, Kirchhoff, Fraunhofer, Poisson, Arago, Hafele, Keating, Penzias, Hertzsprung, Bothe, Becker, Joliot, Malus, Paschen, Lyman, Rydberg, Balmer, Marsden, Millikan, Schrödinger, muon, lepton, hadron, baryon, meson and gluon. For words of 5 letters or fewer, allow an edit distance of 1 only, so "muon" can never pass as "moon".

   Not rulings: "halve" for "have", "has" for "is", and words added at a scene's start or end. These still fail.

Everything else stays as before: added, missing and number-changed words still fail.

## Pre-voicing rewordings for P6 to P8

Root accepted 32 rewordings from the trap scan, with two adjusted (m6-v05 and m8-v16). Each affected design now ends with a section headed "Revision (30 November 2026, root, brief 286): pre-voicing rewording". There are 28 designs across m6, m7 and m8, including m6-v17a. Every cue phrase stays at the same occurrence.

Before voicing each of those lessons, update its prepared `lesson.json`, production brief, voice manifest and source audit, as brief 284 did. These lessons are not voiced yet, so no take is lost.

## Scene plan

| Lesson | Scene | Difference in brief 284 | Action |
|---|---|---|---|
| v19 | `near-earth` | "crewed" heard as "crude" | Reworded |
| v19 | `memory-aid` | "conditions" heard as "reconditions" | Reworded |
| v19 | `feedback-1` | "g m t" heard as "gmt" | Ruling 1: re-check saved take |
| v19 | `feedback-2` | "dish" heard as "ish" | Reworded |
| v20 | `worked-halley` | "years" repeated; "comet's" heard as "comments of" | Reworded, fresh takes |
| v21 | `negative-meaning` | No transcript | Ruling 5 |
| v21 | `mgh-limit` | "little" before "m" | Ruling 1: re-check saved take |
| v21 | `memory-aid` | "u" heard as "you" | Ruling 1: re-check, then lead clean-up |
| v21 | `feedback-2` | "u" heard as "you" | Ruling 1: re-check, then lead clean-up |
| v10 | `two-slips` | "but" inserted at the start; "slip" heard as "flip" | Ruling 6 |
| v10 | `feedback-1` | "gram" as "g"; "the" missing; "rule" heard as "roll" | Ruling 2, reworded ("ruler") |
| v10 | `attempt-2` | "metre" as "metres"; "you" inserted near "Pause here" | Reworded, ruling 6 |
| v10 | `feedback-2` | "too" heard as "two"; "so" added at the end | Reworded, ruling 6 |
| v10 | `handoff` | "round" as "around" | Ruling 3: re-check saved take |
| v15 | `handoff` | "measurements" repeated | Ruling 6 |
| v14 | `ramp-mistake` | "A" heard as "The"; lead 0.02 s | Ruling 4, then brief 284 ruling 2 |
| v14 | `feedback-1` | "tan" heard as "ten" (number clash); "good good" added at the end | Reworded ("the tangent of"), ruling 6 |
| v14 | `handoff` | "round" as "around" | Ruling 3: re-check saved take |

The rewordings are in each design's last section, headed "Revision (30 November 2026, root, brief 286)" (`lessons/phys-y12-m5-v10.md`, `v14`, `v19`, `v20`). Update the prepared `lesson.json`, production brief, voice manifest and source audit for each changed scene, as brief 284 did. Root has already updated the matching source cue phrases.

## Task

1. Add tests:
   - "you" for an expected "u" passes, and "you" for an expected "the" fails;
   - "gmt" for "g m t" passes;
   - "little" before "m" passes, and "little" anywhere else fails;
   - "g" for "gram" after a number passes, and "metres" for "metre" passes;
   - "around" for "round" passes;
   - "the" for "a" passes, and an inserted "the" fails;
   - a changed number still fails;
   - "two" for "too" passes and is left out of the number check;
   - "flip" for "slip" passes;
   - "e m f" for "emf" passes;
   - "Romer" for "Rømer" passes;
   - "anti matter" for "antimatter" passes, and "half two" for "halftwo" (a number piece) fails;
   - "moon" for "muon" fails;
   - "and" for "n" fails.
2. Re-check every saved take of the held scenes under the new rules first.
3. Voice the reworded scenes and the ruling 5 and 6 scenes, with up to 3 takes each.
4. Build each finished lesson's measured `lesson.json`, as brief 259 did.
5. Continue the Physics nightly order within the daily cap: P6 with v17a in its place, then P7 and P8. Do not hold P6 while P5 scenes are being fixed.

## Hand-in to `status.md`

For each lesson, report:
- each scene's result, and the ruling or take that passed it;
- any scene still held, with the exact recogniser difference;
- the scenes cleaned under brief 284 ruling 2 (these need listening);
- the measured `lesson.json` path and SHA-256 once the lesson is complete.

Also report the test results. Human listening stays pending.
