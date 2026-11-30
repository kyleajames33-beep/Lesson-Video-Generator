// Y11 Chem M2 V11 (comparing concentration units) shared pieces: lesson lookups, response holds, plates and the one
// data table every on-screen concentration is drawn from.
// Sources (design author notes a to j): saline 0.9% (w/v) = 9.0 g/L; NaCl 58.44; 9.0 / 58.44 = 0.1540 mol/L; nitrate
// NO3- 62.01, 50 mg/L = 0.0500 g/L, / 62.01 = 8.06e-4 mol/L (Australian Drinking Water Guidelines value); evaporation
// basin 45.318 g, basin + salt 45.543 g (illustrative), 0.225 g / 0.0250 L = 9.00 g/L = 0.900% = 0.154 mol/L; glucose
// 180.16, 0.250 x 180.16 = 45.0 g/L = 4.50%; A1 H2O2 34.02, 3.0% = 30 g/L, 0.88 mol/L; A2 Cu 63.55, 3.2 mg/L =
// 3.2e-3 g/L, 5.0e-5 mol/L, guideline 2 mg/L.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v11/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v11/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {GLASS, SALT} from '../chem-y11-m1-v01/common';
import {BASIN_E} from '../chem-y11-m1-v06/common';
import {BAL, BK_CLEAR} from '../chem-y11-m2-v01/common';
import {BOTTLE, PIPETTE, VFLASK} from '../chem-y11-m2-v10/common';

export type {PDef};
export {BAL, BK_CLEAR, BOTTLE, PIPETTE, VFLASK, GLASS, BASIN_E, SALT};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V11 scene not found ' + id);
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
/** The Module 1 evaporating-basin set (one 1402 x 1122 canvas): on the hotplate, nearly dry, dry salt. */
export const BASIN_HOT = mkp(C + 'y11c-evaporating-basin-hotplate-v1.png', [1402, 1122], [268, 58, 1103, 1046]);
export const BASIN_XTL = mkp(C + 'y11c-evaporating-basin-crystals-v1.png', [1402, 1122], [293, 370, 1063, 769]);
export const BASIN_DRY = mkp(C + 'y11c-evaporating-basin-dry-salt-v1.png', [1402, 1122], [293, 369, 1064, 770]);
export const PLATES: PDef[] = [BAL, BK_CLEAR, BOTTLE, PIPETTE, VFLASK, GLASS, BASIN_E, BASIN_HOT, BASIN_XTL, BASIN_DRY, SALT];
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];

// ---------- the data table ----------
export const NACL = {pct: 0.9, gL: 9.0, MM: 58.44, molL: 0.154};
export const NITRATE = {mgL: 50, gL: 0.05, MM: 62.01, molL: 8.06e-4};
export const EVAP = {basin: 45.318, full: 45.543, salt: 0.225, mL: 25.0, gL: 9.0, pct: 0.9, molL: 0.154};
export const GLUC = {molL: 0.25, MM: 180.16, gL: 45.0, pct: 4.5};
export const A1 = {pct: 3.0, gL: 30, MM: 34.02, molL: 0.88};
export const A2 = {mgL: 3.2, gL: 3.2e-3, MM: 63.55, molL: 5.0e-5, guide: 2};
const near = (a: number, b: number, rel: number) => Math.abs(a - b) <= Math.abs(b) * rel;
if (!near(NACL.gL / NACL.MM, NACL.molL, 0.003) || !near(22.99 + 35.45, NACL.MM, 1e-9)) throw new Error('V11 saline');
if (!near(14.01 + 48.0, NITRATE.MM, 1e-9) || !near(NITRATE.gL / NITRATE.MM, NITRATE.molL, 0.001)) throw new Error('V11 nitrate');
if (!near(EVAP.full - EVAP.basin, EVAP.salt, 1e-6) || !near(EVAP.salt / (EVAP.mL / 1000), EVAP.gL, 1e-9) || !near(EVAP.gL / NACL.MM, EVAP.molL, 0.003)) throw new Error('V11 evaporation');
if (!near(GLUC.molL * GLUC.MM, GLUC.gL, 0.002)) throw new Error('V11 glucose');
if (!near(2 * 1.008 + 32.0, A1.MM, 0.0005) || !near(A1.gL / A1.MM, A1.molL, 0.003)) throw new Error('V11 A1');
if (!near(A2.gL / A2.MM, A2.molL, 0.01)) throw new Error('V11 A2');
