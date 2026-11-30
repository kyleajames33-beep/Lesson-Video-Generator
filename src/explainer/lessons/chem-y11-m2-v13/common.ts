// Y11 Chem M2 V13 (dilution) shared pieces: lesson lookups, response holds, plates, and the one data table every
// on-screen amount, volume and concentration is drawn from.
// Sources (design author notes a to h): the case 0.1003 x 0.02500 = 2.5075e-3 mol (shown 2.508e-3), / 0.2500 L =
// 0.01003 mol/L; water added 250.0 - 25.00 = 225.0 mL; the dilution slider 2.5075e-3 / 0.02500, 0.0500, 0.1000,
// 0.2500 L = 0.1003, 0.05015, 0.02508, 0.01003; worked example 0.500 x 250 / 6.00 = 20.8 mL; swapped-volume check
// 0.1003 x 250.0 / 25.00 = 1.003; A1 20.0 + 80.0 = 100.0 mL, 0.500 x 20.0 / 100.0 = 0.100 (slip 0.125); A2 0.150 x
// 500.0 / 2.00 = 37.5 mL (slip 2.00 x 500.0 / 0.150 = 6667 mL, about 6670 mL). The ten solute dots are a drawing.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v13/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v13/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {GLASS} from '../chem-y11-m1-v01/common';
import {BK_CLEAR} from '../chem-y11-m2-v01/common';
import {BOTTLE} from '../chem-y11-m2-v10/common';
import {BEAKER, BK_N, DROPPER, PIPETTE, PIP_N, VFLASK, VF_N, WASH} from '../chem-y11-m2-v12/common';

export type {PDef};
export {BEAKER, BK_CLEAR, BK_N, BOTTLE, DROPPER, GLASS, PIPETTE, PIP_N, VFLASK, VF_N, WASH};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V13 scene not found ' + id);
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
export const GOGGLES = mkp(C + 'm5x-safety-glasses-v1.png', [2000, 2000], [214, 637, 1789, 1408]);
export const PLATES: PDef[] = [VFLASK, PIPETTE, BEAKER, WASH, DROPPER, GOGGLES, BK_CLEAR, BOTTLE, GLASS];
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];

// ---------- the data table ----------
export const CASE = {c1: 0.1003, V1: 25.0, V2: 250.0, n: 2.5075e-3, c2: 0.01003, water: 225.0};
export const SLIDE = [25.0, 50.0, 100.0, 250.0];
export const WE = {c1: 6.0, c2: 0.5, V2: 250, V1: 20.8};
export const SWAP = 1.003;
export const A1 = {V1: 20.0, c1: 0.5, water: 80.0, V2: 100.0, c2: 0.1, slip: 0.125};
export const A2 = {c1: 2.0, c2: 0.15, V2: 500.0, V1: 37.5, slip: 6670};
/** c for the ten-dot case at final volume V (mL). */
export const cAt = (mL: number) => CASE.n / (mL / 1000);
const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;
if (!near(CASE.c1 * CASE.V1 / 1000, CASE.n, 1e-9) || !near(CASE.n / (CASE.V2 / 1000), CASE.c2, 0.000005) || !near(CASE.V2 - CASE.V1, CASE.water, 1e-9)) throw new Error('V13 case');
if (!near(cAt(25), 0.1003, 0.00001) || !near(cAt(50), 0.05015, 0.000005) || !near(cAt(100), 0.02508, 0.0000051) || !near(cAt(250), 0.01003, 0.000005)) throw new Error('V13 slider');
if (!near(WE.c2 * WE.V2 / WE.c1, WE.V1, 0.05) || !near(CASE.c1 * CASE.V2 / CASE.V1, SWAP, 1e-9)) throw new Error('V13 worked example');
if (!near(A1.V1 + A1.water, A1.V2, 1e-9) || !near(A1.c1 * A1.V1 / A1.V2, A1.c2, 1e-9) || !near(A1.c1 * A1.V1 / A1.water, A1.slip, 1e-9)) throw new Error('V13 A1');
if (!near(A2.c2 * A2.V2 / A2.c1, A2.V1, 1e-9) || !near(A2.c1 * A2.V2 / A2.c2, A2.slip, 5)) throw new Error('V13 A2');
