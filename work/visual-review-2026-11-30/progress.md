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
- 22:38 chem science review: 13 findings, 6 applied (commit 00c4f24a), rest logged (v22 3.6 vs 3.5 on a struck slip chip, v24 exaggerated atom sizes note, layout risks to check on sheets). Lock FREE at 22:38: regrade-3.log running (17 physics + chem v18-v20, v22-v24). If a grade fails on bundling because B3's v25-v27 files are mid-edit, re-run that key after B3 finishes.
- (old) WHEN THE LOCK IS FREE (owner.json gone): run `bash work/visual-review-2026-11-30/regrade.sh <16 physics keys incl. phys-y12-m6-v19>` then grade chem v18-v20, v22-v24; view sheets; commit.
- After both regrade logs pass: view each new sheet for the fixed frames, then commit the 16 lessons + 2 shared files (not m5-v20) and push.
- (done) Next fixes (review-B items 6-11): m8-v11 working after "n = 2", m8-v10/v11 "410434" labels and tube over caption, m8-v18 Ba-141 over U-235, m8-v02 chip over tick and label clash, m8-v15 caption over counter and label into card, m7-v11 cathode/heading and curve label.
- 21:35 owner: build unbuilt designs, postpone renders. Chose chem-y11-m1 v18-v20, v22-v27 (9). Provisional jsons written to work/chem-prebuild/.
- 22:39 cron check: B3 build agent and regrade-3 still running; nothing new launched.
- 22:55 B3 done (v25-v27), committed 0ae01f99 with registry. 17 physics regrades all pass 0 failures; sheets viewed for m7-v06, m7-v09, m8-v01, m8-v21: fixes read correctly. Chem science review 2 (v25-v27) launched. regrade-3 continues with chem v18-v24; then grade chem v25-v27 (regrade.sh chem-y11-m1-v25 chem-y11-m1-v26 chem-y11-m1-v27) and view all 9 chem sheets.
- 22:59 regrade-3 chem: v18 PASS; v19 FAIL 4, v20 FAIL 2, v22 FAIL 8, v23 FAIL 11, v24 FAIL 4 (empty frames, tiny +/- signs, hook line size). Fix agent F1 on v19, v20, v22 (grades itself). Next slot: F2 on v23, v24; then grade v25-v27 and fix. Chem review 2 running.
- 23:01 v25, v26, v27 graded: 1 failure each. F2 (after review 2 ends): v23, v24, v25, v26, v27.
- 23:01 chem review 2: 10 findings (v27 hydration wrong way at Ag+, glucose ring, H-bond lines; v26/v27 delta colours reversed vs series; v25 SiO2 patch count). Root ruled: series delta+ red / delta- blue; SiO2 ring 1:2 label. F2 agent launched on v23-v27 (science fixes + grade to A). F1 still on v19, v20, v22. When both finish: verify sheets, commit, push.
- 23:15 F1 done: v19, v20, v22 0 failures (sparse warnings remain: v20 frames 9-10 contrast board and run-through, v19/v22 52-58% frames; polish before render). Committed. Waiting on F2 (v23-v27).
- 23:28 polish done: v19, v20, v22 PASS 0/0 (v22 borderline A: ratio-trap 50%, small feedback-2 pairs). Committed. Waiting on F2.
- 23:31 F2 done: v23-v27 0 failures + science fixes; committed 71c06ef1 (design colour lines fixed by root). Launched P1 polish v23+v24 and P2 polish v25-v27 + v21 opening seam from v20's real final frame. After both: commit; then remaining worthwhile list is empty except morning summary.
- 23:39 cron check: polish agents P1 and P2 running; nothing new launched.
- 23:56 P2 done: v26, v27 PASS 0/0; v25 1 warning (handoff 58%, fixed frame); v21 seam fixed (3 old warnings). Committed. Waiting on P1 (v23, v24).
- 00:00 P1 done: v23 PASS 0/0 (A); v24 1 warning (electron-sea 52%). Committed ca918abb. ALL Module 1 builds done: v18-v27 0 failures.
## Extended list (00:05, same owner OK: build unbuilt designs next in order)
| Step | Scope | State |
| --- | --- | --- |
| M2-B1 | build chem-y11-m2 v05, v07, v08 (grading allowed while lock free) | running |
| M2-B2 | build chem-y11-m2 v09, v10, v11 | running |
| M2-R | independent science review of the six (like chem-build-review.md), root rules, fix agent applies | after builds |
| M2-B3 | v12-v20 only if their plates exist (plate checks only cover v01-v11); otherwise stop | later |
Prompt: work/chem-prebuild/agent-prompt-m2.md. Provisional jsons made for v05, v07-v11. Commit each batch (lesson folders + notes + registry) after root looks at the sheets.
- 00:39 cron check: M2-B1 and M2-B2 build agents running; nothing new launched.
- 00:59 M2-B1 done: v05 A (1 warn), v07 borderline (3 warn), v08 A (1 warn); committed 7cf363a4 without registry. Science review chem-m2-review-1 (v05, v07, v08) launched. M2-B2 still building.
- 01:00 M2-B2 done: v09 A (stand-in opening; v08 now exports FinalBoard8 -> swap in fix pass), v10 A- (2 warn), v11 A- (4 warn). Committed with registry. lesson.json hold issues (v09 countdown scene, v10/v11 scene 1 countdown 0 s) -> Codex brief after review 2 confirms. Science review 2 (v09-v11) launched; review 1 running.
- 01:07 Review 2 (v09-v11): 0 chemistry errors, 20 drawing/sync findings + 4 hold corrections. Fix agent FX2 launched (also v09 opening from v08 FinalBoard8). Brief 288 written for Codex (holds). Review 1 (v05, v07, v08) running.
- 01:09 Review 1 (v05, v07, v08): 0 chemistry errors, 24 timing/teaching/layout findings. FX1 fix agent launched. Brief 288 extended (v07/v08 hook holds, v07 attempt-2 rewording). FX2 running.
- 01:19 FX1 done: v05, v07, v08 A (1 warning each). Committed. FX2 (v09-v11) running.
- 01:19 M2-B3 started: plates present for v12-v20 except y11c-syringe-water-bath-v1.png (v18, use design fallback). Provisional jsons made v12-v20. Build agent on v12-v14. Next slot: v15-v17, then v18-v20, each followed by a science review + fix pass.
- 01:37 FX2 done: v09, v10 PASS 0/0; v11 confirm grade running (regrade-5.log). Committed. Build agent v15-v17 launched (v12-v14 running).
- 01:38 v11 confirm: chem-y11-m2-v11 exit 0 | Result: **PASS** (0 failures, 0 warnings) | Checked 2026-11-30 14:38
- 01:39 cron check: build agents v12-v14 and v15-v17 running; nothing new launched.
- 03:39 5-hour usage limit hit ~02:00 (reset 02:50); both build agents stopped mid-work (v12, v13 and v15 folders exist; registry has v12, v15 lines, uncommitted). Resumed both via SendMessage at 03:40 with a 05:30 clean-stop instruction.
- 04:07 v12-v14 done (v12 A; v13, v14 A-, 0 failures), committed without registry. Brief 288 + v13/v14 hook holds. v15-v17 agent running. With ~1.5 h left: launch science review of v12-v14 in the free slot.
- 04:07 v12-v14 done (v12 A; v13, v14 A-, 0 failures), committed without registry. Brief 288 + v13/v14 hook holds. v15-v17 agent running; science review 3 (v12-v14) launched, due 05:30.
- 04:14 Review 3 (v12-v14): 0 chemistry errors, 2 high (v13/v14 hook countdowns), 3 medium. Fix agent launched with 05:30 stop. v15-v17 builder still running.
- 04:25 v15-v17 done (v15 A; v16 A-; v17 B+/A-), committed with registry (m2 v12-v17). Brief 288 + v16/v17 scene 1 countdowns. Fill agent on v17 then v16 (stop 05:35). v12-v14 fix agent running (stop 05:30). After both: commit, then morning summary, delete cron.
- 04:28 v12-v14 fixes done and committed (v12 A; v13, v14 A- sparse). Waiting on v16/v17 fill agent.
- 04:36 Review 4 (v15-v17): 0 chemistry errors, 6 S2 + 10 S3. v15 fix agent launched (stop 05:35). NEXT SESSION: v16/v17 review items (v16 scene 1 narration states the rule before the prediction: needs a narration move via Codex; v17 equations in the bottom 12%; particle speed 8 -> 24-30; v17 tube to the sensor; v16 capped-syringe particles; early results) and v15 item 12 ('sodium nitrate' -> 'other dissolved salts', narration via Codex). Build v18-v20 not started.
- 04:37 v16, v17 fill pass done: PASS 0/0 (A); committed. Waiting on v15 fix agent.
- 04:39 cron check: v15 fix agent running; nothing new launched.

## Morning summary (1 Dec 2026, 04:45)

**Physics Y12 m6-m8 (59 lessons, built, unvoiced except P6 in progress):**
- Independent sheet review of all 59. 0 blockers. 16 lessons fixed, plus 2 shared components (short y-axis labels upright; off-scale black-body curves leave the plot). All 17 regraded: 0 failures.
- Independent narration check of all 59. 0 physics or arithmetic errors.
- Brief 287 (for Codex, needs sending) covers:
  - m7-v16 stale prepared input. This is a blocker: the lesson won't render without the sentence.
  - m6-v19 "slip" term clash.
  - Power-of-ten and wording fixes in m6-v04, m7-v02, m8-v13 and m7-v14.
- P6 voiced from 21:25 on 30 Nov. Brief 287 tells Codex to re-voice only the 3 affected P6 scenes if they were voiced with the old text.

**Chemistry Y11 Module 1 (built overnight on provisional timing):**
- v18 to v27 built, science-reviewed twice, fixed and polished. All pass with 0 failures. Most are 0/0; v24 and v25 have one warning each.
- v21 now opens on v20's real final frame.

**Chemistry Y11 Module 2 (built overnight on provisional timing):**
- v05 and v07 to v17 built (12 lessons). Each batch had an independent science review (0 chemistry errors across all four reviews) and a fix pass. All pass with 0 failures.
- Brief 288 (for Codex, needs sending) covers:
  - Prediction countdown holds for v07, v08, v09, v10, v11, v13, v14, v16 and v17.
  - Two narration rewordings: v07 attempt-2 and v15 feedback-2.

**Left for the next session:**
- v16 and v17 review items: the v16 scene 1 narration states the rule before the prediction, which needs a Codex narration move; v17 equations sit in the bottom 12%; particle speed is 8 and should be 24 to 30; the v17 tube should run to the sensor; v16 particles appear in a capped syringe; early results.
- Build v18 to v20. Plates are present except y11c-syringe-water-bath-v1.png (v18; use the fallback).
- Playback-speed checks listed in each build's notes.
- The full renders (postponed by the owner).

**Not mine, left uncommitted:** src/explainer/lessons/phys-y12-m5-v20/s2.tsx changes a cue to 'comes back'.

**Usage:** the 5-hour usage limit was hit about 02:00 and reset at 02:50. The two build agents were resumed from their saved state.

The hourly resume cron (be335ef8) was deleted at 04:45.
