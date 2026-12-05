# Brief 297: Physics m6-v06 and m6-v09, one rewording each (after the brief 296 v11 run)

Root, 6 December 2026. Read brief 296 and its hand-in. Do not spawn sub-agents. No design edits, commits, renders or publication. Never print, log or commit a key. Voicing runs alone.

## Why

Brief 296 left one held scene in each lesson, and no saved take passes:

- **v09 `turning`.** In every take the recogniser drops the "A" in the symbol pair "B A" (word 36), and one take inserts an extra "a" near "minus B A" (word 80). A spoken "times" between symbols already passes (brief 296), so the scene now says "B times A".
- **v06 `rejected-speeds`.** fresh-1 fails only on an inserted "a" before "four" ("to four" heard as "to a four"). Root does not add an article exemption. The phrase is reworded so no "to" sits before the number.

v09 blocks the voiced, rendered m6-v10. Release order is v09, then v10.

## Rewordings (exact; apply as brief 296 applied its v11 joins)

Change only these sentences. Apply each change everywhere that scene's narration is stored. None of these words is in a cue phrase:

- the v09 `turning` cues in `src/explainer/lessons/phys-y12-m6-v09/s1.tsx:176`;
- the v06 `rejected-speeds` cues in `src/explainer/lessons/phys-y12-m6-v06/s2.tsx:28`, where "Double the speed" stays.

No em dashes.

**v09 turning**

Old:
> and the flux is the biggest it can be, B A.

New:
> and the flux is the biggest it can be, B times A.

Old:
> Turned right round, it's minus B A.

New:
> Turned right round, it's minus B times A.

**v06 rejected-speeds**

Old:
> Double the speed, to four times ten to the five.

New:
> Double the speed, making it four times ten to the five.

## Task

1. Apply the rewordings. Confirm that the recording gate passes and that the other scenes and passing caches are unchanged.
2. Order in tonight's scheduled run (6 December, 19:00):
   1. Brief 296's v11 worker first, as already queued.
   2. Then v09 `turning`.
   3. Then v06 `rejected-speeds`.
   4. Then the normal finish-first continuation.
3. Voicing limits: at most 3 fresh takes per scene and 6 requests in total, with single requests only (no batching). All rulings to date apply, including brief 296 ruling 3 (edge clean-up).
4. If a scene passes, assemble its lesson. For v09, use the brief 296 selection for `feedback-1` (fresh-2). For v06, use `worked-selector` fresh-1.
5. If all 3 takes of a scene fail, hold it with its exact failures. Do not add exemptions.

## Hand-in to `status.md`

- the rewording diff locations;
- per scene: takes, result and chosen take;
- each measured `lesson.json` with its SHA-256;
- requests used.

Human listening stays pending.
