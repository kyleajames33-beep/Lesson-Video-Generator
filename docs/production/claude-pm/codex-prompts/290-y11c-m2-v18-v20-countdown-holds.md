# Brief 290: Year 11 Chemistry m2-v18 to v20, prediction countdown holds

Root, 1 December 2026. Same correction as brief 288, for the last three Module 2 lessons, before voicing. No narration text changes.

Each design asks for a 3 s prediction countdown on its hook scene, but the prepared `lesson.json` has no hold there. In `docs/production/claude-pm/lessons/c-y11-m2-v18/lesson.json`, `c-y11-m2-v19` and `c-y11-m2-v20` (and the matching production brief and voice manifest fields), set on the hook prediction scene:

`holdSeconds` 3, `holdKind` "countdown", `planningResponseInterval` {"countdownSeconds": 3}

Check each against its design (`lessons/chem-y11-m2-v18.md`, `v19.md`, `v20.md`) before writing. Root has already applied the holds to its provisional copies in `work/chem-prebuild/`.

## Hand-in

Append to `docs/production/claude-pm/status.md`: the files changed and their new hashes.
