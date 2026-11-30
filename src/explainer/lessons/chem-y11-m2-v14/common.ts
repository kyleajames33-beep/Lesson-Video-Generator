// Y11 Chem M2 V14 (titration: solution mole ratios) shared pieces: lesson lookups, response holds, plates, and the one
// data table every on-screen amount, volume and concentration is drawn from.
// Sources (design author notes a to f): n(Na2CO3) = 0.1003 x 0.02000 = 2.006e-3 mol; n(HCl) = 4.012e-3 mol; mean titre
// (18.75 + 18.85 + 18.80) / 3 = 18.80 mL; c(HCl) = 4.012e-3 / 0.01880 = 0.2134 mol/L (slip 2.006e-3 / 0.01880 = 0.1067);
// rough 19.60 mL; burette initial 0.50 mL; carbonate left = 2.006e-3 - 0.2134 x V / 2000 (illustrative); A1 n(NaOH) =
// 0.1500 x 0.02000 = 3.000e-3, n(H2SO4) = 1.500e-3, / 0.01875 = 0.08000 (slip 0.1600). Titration data illustrative.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v14/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026; the burette, conical
// flask and white tile geometry is chem-m6-c12's (imported read-only).
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v14/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {BOTTLE} from '../chem-y11-m2-v10/common';
import {BEAKER, PIPETTE, PIP_N, VFLASK, WASH, WGBAL} from '../chem-y11-m2-v12/common';
import {BURETTE, BUR_G, CFLASK, TILE} from '../chem-m6-c12/assets';

export type {PDef};
export {BEAKER, BOTTLE, BURETTE, BUR_G, CFLASK, PIPETTE, PIP_N, TILE, VFLASK, WASH, WGBAL};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V14 scene not found ' + id);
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
/** The aligned methyl orange trio (same canvas and flask outline as the conical flask plate). */
export const MO = {
	yellow: mkp(C + 'm6-clip-methyl-orange-yellow-v1.png', [2048, 1700], [561, 138, 1484, 1564]),
	orange: mkp(C + 'm6-clip-methyl-orange-orange-v1.png', [2048, 1700], [561, 138, 1484, 1564]),
	red: mkp(C + 'm6-clip-methyl-orange-red-v1.png', [2048, 1700], [561, 138, 1484, 1564]),
};
export const MENISCUS = mkp(C + 'm6-burette-meniscus-closeup-v1.png', [2000, 2000], [806, 262, 1213, 1692]);
/** Beaker (m6) native y of the white AgCl cloud in the handoff. */
export const BEAKER_N = {cloudY: 1600};
export const DROPB = mkp(C + 'p03-dropper-bottle-v1.png', [2000, 2000], [744, 219, 1256, 1761]);
export const PLATES: PDef[] = [BURETTE as unknown as PDef, CFLASK as unknown as PDef, TILE as unknown as PDef, MO.yellow, MO.orange, MO.red, MENISCUS, DROPB, BOTTLE, BEAKER, PIPETTE, VFLASK, WASH, WGBAL];

// ---------- the data table ----------
export const CASE = {c: 0.1003, V: 20.0, n: 2.006e-3, nH: 4.012e-3, rough: 19.6, titres: [18.75, 18.85, 18.8], mean: 18.8, cH: 0.2134, slip: 0.1067, init: 0.5};
export const A1 = {c: 0.15, V: 20.0, nB: 3.0e-3, nA: 1.5e-3, titre: 18.75, cA: 0.08, slip: 0.16};
/** Carbonate left (mol) after V mL of the acid. */
export const carbLeft = (mL: number) => Math.max(0, CASE.n - (CASE.cH * mL) / 2000);
const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;
if (!near(CASE.c * CASE.V / 1000, CASE.n, 1e-9) || !near(2 * CASE.n, CASE.nH, 1e-12)) throw new Error('V14 moles');
if (!near(CASE.titres.reduce((a, b) => a + b, 0) / 3, CASE.mean, 1e-9) || !near(CASE.nH / (CASE.mean / 1000), CASE.cH, 0.00005) || !near(CASE.n / (CASE.mean / 1000), CASE.slip, 0.00005)) throw new Error('V14 result');
if (!near(A1.c * A1.V / 1000, A1.nB, 1e-12) || !near(A1.nB / 2, A1.nA, 1e-12) || !near(A1.nA / (A1.titre / 1000), A1.cA, 1e-9) || !near(A1.nB / (A1.titre / 1000), A1.slip, 1e-9)) throw new Error('V14 A1');
if (carbLeft(18.8) > 2e-6) throw new Error('V14 endpoint');
