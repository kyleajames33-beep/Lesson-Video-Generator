# Root decoded-frame playback samples (14 November 2026)

Made by `python -I work/root-playback-sample/sample-sheets.py <key> <rev> <scene list>`: one frame per second, decoded from the exact master, across each scene named in the build notes' "check at playback speed" list, tiled 16 per sheet with time and frame stamps.

- math-a12-d03 v3 (SHA c8ff9d3e...): scenes 1, 2, 3, 4, 5, 6, 9, 10. Root inspected: the panel grows into the square graph, the counter and stopwatch run with the navy dot, the dashed arrow lands on (4, 1.39), the secant stops with the zoom, the dot trail lands on 1/x, the tangent is carried through the fold, the k slider slides up with the readout fixed at 0.500, and the crossed mistake card appears. No clipping, overlap, blank or frozen frame. Pass.
- math-a12-d04 v3 (SHA d1250de9...): scenes 1, 3, 4, 7, 8, 9. Root inspected: the PitchMeter ride (110 to 220 to 440 Hz), the stretch carrying the tangent triangle (rise 1.00 to 1.44, gradient 0.500 to 0.721), the base slider swing towards a = 1 (gradient readout to 10.49, "1^y = 1 for every y: no log1" card), and the worked example plan and substitution. No clipping, overlap, blank or frozen frame. Pass.
- math-a12-d14 v3 (SHA e94055ab...): scenes 1, 2, 3, 4, 5, 6, 7, 13, 14. Root inspected: the d13 frame and reframe, the car's drive with the close-up turning with it, the night tint and beam on "headlights", the dashed parallel lines and the slide onto the point, the across line and normal, the beam running to the second meeting, the scene 3 to 5 graph moves, the rise/run quarter turn and the -1/m label swap, the scene 5 push into the car, the scene 6 drive to the top of the bend, flat beam, upright normal and the never-meets arrow, the scene 7 drive to (1, 0), the scene 13 swap to y = x and the corner stubs, the split into d15's panels and the notes cross-fade. No clipping, overlap, blank or frozen frame. Pass.
- math-a12-i10 v3 (SHA 9ff036aa...): scenes 1, 3, 4, 5, 7. Root inspected: the lift ride (net change back to 0, floors travelled to 4.00) and the lower arch flipping up, the flip on "sign removed", the reverse flip and the across-the-axis flip, the three sign tests, the sketch drawing and the middle piece flipping, and the car out to 36 m and back to 32 m against the v-t fill and marker. No clipping, blank or frozen frame. Pass. Polish notes, not defects (no re-render): in scene 4 the lift plate sits over the left edge of the flipped 16/3 piece; several set-up stretches hold for 10 to 17 s while the task is read (scene 1 opening, scene 5, scene 7 before the car moves).

## math-a12-d15 v3 (SHA 18af71f3...), root, 15 Nov
Scenes 1 to 6, 8, 12, 13, 15 sampled at 1 fps; every sheet inspected. Pass. The d14 handoff fades into the two tracks; both rides and readouts follow the board (glide, then the snap at the corner); both zooms climb to x40 with the formula clear of the leader (held moment 35 s); secant stops match the spoken values; the scene 4 swing and the scene 5 step land; the scene 8 working builds one line at a time; the countdown runs 10 to 1 from "Pause here to answer."; feedback 2 keeps "one tangent, gradient 2" inside the graph; the key notes fade into the d16 handoff. Font-scan flags (4 frames, scene 9 "meet/match" lines) are bold Inter t/l false positives, checked on the full frame.

## math-a12-i12 v2 (SHA ecbad832...), root, 15 Nov
Scenes 2, 3, 4, 5, 7, 8, 9, 11, 14, 16 sampled at 1 fps; inspected. Pass. Scene 2 half-turn and soil cut/fill land; scene 3 mirror and bridge strips; scene 4 held moment (about 161 s): "area > 0: the soil still moves" sits under the mini graph, clear of the axis; scene 5 ledger ticks 1, 2, 2, 2, 1; scene 7 n steps 1, 2, 4, 8 and the estimate stays above ln 3; scene 8 input types, "working..." is short, log(3) then "log means ln"; feedback 2 working builds line by line beside the arch. Picture and font scans 0 flags.

## math-a12-i14 v2 (SHA 74770da4...), root, 15 Nov
Scenes 1, 2, 4, 5, 6, 8, 10, 13, 15 sampled at 1 fps; inspected. Pass. Scene 2 shows the re-voiced "measured from a fixed origin O" card; scene 4 held moment (about 136 s): "same signs: speeding up" appears at t = 2.9 (v -2.97, a -0.6) and fades before the jump to t = 1, then "opposite signs: slowing down" with v > 0, a < 0; scene 8 snow depth rises to 200 cm at day 10; feedback 2 working builds one line at a time and matches the curve. Picture and font scans 0 flags.

## math-a12-i11 v2 (SHA b5623d4d...), root, 15 Nov
Scenes 1 to 5, 8, 11, 12, 13 sampled at 1 fps; inspected. Pass. i10 handoff fades to the pool plate, then the cutaway; strips refine 10 to 40 (sum 1.70) and the readout sweeps to height 1.00, length 2.72, water 1.72; the reflection in y = x and e - 1 working land; rectangle e x 1, water e - 1, concrete tint; scene 5 strips signed right +0.75 / left -0.75 and -16/3; feedback 2 area = 24 - 7/ln 2 (about 13.90) with the crossed 7/ln 2 slip; key notes from the i12 handoff. Picture and font scans 0 flags.

## math-a12-i13 v2 (SHA see master-checks), root, 15 Nov
Scenes 1 to 6, 9, 11, 13 sampled at 1 fps; inspected. Pass. Time marker sweeps 8 am to 2 pm with the unit's readout reaching 4.0 kW; strips 12/24/48 settle on 30.55 and the meter reaches 30.6 kWh (96/pi); dam: net 12 ML, "-4" flips to "4 out", total 20 ML; channel layers merge into the half (2/3) and double to 4/3 m^2; feedback 1 36 kg with the crossed 54 kg slip; countdown from "Pause here to answer."; feedback 2 12 cm^2; recap fades to i14's opening frame. Picture and font scans 0 flags. Title shortened to 84 characters (YouTube limit), see the design file.

## math-a12-f01 v2, root, 15 Nov
Scenes 1, 2, 4, 5, 6, 7, 10, 13, 14 sampled at 1 fps; inspected. Pass. i14 handoff dissolves into the position cards (brief text overlap at frame 0 is the intended cross-fade); scoreboards and cards build 1, 3, 5, 7; partial-sum columns build to 30 with the scoreboard; sigma start/stop/rule write in order, k row 1 to 4; scene 7 k = 3 to 7 squares 9 to 49 and "five terms, not seven" (the LAST TIME card sits tight beside the k row, no overlap); feedback 2: 8, 6, 4, 2, S4 = 20 and sum (10 - 2k) = 20. Picture and font scans 0 flags.

## math-a12-f02 v1, root, 15 Nov
Scenes 1, 2, 3, 4, 6, 8, 12, 13, 14 sampled at 1 fps; inspected. Pass. Chair stack and +6 arcs build 80, 86, 92, 98; pull-back to the 2 m door; cards morph to a + (n-1)d and the stack runs to 20 (readouts 104, 140, 170, 194 match 80 + 6(n-1)); 150 cm gives n = 12 2/3, the 12th and 13th chairs straddle the line; feedback 2 4d = 16, d = 4, a = 2 step by step. First render: no prior captions (root check-package allows it). Picture and font scans 0 flags.

## math-a12-f03 v1, root, 15 Nov
Scenes 1, 2, 3, 5, 7, 8, 12, 13, 14 sampled at 1 fps; inspected. Pass. Tin stack pairing arcs 1 + 15, 2 + 14 = 16; scene 7 columns to the 500 line, S13 = 442 holds, n > 13.85 so 14 terms; scene 8 n(12 - n) = 32 gives n = 4 or 8, points rise to 36 and fall back to 32; feedback 2 2n^2 > 200, 11 terms, crossed "10 terms" (S10 = 200); handoff seedlings and bars arrive day by day (50, 80, 110). Picture and font scans 0 flags. (Render completed; its post-check was run by hand after a driver edit broke the running script.)

## math-a12-f04 v1, root, 15 Nov
Scenes 1, 3, 4, 5, 7, 8, 12, 13, 14 sampled at 1 fps; inspected. Pass. Seedling bars grow day by day with the total column passing the 1,200 line on day 8; a12 = 380, S12 = 2,580 with the crossed "12 x about 100" guess; theme park a_n = 3500n + 58 500 with both checks, then S10; machine output ring slides to week 61 (zero), negative weeks crossed, weeks 1 to 60 shaded; feedback 2 n - 1 > 20, n > 21, bars day 20 = 104 and day 21 = 100. Picture and font scans 0 flags.

## math-a12-f05 v1, root, 15 Nov: HOLD
Scenes 1, 3, 4, 5, 7, 8, 12, 13, 14 sampled. Scene 7 (4:09 to 4:16): the "log 2 > 0: sign stays" note touches the ")" of the log inequality (checked on the full-size frame at 252.5 s). Everything else passes (fold readouts, r slider to -2 and r = 0 test, n > 9.38 so the 10th term, feedback 2 r = 3 or -3). Source fixed; v2 to render.

## math-a12-i01 v2, root, 15 Nov
Scenes 1, 3, 4, 5, 8, 9, 14, 15 sampled at 1 fps; inspected. Pass. Three shoots grow with parallel stubs and the board; +30 cm gaps; "66 cm at 4 weeks" padded and clear of the curves (full-size check at 34 s); scene 8 C = 4 through (1, 5); held moments (about 330 and 334 s): the C slider and its row sit below the "time t (weeks)" title, "66 cm at 4 weeks" has its pad with both dashed lines under it, C = 50 and the crossed "C = 66" slip. Picture and font scans 0 flags.

## math-a12-f05 v2, root, 15 Nov
Only change from v1: scene 7 note x 700 -> 736 (commit d2e0b3ff). Scene 7 re-sampled at 1 fps and the 252.5 s frame checked at full size: "log 2 > 0: sign stays" now sits clear of the ")" and of the graph's 3000 label. All other v1 findings (pass) carry over. Picture and font scans 0 flags.

## math-a12-f06 v1, root, 15 Nov
Scenes 2, 3, 5, 6, 7, 12, 13, 14 sampled at 1 fps; inspected. Pass. Tile piles double and slide one square, strikes cancel in step to 16 - 1; the symbolic rows line up and strike to x^n - 1; the two forms with the n = 4 brackets; the chessboard fills square by square to 2^64 - 1 = 18 446 744 073 709 551 615; feedback 2 r^3 = 8, r = 2, a = 3, S8 = 3(2^8 - 1). Picture and font scans 0 flags.

## math-a12-f07 v1, root, 15 Nov
Scenes 1, 3, 5, 6, 9, 13, 14, 15 sampled at 1 fps; inspected. Pass. Ball run with bounce/distance readout to 384 cm (128 + 2 x 128); r slider: r = -0.86 totals settle near 0.54, r = -1 bounces between a and 0, |r| >= 1 note; 0.2727... = 27/99 = 3/11 with the check; feedback 2 |2x| < 1, -1/2 < x < 1/2. Picture and font scans 0 flags.

## bio-m8-g03 v1 (SHA a5c75434...), root, 15 Nov
Whole master sampled every 3 s (sample-any.py); all 10 sheets inspected. Pass. Three-card opening; Q1 question with 10 s countdown, loop builds stimulus to response in order, cut-link graph, crossed "response: the heart beats faster" mistake; Q2 glucose/insulin graph with peaks 30 min 7.6 and 45 min 62, 7.2 to 5.0 fall, 4.6 dip and 4.9 recovery, crossed "insulin breaks down glucose"; Q3 negative or positive with countdown, R (ethylene) answer, the student's Q corrected, crossed "positive = goes up"; how-to-start table and key notes. Rendered 9 Nov; held only on native playback.

## bio-m8-p02 v1, root, 15 Nov: HOLD
Whole master sampled every 3 s; sheets 1 to 6 inspected before the defect: "more fields" overlaps "like this" at about 4:06 to 4:12 (checked full size at 251 s). Everything seen before that passes (potometer parts, set-up, plan, 21 mm / 5 min = 4.2 mm per minute, results table means 4.0 and 9.4, spread 0.4, gap 5.4). Fix committed; v2 to render and re-check.

## bio-m8-b06 v1, root, 15 Nov: HOLD
Sheets 1 to 6 inspected (to 4:45): pass apart from the 'thin mucus' leader crossing 'cells lining the airway' at about 2:00 to 2:06 (full size at 123 s). Fix committed (label fades before the callouts); v2 to render and re-check in full.

## bio-m8-b07 v1, root, 15 Nov: HOLD
Sheets 1 to 6 inspected (to 4:45): the 5.8% label is crossed by the line (284 s) and 'smoke in, every day' fades under the new footnote pill (174 s). Fixes committed (label below the line at size 32, between the line and the axis; hand label fades before the pill); v2 to render and re-check in full.

## math-a12-f08 v1, root, 15 Nov
Scenes 1, 2, 4, 5, 6, 7, 12, 13 sampled at 1 fps; inspected. Pass. Town bars grow x1.05 to 26 802 after 6 years (the crossed 25 526 guess, "only 5 steps"); trailer V(5) about $13,311, 0.85^n < 1/3, n > 6.76 so 7 years; geometric vs arithmetic trailers, arithmetic stops at $0 at 6 2/3 years; feedback 2 S_inf = 80 000 / 0.05 = 1 600 000 t with the crossed 84 211 t slip. Ink check clean (13 Nov). Title shortened to 95 characters (5db5d119).

## math-a12-f09 v1, root, 15 Nov: HOLD
Scenes 2, 4, 5, 7, 8, 9, 14, 15 sampled. Feedback 2: the GP note sits on the numerator for about 1.5 s (395.9 s, full size). All else passes (r = 0.006, +$180 then -$600 to $29,580, interest parts 180.00 to 5.80 with the short $372.58 last bar, home loan halfway near year 20, check n = 12 $41,412.71). Fix committed; v2 queued in the chain.

## math-a12-f10 v1, root, 15 Nov
Scenes 1, 3, 5, 6, 7, 8, 12, 13 sampled at 1 fps; inspected. Pass. $2,500 a month pays off in 22 years 1 month (265 repayments, final $540.57), "> 5 years, about 8 years sooner"; term curve readouts $1,850 46 years to $1,700 79 years, interest-only $1,666.67 never falls; 6% gives 44 years 10 months, 6.5% never (interest $2,166.67 > repayment); feedback 2 about $3,160 (exact $3,163.17), crossed "2 x $2,147.29". Package check initially tripped on f09 s3.tsx edited mid-render (S14 only); f10 imports only F09FinalFrame, and master frames 0 and 30 match a fresh render within codec noise; snapshot noted. Scans 0 flags.

## math-a12-f11 v1, root, 15 Nov
Scenes 1, 5, 6, 7, 9, 10, 12, 13 sampled at 1 fps; inspected. Pass. Bike race to 60 repayments with interest readouts, crossed "50 repayments" guess; repayment dial $472.00 to $480.78 (48 repayments) with totals; feedback 2 (1.005)^n = 500/(500 - 90) = 50/41, n = log(50/41) / log 1.005 about 39.79 (full-size check), so 40. Picture-scan "possible-blank" at 263.4 s is the memory-aid card cross-fading into attempt 1 (false positive). Fonts 0 flags.

## math-a12-f12 v1, root, 15 Nov: HOLD
Scenes 1, 3, 4, 6, 7, 11, 13, 14 sampled. Feedback 2: '+$400' stamps overlap A1/A2/A3 results (354 s full size). All else passes (annuity sort bins, apartment table to $603.01, fund $1,050.91 withdrawals to $0 after 120, A3 = $1,206.01). Fix waits for f13's render (shared file), then v2.

## math-a12-f13 v1, root, 15 Nov
Scenes 1, 2, 5, 6, 8, 11, 13, 14 sampled at 1 fps; inspected. Pass. Deposit blocks (glow on 60, 59, 1; 200 x 1.005 = $201.00); FV formula with condition ticks on the timeline; 30-year curve $240,644.24 = $108,000 put in + $132,644.24 earnings, earnings overtake at deposit 316; feedback 2 FV = 250 x (1.003^24 - 1)/0.003 = $6,211.63, interest $211.63. Opening uses F12FinalFrame from f12 s3.tsx, byte-identical to the frozen input. Scans 0 flags.

## math-a12-f14 v1, root, 15 Nov
Scenes 1, 3, 5, 6, 7, 8, 11, 13 sampled at 1 fps; inspected. Pass. Fair-test sliders against the dashed ghost: $5,000 start $20,298.05 (start earns $6,353.20); double rate 9.6% $22,987.16 (x1.13); more years 10 y $46,089.59, 20 y $120,502.51; rate and time 30 y 9.6% $622,923.97 (x2.59); 40 deposits of $9,200 at 7% $1,836,643.03; feedback 2 A $184,816.36, B $131,103.48. "put in: $X" labels sit on the dashed line with a paper halo that breaks the line (legible; accepted ink-check halo, checked full size at 157 s). Scans 0 flags.

## math-a12-f15 v1, root, 16 Nov
Scenes 1, 3, 4, 6, 7, 10, 12, 14 sampled at 1 fps; inspected. Pass. Goal $6,000 in 2 years: factor (1.005^24 - 1)/0.005 = 25.432 (full size at 84 s), M = 6000 / 25.4320 = $235.92; n from (1.005)^n = 1.15, n = log 1.15 / log 1.005; payments stop: stage 1 $6,357.99, stage 2 x 1.005^12, final $6,750.14; feedback 2 $24,012.21 x 1.04^5 = $29,214.53; key notes and suitcase memory aid. Scans 0 flags. Ends on the statistics s01 opening (red die), per design.

## math-a12-f09 v2, root, 16 Nov
Only change from v1: feedback 2 GP note leaves before the fraction (3bcb24d2). Scene 14 re-sampled and frames at 394, 395.9 and 397.5 s checked at full size: the note is gone before 1.004^n - 1 writes on; no overlap. All other v1 findings (pass) carry over. Picture and font scans 0 flags.

## math-a12-f12 v2, root, 16 Nov
Only change from v1: feedback 2 stamps raised 20 px (chain 3 commit). Frame at 354 s checked at full size: +$0.00/+$2.00/+$4.01 and +$400 stamps sit on the calendars, clear of A1 = $400, A2 = $802, A3 = $1,206.01. All other v1 findings (pass) carry over. Picture and font scans 0 flags. (Chain 3's post-check for f12 broke after a mid-run driver edit; render was complete; post-check run by hand, rc 0.)

## bio-m8-b06 v2, root, 16 Nov
Whole master sampled every 3 s; every sheet inspected. Pass. Same frames as v1 (14,450); v1 captions and metadata carry over. Ink re-check 0 runs. "cells lining the airway" fades before the mucus and cilia leaders (checked full size at 120.5 s); silicosis dust starts below the heading. CF chain, silicosis, iron-deficiency anaemia, melanoma, multifactorial diabetes, two exam questions with countdowns, the disease-sorting flow and key notes all read cleanly.

## bio-m8-b07 v2, root, 16 Nov
Whole master sampled every 3 s; sheets inspected. Pass. 14,469 frames (equal to v1); v1 captions and metadata carry over. Ink re-check: only accepted items. Ban line clear of the AIHW caption; repair enzyme clear of "a mutation"; "coronary artery" above the heart; risk bars clear of the strip; smoke wisps above "a parent's smoke"; "2025: 5.8% of adults" below the line; "smoke in, every day" gone before the footnote; UV feedback and the four-step closing flow read cleanly.

## bio-m8-b08 v2, root, 16 Nov
Whole master sampled every 3 s; sheets inspected. Pass. 14,317 frames (equal to v1); v1 captions and metadata carry over. Ink re-check: only accepted items. "too much" left of the pancreas; "smaller, paler cells" above the dashed leader; "usual glucose range" under the band; "glucose stays high" above the chart; insulin resistance, beta-cell and risk-factor scenes read cleanly.

## bio-m8-b09 v2, root, 16 Nov
Whole master sampled every 3 s; sheets inspected (cell cycle, p53, brakes, melanoma, benign/malignant, metastasis, feedback, key notes). Pass. 15,167 frames (equal to v1); v1 captions and metadata carry over. Ink re-check: only accepted items. Phase letters above the stations; the dashed path to the metaphase cell dips under "divide"; "breaks through" and "lymph vessel" now off the tissue plate at the vessel's end; "links snap" above the vessel with its pointer; the feedback mistake pill sits under the answer box.

## bio-m8-b10 v2, root, 16 Nov
Whole master sampled every 3 s; worked-example, three-measures, crude/age and collect-represent sheets inspected. Pass. 14,316 frames (equal to v1); v1 captions and metadata carry over. Ink re-check: only red strikes. Values: incidence 160/80,000 = 200 per 100,000 per year; prevalence 4,400/80,000 = 5.5% = 5,500 per 100,000; mortality 16/80,000 = 20 per 100,000 per year with the crossed 16/4,400. Givens clear of the b08 pill; "not the people who had it" clear of the amber box; AIHW pill under the panel heading; "line graph: change over time" below the AIHW card.

## bio-m8-b11 v2, root, 16 Nov
Whole master sampled every 3 s; sheets inspected; survival chart checked full size at 234 s. Pass. 14,694 frames (equal to v1); v1 captions and metadata carry over. Ink re-check: only red strikes and map labels. Survival labels now sit beside their curves in matching colour (never smoked grey, stopped at about 30 teal, kept smoking amber), each clearly naming its line; Bradford Hill pill beside the chip; dose-response arrow ends under the axis title; cigarette pack clear of the questionnaire pill.

## bio-m8-g01 v2, root, 16 Nov
Whole master sampled every 3 s; sheets inspected; confounder triangle checked full size at 400 s (links start below "possible confounders"). Pass. 14,997 frames (equal to v1); v1 captions and metadata carry over. Ink re-check: only givens underline, "38" and red strikes. Values: incidence P 550, Q 700; mortality P 300/1,200,000 x 100,000 = 25, Q 54/150,000 x 100,000 = 36; claim not supported per 100,000.

## bio-m8-g02 v2, root, 16 Nov
Whole master sampled every 3 s; sheets inspected including the narrowed four-card strip. Pass. 14,465 frames (equal to v1); v1 captions and metadata carry over. Ink re-check: only accepted items. Judgement texts fit their cards (four lines or fewer); "what the evidence shows" inside its border; "≈ 7" clear below the widened tag; "+2" inside its highlight. Values: Region A 38 to 47 (+9), Region B 38 to 40 (+2), about 7 points linked to the campaign, crossed "raised returns by 9 points".

## bio-m8-p02 v2, root, 16 Nov
Whole master sampled every 3 s; sheets inspected; hook zoom checked at 4, 8 and 11 s. Pass. 14,723 frames (equal to v1); v1 captions and metadata carry over. Ink re-check: only accepted items. Hook: the plant and stand fade out below the heading band during the zoom, so title and kicker stay clean (reads as a crop of the stand, acceptable). Teal ring passes below "70"; inset gone before "steady rate first"; the leaf/stem label clear; "more fields" left of the dashed circles. Values: 21 mm / 5 min = 4.2; means 4.0 and 9.4; spread 0.4; gap 5.4; lower 20, upper 3.

## bio-m8-g03 v2, root, 16 Nov (replaces public v1 vFEJi_eng3g)
Whole master sampled every 3 s; sheets inspected. Pass. 14,188 frames (equal to v1); v1 captions and metadata carry over. Ink re-check after the fix: the four collisions are gone (banana clear of "Classify it" and "R (ethylene)"; receptors/response labels off the ring arcs); only red strikes, the 1 s glucose dots passing "muscle"/"liver", the givens underline and small edge proximities remain.

## math-a12-s01 v1, root, 16 Nov
Scenes 1, 3, 4, 6, 7, 10, 12, 13 sampled at 1 fps; inspected. Pass. Opens on f15's die chart (38 fours, "Next: is the die fair?") and cross-fades to its own chart; 200-roll run with the readout and replay; relative frequencies 0.14 to 0.19, sum 1; data vs fair model (0.19 vs 1/6); three-coin distribution 1/8, 3/8, 3/8, 1/8 with the crossed "1/4 each"; feedback 2 bag of counters: 1/6, 4/6, 1/6, crossed "1/3 each"; handoff to s02's uniform die. Some transitional moments are sparser than the 16-frame sheet (feedback 2's first 3 s, the last 4 s of the handoff card) but within the standard. Picture and font scans 0 flags. Design call: the die stays red (continuity with f15).

## math-a12-s02 v1, root, 16 Nov
Scenes 1, 4, 7, 9, 12, 13 sampled at 1 fps; inspected. Pass. Calendar flips through the year (365 pages; 12 for the 1st to 28th, 11 for the 29th and 30th, only 7 for the 31st); two-dice grid of 36 equally likely cells, crossed "21 unordered pairs, equally likely"; bars split to 1/48 and the runaway total; feedback 2 spinner remainders 2/8, 3/8, 3/8, not uniform. Scan flag at 354.4 s is the feedback-to-"Last one" cross-fade (false positive). Scene 4 and scene 7 hold some open space while the argument builds; within the standard.

## math-a12-s03 v1, root, 16 Nov
Scenes 1, 4, 6, 7, 9, 13 sampled at 1 fps; inspected. Pass. Spread: x - mu = -1.7, -0.7, 0.3, 1.3 weighted to 0, so squares 2.89, 0.49, 0.09, 1.69; insurer: the $8,000 weight slides out and the balance point follows $50 to $210, E(C) = $210; centre-and-spread summary with E, Var and sigma, the mu +/- sigma bracket and the cat/insurer callbacks; fulcrum at 1.7. Scan flag at 349.9 s is the feedback-to-"Last one" cross-fade (false positive).

## bio-m8-b12 v1

First release (16 Nov). Whole master sampled in 3 s windows (11 sheets, work/root-playback-sample/bio-m8-b12-v1). Hook builds pen, question mark, islet to muscle signal, then the type 1 / type 2 split with the key and jammed-lock icons. HbA1c scene: glucose dots attach to red cells, the meter reads 8.1 % against the typical target band, "HbA1c treats diabetes" is crossed. Step-up ladder fills, the insulin chip docks and "replaces the signal" lands. GLP-1 checks tick in order, the evidence frame rows fill. Both attempts hold the full card with "Pause here to answer." and the 10 s countdown; feedback 2 rows fill one per cue. Key notes hold to the end. Captions exported from the playback lesson (161 cues, 15,292 frames equal to master). Build ink check: only deliberate red strikes plus the known underline-descender graze on feedback 2 (same as live g02/g03). Pass.

## bio-m8-b13 v1

First release (16 Nov). Whole master sampled in 3 s windows (10 sheets). "Knowing isn't doing": the does-bar rises as shade, hats and UV alerts arrive, "a memorable ad means it worked" crossed; the evidence ladder lights process, impact, outcome in turn with the TV, hat and skin plates on the timeline. Both attempts hold with the 10 s countdown; feedback 1 frames "promising; outcome evidence still to come" and crosses "melanoma has been prevented". Notes hold. Captions from the playback lesson (153 cues, 14,214 frames equal to master). Build ink check: deliberate strikes only. Pass.

## bio-m8-b14 v1

First release (16 Nov). Whole master sampled in 3 s windows (11 sheets). PGT scene builds IVF dish, blastocyst labels, five embryos tested, one chosen, "no embryo's DNA is changed", "selection, not engineering", and the prevented strip lights "an affected birth". Attempt 2 (Huntington's) holds with the countdown; feedback fills (a) and (b), limits, "helps some families, not most", crosses the gene-therapy claim. Captions from the playback lesson (160 cues, 14,892 frames equal to master). Build ink check: deliberate strikes only. Pass.

## bio-m8-b16 v1

First release (16 Nov). Whole master sampled in 3 s windows (11 sheets). Eye plate stays one system: rays meet in front of or behind the retina per fault, the cornea-curve pair for astigmatism, reading glasses for presbyopia, the cloudy lens tile and "light is scattered" for cataract, and the light-path strip chips change per scene. Attempt 1 holds with the countdown; feedback fills (a), (b), frames "glasses or contacts, for now" and crosses "choose laser surgery because it's permanent". Captions from the playback lesson (167 cues, 14,650 frames equal to master). Build ink check: deliberate strikes only. Pass.

## chem-m8-c13 v1

First release (16 Nov). Whole master sampled in 3 s windows (11 sheets). The factor checklist lights one factor per stage and ticks it; supply builds willow bark to salicylic acid, crosses "enough for world demand", then the crude-oil route with the barrel circled; equilibrium compares acid and anhydride. Feedback 2 rows fill one per cue with the widened heads clear of the answers, and "advantages and disadvantages, no verdict" is crossed. The closing checklist brackets "verdict ... with its condition" and ends on "End of Module 8 Chemistry". Notes and memory aid hold. Captions from the playback lesson (173 cues, 15,340 frames equal to master). Build ink check: deliberate strikes only. Pass.

## math-a12-s04 v1, root, 16 Nov

Whole master sampled in 3 s windows (11 sheets, sample-any). Histogram estimate: half-class 25 tinted with "assume: spread evenly in the class", (20 + 25)/200 = 0.225 framed, "(20 + 50)/200 = 0.35" crossed ("counts the whole class"), exam-assumption chip. Shrinking window around 0.35 s: widths 0.1, 0.01, 0.001 with probabilities 0.35, 0.035, 0.0035 tabled "÷ 10, ÷ 10: in step". Tomato attempt holds the full question and table with the countdown; feedback splits the 160 class at 225 (80), (80 + 40)/400 = 0.3 framed, "(160 + 40)/400 = 0.5" crossed. Picture scan 0 flags, font scan 0 flags. Minor: the tomato question strip wraps its opening bracket to the line end ("... you make. (") with no collision; left as is. Pass.

## math-a12-s05 v2, root, 16 Nov

Whole master sampled in 3 s windows (12 sheets, v1 and v2). v2 changes only the handoff card title ("THE DENSITY" in place of the uppercased "F(X)"), now confirmed in the master at 8:00 to 8:06. Teaching content as reviewed in v1: rise over width gives the density, P(10 < X < 11) = 4/9 − 1/9 = 1/3 shaded and tied to F, f ≥ 0 and total area 1, find k, both attempts with countdowns, the notes and the parcel memory aid. Post-check: 0 picture and 0 font flags. The source snapshot records StudioToolPanel's optional inputSize prop, added after the bundle with its default unchanged. Pass.

## math-a12-s06 v2, root, 16 Nov

Whole master sampled in 3 s windows (11 sheets). It opens on s05 v2's corrected handoff card ("THE DENSITY"). The cookie: the histogram rises to f(x) = x/8, half the chips inside 2.83 cm, so the median is 2√2. The mode is the top of f: f′ = 0 gives mode 1 with f(1) = 3/4, the endpoint mode is 4, and quartiles come from F (2 and 2√3). Lifetime: mode 0, median 4 − ∛32 ≈ 0.83 h ≈ 50 min, with the tail tinted. Check your working: Q₁ = √3 − 1 ≈ 0.73, with −1 − √3 rejected and crossed. Notes and memory aid hold. The handoff to s07 is the flat density on [1, 5]; its mini-plot label reads "F(x)" (checked on a crop). Post-check: 0 picture and 0 font flags. Pass.

## math-a12-s07 v1, root, 17 Nov

Whole master sampled in 3 s windows (10 sheets). Opens on s06's flat-density frame. 200 bus arrivals fill a level histogram ("roughly level, model: 20 each"); equally likely means flat; the height is forced, c(b − a) = 1; the CDF is a straight line. Waiting-time example: P(T > 3.5) = 3/8, with "F gives below, not above" crossed, and P(2 ≤ T ≤ 4) = 1/2. Fair-die comparison: no single mode. Fits and doesn't fit. Check your working: f = 1/5 on [3, 8], P(4 ≤ X < 6.5) = 1/2, with "f(x) = 1/8" crossed. Attempt 2 holds with the countdown. Scan flag at 276.5 s is the half-second cross-fade into the two-panel "fits / doesn't fit" scene: the frame shows only the divider, and the next sample at 279 s is full (false positive). Font scan: 0 flags. Pass.

## math-a12-s08 v1, root, 17 Nov

Whole master sampled (11 sheets), alongside the A-grade build sheet. Balance point and integral: E(X) = 8/3 for x/8 on [0, 4]; Var = 8 − 64/9 = 8/9 with "Var = 8 − 8/3" crossed; uniform check: E = 3. Song lengths use a generic online-calculator panel: E = 4, Var ≈ 0.758. Check your working: E = 2/3. The cos x attempt holds with the countdown; feedback gives μ = π/2 − 1 ≈ 0.571 and Var = π − 3 ≈ 0.142, with "∫(x cos x)² dx − μ²" crossed. Picture and font scans: 0 flags. Pass.

## math-a12-s09 v1, root, 17 Nov

Whole master sampled (10 sheets), alongside the build sheet. The chip-bag histogram becomes the bell: "many small nudges" (Galton board, 206 of 400), the normal model as a continuous fit, symmetric about μ with mean = median = mode, X ~ N(175, 16) with σ = 4 ("σ = 16" crossed), and when a normal model fits. Check your working: N(64, 36). Attempt: P(X > 258) = 0.0548 by symmetry, and P(242 < X < 258) = 0.8904. Picture and font scans: 0 flags. Pass.

## chem-m8-c09 v1

First release (17 Nov). Whole master sampled in 3 s windows (11 sheets). Butanone spectrum: M+ at 72 framed, 72 - 16 = 56 = 4 C + 8 H worked one line per cue to C4H8O; the four C4H8O isomers line up and "M+ can't tell isomers apart" hands to the fragments; chlorine 3 : 1 and bromine 1 : 1 clusters; the "what mass spectrometry can't tell you" ticks and crosses build one per cue and close on MS, IR, NMR. Pentanone attempt holds the full question with spectrum; bromomethane feedback crosses "96 = M". Closing four-step checklist with the IR handoff. Captions from the playback lesson (175 cues, 15,545 frames equal to master). Pass.

## chem-m8-c10 v1

First release (17 Nov). Whole master sampled in 3 s windows (12 sheets). Measured IR traces: the acid O-H band shaded 2500 to 3300 with the hydrogen-bonded pair, the 1715 C=O circled, the ethanol rounded O-H inset; the four carbonyl compounds line up under one C=O and "the other clues and the formula help you decide" closes the stage. Captions from the playback lesson (190 cues, 16,316 frames equal to master). Pass.

## chem-m8-c11a v1

First release (17 Nov). Whole master sampled in 3 s windows (11 sheets). Carbon environments counted on the structure, shift regions read off the scale, symmetry cases compared. Captions from the playback lesson (175 cues, 15,245 frames equal to master). Pass.

## chem-m8-c11b v1

First release (17 Nov). Whole master sampled in 3 s windows (11 sheets). Bromoethane read from scratch (quartet 2H, triplet 3H); "quartet = 4H" crossed, then lines give neighbours and area gives hydrogens, one highlight per signal; ethyl ethanoate's lone methyl with integration steps 2 : 3 : 3 and the ester-O CH2 at about 4.1. Captions from the playback lesson (164 cues, 14,865 frames equal to master). Pass.

## chem-m8-c12 v1

First release (17 Nov). Whole master sampled in 3 s windows (11 sheets). Combined-spectra feedback: 78 - 35 = 43 = C3H7, 2-chloropropane's two environments against 1-chloropropane's three, doublet 6H and septet 1H, "80 alone gives the formula" crossed. Ester-or-acid attempt holds the full question and the 1H spectrum with the 10 s countdown. Captions from the playback lesson (168 cues, 14,607 frames equal to master). Pass.

## chem-m8-c04 v3

Replaces the held private v2 (release hold M8-C04-CAPTION-ANSWER-OVERLAP, private upload qAWhDz3d1nk, never public). Root moved the feedback-1 working into the question card (table hidden in feedback; lines at y 620 and 690, framed answer at y 785, crossed "2.5 mg/L" with its note beside it), so nothing in the answer reaches the caption band; still checked at frame 12390 and in the v3 sheets (6:48 to 6:54). Whole master sampled in 3 s windows (11 sheets); all other scenes unchanged from v2 (A = εlc working, AAS chain, attempts with countdown). Captions from the playback lesson (174 cues, 15,705 frames equal to master). Logged for polish, not a hold: eleven older labels sit between y 960 and 1030 (s1.tsx 83, 119, 177, 212-213, 259; s2.tsx 39 ChainPills, 147, 239, 291, 322), placed before captions moved to YouTube CC; the release review passed them. Pass.

## chem-y11-m1-v01 v2

First release (17 Nov). v1 was never queued: root found jar C's "kinds of particle" readout showing the live run count (3, then ?, then the tally, then 4) and changed it to "?" until the four-kind tally completes (s1.tsx KindsPanel); stills f1440 and f1710 checked. Whole master sampled in 3 s windows (11 sheets): jars A to C with the tally, element and molecule ≠ compound, iron lattice, CO₂ fixed ratio, the magnet demonstration with model counts, the jar D prediction (6 : 24 to 6 : 30 after the O₂ injection), salt water homogeneous with model counts, uniform ≠ pure, the tree, attempt 1 with countdown and brief feedback (S₈ crossed), attempt 2, the melting handoff and key notes. Captions from the playback lesson (194 cues, 14,988 frames equal to master). Pass. Held for the owner's playlist decision (Year 11 Chemistry Module 1 has no playlist).

## chem-y11-m1-v02 v1

First release (17 Nov). Whole master sampled in 3 s windows (11 sheets): pure water holds at 100 °C while salt water creeps, physical properties and the data table, the live heating model with the molecules view, consistent isn't proof (pressure stated, two independent properties), the mystery white solid matched on two properties ("very likely NaCl (not certain)", "801 °C so it must be NaCl" crossed), sublimation at about −78 °C, attempts with countdown, feedback with "chemical: a gas formed" crossed, the sand and salt handoff and key notes. Captions from the playback lesson (185 cues, 14,443 frames equal to master). Pass. Held for the same playlist decision.

## math-a12-t01 v1, root, 17 Nov

Whole master sampled in 3 s windows (11 sheets, sample-any). Opens on i05's rectangles (design: production order) and clears to y = cos x; the buoy traces the wave at half speed, then morphs to 2cos(x − π/3) + 1 with the orange buoy reaching each crest π/3 s later and "(π/3, 3)" ringed; transform panel sliders with live amplitude, period, shift, midline and range; tan follows the same rules; factor-first worked example; memory aid; buoy attempt with countdown and brief feedback. Picture scan 0 flags, font scan 0 flags. Pass.

## math-a12-t02 v1, root, 17 Nov

Whole master sampled in 3 s windows (11 sheets). Opens on t01's daylight frame; the u-window slides, solves and slides back with out-of-window values crossed; 2sin 2x = √3 doubles the window to 4π with "2 cycles: expect 4" and the four solutions placed one at a time (a 12 s hold on the question before the window, judged a deliberate thinking hold); closed ends, tan one crossing per branch, the graphing-app check; attempts with countdown; feedback with the crossed slip. Picture scan 0 flags, font scan 0 flags. Pass.

## math-a12-t03 v1, root, 17 Nov

Whole master sampled in 3 s windows (11 sheets). The tide board model built slot by slot (middle, half, period, start) with the water band following the measured rows; h(4) worked with the crossed "inside is πt/6, not t"; 5.25 m solved with both times; the turning wheel h(t) = 12 − 10cos(πt/30) with the projector and the 17 m exact solve (t = 20 or 40, "t = 20 only" crossed); memory aid builds line by line; attempts with countdown; phone storage handoff. Picture scan 0 flags, font scan 0 flags. Pass.

## math-a12-s10 v1, root, 18 Nov

Whole master sampled in 3 s windows (11 sheets). Opens on s09's handoff; each part of the density formula glows on its cue; f′ and f″ worked to the maximum and the inflections at μ ± σ; the calculator reads 0.6827, 0.9545, 0.9973 as the band slider steps out; the bags' bell is slid and stretched onto the apples' bell (0.6827 for both); the empirical rule; the CDF sweep; attempts with countdown and brief feedback (crossed slips). Picture scan 0 flags, font scan 0 flags. Pass.

## math-a12-s11 v1, root, 18 Nov

Whole master sampled in 3 s windows (10 sheets). Snapper and perch compared by z (1.25 and 1.6), the standard normal with both tails kept as the curves squeeze, the left-area table read with the 1 − table step, Alex and Blake by z, the mirror tail, bolts and bottles; attempts and feedback (raw-marks slip crossed). Picture scan: one "possible-blank" flag at 352.7 s, checked: a mid cross-fade from "Check your working" to "Last one", not a defect. Font scan 0 flags. Pass.

## math-a12-s12 v2, root, 18 Nov

v1 was never queued: root found the kit FillDial's "μ = …" label drawn across the painted filling head (duplicating the readout card); v2 hides it (FillDial `dial.label: false`, default unchanged for other lessons). Whole master sampled in 3 s windows (10 sheets): the dial out and back with simulated short counts (19, 6, 2, 2 of 200), the table read backwards (target 0.9900, 2.32 and 2.33 compared, P(Z < 2.33) ≈ 0.99), μ = 508.64 mL, bolts σ and cereal σ with the halfway target, two ways to reach 0.5%, attempts with countdown, feedback with the crossed slip, key notes. Picture scan 0 flags, font scan 0 flags. Pass.

## bio-m8-b15 v1

First release (18 Nov; owner decision 18 Nov: kept general, no community context). Whole master sampled in 3 s windows (11 sheets): the pathway strip follows the sound; ear section with the ossicles ringed in turn and "same push, smaller area: more pressure"; the uncoiled cochlea, hair cells, channels open and the signal; conductive against sensorineural breaks on the strip; hearing aid, cochlear implant and bone conduction implant, each mapped onto the strip; the Melbourne 1978 timeline with limits; the balance ("matched, not ranked"); the otosclerosis and factory-noise questions with countdowns; feedback with "choose the most advanced device" crossed; decision rule and key notes. Captions from the playback lesson (166 cues, 14,535 frames equal to master). Pass.

## math-a12-t04 v1

First release (20 Nov). The whole master was sampled in 3 s windows (10 sheets).
- The storage ruler opens from t03's final frame.
- The axis morph: the stars spread out and the heights squeeze in. Labels outside the strip fade.
- The decibel stage: the meter follows the teal span, the "× 10" hops run along it, and the "12% more intense" slip is crossed out.
- The library and café worked example builds row by row.
- The seismograph and pH meter readings.
- The star magnitudes.
- The memory card, with no black box.
- Both questions run with countdowns.
- Key notes hold beside the card.
Captions come from the playback lesson; 14,015 frames, equal to the master. Pass.

## math-a12-g01 v1

First release (20 Nov). The whole master was sampled in 3 s windows (10 sheets).
- Opens from the series final frame. The structure, domain and demand chips light in turn.
- Worked problem 1: the domain shades x > 0, the calculator sweep finds gradient 4 at x = 3, and x = -1 is crossed out as outside the domain.

## math-a12-g02 v1

First release (20 Nov). The whole master was sampled in 3 s windows (10 sheets).
- Tank B: the readings plot as points, the trapezia fill strip by strip (8, 11, 10, 6), and "added so far" rises to 35 L as the tank fills.
- Counts row 1, 2, 2, 2, 1 appears, and the "inside ones counted twice" slip is crossed out.

## math-a12-g03 v1

First release (20 Nov). The whole master was sampled in 3 s windows (10 sheets).
- Annuity check: the deposit bars shrink toward year 10, and the last deposit earns nothing yet. FV ≈ $25,155.79, and the 20,000 × 1.05^10 slip is crossed out.
- The final question card (bag of chips, empirical rule) holds for the attempt.

## chem-y11-m1-v03 v1

First release (20 Nov). The whole master was sampled in 3 s windows (10 sheets).
- The sand-and-salt beaker opens with the insoluble/dissolved contrast.
- The filter model counts water molecules, ions and sand grains through the pore.
- The filtration setup is labelled, with a close-up of the paper; residue and filtrate are named on cue.
- The "is the filtrate pure?" prediction leads to "No: still salt water".
- Solute, solvent and solubility build one line at a time.
- Crystallisation shows the water-left readout falling, the saturation meter, and a safe-heating card.
- The potassium nitrate solubility curve is shown, then "why crystals are purer" (mother liquor).
- The order rule: filter (1) and crystallise (2) with pen rings, the crossed "crystallise first?" panel, and the kitchen-sieve analogy.
- Two attempts with countdowns, brief feedback, then key notes.
- Minor polish noted, not blocking: the "filter paper" tag touches the band in the model, and "heat gently" touches the hotplate.
Pass.

## chem-y11-m1-v08 v1

First release (20 Nov). The whole master was sampled in 3 s windows (10 sheets).
- Opening: the chlorine gas tube, the Cl tile, and "inside: how many of each?".
- The three particles: a table and a mass balance, with the electron at "almost no mass" and a model atom (not to scale).
- The bottom number: Z = protons, with a periodic-table highlight and one more proton making argon.
- The top number: A = protons + neutrons, and neutrons = A - Z.
- Ions: a charge meter (+17 / -18 = -1) for the chloride ion.
- The Fe²⁺ worked example with framed answers.
- Isotopes: chlorine-35 and chlorine-37 atoms built side by side, with "still chlorine" and "37 - 17 = 20".
- Stable and unstable carbon isotopes, and the neutron/proton band.
- The memory aid "protons pick the element, neutrons pick the isotope, electrons pick the charge", with Ar and Cl-37 swaps.
- Two attempts with countdowns, brief feedback with crossed slips, then key notes.
Pass.

## chem-y11-m1-v04 v2

First release (20 Nov). v1 was rendered but never queued: root's 3 s playback review found label collisions in the column and fractions scenes. The v1 master is preserved.

v2 was sampled in full in 3 s windows (10 sheets):
- The column percentages now sit on a ladder beside the column, with leader ticks.
- The "about 78 / 89 °C" labels are clear of the ring.
- The fraction 1 and fraction 2 chips sit under the receiver. Fraction 1 fades as fraction 2 arrives (a brief cross-fade at about 3:18).
- The "fractions" label is clear of the stand.
- The azeotrope staircase stops at "about 96% ethanol", with "steady reading = pure" crossed out.
- The simple-or-fractional cards, then the attempts and feedback.

Pass.

## chem-y11-m1-v05 v2

First release (20 Nov). v1 was rendered but never queued: root's 3 s playback review found sparse openings in "Comparing with standards" and "Details that protect the measurement". The v1 master is preserved.

v2 was sampled in full in 3 s windows (10 sheets):
- "Comparing with standards" now opens with the jar, the developing three-lane sheet, the heading and a key. The X and Y Rf matches and "match: supports, doesn't prove" follow, with the other-dye and different-solvent panels.
- "Details" opens with the painted pencil at the baseline and the ink-baseline panel.
- The distances model's notes sit on backing strips.
- The Rf worked example builds in frames.
- The handoff frame matches v06's opening.

Pass.

## chem-y11-m1-v06 v2

First release (20 Nov). v1 was rendered but never queued: root's 3 s playback review found the "+24.00 g" slip overlapping the total-recovered box, and an overlap in the missing-mass scene. The v1 master is preserved.

v2 was sampled in full in 3 s windows (10 sheets):
- The opening matches v05's handoff, with the top-pan balance.
- Separation in fast forward, then weighing by difference on the balance plate.
- The percentage-by-mass formula, then "why it adds back to 20.00 g".
- The real run: 96.0% with its label alongside, and the struck slip on its own row.
- Where the missing mass went, with the label clear.
- Extra mass and drying to constant mass (6.00 to 6.40 g).
- The memory line, the attempts and feedback, and key notes.

Pass.

## chem-y11-m1-v07 v2

First release (20 Nov). v1 was rendered but never queued: root's 3 s playback review found a sparse, colliding handoff, the hydrate label running into the burner, and a sparse "method" opening. The v1 master is preserved.

v2 was sampled in full in 3 s windows (10 sheets):
- The opening matches v06's final frame (NaCl).
- CO2 is worked: 72.7%, with "heavier atom, bigger share".
- NH4NO3 counts both nitrogens (35.0%), with the 17.5% slip crossed.
- The CuSO4·5H2O hydrate: unit plus five waters, then 36.1%, with the label clear of the burner.
- The memory line, then MgSO4·7H2O feedback (51.1%), with the 13.0% slip crossed.
- The handoff shows "Na 23.0 / Cl 35.5" as given numbers, then the chlorine atom with "what's inside?". It ends on v08's opening frame.

Pass.

## chem-y11-m1-v10 v1
Root (20 Nov, 22:45): 3 s sweep of the master read in full (10 sheets). Opening matches v09's final frame (red-left strip after root's v09 flip). No overlaps, clipping or sparse teaching moments; worked answer, crossed slip, countdowns and key notes correct; physics checked (photon energy = gap, 2.5 × 10⁻¹⁹ J, gaps 2, 3, 5 units). Minor: the strip is an empty dark box for about 12 s at 0:03 to 0:15 while the prism lines draw (design intent). Pass.

## chem-y11-m1-v09 v1
Root (20 Nov, 23:25): 3 s sweep of the master read in full (10 sheets). Opens on v08's final frame; final frame matches v10 v1's first frame (red-left strip). Numbers checked: chlorine 35.4846, boron 10.801, silicon x = 0.78 (check 21.84 + 6.38 = 28.22), attempt 1 22.6, attempt 2 70%/30% (slip gives 64.4). Beam tilt and pivot follow the token counts; no misleading equal-token picture (root ruling). No overlaps or clipping; minor: two silicon plates on screen together in scene 9 (redundant, harmless). Pass.

## chem-y11-m1-v11 v1
Root (21 Nov, 01:00): 3 s sweep of the master read in full (11 sheets). Opens on ws-v03's final frame (WsV03FinalFrame, built in v11 for the ws-v03 build to import); final frame matches v12's opening. Chemistry checked: subshell capacities 2, 6, 10, 14; Cl 1s2 2s2 2p6 3s2 3p5 and [Ne] 3s2 3p5; P 3 unpaired; K 4s1; Fe [Ar] 3d6 4s2; S 3p4, 2 unpaired; V [Ar] 3d3 4s2, 3 unpaired; struck slips (2p5 3p6 right total wrong order; [Ar] 3d5). Brief transient counter lags while arrows animate (sub-second). Pass.

## chem-y11-m1-v12 v1
Root (21 Nov, 01:05): 3 s sweep read in full (11 sheets). FAIL: the main periodic table is a faint ghost for long stretches (1:54 to 2:27, 5:21 to 5:48, 6:30 to 6:57, closing board 7:00+). Chemistry correct. Sent back for v2; v1 preserved, not queued.

## chem-y11-m1-v12 v2
Root (21 Nov, 01:35): 3 s sweep of the v2 master read for every scene the v1 fail named (sheets 3, 8, 9, 10) and the rest spot-checked. Tables solid as the main visual throughout (prediction and trap, selenium feedback with row/column/block outlines, last-one regions in legend colours, closing board and key-notes card). Chemistry unchanged from v1 (correct). Pass. v1 preserved, not queued.

## chem-y11-ws-v01 v1
Root (21 Nov, 02:30): 3 s sweep of the master read in full (10 sheets). Opens on v10 v1's final frame (frozen v10 handoff); final frame is the plan board with the ws-v02 chip. Chemistry and numbers checked: CuSO4·5H2O loses 36.1% (groups A 36.0%, B 27.6% under-heated, C 47.2% decomposed to black CuO); salt solubility 40 mL × 36 g / 100 mL ≈ 14 g matches the 69.4% plateau. No overlaps, no faint main visuals. Minor: scene 9 heating readouts hold at 0.0 for about 30 s before the run. Pass.

## chem-y11-ws-v02 v1
Root (21 Nov, 03:00): 3 s sweep of the master read in full (10 sheets). Opens on ws-v01 v1's final frame (frozen ws-v01 handoff); ends on the plan board with lidded crucible, desiccator and blank balance and the ws-v03 chip (exported SceneHandoff for ws-v03). Checked: 0.1 g vs 0.01 g balance against a 0.90 g loss (9 vs 90 steps), empty-crucible control to constant mass, trial run gaining mass on the open bench ((2.50 - 1.64) / 2.50 = 34.4%) so cool in a desiccator, risk matrix, copper waste not the sink, attempt answers (IV, DV, controls with the water-temperature reason; strong heat decomposes CuSO4, irritating gases). No overlaps; feedback scenes start sparse for a few seconds while answers write. Pass.

## chem-y11-m1-v13 v1
Root (21 Nov, 03:40): 3 s sweep of the master read in full (10 sheets). Opens on v12 v2's final frame (frozen v12 handoff); ends on the Na/Cl tug frame with the v14 chip (exported for v14). Data checked: covalent radii Cordero 2008 (Na 166 to Cl 102, Li 128, K 203, O 66, Mg 141, S 105); ionic radii Shannon 1976 (Na+ 102, Cl- 181, O2- 140, F- 133, Mg2+ 72, Al3+ 54); core charges +1 to +7; S vs Mg answer; O2- larger with struck "extra shell" slip. Minor: empty dashed bar slots for about 15 s before the period 3 stepper; attempt 2 feedback opens sparse. Pass.

## chem-y11-ws-v03 v1
Root (21 Nov, 04:20): 3 s sweep of the master read in full (11 sheets). Opens on ws-v02 v1's final frame; ends exactly on v11 v1's first frame (imported WsV03FinalFrame), so the v10, ws-v01 to ws-v03, v11 chain joins. Checked: class 1 accurate and precise (36.0, 35.8, 36.2 against 36.1), class 2 precise not accurate (34.3 to 34.5), hot crucible reads low, zero then check mass, one balance per sample, source checks (who, why, when, agree), attempt answers (P accurate, Q about 4 points high; A and C reliable; reference parts). Minor: the prediction ring sits close to the "accepted value" label at 2:42. Pass.

## chem-y11-m1-v15 v1
Root (21 Nov, 05:40): 3 s sweep of the master read (sheets 1 to 6, 8, 9). Opens on v14's final frame (frozen v14 handoff; v14 audio re-voice pending does not touch it); ends on the potassium trough and flame plates with the v16 chip. Checked: Li 0.53 g/cm3 and 181 °C, Na 98 °C, K 63 °C; IE Li 520, Na 496, K 419, Rb 403, Cs 376 kJ/mol (NIST via PubChem); 2Na + 2H2O -> 2NaOH + H2 and Li/K analogues; model rates labelled; fair-test controls; tarnish slip; feedback answers. Pass. Release after v14 (prerequisite).

## chem-y11-m1-v16 v1
Root (21 Nov, 05:45): 3 s sweep of the master read (sheets 1 to 6, 8, 9). Opens on v15's final frame; ends on the nucleus "?" frame with the v17 chip. Checked: flame colours (Li crimson, Na yellow-orange, K lilac, Ca orange-red, Sr red, Ba green, Cu blue-green), Mg no colour, Li 671/610 nm and Sr bands and 461 nm (NIST), sodium masking answer, red-left strips as in v10. Minor: spectroscope strips empty for about 10 s before their lines (as v10); memory-card caption line small. Pass.

## chem-y11-m1-v14 v1
Root (21 Nov, 10:30): 3 s sweep of the master read (sheets 1 to 9). Rendered after brief 257's across-period re-voice (31.4 s take, gate pass). Opens on v13's final frame; ends on the water dish "?" frame leading to v15. Checked: first IE Na 496, Mg 738, Al 578, Si 787, P 1012, S 1000, Cl 1251, Ar 1521; Li 520, Na 496, K 419, Rb 403, Cs 376 kJ/mol (NIST via PubChem); Pauling Na 0.9 to Cl 3.2, F 4.0, Cl 3.2, Br 3.0, I 2.7; Al and S dips explained (new 3p, paired 3p); Ar no Pauling value with the "noble gases = 0" slip crossed; Na vs K feedback with the "more protons" slip crossed; notes hold 45 s. Pass. v16 v1 is superseded by brief 258's trim (render v16 v2).

## math-a12-d04 v4

Root 3 s playback pass, 21 Nov 2026. Replaces v3 (https://youtu.be/khpv-Q0-zas) after the brief 258 trim of scene-01's run-on tail (the repeated closing question). Scene 1 now ends at about 47.7 s on "by exactly how much?" and scene 2 opens cleanly at 48.0 s; Codex's word-time diff proves every other scene is identical, and the sheets show no other change. Captions are the rebuilt measured set (222 cues). Human listening pending. Queued as a replacement on YouTube and Bunny.

## chem-y11-m2-v03 v1

Root 3 s playback pass, 22 Nov 2026 (446 s, 10 sheets). Opens on m2-v02's final frame; cues land on the spoken words; every number checked (Mg/C 2.02, 54 g water 3.0 mol, NaCl 58.44 and 29 g, ribbon 9.9e-3 mol and 5.9e21 atoms, 10 g Mg 0.41 mol and Cu 0.16 mol, CO2 0.250 mol, Ca(OH)2 11.1 g); both attempts show the full question with a 10 s countdown; notes hold 45 s. Human listening pending. Queue after m2-v01 and m2-v02.

## chem-y11-m2-v04 v1

Root 3 s playback pass, 22 Nov 2026 (483 s, 11 sheets). Opens on m2-v03's final frame; particle-box gas model and live burette readouts agree; numbers checked (H2 1.702e-3 mol and MM 24.7, escaped-gas 27.4, balance band 21 to 26 and 24.1 to 25.3, vapour 4.575e-3 mol and 59.5 (propanone), Zn 65.4); error-direction reasoning correct; notes hold 45 s. Human listening pending. Queue after m2-v03.

## chem-y11-m2-v02 v1

Root 3 s playback pass, 22 Nov 2026 (448 s, 10 sheets). Opens on m2-v01's final frame (balance, 2Mg + O2 equation, lens); numbers checked (one C atom about 2e-23 g, counting a mole at one per second 1.9e16 years, 2.5 mol C 1.5e24 atoms, 3.01e24 molecules 5.00 mol, 0.50 mol CO2 3.011e23 molecules and 1.0 mol O atoms, 1 mol NaCl 2 mol ions, He 0.150 mol, CaCl2 2.41e23 Cl- ions); both attempts show the full question with a 10 s countdown; notes hold. Human listening pending. Queue after m2-v01 v2.

## chem-y11-m2-v01 v2

Root 3 s playback pass, 22 Nov 2026 (488 s, 11 sheets). v1 was rejected for a "Module 1 complete" tag in the opening (recreated m1-v27 final frame); v2 removes only that tag (opening.tsx), and the v2 opening sheet confirms it. The rest matches the v1 review: closed and open systems with illustrative masses (CuCO3 2.47 g to 1.59 g, CO2 0.88 g; Mg 0.24 g to 0.40 g, O2 0.16 g); balancing 2H2 + O2 -> 2H2O, 2Mg + O2 -> 2MgO, CuCO3 already balanced, 4Al + 3O2 -> 2Al2O3; CaCO3 5.00 - 2.80 = 2.20 g CO2; attempts show full questions with 10 s countdowns; notes hold. The opening is drawn from m1-v27's design and must be re-matched when m1-v27 is built. Human listening pending.

## chem-y11-m1-v08 v2

Root 3 s playback pass, 22 Nov 2026 (460 s, 10 sheets). Replaces v1 (kKti4nWtV24). Only change: brief 261 re-voiced feedback-1 to remove the unscripted run-on tail; all other scenes and cue times identical by Codex's word-time diff. Feedback-1 sheet checked: Mg-24/Mg-25 ion table builds row by row (protons 12, electrons 12 - 2 = 10, neutrons 12 and 13), "(b) isotopes, both 2+ ions" framed, crossed slip "electrons = 12 + 2 = 14" with "positive: electrons lost", then attempt-2 with full question and 10 s countdown. Human listening pending.

## chem-y11-m1-v09 v2

Root 3 s playback pass, 22 Nov 2026 (479 s, 10 sheets). Replaces v1 (FgAnF9QTUT0). Only change: brief 261 re-voiced sense-check to remove the unscripted run-on tail; all other scenes and cue times identical by Codex's word-time diff. Sense-check sheet checked: atom-draw simulation runs 0 to 500 atoms with the running average settling near 10.80, the 10.8 coin crossed "no such atom", the final "Ar is a sample average, not a mass number" chip, then a clean transition into the silicon reverse question. Human listening pending.

## chem-y11-m1-v16 v2

Root 3 s playback pass, 23 Nov 2026 (439 s, 10 sheets). First release (v1 was held for the spectroscope run-on tail). Only change from v1: brief 261 re-voiced spectroscope; all other scenes and cue times identical by Codex's word-time diff. Spectroscope sheet checked: lithium and strontium flames feed the spectroscope, lines arrive at 671 and 610 nm (Li) and the 640 to 690, 602 to 610 band plus 461 nm (Sr), "model: brightness not to scale", "more tests for metal ions: Year 12" chip, then the memory line "Colour suggests; spectrum confirms." and the attempt with full question. Human listening pending.

## math-a12-d02 v2

Root 3 s playback pass, 23 Nov 2026 (546 s, 12 sheets). Replaces v1 (gm9_OwAwG_Y). Only change: brief 261 re-voiced scene-07 and scene-08 to remove the unscripted run-on tails; other scenes identical by Codex's word-time diff. Sheets checked: the chain-rule proof builds line by line to (ln a)a^x with the a = e check, the base slider runs 2 to 1 to 1/2 with live gradient readouts (1/2: -0.347 and -0.693) and "a <= 0 not allowed", then the worked example at x = 3 gives 8 ln 2. Human listening pending.

## math-a12-s04 v2

Root 3 s playback pass, 23 Nov 2026 (497 s, 11 sheets). Replaces v1 (6tD3hROvFaw). Only change: brief 261 re-voiced scene-16 to remove the unscripted run-on tail; other scenes identical by Codex's word-time diff. Scene-16 sheet checked: F(1.5) = 21/32, F(0.5) = 5/32, 21/32 - 5/32 = 16/32 = 1/2 framed, the 1/2 bracket on the CDF, crossed slip "5/32 - 21/32 = -1/2" with "probabilities are never negative", then the handoff and key notes hold. Human listening pending.

## chem-y11-m1-v17 v1

Root 3 s playback pass, 23 Nov 2026 (about 479 s, 10 sheets). Opens on v16's final frame (flame colours: electrons outside the nucleus; radiation: changes inside the nucleus; Next chip). Alpha, beta and gamma cards fill from the nucleus changes (alpha +2, 4, protons -2 neutrons -2; beta -1, about 1/1836, +1 proton -1 neutron; gamma 0, 0, both unchanged); penetration model (paper, aluminium, lead) with counts labelled "model: not measured count rates"; natural (U-238 alpha, C-14 beta, K-40) and human-made (Am-241 alpha, Co-60 beta then gamma, Tc-99m gamma) sorting; 59Co + neutron -> 60Co arrow confirmed on a full-size frame crop; "the nucleus decides the radiation, not its origin"; half-life introduced with a modelled 16 to 8 count; memory line "The more it ionises, the sooner it stops."; both attempts show full questions with 10 s countdowns and brief feedback with a crossed slip; Next chip "how do we balance a nuclear reaction?"; notes hold. Human listening pending. Queue after v16 v2.

## phys-y12-m5-v01 v1

Root 3 s playback pass, 23 Nov 2026 (498 s, 11 sheets). Measured timing. Bench demonstrator: A dropped, B knocked sideways at 2.0 m s^-1 from 1.2 m, prediction with countdown, strobe replay at one-eighth speed with equal-height readouts; two-assumption model card with the Moon hammer-and-feather inset; horizontal and vertical columns build with one clock (t = 0.49 s, drop 1.200 m, v_y -4.85); worked example 1.2 = 4.9t^2, t = 0.4949 s, s_x = 0.99 m; live launch-speed slider shows t never changes (2.0 and 4.0 m s^-1 both 0.49 s, 0.99 and 1.98 m); velocity table and crossed misconception "it slows down sideways near the end"; memory aid "Two columns, one clock."; both attempts show full questions with 10 s countdowns and brief feedback with a crossed slip; handoff to launch components; notes hold. Human listening pending. Physics has no YouTube playlist yet; not queued.

## phys-y12-m5-v03 v2

Root 3 s playback pass, 23 Nov 2026 (442 s, 10 sheets). v1 was fully reviewed at 3 s; v2 fixes only the "ON LEVEL GROUND" card wrap (now inside the card) and the final "Next: why do 40° and 50° land together?" chip (both lines inside the border), both confirmed on the v2 sheets. Height H = u_y^2/2g = 18.7 m, T = 2u_y/g = 3.91 s, landing 25.0 m s^-1 at 50° below, range 62.8 m, the u-doubling slider (T x 2, H x 4), the 20 m cliff warning (2.81 s, 31.9 m s^-1), memory aid "The way down mirrors the way up.", attempts and feedback all checked on v1. Human listening pending. Not queued (no Physics playlist yet).

## phys-y12-m5-v05 v2

Root 3 s playback pass, 23 Nov 2026 (447 s, 10 sheets). v1 was fully reviewed at 3 s; v2 fixes only the hand note "45° rule: level ground only", now under the chip row and fully on screen (confirmed). From the 30 m cliff at 20 m s^-1: 4.9t^2 - 10.0t - 30 = 0, t = 3.697 s, R = 64.0 m; 45° 60.9 m, 60° 48.1 m; the extra-part bars; the angle sweep peaks at 64.1 m near 32.5° (checked against tan θ = u/√(u^2 + 2gh)); two crossed slips; memory aid "Down is negative, time is positive."; attempts and feedback checked. Human listening pending. Not queued (no Physics playlist yet).

## phys-y12-m5-v02 v2

Root 3 s playback pass, 24 Nov 2026 (469 s, 10 sheets). v1 was fully reviewed at 3 s on 23 Nov; v2 fixes only the time-to-the-peak scene, where the horizontal card now wraps "u_x = 25 cos 40° / = 19.2 m s^-1" inside its own card with no collision with the vertical card (confirmed 3:36 to 3:57). Components 17.3 and 10.0 m s^-1, the tilt slider (u_x^2 + u_y^2 = 400), velocity and acceleration at the top, t = 16.07/9.8 = 1.64 s, the two traps, memory aid "Cos is close.", attempts and feedback all checked on v1. Human listening pending. Not queued (no Physics playlist yet).

## phys-y12-m5-v06 v1

Root 3 s playback pass, 24 Nov 2026 (482 s, 11 sheets). Opens on v05's final frame (30 m cliff, x known, "Next: will a projectile clear a wall"). Prediction with countdown (35° launch vs sideways from a 15 m cliff, 8 m wall 25 m out), replay shows 35° clears and sideways hits; worked example u_x 14.745, u_y 10.324, t = 25/14.745 = 1.6955 s, s_y = 17.505 - 14.086 = 3.4187 m, one sea datum: 18.4187 - 8 = 10.4 m clear (checked); rounding trap 3.3 m (12 cm low) crossed; sideways case t = 1.3889 s, drop 9.45 m, 2.45 m below the top; live tilt readout; method card and memory aid "Where, when, how high, compare."; attempt 1 (4.01 m clear, checked: t 1.1547 s, s_y 5.0137 m) and attempt 2 (0.4 m) with full questions, 10 s countdowns and crossed slips; handoff to two launch angles; notes hold. Minor: the "20.0 m s^-1" label in feedback 1 is crossed by the trajectory line. Human listening pending. Not queued (no Physics playlist yet).

## phys-y12-m5-v09 v1

Root 3 s playback pass, 24 Nov 2026 (about 452 s, 10 sheets). Opens on v08's final frame (spanner on a stuck nut, three 80 N pushes A, B, C, Next chip). Ranking prediction with countdown, then torque arrows (A biggest, B half, C none); slide-the-push readouts (r 0.250 m, 20.0 N m; 0.125 m, 10.0 N m); tau = rF; at 30°: F sin 30° = 40 N, tau = 0.25 x 40 = 10 N m; same answer from the moment arm r-perp = 0.125 m; along the handle r-perp = 0, theta 180° or 0°, tau = 0 even at 160 N; live angle sweep (26°: 8.8 N m checked; 90°: 20 N m); two crossed slips; memory aid "Push square, push far."; attempt 1 (12 N m and 6.0 N m) and attempt 2 (0, 0 N m, 180°) with full questions, 10 s countdowns and crossed slips; tower-crane handoff (clockwise and anticlockwise); notes hold. Human listening pending. Not queued (no Physics playlist yet).

## phys-y12-m5-v04 v2

Root 3 s playback pass, 24 Nov 2026 (about 470 s, 10 sheets). v1 was fully reviewed at 3 s; v2 restyles the partner paths so they match v03's final frame: 50° (steeper) solid orange, 40° (flatter) dashed blue-grey, 45° green-grey, in every scene. Confirmed on the v2 sheets: opening cross-fade from V03FinalFrame with no colour swap, the time cards (3.91 s orange, 3.28 s blue-grey), the two-columns build (T = 2u sin θ / g, R = u_x x T = 2u^2 sin θ cos θ / g, 16.1 x 3.91 = 62.8 m), the swap triangles (16.1 and 19.2), the 30° and 60° level-ground pair (30° dashed, 60° solid), the 30 m cliff warning "LEVEL GROUND ONLY?", notes hold with memory aid "Complements swap the components." Human listening pending.

## phys-y12-m5-v07 v2

Root 3 s playback pass, 24 Nov 2026 (447 s, 10 sheets). v1 was fully reviewed at 3 s; v2 fixes label collisions only. Confirmed: in "The physics: swap the parts" (2:36 to 3:12) the "low: 30 m s^-1" label sits right of the low triangle after the slide, the hand notes "fast across, brief" and "slow across, long" stack beside the strobe stage, and "27.0", "13.1" and "25.8°" are clear of the lines; in "Swap the parts, keep the product" (4:15 to 4:35) "25.8°" sits inside the low triangle and "27.0" is clear of the dashed mirror line. Human listening pending.

## phys-y12-m5-v08 v2

Root 3 s playback pass, 24 Nov 2026 (478 s, 10 sheets). v1 was fully reviewed at 3 s; v2 fixes "Repeats and uncertainty" only. Confirmed 2:06 to 2:41: the caption "illustrative values, h = 0.30 m" sits above "spread 0.04 m" with no overlap, and the hand note "the scatter limits us" sits right of "the 40 mm scatter band" inside the ruler card. Mean 0.55 m, ± (0.57 - 0.53)/2 = 0.02 m, R = 0.55 ± 0.02 m checked. Human listening pending.

## phys-y12-m5-v16 v2

Root 3 s playback pass, 24 Nov 2026 (493 s, 11 sheets). v1 was fully reviewed at 3 s; v2 fixes two things, both confirmed on the v2 sheets: the closing answer box "consistent with Mg = mω²L, within the uncertainty" now writes on "consistent with the model" and is complete before the cut (4:00); the close-up error label appears only on "around two percent" as ω² = 48.2 ± 1.1 (no interim ± 0.5). Checked on v1: opens on v15's final frame (bung apparatus, Mg arrow, Next chip); prediction with countdown (4 times the hanging mass: 2 times faster); F_T = Mg with the marker holding L; droop: inward F_T cos α and r = L cos α, so Mg = mω²L; variables; 20-turn timing (18.0, 18.2, 18.1 s, mean 18.1 s, T 0.905 s, ω 6.94 rad s^-1); model card (50 g: ω 4.95, droop 30.0°; 200 g: 9.90, 7.2°); table and graph (ω² 24.3, 48.2, 72.1, 96.4; gradient 0.0203 kg m; m = 0.0203 ÷ 0.80 = 0.0254 kg against 0.025 kg on the balance, crossed slip m = gradient x L); uncertainty (1.1 % on T and ω, 2.2 % on ω²; error bars 1.6 to 3.1 %); random against systematic, friction and drift; change L or m; memory aid "Square the speed to straighten the line."; attempt 1 (T 0.70 s, ω 8.98, mω²L 0.81 N < Mg 0.98 N, friction or L drift) and attempt 2 (m = 0.0080 ÷ 0.40 = 0.020 kg, crossed 0.0032 kg) with full questions and 10 s countdowns; Earth and Moon handoff (F = ?, r centre to centre); notes hold. Human listening pending.

## phys-y12-m5-v09 v2

Root 3 s playback pass, 25 Nov 2026 (452.8 s, 10 sheets). v1 was fully reviewed at 3 s; v2 rebuilds on brief 265's re-voiced hook (24.56 s). Confirmed 0:00 to 0:45: opens on v08's final frame, the spanner case card (r = 0.25 m, F = 80 N at the end), the A/B/C ranking prediction with its countdown, then the turning-effect card (A biggest, B half, C none) on cue. Rest unchanged from v1. Human listening pending.

## phys-y12-m5-v11 v2

Root 3 s playback pass, 25 Nov 2026 (498.3 s, 11 sheets). v1 was fully reviewed at 3 s (crane top view, speed versus velocity, Δv triangle shrinking to centripetal, v = 2πr/T = ωr with 26.2 m s^-1, 0.524 rad s^-1, 0.0833 Hz, the hodograph a = v^2/r, 13.7 m s^-2, cut-string tangent, memory aid "Twice as fast, four times the pull.", attempts with 25.1 rad s^-1, 7.5 m s^-1, 1.9 x 10^2 m s^-2 and a_B = 4a_A, roundabout handoff, notes hold). v2 moves the "Yes" prediction chip below "No" so it clears the countdown label (confirmed 0:21). Human listening pending.

## phys-y12-m5-v12 v2

Root 3 s playback pass, 25 Nov 2026 (10 sheets). v1 was fully reviewed at 3 s (flat roundabout, rear view N = mg, friction as the only sideways force, f = mv^2/r = 1200 x 15^2 / 40 = 6.75 x 10^3 N, f <= mu_s N slider, v_max = sqrt(mu_s g r) = 13.3 m s^-1 (47.8 km h^-1), car versus truck same v_max, wet road 9.4 m s^-1, past the limit with no outward force, memory aid "Centripetal is a job, not a force.", attempts 16.9 m s^-1 and 9.45 x 10^3 N needed > 5.88 x 10^3 N available, notes hold). v2 changes the handoff heading only: the conical-pendulum teaser (6:33 to 7:05) now carries v13's question "How does string tension sustain a conical pendulum?", matching v13's first frame. Human listening pending.

## phys-y12-m5-v13 v3

Root 3 s playback pass, 25 Nov 2026 (452.1 s, 10 sheets). v1 was fully reviewed at 3 s (conical pendulum, two forces, centre level with the ball, r = L sin θ and h = L cos θ, split tension with the cone inset, F_T cos θ = mg and F_T sin θ = mv^2/r, never horizontal, tan θ = v^2/(rg), worked 0.25 m, 2.26 N, 1.19 m s^-1, 1.32 s, T = 2π sqrt(h/g), memory aid "One string, two jobs", attempts 0.459 m, 5.98 N, 1.77 m s^-1 and 1.21 s, banked-road handoff, notes hold). v2 and v3 change headings only: v13 opens on v12's new final heading with no rewrite (confirmed 0:00 to 0:45), and the banked-road handoff carries v14's question (confirmed 6:27 to 6:45 on v2). Human listening pending.

## phys-y12-m5-v17 v2

Root 3 s playback pass, 25 Nov 2026 (476.0 s, 10 sheets; v1 fully reviewed at 3 s). Opens on v16's final frame. Two 70 kg spheres F = 3.27 x 10^-7 N against 690 N on Earth (2.1 x 10^9 times, mass wins over distance: 8.57 x 10^22 / 4.06 x 10^13); F = GMm/r^2 with G = 6.67 x 10^-11; r centre to centre (spherical body, outside the surface); mass doubling and inverse-square shells with F against r and F against 1/r^2; g = GM/r^2 = 9.86 N kg^-1 at the surface, 8.73 N kg^-1 at 400 km (89%), probe 2R 2.46 and 3R 1.10; memory aid "Measure r from the middle. Twice as far, a quarter of the pull."; attempts Mars 3.70 N kg^-1 (38%) and h = 6.371 x 10^6 m; notes hold. v2 changes only the handoff heading to v18's question (confirmed 6:54 to 7:09). Human listening pending.

## phys-y12-m5-v18 v2

Root 3 s playback pass, 25 Nov 2026 (455.6 s, 10 sheets; v1 fully reviewed at 3 s). Opens on v17's final frame with v18's question. Newton's mountain with launch-speed slider and the 3 s countdown (now present, confirmed 0:24); 8 km in 1 s, ball falls 4.9 m, surface drops 5.0 m; falling around; GMm/r^2 = mv^2/r, v = sqrt(GM/r); station and spanner falling together (apparent weightlessness); worked 7.69 x 10^3 m s^-1 and 92.2 min (15.6 laps a day); radius slider (4r gives v/2, 3.84 km s^-1; Moon 1.02 km s^-1); r^3/T^2 = GM/4π^2 = 1.014 x 10^13 (Moon 1.019, within 1%); memory aid; attempts 7.61 x 10^3 m s^-1, 95.2 min and v_Y = v_X/2, T_Y = 8T_X; handoff carries v19's question; notes hold. Human listening pending.

## phys-y12-m5-v22 v1

Root 3 s playback pass, 30 Nov 2026 (457.8 s, 10 sheets; measured brief 284 take, grade pass 0 failures). Opens on v21's final frame with v22's question. Short burn raises the orbit r to 2r, speed 7.56 to 5.35 km s^-1, poll on where the engine's energy went with 3 s countdown; K = GMm/2r and U = -GMm/r bars; E = -GMm/2r, E < 0 bound, E = -K in a circle; K, U, E against r graph with marker table (2.06r: x0.49; 5r: x0.20); worked K, U, E at r1 and r2 (delta U = +1.43 x 10^10 J); comet ellipse with speed bar (energy changes form, E constant); memory aid; attempts with 8 and 7 s countdowns, feedback (-2.33 x 10^10 J; drag: E more negative, r smaller, v larger, crossed "drag slows it down"); handoff carries v23's question; notes hold. Human listening pending.

## phys-y12-m5-v23 v1

Root 3 s playback pass, 30 Nov 2026 (439.3 s, 10 sheets; measured brief 284 take, grade pass 0 failures). Opens on v22's final frame with v23's question. Radial launches on the field-motion engine (5 km s^-1 to 1,405 km and back; 10 km s^-1 to about 25,000 km), poll with countdown; per-kilogram K and U bars draining on the 10 km s^-1 climb, U curve to zero at infinity; E = 0 threshold derivation to v^2 = 2GM/r; worked 11.2 km s^-1 (NASA 11.186) with crossed square-root slip; v_esc = sqrt2 x v_orbit (7.69 vs 11.2 at 400 km); launch-speed number line with three outcome panels; mass and direction independence at r = 3R (6.47 km s^-1 each way); model assumptions with rocket counter-example; memory aid; Mars attempt 5.03 x 10^3 m s^-1; last-one countdown and sqrt2 ratio feedback with crossed "x 2"; module bridge to Module 6 parallel plates; notes hold. Human listening pending.

## phys-y12-m6-v07 v1

Root 3 s playback pass, 1 Dec 2026 (486.1 s, 11 sheets; measured brief 291 take, grade pass 0 failures). Opens on v06's real final frame and its question, then the rig: magnet, rod, switch and supply at 0.0 A, field B drawn, current 4.0 A and the rod pushed, with a 3 s prediction countdown (towards or away from us). Inside-the-wire zoom: conventional current right, electrons drift left, each charge pushed; "the wire is charged" struck. F = BIl derived from I = Q/t, v = l/t and F = qvB (cancel t); active length inside the field. Worked rod: B 0.050 T, I 4.0 A, l 0.30 m, F = 0.060 N (weight of 6 g). The angle dial: I sin theta across B, F = BIl sin theta, 30 degrees gives 0.030 N, 90 degrees 0.060 N, 0 degrees 0. Palm rule with flip I, flip B, flip both; electron check. Loudspeaker voice coil: l = 80 x pi x 0.020 = 5.03 m, F = 1.0 N, "l = one turn" struck. Two exam checks with the memory aid. Attempts with 10 s countdowns and full question visible; feedback (0.15 N, 0.075 N, cos 30 struck; towards the bottom of the page, 0 N, "F along B" struck). Handoff carries v08's question; notes hold about 45 s. One sampled blank frame at 3:54 is the cross-fade into the loudspeaker scene. Human listening pending.

## phys-y12-m5-v15 v2

Root 3 s playback pass, 2 Dec 2026 (446.3 s, 10 sheets; measured brief 291 take, grade pass 0 failures). v1 (not queued) kept v14's heading for the first minute; v2 switches to v15's question as v14's final frame clears. Opens on v14's frame; the car laps at 12.9 m s^-1 with F_net = 2.50 x 10^3 N, the force-times-distance chip with "?", two prediction chips and a 3 s countdown. W = Fs cos theta with the live angle readout (30 degrees 17.3 J, 0 degrees 20 J, 90 degrees 0 J). The step-by-step lap (24 then 72 steps, W = 0 each step, total 0). W_net = delta K, K = 1.00 x 10^5 J, delta K = 0 every lap; the impossible 47.5 m s^-1 ghost bar. Inward force turns v only; banked car with K, U and E bars constant; "net force, so it must gain energy" struck. Vertical circle extension with live K, U and E = 11.84 J; worked energy at two points (v_bottom^2 = 47.36). Memory aid "Across steers, along speeds." Attempts with 10 s countdowns, full question visible; feedback (F_T = 8.0 N, W = 0 J per revolution, "W = 8.0 x 2 pi x 0.60 = 30 J" struck; v = 5.35 m s^-1, "v = 3.0 m s^-1" struck). Handoff rig carries v16's question; notes hold about 45 s. Human listening pending.

## bio-m8-p01 v2 (2 December 2026)

Root 3 s playback sample, all 10 sheets: work/root-playback-sample/bio-m8-p01-v2/. Measured timing (brief 292, ElevenLabs), 14,379 frames (7:59.3), timeline and master frame counts match. Grade PASS, 0 failures, 1 warning (graphing frame sparse while points plot).
- v1 is kept and not released: in aim-and-variables its controlled-variables list card drew an empty green box from the scene start, covering the row's "controlled" heading (about 18 s). v2: the card sits below the heading and fades in on "Keep everything"; confirmed at 0:48 to 1:09.
- Same-start rule card fades in with its line (was an empty box). The 3 s prediction countdown runs before the spoken answer; attempt countdowns 10 s; key-notes 45 s hold.
- Human listening of the ElevenLabs takes remains pending.

## phys-y12-m6-v05 v2 (2 December 2026)

Root 3 s playback sample, all 10 sheets: work/root-playback-sample/phys-y12-m6-v05-v2/ (v1 also sampled). Measured timing (brief 293 cleared the last held scene), 13,497 frames (7:29.9), timeline and master match. Grade PASS, 0 failures, 7 warnings (sparse frames, one 16 px glyph).
- compare-circular opens with three paths, each with v along the path and an inward arrow, "what pulls it in?", and the caption "every circle: v along the path, net force toward the centre" (was three empty cards, grade FAIL).
- v1 kept, not released: compare-electric showed an empty magnetic-field card for about 9 s; v2 fades it in on "Here".
- Held from the queue like m6-v07: Module 6 has no playlist yet and v01 to v04 are not voiced. Human listening of the Google takes pending.

## phys-y12-m5-v10 v1 (4 December 2026)

Root 3 s playback sample, all 10 sheets: work/root-playback-sample/phys-y12-m5-v10-v1/. Measured timing (brief 291 day-3 run), 13,481 frames (7:29.4), timeline and master match. Grade PASS, 0 failures, 7 warnings. Crane torque comparison, rotational-equilibrium jib, seesaw signed sum, slips, memory aid, two practice questions with 10 s countdowns, key notes hold: all play on cue. Released straight from checks (owner ruling 4 Dec).

## phys-y12-m5-v14 v1 (4 December 2026)

Root 3 s playback sample, all 10 sheets: work/root-playback-sample/phys-y12-m5-v14-v1/. Measured timing (brief 291 day-3 run), 13,247 frames (7:21.6), timeline and master match. Grade PASS, 0 failures, 9 warnings. Banked road forces, design-speed derivation and worked example, flat versus banked friction, three-speed cards, friction graph, block-on-ramp contrast, memory aid, two practice questions with 10 s countdowns, top-view lap, key notes: all play on cue. Released straight from checks.

## phys-y12-m6-v01 v1 (4 December 2026)

Root 3 s playback sample, all 10 sheets: work/root-playback-sample/phys-y12-m6-v01-v1/. Measured timing, 14,259 frames (7:55.3), timeline and master match. Grade PASS, 0 failures, 6 warnings. Field idea, uniform field, E = V/d build and worked example, F = qE direction contrast, constant acceleration, electron example, a/g scale, oil drop, live sim, memory aid, two practice questions with 10 s countdowns, handoff, key notes: all play on cue. Held only for Module 6 release order (no playlist yet; v02 and v04 still in fixes).

## phys-y12-m6-v03 v1 (4 December 2026)

Sampled; one defect: qed-limits opened on a near-blank frame for about 5 s (field picture arrived only at "Go back"). Fixed in s2.tsx (field shown from the first line); v2 grade and render queued. v1 not released.

## phys-y12-m5-v19 v1 (5 December 2026)

Root 3 s playback sample, all 10 sheets: work/root-playback-sample/phys-y12-m5-v19-v1/. Measured timing, 13,070 frames (7:15.7), timeline and master match. Grade PASS, 0 failures, 4 warnings. Roof-dish opening and sky clock, drift slider to T = 24 h, radius worked example with the hours-to-seconds trap, height and speed, tilted-plane geosynchronous contrast, westward and oval traps, uses and 0.24 s delay, low orbit comparison and 98 min worked example, memory aid, two practice questions with 10 s countdowns, Kepler handoff, key notes: all play on cue. One single transition frame at 4:15 only. Released straight from checks.

## phys-y12-m5-v20 v1 (5 December 2026)

Root 3 s playback sample, all 10 sheets: work/root-playback-sample/phys-y12-m5-v20-v1/. Measured timing, 13,894 frames (7:43.1), timeline and master match. Grade PASS, 0 failures, 9 warnings. Halley opening with year counter and speed gauge, Mars-record ellipse fit, Law 1 string-and-foci build, equal-area sweep with live r/v/area, gravity along/against the motion, r_p v_p = r_a v_a with Earth's 1.034 ratio, Earth and Mars laps into T² ∝ a³, Halley worked example and one-end trap, memory aid, two practice questions with 10 s countdowns, potential-energy handoff, key notes: all play on cue. Law card slots fill as each law is earned (intended). Released straight from checks.

## phys-y12-m5-v21 v1 (5 December 2026)

Sampled; one defect: mgh-limit opened near-blank for about 6 s (one recap line; Earth and slider arrived only at "For a small"). Fixed in s2.tsx (Earth with the true-scale 400 km shell and the height slider show from the scene start). Rest of the lesson plays on cue. v2 grade and render queued; v1 not released.

## phys-y12-m6-v02 v1 (5 December 2026)

Root 3 s playback sample, all 10 sheets: work/root-playback-sample/phys-y12-m6-v02-v1/. Measured timing, 14,158 frames (7:51.9), timeline and master match. Grade PASS, 0 failures, 11 warnings. Supply-and-plates opening with cliff contrast, equal-time steps, three-differences cards, time and deflection worked examples, exit velocity triangle, straight path to the screen, live E/L/v sliders, proton contrast, memory aid, two practice questions with 10 s countdowns, handoff, key notes: all play on cue. Passed; held only for Module 6 release order.

## phys-y12-m6-v04 v1 (5 December 2026)

Sampled; one defect: the direction scene showed only the field grid and the triad's origin dot for about 12 s before the thumb arm. Fixed in s1.tsx (the moving charge and its v show from the scene's first line, with an "F: which way?" prompt until the force arrow). Key-notes "qv⊥B" checked: the subscript renders correctly. v2 grade and render queued; v1 not released.

## phys-y12-m6-v03 v2 (5 December 2026)

Root 3 s playback sample: work/root-playback-sample/phys-y12-m6-v03-v2/. 13,678 frames (7:35.9), timeline and master match. Grade PASS, 0 failures, 6 warnings. The qed-limits fix holds: the field and last time's path show from the scene's first line (3:27), then equipotentials, the 4.9 mm along-the-force work and the path-length trap. Unchanged scenes were reviewed on v1. Passed; held only for Module 6 release order.

## phys-y12-m5-v21 v2 (5 December 2026)

Root 3 s playback sample: work/root-playback-sample/phys-y12-m5-v21-v2/. 14,187 frames (7:52.9), timeline and master match. Grade PASS, 0 failures, 13 warnings. Fix holds: mgh-limit opens on Earth with the true-scale 400 km shell and the height slider (4:03), then the algebra, the h/R error rows and the slider sweep. Unchanged scenes reviewed on v1. Released straight from checks.

## phys-y12-m6-v04 v2 (5 December 2026)

Root 3 s playback sample: work/root-playback-sample/phys-y12-m6-v04-v2/. 13,482 frames (7:29.4), timeline and master match. Grade PASS, 0 failures, 3 warnings. Fix holds: the direction scene opens on the moving charge with v in the field and "F: which way?" (1:48) until the palm rule gives F up. Unchanged scenes reviewed on v1. Passed; released with the Module 6 set.

## Physics Module 6 release (5 December 2026)

Created the public playlist "Year 12 Physics: Module 6, Electromagnetism (2017 syllabus)" (PLOLAAbRDYjpI). Released in route order: v01 v1, v02 v1, v03 v2, v04 v2 (new public uploads), then v05 v2 and v07 v1 (the other session's unlisted uploads of 2 Dec, byte-identical to the current masters, set public). v06 (velocity selector) is unvoiced; it is not a prerequisite for v07 and takes its route position when ready.

## phys-y12-m6-v10 v1 (5 December 2026)

Root 3 s playback sample, all 11 sheets: work/root-playback-sample/phys-y12-m6-v10-v1/. Measured timing (switched today), 14,954 frames (8:18.5), timeline and master match. Grade PASS, 0 failures, 7 warnings. Galvanometer slow/fast/out prediction, cut-away field lines through the coil, N = 50 vs 100 bars, flux linkage, the law with its three arrows, the NΦ-t gradient graph (3.0 V, 0, 8.0 V; steepness not height), the 200-turn worked example (2.0 V, the 0.020 s variant 20 V), the sliding rod (0.20 V, 0.40 V at 4.0 m/s, 0 at rest), four-ways cards, memory aid, two practice questions (2.0 V and 0; 0.30 V and 0) with 10 s countdowns, Lenz handoff, key notes: all on cue. Only near-empty moment: about 3 s at the law scene's start (1:51) while the card builds. Passed; held until v09 (flux, its prerequisite) is public.

## phys-y12-m6-v12 v1 (5 December 2026)

Root 3 s playback sample, all 10 sheets: work/root-playback-sample/phys-y12-m6-v12-v1/. Measured timing (switched today), 13,539 frames (7:31.3), timeline and master match. Grade PASS, 0 failures, 3 warnings. Two-coil bench with switch flick/zero/other-way prediction, primary field reaching the secondary, the current slider with flux per turn, switch on/off opposite-flick cards, I and ε on one time axis, the 500-turn worked example (1.0 V; 0.60 V and 2.0 V variants), the moving energised coil, AC with the emf peaking where the current is steepest (code: ε ∝ cos when I ∝ sin), iron core and closed-core transformer, memory aid, two practice questions (brief/zero/opposite; 5.0 V with the 2.0 V wrong-N cross) with countdowns, transformer handoff, key notes: all on cue. Passed; held until v10 and v11 (Lenz, a prerequisite) are public.
