# Brief 293: Physics held scenes, second round of recogniser rulings

Root, 1 December 2026. Read brief 291 and its hand-in. Do not spawn sub-agents. No design edits, commits, renders or publication. Never print, log or commit a key. Voicing runs alone. Install these before the next nightly run, so its finish-first pass benefits.

## Why

Brief 291 completed m5-v15 and m6-v07 for 0 requests. Root read every remaining hold in its hand-in. Another group is recognition only: the spoken word cannot differ, or only the recogniser's grouping differs.

## Root rulings (mark each code change "root ruling, brief 293")

1. **More spoken equivalences:**
   - "webers" and "webbers" ("weber" and "webber");
   - "nought" and "zero" (as "oh" and "zero" in brief 291);
   - "roles" and "rolls";
   - "halve" and "half" (one sound).
2. **Possessive split.** An expected token ending in "'s" matches the recognised pair of its stem followed by "s" (for example "one's" and "one s"), or the stem alone ("proton's" and "proton", "loop's" and "loop"). Apply this before the number comparison, so "one's" never counts as an extra "one".
3. **Number grouping.** If the expected and recognised number sequences hold the same tokens in the same order and differ only in where the group separators fall, the number check passes. For example, "three point zero one hundred fifty" and "three point zero | one hundred fifty" pass, while an added, missing or changed number token still fails.

Everything else still fails as now. That includes an inserted "but" at the start of a sentence (m6-v03, m6-v08 and m6-v09 each have one), "wire" heard as "y", "wins" heard as "winds", "end" heard as "and", and every changed number.

## Task

1. Add tests:
   - "webbers" and "zero" for "nought" pass;
   - "one s" for "one's" passes and adds no number;
   - grouping-only number differences pass, while an extra "one" still fails;
   - an inserted "but" still fails.
2. Re-check every held scene's saved takes under the new rules first, at no request cost. Assemble any lesson that completes.
3. The next nightly run continues finish-first, as brief 291 set up.

## Hand-in to `status.md`

Tests; per lesson: scenes cleared (these go on the listening list) and any measured `lesson.json` with its SHA-256; requests used. Human listening stays pending.
