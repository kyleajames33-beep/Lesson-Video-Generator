// Y11 Chem M2 V16 (Avogadro's law and molar volume) shared pieces: lesson lookups, holds, plates and the data table
// every on-screen number is drawn from (design author notes a to h; load-time checks below).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v16/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v16/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {JAR} from '../chem-y11-m1-v01/common';

export type {PDef};
export {JAR};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V16 scene not found ' + id);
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
/** Syringe barrel and plunger share one 2062 x 1031 canvas. Barrel inner gas space x up to 1600, y 425..595; the
 *  plunger seal face is at x 1262 in the plate (slid along x by code). Nozzle 1790..1833. */
export const BARREL = mkp(C + 'c4a-syringe-barrel-v1.png', [2062, 1031], [562, 366, 1833, 663]);
export const PLUNGER = mkp(C + 'c4a-syringe-plunger-v1.png', [2062, 1031], [345, 390, 1262, 631]);
export const SYR_N = {end: 1600, seal: 1262, top: 428, bot: 592, nozzle: [1790, 1833] as [number, number], noseY: 505};
export const THERMO = mkp(C + 'c8-thermometer-hot-v1.png', [216, 1988], [21, 199, 194, 1789]);
export const JAR2 = mkp(C + 'y11c-gas-jar-v2.png', [935, 1683], [205, 278, 717, 1393]);
export const BUNSEN = mkp(C + 'm5x-bunsen-burner-v1.png', [2000, 2000], [686, 242, 1313, 1733]);
/** Gas jar window inside the glass (native). */
export const JAR_W = {x0: 205, x1: 712, y0: 380, y1: 1440};
export const PLATES: PDef[] = [JAR, BARREL, PLUNGER, THERMO, JAR2, BUNSEN];

// ---------- the data table ----------
export const VM = {cold: 22.71, warm: 24.79};
export const JARS = {n: 0.0403, N: '2.43 × 10^{22}'};
export const SYR = {n1: 2.0e-3, v1: 49.6, n2: 4.0e-3, v2: 99.2};
export const WE = {V: 4.96, nWarm: 0.2, nCold: 0.218};
export const A1 = {m: 0.64, MM: 32.0, n: 0.02, V: 0.454, slip: 0.496};
export const LN2 = {mL: 35, L: 24.8, ratio: 700};
const near = (a: number, b: number, rel: number) => Math.abs(a - b) <= Math.abs(b) * rel;
if (!near(1 / VM.warm, JARS.n, 0.002) || !near((1 / VM.warm) * 6.022e23, 2.43e22, 0.002)) throw new Error('V16 jars');
if (!near(SYR.n1 * VM.warm * 1000, SYR.v1, 0.001) || !near(SYR.n2 * VM.warm * 1000, SYR.v2, 0.001)) throw new Error('V16 syringe');
if (!near(WE.V / VM.warm, WE.nWarm, 0.002) || !near(WE.V / VM.cold, WE.nCold, 0.002)) throw new Error('V16 worked example');
if (!near(A1.m / A1.MM, A1.n, 1e-6) || !near(A1.n * VM.cold, A1.V, 0.001) || !near(A1.n * VM.warm, A1.slip, 0.001)) throw new Error('V16 A1');
if (!near(28.02 / 0.807, 34.7, 0.002) || !near(24790 / 34.7, 714, 0.002)) throw new Error('V16 LN2');
if (!near(Math.sqrt(32.0 / 2.016), 3.98, 0.002) || !near(Math.sqrt(2.016 / 32.0), 0.25, 0.01) || !near(Math.sqrt(32.0 / 44.01), 0.85, 0.01) || !near(Math.sqrt(44.01 / 32.0), 1.17, 0.005)) throw new Error('V16 ratios');
