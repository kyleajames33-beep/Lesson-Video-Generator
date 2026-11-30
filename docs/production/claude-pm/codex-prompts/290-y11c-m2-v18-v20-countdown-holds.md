# Brief 290: Year 11 Chemistry m2-v18 to v20, prediction countdown holds

Root, 1 December 2026. Same correction as brief 288, for the last three Module 2 lessons, before voicing, plus one v19 narration rewording (below).

Each design asks for a 3 s prediction countdown on its hook scene, but the prepared `lesson.json` has no hold there. In `docs/production/claude-pm/lessons/c-y11-m2-v18/lesson.json`, `c-y11-m2-v19` and `c-y11-m2-v20` (and the matching production brief and voice manifest fields), set on the hook prediction scene:

`holdSeconds` 3, `holdKind` "countdown", `planningResponseInterval` {"countdownSeconds": 3}

Check each against its design (`lessons/chem-y11-m2-v18.md`, `v19.md`, `v20.md`) before writing. Root has already applied the holds to its provisional copies in `work/chem-prebuild/`.

## One rewording (c-y11-m2-v19 `conclusion-handoff`, first sentence, before voicing)

Replace the first sentence with: "So P V equals n R T combines the simple laws, because each simple law links two quantities, and those effects multiply." The old wording said each law describes how the volume depends on one quantity, which does not fit Gay-Lussac's law (pressure). No build cue uses the changed words. Update the production brief, voice manifest and source audit as brief 284 did.

## Hand-in

Append to `docs/production/claude-pm/status.md`: the files changed and their new hashes.
