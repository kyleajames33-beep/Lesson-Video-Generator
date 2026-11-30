// Y11 Chem M2 V09 (a mass-balance investigation: marble chips in acid on a balance) shared pieces: lesson lookups,
// response holds, plates and the one data table every on-screen mass, time and run is drawn from.
// Sources (design author notes a, c, d, f, g): CaCO3 100.09, CO2 44.01, NaHCO3 84.01 g/mol; 2.00 g chips predict
// 2.00 / 100.09 x 44.01 = 0.8794 g -> 0.88 g CO2; flask + acid + plug 148.62 g + chips 2.00 g = 150.62 g; run 1 every
// 30 s to a constant 149.80 g (loss 0.82 g); runs 2 and 3 lose 0.83 g and 0.81 g, mean 0.82 g, 0.06 g (6.8 %) low.
// All measured readings are illustrative data and carry that tag. The closed check (98.42 g) is chem-y11-m2-v01's.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v09/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v09/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {BAL, BK_CLEAR, BK_EMPTY, BK_PPT, CRU_G} from '../chem-y11-m2-v01/common';

export type {PDef};
export {BAL, BK_CLEAR, BK_EMPTY, BK_PPT, CRU_G};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V09 scene not found ' + id);
	return s;
};
/** Scene-local frame at which `phrase` starts (occurrence n, 1-based). */
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id), phrase, n);
/** Named cues for one scene: K('system', {wool: 'cotton wool'}). A [phrase, n] pair picks the nth occurrence. */
export const K = <T extends string>(id: string, m: Record<T, string | [string, number]>): Record<T, number> => {
	const out = {} as Record<T, number>;
	for (const [k, v] of Object.entries(m) as [T, string | [string, number]][]) out[k] = Array.isArray(v) ? cue(id, v[0], v[1]) : cue(id, v);
	return out;
};
export const hold = (id: string) => {
	const s = sc(id);
	const end = s.voiceover.endFrame ?? s.durationInFrames;
	return {startFrame: end, endFrame: Math.min(s.durationInFrames, end + Math.round((s.holdSeconds ?? 0) * 30))};
};
export const dur = (id: string) => sc(id).durationInFrames;

// ---------- plates (uniform scale only) ----------
const C = 'assets/chemistry/';
/** The three plugged-flask states share one canvas (1106 x 1422); start, fizzing and spent. */
export const FL_START = mkp(C + 'y11c-flask-chips-acid-plug-v1.png', [1106, 1422], [271, 254, 835, 1195]);
export const FL_FIZZ = mkp(C + 'y11c-flask-chips-acid-plug-fizz-v1.png', [1106, 1422], [271, 254, 835, 1195]);
export const FL_SPENT = mkp(C + 'y11c-flask-acid-plug-spent-v1.png', [1106, 1422], [271, 254, 835, 1195]);
/** Native points on the flask canvas: the neck (x 455 to 652), the plug (y 254 to 545), the liquid surface (y 1000),
 *  the base (y 1195), the flask's centre line (x 553). */
export const FL_N = {cx: 553, neckL: 455, neckR: 652, plugTop: 254, plugBot: 545, rim: 372, shoulder: 580, surf: 1000, base: 1195, wallL: 300, wallR: 806};
/** Two watch glasses (chips left, powder right); the left glass ends near x 880. */
export const GLASSES = mkp(C + 'y11c-chips-powder-watch-glasses-v1.png', [1774, 887], [251, 278, 1518, 613]);
export const GLASS_R = 880;
export const MARBLE = mkp(C + 'm6-marble-chips-acid-v1.png', [2000, 2000], [347, 200, 1653, 1800]);
export const SODA = mkp(C + 'm6-clip-baking-soda-vinegar-fizz-v1.png', [2048, 1700], [420, 136, 1628, 1564]);
export const PLATES: PDef[] = [BAL, FL_START, FL_FIZZ, FL_SPENT, GLASSES, MARBLE, SODA, CRU_G, BK_CLEAR, BK_PPT, BK_EMPTY];
/** Width of a plate drawn at height h. */
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];

// ---------- the data table ----------
export const MR = {CaCO3: 100.09, CO2: 44.01, NaHCO3: 84.01};
export const M = {
	flask: 148.62, chips: 2.0, start: 150.62, end: 149.8,
	predicted: 0.88, runs: [0.82, 0.83, 0.81], mean: 0.82, gap: 0.06, gapPct: 7,
	ghost: 150.58, closed: 98.42,
};
/** Run 1 readings every 30 s (design author note d). */
export const RUN1: [number, number][] = [[0, 150.62], [30, 150.31], [60, 150.1], [90, 149.96], [120, 149.88], [150, 149.83], [180, 149.81], [210, 149.8], [240, 149.8], [270, 149.8]];
export const lossAt = (m: number) => M.start - m;
/** Balance reading at time t (s) on the run 1 curve (linear between readings). */
export const massAt = (t: number) => {
	if (t <= 0) return RUN1[0][1];
	for (let i = 0; i + 1 < RUN1.length; i++) {
		const [ta, ma] = RUN1[i], [tb, mb] = RUN1[i + 1];
		if (t <= tb) return ma + ((mb - ma) * (t - ta)) / (tb - ta);
	}
	return RUN1[RUN1.length - 1][1];
};
export const g2 = (v: number) => `${v.toFixed(2)} g`;
export const ILLUS = 'illustrative data';
/** Checks on the table (throw at load if a number drifts). */
const near = (a: number, b: number, tol = 0.005) => Math.abs(a - b) < tol;
if (!near(M.flask + M.chips, M.start)) throw new Error('V09 start mass');
if (!near((M.chips / MR.CaCO3) * MR.CO2, M.predicted, 0.005)) throw new Error('V09 prediction');
if (!near(M.start - M.end, M.runs[0])) throw new Error('V09 run 1 loss');
if (!near(M.runs.reduce((a, b) => a + b, 0) / 3, M.mean)) throw new Error('V09 mean');
if (Math.round(((M.predicted - M.mean) / M.predicted) * 100) !== M.gapPct) throw new Error('V09 percent');
