// Y11 Chem M2 V15 (gravimetric analysis) shared pieces: lesson lookups, response holds, plates and the one data table
// every on-screen number is drawn from (design author notes a and f; load-time checks below).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v15/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026; native anchors read off a
// gridded view of each plate.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v15/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {JAR} from '../chem-y11-m1-v01/common';
import {OVEN} from '../chem-y11-m1-v06/common';
import {BOTTLE} from '../chem-y11-m2-v10/common';
import {DROPB} from '../chem-m6-p01/assets';

export type {PDef};
export {JAR, OVEN, BOTTLE, DROPB};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V15 scene not found ' + id);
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
/** Empty beaker (2048 square): inner walls x 460..1700, floor about y 1640, spout tip (286, 394). */
export const BEAKER = mkp(C + 'm6-beaker-v1.png', [2048, 2048], [278, 164, 1769, 1884]);
/** White solid settled under clear liquid (same canvas as BEAKER): surface y 760, solid top about 1528. */
export const SETTLED = mkp(C + 'm8-baso4-beaker-settled-v1.png', [2048, 2048], [279, 164, 1768, 1884]);
export const BK_N = {wallL: 460, wallR: 1700, floor: 1640, surf: 760, solid: 1528, spout: [286, 394] as [number, number], rimY: 200};
/** Filter funnel over a flask, white precipitate on the paper; the cloudy-filtrate partner shares the canvas. */
export const FUNNEL = mkp(C + 'm8-filter-funnel-white-ppt-v1.png', [2000, 2000], [651, 326, 1347, 1674]);
export const CLOUDY = mkp(C + 'm8-filter-funnel-cloudy-filtrate-v1.png', [2000, 2000], [651, 326, 1347, 1674]);
export const FUN_N = {rim: [1000, 410] as [number, number], mound: [990, 500] as [number, number], tip: [990, 1180] as [number, number]};
export const WASH = mkp(C + 'm6-wash-bottle-v1.png', [2048, 2048], [587, 164, 1460, 1884]);
export const WASH_N = {nozzle: [1450, 490] as [number, number]};
export const DESIC = mkp(C + 'm8-desiccator-v1.png', [2000, 2000], [298, 220, 1702, 1780]);
/** Analytical balance with the watch glass on its pan: blank display at (930, 1380), pan (1080, 1065). */
export const ABAL = mkp(C + 'm8-balance-watch-glass-v1.png', [2000, 2000], [548, 373, 1567, 1681]);
export const ABAL_N = {display: [930, 1380] as [number, number], pan: [1080, 1065] as [number, number]};
export const GOGGLES = mkp(C + 'm5x-safety-glasses-v1.png', [2000, 2000], [214, 637, 1789, 1408]);
export const WASTE = mkp(C + 'm5x-waste-bottle-v1.png', [2000, 2000], [495, 267, 1505, 1745]);
export const AGCL_TUBE = mkp(C + 'm5x-ppt-agcl-white-v1.png', [2000, 2000], [568, 200, 1432, 1800]);
export const PLATES: PDef[] = [BOTTLE, BEAKER, SETTLED, FUNNEL, CLOUDY, WASH, DESIC, ABAL, OVEN, GOGGLES, WASTE, AGCL_TUBE, JAR, DROPB];
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];
/** Screen point of a native plate point for a plate placed by its bottom centre. */
export const natB = (p: PDef, cx: number, bottom: number, h: number, u: number, v: number): [number, number] => {
	const k = h / p.box[3];
	return [cx - (p.box[2] * k) / 2 + (u - p.box[0]) * k, bottom - h + (v - p.box[1]) * k];
};

// ---------- the data table ----------
export const CASE = {V: 0.5, paper: 0.9125, reads: [2.3521, 2.3483, 2.3475, 2.3475], agcl: 1.435, Ag: 107.9, Cl: 35.45, MM: 143.35, n: 0.0100105, c: 0.020021, mCl: 0.35487, mgL: 709.7};
export const A1 = {V: 0.025, m: 0.7168, n: 5.0e-3, nMg: 2.5e-3, c: 0.1, slip: 0.2};
export const JARS = [{f: 'H_2', m: '0.0813 g', MM: 2.016}, {f: 'O_2', m: '1.29 g', MM: 32.0}, {f: 'CO_2', m: '1.78 g', MM: 44.01}];
const near = (a: number, b: number, rel: number) => Math.abs(a - b) <= Math.abs(b) * rel;
if (!near(CASE.reads[3] - CASE.paper, CASE.agcl, 1e-6) || !near(CASE.Ag + CASE.Cl, CASE.MM, 1e-9)) throw new Error('V15 mass');
if (!near(CASE.agcl / CASE.MM, CASE.n, 1e-4) || !near(CASE.n / CASE.V, CASE.c, 1e-4) || !near(CASE.n * CASE.Cl, CASE.mCl, 1e-4) || !near((CASE.mCl / CASE.V) * 1000, CASE.mgL, 1e-3)) throw new Error('V15 chain');
if (!near(A1.m / CASE.MM, A1.n, 1e-3) || !near(A1.n / 2, A1.nMg, 1e-3) || !near(A1.nMg / A1.V, A1.c, 1e-3)) throw new Error('V15 A1');
const nGas = 1.0 / 24.79;
if (!near(nGas * 2.016, 0.0813, 0.002) || !near(nGas * 32.0, 1.29, 0.003) || !near(nGas * 44.01, 1.78, 0.003)) throw new Error('V15 jars');
