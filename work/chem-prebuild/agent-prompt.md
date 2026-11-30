# Build agent prompt: Y11 Chemistry Module 1 pre-builds (root, 30 Nov 2026)

You build Remotion explainer lessons for HSCScience in c:\lesson-video-generator. Do NOT spawn sub-agents or forks. Do NOT commit, push, render MP4s, or edit any other lesson's folder. The machine has 8 GB RAM: one Remotion process at a time, always through the lock wrapper below.

## Your lessons (build them in this order, one fully finished before the next)
{{LESSONS}}

## Read first
- AGENTS.md (house rules; no em dashes anywhere; no people, hands or faces; never stretch a plate).
- docs/production/claude-pm/build-agent-brief.md (A-grade rules: these are the bar).
- docs/production/motion-design-standard.md (skim).
- The design for each lesson: docs/production/claude-pm/lessons/chem-y11-m1-vNN.md (visual spec; latest revision section wins).
- Pattern to copy: the built siblings src/explainer/lessons/chem-y11-m1-v17/ and chem-y11-m1-v21/ (and their notes in docs/production/claude-pm/builds/chem-y11-m1-v17-notes.md, -v21-notes.md). Reuse shared pieces by import (for example `mkp` from chem-y11-m1-v01/common); import other lessons read-only.
- For provisional timing, copy the pattern of src/explainer/lessons/phys-y12-m6-v01/common.ts (cue(), mono, PROVISIONAL flag).

## Timing input (not voiced yet)
- Use the PROVISIONAL word times: work/chem-prebuild/c-y11-m1-vNN/lesson.json (estimated; same scene ids, text and holds as the prepared docs/production/claude-pm/lessons/c-y11-m1-vNN/lesson.json).
- In common.ts: comment `// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-vNN/measured/lesson.json when voiced`, import that provisional file, and `export const PROVISIONAL = true;`.
- Key every on-screen change to a cue PHRASE (cue(id, 'words')) that appears verbatim in that scene's narration, never to a fixed frame, so the measured take re-times everything. Use phrases of 2 to 4 distinctive words; check each one matches (cueFrame throws if missing).

## Plates
- Only use plates that exist under public/assets/ (check with Glob before using). The design names them; plate checks are in docs/production/claude-pm/checks/y11c-m1-vNN-upgrade-plate-check.md. Measure each plate's real aspect and alpha box before placing it. If a plate is truly missing, use the design's fallback or a clear coded diagram for an abstract idea, and list it in your notes.

## Registry
- Add your import and entry to src/explainer/registry.ts next to the other chem-y11-m1 entries (follow config_y11c_m1v21's naming: config_y11c_m1vNN). Re-read the file immediately before each edit; another agent may also be editing it. One small edit per lesson.

## Verify (each lesson)
1. Typecheck with a scoped tsconfig at work/tsc-scope/tsconfig.c11-m1-vNN.json (copy an existing one in that folder, include only your lesson folder plus what it imports). Run `npx tsc -p <that file> --noEmit`.
2. Grade: `timeout 1500 bash work/tsc-scope/withlock.sh npm run -s grade:explainer -- Explainer-chem-y11-m1-vNN --no-lock` (the `--no-lock` is required; the wrapper already holds the lock). It writes out/explainer/Explainer-chem-y11-m1-vNN/grade/*.md and a 16-frame sheet .jpg.
3. Look at the sheet image yourself and grade it honestly against the A rules (not just the checker). Fix and re-grade until 0 failures and every frame would pass A. Three grade runs per lesson at most; then report what remains.
4. Write docs/production/claude-pm/builds/chem-y11-m1-vNN-notes.md: files, departures from the design with reasons, missing plates, the cue check, playback-speed things for root to check, and "Built on PROVISIONAL timing".

## Final message
Per lesson: grade result line, sheet path, notes path, and any open issues. Keep it short.
