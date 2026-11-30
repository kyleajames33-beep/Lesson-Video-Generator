// Y11 Chem M2 V05 (empirical formulae) shared pieces: lesson lookups, response holds, plates and the one data table
// every on-screen mass, molar mass, amount, ratio and formula is drawn from (design author notes a to h, "Numbers
// used"). The copper sulfate running case keeps the one-decimal values (Cu 63.5, S 32.1, O 16.0, H 1.0, design open
// decision 1); every new example uses the HSC data-sheet values.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v05/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v05/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';

export type {PDef};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V05 scene not found ' + id);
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
/** White anhydrous copper sulfate in a lidded crucible on a pipeclay triangle over an unlit burner (ws-v05's plate). */
export const CRUCIBLE = mkp(C + 'y11c-cuso4-crucible-lid-white-v1.png', [1024, 1536], [123, 96, 902, 1384]);
/** Clear glass bottle of pale vinegar (scene 10, acetic acid). */
export const VINEGAR = mkp(C + 'm5x-vinegar-bottle-v1.png', [2000, 2000], [762, 200, 1237, 1800]);
/** Top-pan balance; dark display window about x 435..1135, y 515..720 (as M2 V06). */
export const BALANCE = mkp(C + 'y11c-top-pan-balance-v1.png', [1402, 1122], [51, 137, 1322, 1028]);
export const BAL_DISP: [number, number, number, number] = [435, 515, 1135, 720];
/** Open crucible of white powder over a lit burner (attempt 2 card). */
export const OPEN_CRU = mkp(C + 'm5-g02b-open-crucible-v1.png', [1280, 1920], [154, 192, 1125, 1728]);
export const PLATES: PDef[] = [CRUCIBLE, VINEGAR, BALANCE, OPEN_CRU];
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];

// ---------- the data table ----------
/** Copper sulfate running case (ws-v05; v07 values). */
export const CS = {mCu: 1.6, mW: 0.9, MMcu: 63.5 + 32.1 + 4 * 16.0, MMw: 18.0};
export const CS_N = {cu: CS.mCu / CS.MMcu, w: CS.mW / CS.MMw};
export const CS_RATIO = CS_N.w / CS_N.cu; // 4.9875, shown as 4.99
/** Slider stops (grams of water) used for the live readouts. */
export const waterN = (g: number) => g / CS.MMw;
export const perCu = (g: number) => waterN(g) / CS_N.cu;
/** Worked example 1 (site data; data-sheet atomic masses). */
export const AR = {C: 12.01, H: 1.008, O: 16.0, P: 30.97, Fe: 55.85, Mg: 24.31, S: 32.07};
export const WE1 = {pc: {C: 40.0, H: 6.72, O: 53.28}};
export const WE1_N = {C: WE1.pc.C / AR.C, H: WE1.pc.H / AR.H, O: WE1.pc.O / AR.O};
export const WE1_R = {C: WE1_N.C / WE1_N.O, H: WE1_N.H / WE1_N.O, O: 1};
/** Phosphorus oxide (site drill). */
export const PO = {P: 43.64, O: 56.36};
export const PO_N = {P: PO.P / AR.P, O: PO.O / AR.O};
export const PO_R = PO_N.O / PO_N.P; // 2.4998
/** Glucose. */
export const MM_GLU = 6 * AR.C + 12 * AR.H + 6 * AR.O; // 180.16
export const MM_CH2O = AR.C + 2 * AR.H + AR.O; // 30.026
/** Attempt 1: iron oxide. */
export const A1 = {Fe: 69.9, O: 100 - 69.9};
export const A1_N = {Fe: A1.Fe / AR.Fe, O: A1.O / AR.O};
export const A1_R = A1_N.O / A1_N.Fe; // 1.503
/** Attempt 2: Epsom salt. */
export const A2 = {hyd: 5.0, anh: 2.44};
export const MM_MGSO4 = AR.Mg + AR.S + 4 * AR.O; // 120.38
export const MM_H2O = 2 * AR.H + AR.O; // 18.016
export const A2_N = {w: (A2.hyd - A2.anh) / MM_H2O, s: A2.anh / MM_MGSO4};
export const A2_X = A2_N.w / A2_N.s; // 7.01
export const fix = (v: number, d: number) => v.toFixed(d);
