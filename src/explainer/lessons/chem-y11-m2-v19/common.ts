// Y11 Chem M2 V19 (the ideal gas law) shared pieces: lesson lookups, holds, plates and the numbers every on-screen value
// is drawn from (design author notes a to f; load-time checks below).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), or to
// dur()/hold(), never to a fixed frame count, so switching the import below to the measured take re-times the video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v19/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v19/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {BARREL, PLUNGER, THERMO} from '../chem-y11-m2-v18/common';

export type {PDef};
export {BARREL, PLUNGER, THERMO};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V19 scene not found ' + id);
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
/** Yellow weather balloon (1246 x 1263), scene 9. */
export const BALLOON = mkp('assets/physics/phys-y11-balloon-v1.png', [1246, 1263], [211, 148, 1005, 1150]);
/** Conical flask, marble chips fizzing in acid, rubber bung and bent delivery tube (1106 x 1422); the tube's open end
 *  at native (960, 131) (Codex record). Final frame. */
export const FIZZ = mkp('assets/chemistry/y11c-flask-chips-acid-bung-fizz-v1.png', [1106, 1422], [266, 115, 967, 1200]);
export const FIZZ_END: [number, number] = [960, 131];
/** Round flask (1002 x 1800), attempt 1 picture. */
export const RFLASK = mkp('assets/chemistry/c8-round-flask-v1.png', [1002, 1800], [99, 180, 901, 1620]);
export const PLATES: PDef[] = [BARREL, PLUNGER, THERMO, BALLOON, FIZZ, RFLASK];

// ---------- the numbers ----------
export const R = 8.314;
const Z = 273.15;
export const VM = {warm: (R * (25 + Z)) / 100, cold: (R * Z) / 100};
export const WE = {n: 0.25, T: 30, P: 95.0, V: '6.63', slip: '0.656'};
export const BAL = {P1: 100, V1: 15.0, T1: 27, P2: 40.0, T2: -23, V2: '31.3', fP: '2.5', fT: '0.83'};
export const A1 = {V: 2.0, T: 22.0, P: 105, n: '0.0856', M: 28.02, m: '2.40', slip: '32.2'};
export const A2 = {V1: 500, T1: 25, P1: 100, V2: 250, T2: 75, P2: '234', slip: 200};
export const ROOM = {T: '21.0', P: '101.3'};
const fx = (v: number, d: number) => v.toFixed(d);
if (fx(VM.warm, 2) !== '24.79' || fx(VM.cold, 2) !== '22.71') throw new Error('V19 molar volumes');
if (fx((WE.n * R * (WE.T + Z)) / WE.P, 2) !== WE.V || fx((WE.n * R * WE.T) / WE.P, 3) !== WE.slip) throw new Error('V19 worked example');
if (fx((BAL.P1 * BAL.V1 * (BAL.T2 + Z)) / (BAL.P2 * (BAL.T1 + Z)), 1) !== BAL.V2 || fx(BAL.P1 / BAL.P2, 1) !== BAL.fP || fx((BAL.T2 + Z) / (BAL.T1 + Z), 2) !== BAL.fT) throw new Error('V19 balloon');
const n1 = (A1.P * A1.V) / (R * (A1.T + Z));
if (fx(n1, 4) !== A1.n || fx(n1 * A1.M, 2) !== A1.m || fx(((A1.P * A1.V) / (R * A1.T)) * A1.M, 1) !== A1.slip) throw new Error('V19 A1');
if (fx((A2.P1 * A2.V1 * (A2.T2 + Z)) / (A2.V2 * (A2.T1 + Z)), 0) !== A2.P2 || (A2.P1 * A2.V1) / A2.V2 !== A2.slip) throw new Error('V19 A2');
