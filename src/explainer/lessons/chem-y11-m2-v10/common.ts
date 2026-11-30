// Y11 Chem M2 V10 (concentration, c = n / V) shared pieces: lesson lookups, response holds, plates and the one data
// table every on-screen amount, volume and concentration is drawn from.
// Sources (design author notes a to i): the flask from chem-y11-m2-v09 (2.00 g CaCO3 -> 0.019982 mol CaCl2, said
// "about 0.0200 mol"; volume taken as 50.0 mL): 0.0200 / 0.0500 = 0.400 mol/L; the beaker 0.100 / 0.500 = 0.200 mol/L;
// a 25.0 mL sample 0.400 x 0.0250 = 0.0100 mol; site WE2 0.300 / 2.00 = 0.150 L; site WE3 NaCl 58.44, 5.85 / 58.44 =
// 0.100 mol, / 0.500 = 0.200 mol/L; A1 CaCl2 110.98, 3.70 / 110.98 = 0.03334 mol, / 0.2500 = 0.133 mol/L; A2
// 0.0120 / 0.150 = 0.0800 L = 80.0 mL. The "1 mL" windows are a model (8 against 4 formula units).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v10/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v10/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {SALT} from '../chem-y11-m1-v01/common';
import {BAL, BK_CLEAR, BK_EMPTY} from '../chem-y11-m2-v01/common';
import {FL_N, FL_SPENT} from '../chem-y11-m2-v09/common';

export type {PDef};
export {BAL, BK_CLEAR, BK_EMPTY, FL_N, FL_SPENT, SALT};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V10 scene not found ' + id);
	return s;
};
/** Scene-local frame at which `phrase` starts (occurrence n, 1-based). */
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id), phrase, n);
/** Named cues for one scene. A [phrase, n] pair picks the nth occurrence. */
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
/** Bulb pipette with a red filler, drawn diagonally: tip at native (753, 1880), axis tilted 14.8 degrees from vertical. */
export const PIPETTE = mkp(C + 'm6-volumetric-pipette-filler-v1.png', [2048, 2048], [739, 164, 1309, 1884]);
export const PIP_N = {tip: [753, 1880] as [number, number], ang: 14.8, len: 1781, bulb: [0.42, 0.56] as [number, number]};
/** Stoppered volumetric flask: neck inside x 958 to 1090, etched mark at y 790, bulb from y 1140. */
export const VFLASK = mkp(C + 'm6-volumetric-flask-v1.png', [2048, 2048], [683, 164, 1365, 1884]);
export const VF_N = {neckL: 958, neckR: 1090, mark: 790, bulbTop: 1140, base: 1870, cx: 1024};
export const CACL2 = mkp(C + 'y11c-calcium-chloride-v1.png', [1672, 941], [144, 226, 1516, 724]);
export const BOTTLE = mkp(C + 'y11c-sample-bottle-clear-v1.png', [472, 834], [3, 3, 460, 817]);
export const PLATES: PDef[] = [BAL, FL_SPENT, BK_CLEAR, BK_EMPTY, PIPETTE, VFLASK, CACL2, BOTTLE, SALT];
/** Width of a plate drawn at height h. */
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];

// ---------- the data table ----------
export const FLASK = {n: 0.02, mL: 50.0, c: 0.4};
export const BEAKER = {n: 0.1, mL: 500, c: 0.2};
export const SAMPLE = {mL: 25.0, n: 0.01};
export const WIN = {flask: 8, beaker: 4};
export const HCL = {c: 2.0, n: 0.3, L: 0.15};
export const NACL = {m: 5.85, MM: 58.44, n: 0.1, L: 0.5, c: 0.2};
export const A1 = {m: 3.7, MM: 110.98, n: 0.03334, L: 0.25, c: 0.133};
export const A2 = {c: 0.15, n: 0.012, L: 0.08};
const near = (a: number, b: number, tol: number) => Math.abs(a - b) < tol;
if (!near(FLASK.n / (FLASK.mL / 1000), FLASK.c, 1e-9) || !near(BEAKER.n / (BEAKER.mL / 1000), BEAKER.c, 1e-9)) throw new Error('V10 hook');
if (!near(FLASK.c * (SAMPLE.mL / 1000), SAMPLE.n, 1e-9)) throw new Error('V10 sample');
if (!near(HCL.n / HCL.c, HCL.L, 1e-9)) throw new Error('V10 volume');
if (!near(22.99 + 35.45, NACL.MM, 1e-9) || !near(NACL.m / NACL.MM, NACL.n, 0.0005) || !near(NACL.n / NACL.L, NACL.c, 1e-9)) throw new Error('V10 NaCl');
if (!near(40.08 + 2 * 35.45, A1.MM, 1e-9) || !near(A1.m / A1.MM, A1.n, 0.00001) || !near(A1.n / A1.L, A1.c, 0.0005)) throw new Error('V10 A1');
if (!near(A2.n / A2.c, A2.L, 1e-9)) throw new Error('V10 A2');
if (FLASK.c / BEAKER.c !== WIN.flask / WIN.beaker) throw new Error('V10 windows');
