# Brief 298: Physics held scenes, recogniser rulings and short-tail clean-up (free recheck first)

Root, 14 December 2026. Read briefs 291, 293, 296 and 297 and their hand-ins. Do not spawn sub-agents. No design edits, commits, renders or publication. Never print, log or commit a key. Voicing runs alone: start only when no voicing run is active, and finish the offline steps before the 19:00 Sydney scheduled run.

## Why

Root tabulated every failed fresh take in `work/brief291/phys-y12-m6-v1*/*/fresh-*/result.json` (14 December). Most failures are not bad speech. They fall into two groups:

- **Recogniser spelling and homophone habits** repeated across all three takes. Examples: "lenz's"/"lens's" and "demagnetise"/"demagnetize".
- **Short tails.** In v17a, v18 and v19 almost every take ends 0.02 to 0.06 s after the last aligned word, while the final 20 ms is already quiet. The edge clean-up refuses any tail under 0.08 s, so these lessons cannot pass however many takes are bought.

More paid retakes will not fix either group.

Two other events from the past week:

- **Network failure, 9 December.** Root inspected the brief 296 DNS failure (`work/brief296/v11/network-failure-2026-12-09/root-inspection.json`). Root added the `--resume-network-failure` mode to `work/brief240/daily-voice-continuation.mjs` and re-pinned its fingerprint in `work/brief293/code-files.json` (`fingerprint-repin.json` beside it).
- **Brief 297 was never installed.** Carry it out in this brief (step 4).

## Root rulings (mark each code change "root ruling, brief 298")

### 1. Spoken equivalences (recognition only; listening still required)

Allow each recognised form for the expected word:

| Expected | Allowed recognised forms |
|---|---|
| lenz's | lens's, lenses |
| demagnetise | demagnetize |
| supply's | supplies |
| sent | cent |
| sea | c |
| peaking | peeking |
| whole | hole |
| stator's | status, stators |
| rheostat | rear stat, real stat (split into two words) |
| confine | can fine, can find (split into two words) |

UK and US spellings that sound identical (-ise/-ize, -isation/-ization) pass generally.

### 2. Short-tail clean-up

The existing edge clean-up may treat a tail of 0.02 s or more as acceptable when all of these hold:

- the last recognised word is correct (or an allowed equivalence);
- the final 20 ms RMS is at or below 0.005 (already silent);
- every other check passes.

It then pads the tail to 0.12 s, as now. A take whose final 20 ms is above 0.005 still fails, because its last word may be cut. The first-word and lead rules are unchanged. Mark every take cleared this way "short-tail clean-up, brief 298, listen to ending" and put it on the human listening list.

### 3. Unchanged

All of these still fail:

- inserted words ("now", "but", "okay", "so", "in", "to", "you");
- sentence-end echoes ("pole. hole.", "escape. shape.");
- wrong word forms ("changing"/"change", "forces"/"force", "sides"/"side", "it"/"at");
- number mismatches.

## Task

1. **Tests.** Add one test per ruling-1 row (one is enough for the split forms), plus:
   - short tail 0.02 s with a silent end passes;
   - short tail 0.02 s with a loud end (above 0.005) fails;
   - an inserted "now" still fails;
   - a sentence-end echo still fails.

   Re-pin only the fingerprints of files you change.
2. **Free recheck.** Re-check every saved and fresh take for every held Physics scene under all rulings to date, with zero speech requests. Use the first passing take in take order. Then assemble each lesson that completes, earliest route position first:
   - m6-v11 (expected: stop-and-pull `work/brief296/v11/phys-y12-m6-v11/stop-and-pull/fresh-3`; the `evidence` scene already passed);
   - v13, v14, v15, v16, v17, v17a, v18, v19.
3. **Unblock scenes that only failed on these rules.** For any scene whose three fresh takes are exhausted and which failed only on a ruling-1 or ruling-2 fault, the recheck clears it. Do not grant new takes.
4. **Brief 297.** Apply its two rewordings (v09 `turning` "B times A", v06 `rejected-speeds` "making it"). Queue them for tonight's scheduled run right after any remaining priority repair, with at most 3 takes per scene and 6 requests.
5. **Nightly state.** Leave the nightly state so tonight's 19:00 run starts normally (phase `quota stop` or `complete`, never a hold). Then confirm with a dry run.

## Hand-in to `status.md`

- tests run;
- per lesson: scenes cleared, with the take chosen and the rule used;
- each measured `lesson.json` with its SHA-256;
- scenes still held, with their exact failures;
- requests used (expected 0 for steps 1 to 3);
- the listening list.

Human listening stays pending.
