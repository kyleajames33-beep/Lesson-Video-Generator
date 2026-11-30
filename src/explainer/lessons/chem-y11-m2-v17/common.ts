// Y11 Chem M2 V17 (Boyle's law) shared pieces: lesson lookups, holds, plates and the data table every on-screen
// number is drawn from (design author notes a to f; load-time checks below).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v17/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v17/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {BARREL, PLUNGER, THERMO} from '../chem-y11-m2-v16/common';

export type {PDef};
export {BARREL, PLUNGER, THERMO};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V17 scene not found ' + id);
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
/** Data logger (1400 x 900): screen rectangle (320, 257)-(1080, 505); sockets (540, 640), (850, 640). */
export const LOGGER = mkp('assets/physics/phys-y11-data-logger-v1.png', [1400, 900], [126, 101, 1274, 799]);
export const LOG_N = {screen: [320, 257, 1080, 505] as [number, number, number, number], socket: [540, 640] as [number, number]};
/** Gas pressure sensor (1671 x 941): gas port at the left (about 250, 470); cable leaves at the right. */
export const SENSOR = mkp('assets/chemistry/y11c-gas-pressure-sensor-v1.png', [1671, 941], [247, 323, 1671, 810]);
export const SENS_N = {port: [252, 470] as [number, number]};
export const HOTB = mkp('assets/chemistry/m8-beaker-hotplate-clear-v1.png', [2000, 2000], [298, 200, 1701, 1800]);
export const PLATES: PDef[] = [BARREL, PLUNGER, THERMO, LOGGER, SENSOR, HOTB];

// ---------- the data table ----------
export const IDEAL = [[100, 100], [50, 200], [25, 400], [200, 50]] as const;
export const DATA = {V: [100.0, 90.0, 80.0, 70.0, 60.0, 50.0], P: [100.0, 110.9, 124.4, 141.7, 164.5, 196.2], PV: [10000, 9981, 9952, 9919, 9870, 9810], inv: ['0.0100', '0.0111', '0.0125', '0.0143', '0.0167', '0.0200'], icpt: 4.1};
export const WE = {P1: 100.0, V1: 60.0, P2: 150.0, V2: 40.0, flip: 90.0};
export const A1 = {V1: 4.0, P1: 120, P2: 80.0, V2: 6.0, flip: 2.67};
export const HAND = {t1: 10, v1: 50.0, t2: 20, v2: 51.8};
const near = (a: number, b: number, rel: number) => Math.abs(a - b) <= Math.abs(b) * rel;
IDEAL.forEach(([v, p]) => { if (v * p !== 10000) throw new Error('V17 ideal'); });
DATA.V.forEach((v, i) => {
	if (!near(10200 / (v + 2), DATA.P[i], 0.0006)) throw new Error('V17 data P ' + v);
	if (Math.abs(Math.round(DATA.P[i] * v) - DATA.PV[i]) > 1) throw new Error('V17 data PV ' + v);
	if (!near(1 / v, Number(DATA.inv[i]), 0.004)) throw new Error('V17 data 1/V ' + v);
});
if (!near((WE.P1 * WE.V1) / WE.P2, WE.V2, 1e-9) || !near((A1.P1 * A1.V1) / A1.P2, A1.V2, 1e-9) || !near((A1.V1 * A1.P2) / A1.P1, A1.flip, 0.002)) throw new Error('V17 calcs');
if (!near((50.0 * 293.15) / 283.15, HAND.v2, 0.001)) throw new Error('V17 handoff');
