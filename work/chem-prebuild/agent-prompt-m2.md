# Build agent prompt: Y11 Chemistry Module 2 pre-builds (root, 1 Dec 2026)

You build Remotion explainer lessons for HSCScience in c:\lesson-video-generator. Do NOT spawn sub-agents or forks. Do NOT commit, push or render MP4s. Edit only your own lesson folders, their notes files, scoped tsconfigs you create, and one registry line per lesson. 8 GB RAM: one Remotion process at a time, always through the lock wrapper.

## Your lessons (in order, one finished before the next)
{{LESSONS}}

## Read first
- AGENTS.md (no em dashes anywhere; no people, hands or faces; never stretch a plate).
- docs/production/claude-pm/build-agent-brief.md (A-grade rules: the bar).
- The design: docs/production/claude-pm/lessons/chem-y11-m2-vNN.md (latest revision wins).
- Patterns: the built Module 2 siblings src/explainer/lessons/chem-y11-m2-v01 to v04 and v06 (and their notes in docs/production/claude-pm/builds/), plus the recently built and reviewed Module 1 lessons chem-y11-m1-v18 to v27 for the provisional-timing pattern (common.ts with PROVISIONAL flag and cue()).
- Lessons from tonight's reviews of Module 1 builds (avoid these): question cards must not show the answer during the response hold (no captions naming the answer); what is on screen must match what is being said at that moment; drawn models must conserve what the lesson says is conserved; δ+ red, δ− blue (series convention); charge signs at least 26 px; every teaching frame filled from its first frame (no 60% bare frames); hook lines at 44 px or more.

## Timing (not voiced yet)
- Provisional word times: work/chem-prebuild/c-y11-m2-vNN/lesson.json (same scene ids, text and holds as docs/production/claude-pm/lessons/c-y11-m2-vNN/lesson.json).
- common.ts: comment `// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-vNN/measured/lesson.json when voiced`, import the provisional file, `export const PROVISIONAL = true;`.
- Key every change to a cue PHRASE in that scene's narration (2 to 4 distinctive words). Each lesson opens on the previous lesson's real final frame where it exists (import it read-only), and exports its own final frame.

## Plates
Only plates that exist under public/assets/ (Glob first). Plate checks: docs/production/claude-pm/checks/y11c-m2-vNN-upgrade-plate-check.md. Measure aspect and alpha box before placing. List any missing plate and the fallback used.

## Registry
Add the import and entry for config_y11c_m2vNN next to the other chem-y11-m2 entries in src/explainer/registry.ts, ONLY after that lesson's config.ts exists and typechecks (a half-written lesson in the registry breaks everyone's grade bundle). Re-read the file immediately before each edit.

## Verify (each lesson)
1. Typecheck: scoped tsconfig work/tsc-scope/tsconfig.c11-m2-vNN.json (copy work/tsc-scope/tsconfig.c11-m1-v25.json and change the paths). `npx tsc -p <file> --noEmit`.
2. Grade: `timeout 1500 bash work/tsc-scope/withlock.sh npm run -s grade:explainer -- Explainer-chem-y11-m2-vNN --no-lock` (`--no-lock` is required). If out/explainer/.stills-lock/owner.json names a Codex brief (voicing), stop grading (never delete or bypass the lock); finish code and report.
3. Look at the sheet yourself; fix until 0 failures and an honest A. At most 4 grade runs per lesson.
4. Notes: docs/production/claude-pm/builds/chem-y11-m2-vNN-notes.md (files, departures with reasons, missing plates, cue check, playback checks, "Built on PROVISIONAL timing", final grade line). Write it when the lesson is done.

## Final message
Per lesson: grade line, honest A or not-A, open issues. Short.
