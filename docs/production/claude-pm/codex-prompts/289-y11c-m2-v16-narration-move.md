# Brief 289: Year 11 Chemistry m2-v16, move one sentence so the prediction comes first

Root, 1 December 2026. Before voicing chem-y11-m2-v16. It adds to brief 288; apply 288's v16 countdown hold too.

## Why

Scene 1 asks students to predict whether equal volumes of two gases hold the same number of particles. About 8 s earlier, the same scene states the rule ("equal volumes of gases hold equal numbers of particles"), so the prediction is answered before it is asked. An independent review flagged it, and root agrees.

## Change (in `docs/production/claude-pm/lessons/c-y11-m2-v16/lesson.json`, the design `lessons/chem-y11-m2-v16.md`, the production brief, the voice manifest and the source audit)

1. Scene `hook-prediction`: delete "Back in the molar mass practical, we used a rule that equal volumes of gases hold equal numbers of particles, and promised to explain it." The scene runs straight from "...more than twenty times heavier." to "So, quick prediction...". Keep the 3 s countdown (brief 288).
2. Scene `empty-space`: after "The same, about two point four times ten to the twenty-two particles in each." insert "That's the rule we used in the molar mass practical: equal volumes of gases hold equal numbers of particles, and we promised to explain it."

Check the result against the design's scene order, and confirm both scenes still read naturally. No em dash. If v16 was already voiced, re-voice these two scenes only.

Root will move the matching on-screen card and cues in `src/explainer/lessons/chem-y11-m2-v16/` after your hand-in.

## Hand-in

Append to `docs/production/claude-pm/status.md`: the files changed, the new hashes, and the exact text of both scenes.
