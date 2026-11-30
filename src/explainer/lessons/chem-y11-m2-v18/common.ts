// Y11 Chem M2 V18 (Charles's law, Gay-Lussac's law and kelvin) shared pieces: lesson lookups, holds, plates and the
// numbers every on-screen value is drawn from (design author notes a to g; load-time checks below).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), or to
// dur()/hold(), never to a fixed frame count, so switching the import below to the measured take re-times the video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v18/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v18/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {BARREL, HOTB, LOGGER, LOG_N, PLUNGER, SENSOR, SENS_N, THERMO} from '../chem-y11-m2-v17/common';

export type {PDef};
export {BARREL, HOTB, LOGGER, LOG_N, PLUNGER, SENSOR, SENS_N, THERMO};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V18 scene not found ' + id);
	return s;
};
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id), phrase, n);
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
/** Empty conical flask (2048 x 2048). Neck mouth about x 860 to 1200 at y 200; body widest near y 1750. */
export const FLASK = mkp(C + 'm6-conical-flask-v1.png', [2048, 2048], [465, 164, 1583, 1884]);
/** Black rubber stopper (2000 x 2000). Brief 242 fit: scale 0.5 of the flask's scale, shifted (524, -280) in flask
 *  native pixels, with the flask's front rim and neck redrawn over it from flask y 235. */
export const STOPPER = mkp(C + 'm5x-stopper-v1.png', [2000, 2000], [572, 616, 1433, 1391]);
/** Rigid pressure vessel (1280 x 1920), attempt 1 picture (no numerals on its dial). */
export const VESSEL = mkp(C + 'c8-pressure-vessel-v1.png', [1280, 1920], [357, 362, 924, 1553]);
export const PLATES: PDef[] = [BARREL, PLUNGER, THERMO, LOGGER, SENSOR, HOTB, FLASK, STOPPER, VESSEL];

// ---------- the numbers ----------
const Z = 273.15;
export const toK = (c: number) => c + Z;
/** Illustrative Charles data (author note a): V = 50.0 x T(K) / 283.15 for 10 to 80 °C. */
export const vOf = (c: number) => (50.0 * (c + Z)) / (10 + Z);
export const CH_T = [10, 20, 30, 40, 50, 60, 70, 80];
export const CH_V = ['50.0', '51.8', '53.5', '55.3', '57.1', '58.8', '60.6', '62.4'];
/** Published fixed-volume air table, OpenStax Chemistry: Atoms First 2e, Fig. 8.11 (°C and kPa columns, unchanged). */
export const OS_T = [-100, -50, 0, 50, 100, 150];
export const OS_P = [36.0, 46.4, 56.7, 67.1, 77.5, 88.0];
const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
const mT = mean(OS_T), mP = mean(OS_P);
export const OS_SLOPE = OS_T.reduce((s, t, i) => s + (t - mT) * (OS_P[i] - mP), 0) / OS_T.reduce((s, t) => s + (t - mT) ** 2, 0);
export const OS_ICPT = mP - OS_SLOPE * mT;
export const OS_ZERO = -OS_ICPT / OS_SLOPE;
export const CALC = {V1: 45.0, T1: 20, T2: 60, V2: '51.1', slip: 135};
export const A1 = {P1: 150, T1: 20, T2: 50, P2: 165, slip: 375};
export const A2 = {T1: 20, T2: 40, ratio: '1.07'};
/** Gay-Lussac rig (scene 9): the flask warms from 20 °C to 60 °C at 100.0 kPa to start. */
export const GL = {P1: 100.0, T1: 20, T2: 60};
export const pGL = (c: number) => (GL.P1 * (c + Z)) / (GL.T1 + Z);
const near = (a: number, b: number, rel: number) => Math.abs(a - b) <= Math.abs(b) * rel;
CH_T.forEach((t, i) => { if (vOf(t).toFixed(1) !== CH_V[i]) throw new Error('V18 Charles data ' + t); });
if (Math.abs(OS_ZERO + 273.08) > 0.02) throw new Error('V18 OpenStax fit ' + OS_ZERO);
if ((CALC.V1 * toK(CALC.T2) / toK(CALC.T1)).toFixed(1) !== CALC.V2 || CALC.V1 * CALC.T2 / CALC.T1 !== CALC.slip) throw new Error('V18 calc');
if (Math.round(A1.P1 * toK(A1.T2) / toK(A1.T1)) !== A1.P2 || A1.P1 * A1.T2 / A1.T1 !== A1.slip) throw new Error('V18 A1');
if ((toK(A2.T2) / toK(A2.T1)).toFixed(2) !== A2.ratio) throw new Error('V18 A2');
if (!near(toK(20) / toK(10), 1.0353, 1e-4)) throw new Error('V18 ratio');
