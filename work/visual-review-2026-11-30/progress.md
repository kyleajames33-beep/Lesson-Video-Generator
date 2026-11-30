# Overnight progress, 30 Nov 2026 (root)

Resume point if a usage limit stops the session. An hourly in-session cron (22:17 to 05:17) re-reads this file and continues. Update after every step.

## Worthwhile work only (owner, 30 Nov: no token-wasting filler)

Each step must either prevent a paid re-voice or a re-render, or fix something a student would see. Stop when the list is done, even with budget left.

| Step | Scope | Why it is worth it | Report | State |
| --- | --- | --- | --- | --- |
| 1a | Visual review, phys m6 + m7 v01-05 | renders soon; checker missed real v14/v15 defects | review-A.md | running |
| 1b | Visual review, phys m7 v06-16 + m8 | same | review-B.md | running |
| 2 | Root verifies wave 1 findings, fixes confirmed ones in src, re-grades each lesson, commits/pushes | turns findings into fixed lessons | fixes-log.md | queued |
| 3a | Narration check P6 (21 lessons): recompute numbers, physics claims, screen/narration match, cue-safe rewordings | P6 may voice from 1 Dec 19:00; errors after voicing cost paid re-takes | narration-P6.md | queued |
| 3b | Narration check P7 + P8 | voiced next after P6 | narration-P7-P8.md | queued |
| 4 | Root verifies wave 3 findings, writes one Codex brief (next free number) with exact cue-safe rewordings | ready for owner to paste in the morning | codex brief | queued |
| 5 | Visual review, built but unreleased chem-y11-m1 | voiced after physics; same checker gap | review-C.md | dropped for now (builds take the slots) |
| B1 | Build chem-y11-m1 v18, v19, v20 on provisional timing (owner OK 30 Nov 21:30) | C7 voices after P5; unbuilt lessons would block its renders | agent final message + builds/*-notes.md | queued (first free slot) |
| B2 | Build chem-y11-m1 v22, v23, v24 | same | same | queued |
| B3 | Build chem-y11-m1 v25, v26, v27 | same | same | queued |
| B4 | Root reviews each build's sheet, fixes, commits and pushes (registry + lesson folder + notes + work/chem-prebuild jsons, force-add) | | | after each build |

Slot order: when wave 1 ends, slot 1 = B1, slot 2 = step 3a (P6 narration, time-sensitive). Then B2, B3, then step 3b. Build agent prompt: work/chem-prebuild/agent-prompt.md (replace {{LESSONS}}). Provisional jsons made by work/chem-prebuild/make-provisional-chem.py. Not HMS (new course, new kit and pending plates; wait for the new model).
Rendering postponed (owner 30 Nov): no renders; grades only.

Dropped as low value (already Codex error-checked, may be redesigned with the new model): maths s11, HMS and chem y11 m2-m4 narration re-checks.

## Rules
- Verify every finding myself; log rejected findings with the reason. Polish-only findings are logged, not applied.
- One src fix batch at a time; grade via `timeout 1500 bash work/tsc-scope/withlock.sh npm run -s grade:explainer -- Explainer-<key> --no-lock`; commit and push after each graded batch. Never leave src edits uncommitted.
- Narration changes go to a Codex brief, not into lesson.json directly; keep every cue word.
- No renders tonight. No em dashes.

## Log
- 21:10 wave 1 launched; agents told to append findings per lesson.
- 21:20 plan trimmed to worthwhile steps; hourly resume cron set.
- ~22:00 wave 1 done (review-A: 0 blockers, 6 fix; review-B: 0 blockers, 16 fix). B1 build agent (chem v18-v20) and 3a P6 narration agent launched.
- ~22:40 root fixed (uncommitted until grade): m6-v01 oil-drop label, m6-v02 readout "?" while computing, m6-v17 flux label, m6-v18 slip-ring chip/labels, m7-v04 cut label, m7-v06 part (b) givens/bands, m7-v09 trend line, m8-v01 state card follows dial, m8-v04 v03 axes hidden, m8-v21 Higgs lines under board; shared: series-views short y labels upright, thermal.tsx off-scale curves leave the plot. Typecheck clean. Regrade running: work/visual-review-2026-11-30/regrade-1.log. NOT mine, leave alone: src/explainer/lessons/phys-y12-m5-v20/s2.tsx cue 'comes back' edit (another session/Codex).
- ~23:00 batch 2 fixed (typecheck clean), regrade-2.log running: m8-v10 (410 label lowered, s1 + handoff board), m8-v11 (tube moved, working shifted right), m8-v18 Ba label above curve, m8-v15 caption below counter, m8-v02 chip narrowed, m7-v11 cathode label. Left as polish: m8-v15 "2000 nuclei" label, m8-v02 s2:139, m7-v11 s1:231, review-A polish list.
- ~23:20 P6 narration check done (0 errors; v19 "slip" term clash, v04 missing power of ten). Root changed v19 s3 cues + provisional json (work/physics-prebuild/p-y12-m6-v19, force-add), wrote brief 287 (codex-prompts/287-...). v19 needs a regrade. P7+P8 narration agent launched; add its confirmed items to brief 287.
- 21:40 (real clock; earlier times above were estimates) Codex is VOICING P6 (stills lock owner brief 283, from 21:08). No grades or stills until it ends. Regrade loops stopped. P7+P8 narration check done (m7-v16 stale prepared input; 3 rewordings) and added to brief 287. v19 cues now match both wordings. Commit e9ed6090 pushed (fixes typechecked, grades pending).
- B1 agent told to skip grading; B2 (chem v22-v24) launched code-only.
- 22:00 B1 done (v18-v20 code + notes, typecheck clean, no-browser SVG layout harness work/tsc-scope/c18/ssr). Committed 1eb160f2 WITHOUT registry.ts (registry already has the v22 line from B2; commit registry once all builds exist). B3 (v25-v27) launched code-only.
- 22:25 B2 done (v22-v24), committed 34e20973 (no registry). Launched chem science review of v18-v24 code (report chem-build-review.md); root applies confirmed fixes. P6 voicing still holds the lock. Later: v21 opening can swap its stand-in for v20's real final frame (see v21 notes).
- WHEN THE LOCK IS FREE (owner.json gone): run `bash work/visual-review-2026-11-30/regrade.sh <16 physics keys incl. phys-y12-m6-v19>` then grade chem v18-v20, v22-v24; view sheets; commit.
- After both regrade logs pass: view each new sheet for the fixed frames, then commit the 16 lessons + 2 shared files (not m5-v20) and push.
- (done) Next fixes (review-B items 6-11): m8-v11 working after "n = 2", m8-v10/v11 "410434" labels and tube over caption, m8-v18 Ba-141 over U-235, m8-v02 chip over tick and label clash, m8-v15 caption over counter and label into card, m7-v11 cathode/heading and curve label.
- 21:35 owner: build unbuilt designs, postpone renders. Chose chem-y11-m1 v18-v20, v22-v27 (9). Provisional jsons written to work/chem-prebuild/.
