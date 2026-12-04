# Brief 296: Physics Module 6 held scenes, round 3 (rulings, take selection, two v11 rewordings)

Root, 5 December 2026. Read briefs 291 and 293 and their hand-ins. Do not spawn sub-agents. No design edits, commits, renders or publication. Never print, log or commit a key. Voicing runs alone. Install this before tonight's nightly run and run it first, ahead of the m6-v13 continuation.

## Why

Four lessons block releases: m6-v09 (flux) blocks the voiced m6-v10, and m6-v11 (Lenz) blocks the voiced m6-v12. m6-v06 and m6-v08 are held too. Root read all three saved takes of every held scene (`work/brief291/phys-y12-m6-v{06,08,09,11}/*/fresh-*`).

- **v06, v08, v09.** Each held scene already has a take whose only faults are recogniser mishearings or an edge (silence) fault.
- **v11.** Both scenes repeat the last word of a sentence in every take ("pole. pole.", "pole. hole.", "instead. instead.", "escape. shape."). Root reads this as a real voice echo at full stops, so these scenes are reworded, not ruled through.

## Root rulings (mark each code change "root ruling, brief 296")

1. **More spoken equivalences, recognition only.** Listening is still required, as in brief 291.
   - "wire" and "y". This reverses brief 293 for this word only. All three v08 takes give "y" for all five "wire" tokens, which is a recogniser habit, not five wrong words.
   - "cos" and "caused" (one sound in this voice).
   - "brakes" and "breaks".
   - "Q E" or "Q times E" for "q E", and "Q V B" or "Q times V times B" for "q v B": a spoken "times" between symbol letters is allowed.
2. **Take selection across saved takes.** For each held scene, re-check every saved take (fresh-1 to fresh-3) under all rules to date, at no request cost. Use the first take that passes; take order is the tiebreak. Root expects:
   - v06 worked-selector: fresh-1
   - v06 rejected-speeds: fresh-1
   - v08 force-size: fresh-3
   - v09 turning: fresh-1
   - v09 feedback-1: fresh-3

   If one of these fails, report its exact failures. Do not request a new take for it.
3. **Edge faults on a selected take.** If the first and last recognised words are correct (or an allowed equivalence), the existing edge clean-up may pad to the 0.1 s lead and tail and apply its short fade. A take whose first word is clipped still fails.
4. **Sentence-end echo stays a failure.** A recognised word right after a full stop that repeats the previous word, or rhymes with it, fails as now. Do not add an echo exemption.

## v11 rewordings (exact; apply as brief 287 applied its rewordings)

Change only these sentences. Apply each change everywhere that scene's narration is stored, then voice up to three fresh takes per scene. These rewordings contain no em dashes, and every cue phrase in `src/explainer/lessons/phys-y12-m6-v11/s2.tsx` still appears (cue matching ignores case and punctuation).

**stop-and-pull**

Old:
> the coil's near end becomes a south pole. It attracts the magnet, pulling against its escape. Pushing in, the coil repels. Pulling out, it attracts. Either way, it fights the change.

New:
> the coil's near end becomes a south pole, which attracts the magnet, pulling against its escape. Pushing in, the coil repels, and pulling out, it attracts. Either way, it fights the change.

**evidence**

Old:
> pushing up on the falling north pole. As it leaves, the flux is falling,

New:
> pushing up on the falling north pole, and as it leaves, the flux is falling,

Old:
> becomes heat in the coil instead. Later on, the same idea brakes moving metal without touching it.

New:
> becomes heat in the coil instead, and later on, the same idea brakes moving metal without touching it.

## Task

1. Add tests:
   - "y" for "wire" passes;
   - "caused" for "cos" passes;
   - "breaks" for "brakes" passes;
   - "Q times E" for "q E" passes;
   - a sentence-end echo ("pole. pole.") still fails;
   - an inserted "but" still fails.
2. Re-check and select the takes (ruling 2). Assemble every lesson that completes into its measured `lesson.json`, in this order: v09, v06, v08.
3. Apply the v11 rewordings, voice the two scenes (at most 6 requests), and assemble v11 if both pass.
4. Then let the nightly run continue finish-first from m6-v13 as now.

## Hand-in to `status.md`

- tests run;
- per lesson: the take chosen for each scene, the scenes cleared (these go on the listening list), any measured `lesson.json` with its SHA-256, and any scene still held with its exact failures;
- requests used.

Human listening stays pending.
