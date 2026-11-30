// Y11 Chem M2 V20 (gas volumes in reactions) shared pieces: lesson lookups, holds, plates and the numbers every
// on-screen value is drawn from (design author notes a to h; load-time checks below).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), or to
// dur()/hold(), never to a fixed frame count, so switching the import below to the measured take re-times the video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v20/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v20/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {BARREL, FIZZ, PLUNGER, THERMO} from '../chem-y11-m2-v19/common';
import {FL_FIZZ} from '../chem-y11-m2-v09/common';

export type {PDef};
export {BARREL, FIZZ, PLUNGER, THERMO, FL_FIZZ};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V20 scene not found ' + id);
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
/** The bunged-flask set shares one canvas (1106 x 1422) with the fizzing plate (M2 V19): acid only, chips still,
 *  fizzing, spent. Placed by the fizzing plate's alpha box so the four line up. Liquid surface near native y 1040,
 *  chips near y 1100, the bung's lower face near y 470, the neck x 460 to 660. */
export const FL_ACID = mkp(C + 'y11c-flask-acid-bung-v1.png', [1106, 1422], [266, 115, 967, 1200]);
export const FL_CHIPS = mkp(C + 'y11c-flask-chips-acid-bung-v1.png', [1106, 1422], [266, 115, 967, 1200]);
export const FL_SPENT = mkp(C + 'y11c-flask-acid-bung-spent-v1.png', [1106, 1422], [266, 115, 967, 1200]);
export const BURETTE = mkp(C + 'y11c-burette-upturned-start-v1.png', [887, 1774], [256, 256, 622, 1461]);
export const MARBLE = mkp(C + 'm6-marble-chips-acid-v1.png', [2000, 2000], [347, 200, 1653, 1800]);
export const SPARKLE = mkp(C + 'c1-sparkling-bottle-open-v1.png', [1041, 1822], [325, 182, 880, 1533]);
export const ALU = mkp(C + 'y11c-aluminium-acid-v1.png', [1254, 1254], [210, 123, 1045, 1129]);
export const PEROX = mkp(C + 'y11c-flask-peroxide-mno2-plug-fizz-v1.png', [1106, 1422], [271, 255, 835, 1195]);
export const PLATES: PDef[] = [BARREL, PLUNGER, THERMO, FIZZ, FL_FIZZ, FL_ACID, FL_CHIPS, FL_SPENT, BURETTE, MARBLE, SPARKLE, ALU, PEROX];

// ---------- the numbers ----------
const Z = 273.15, R = 8.314;
/** Illustrative readings every 30 s (author note c). */
export const RT = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
export const RV = [0, 28.0, 45.0, 55.0, 61.5, 65.5, 68.0, 69.5, 70.5, 71.0, 71.0, 71.0];
export const vAtT = (t: number) => {
	if (t <= 0) return 0;
	if (t >= 330) return 71.0;
	const i = Math.floor(t / 30);
	return RV[i] + ((RV[i + 1] - RV[i]) * (t - RT[i])) / 30;
};
export const ROOM = {T: 21.0, P: 101.3};
export const INV = {m: 0.3, MM: 100.09, V: 71.0, acid: 0.02};
export const CALC = {n: '2.94', m: '0.294', wrong24: '0.287', wrong22: '0.313'};
export const A1 = {m: 0.054, M: 26.98, nAl: '2.00', nH2: '3.00', V: '74.4', slip: '49.6'};
export const A2 = {V: 48.0, T: 20.0, P: 101.0, nO2: '1.99', nH2O2: '3.98', slip: '3.87'};
const fx = (v: number, d: number) => v.toFixed(d);
const nCO2 = (ROOM.P * (INV.V / 1000)) / (R * (ROOM.T + Z));
if (fx(nCO2 * 1000, 2) !== CALC.n || fx(nCO2 * INV.MM, 3) !== CALC.m) throw new Error('V20 calc');
if (fx((INV.V / 1000 / 24.79) * INV.MM, 3) !== CALC.wrong24 || fx((INV.V / 1000 / 22.71) * INV.MM, 3) !== CALC.wrong22) throw new Error('V20 wrong routes');
if (fx((45.0 / 71.0) * 100, 0) !== '63' || fx(INV.m / INV.MM * 2 * 1000, 2) !== '5.99') throw new Error('V20 progress/acid');
const nAl = A1.m / A1.M;
if (fx(nAl * 1000, 2) !== A1.nAl || fx(nAl * 1.5 * 1000, 2) !== A1.nH2 || fx(nAl * 1.5 * 24.79 * 1000, 1) !== A1.V || fx(nAl * 24.79 * 1000, 1) !== A1.slip) throw new Error('V20 A1');
const nO2 = (A2.P * (A2.V / 1000)) / (R * (A2.T + Z));
if (fx(nO2 * 1000, 2) !== A2.nO2 || fx(nO2 * 2 * 1000, 2) !== A2.nH2O2 || fx((A2.V / 1000 / 24.79) * 2 * 1000, 2) !== A2.slip) throw new Error('V20 A2');
