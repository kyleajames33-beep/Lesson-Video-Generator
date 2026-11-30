// Y11 Chem M2 V07 (mass-to-mass stoichiometry) shared pieces: lesson lookups, response holds, plates and the one data
// table every on-screen mass, molar mass, amount and ratio is drawn from (design author notes a to h, "Numbers used";
// HSC data-sheet atomic masses).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v07/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v07/lesson.json';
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
	if (!s) throw new Error('Y11 M2 V07 scene not found ' + id);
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
export const RIBBON = mkp(C + 'p01-mg-ribbon-v1.png', [2000, 2000], [208, 636, 1804, 1591]);
export const DISH = mkp(C + 'p01-mgo-ash-dish-v1.png', [2000, 2000], [276, 582, 1706, 1519]);
export const OPEN_CRU = mkp(C + 'm5-g02b-open-crucible-v1.png', [1280, 1920], [154, 192, 1125, 1728]);
export const BALANCE = mkp(C + 'y11c-top-pan-balance-v1.png', [1402, 1122], [51, 137, 1322, 1028]);
export const BAL_DISP: [number, number, number, number] = [435, 515, 1135, 720];
export const CRU_WHITE = mkp(C + 'y11c-cuso4-crucible-lid-white-v1.png', [1024, 1536], [123, 96, 902, 1384]);
export const GASJAR = mkp(C + 'y11c-gas-jar-v1.png', [935, 1682], [137, 128, 779, 1524]);
export const AL = mkp(C + 'y11c-sample-aluminium-v1.png', [1254, 1254], [132, 392, 1120, 947]);
export const CU_FOIL = mkp(C + 'y11c-copper-foil-v1.png', [1448, 1086], [173, 190, 1277, 929]);
export const PLATES: PDef[] = [RIBBON, DISH, OPEN_CRU, BALANCE, CRU_WHITE, GASJAR, AL, CU_FOIL];
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];
export const ph = (p: PDef, w: number) => (w / p.box[2]) * p.box[3];

// ---------- the data table ----------
export const AR = {Mg: 24.31, O: 16.0, Fe: 55.85, Al: 26.98, Cu: 63.55, Ag: 107.9};
export const MM = {MgO: AR.Mg + AR.O, O2: 2 * AR.O, Fe2O3: 2 * AR.Fe + 3 * AR.O, Al2O3: 2 * AR.Al + 3 * AR.O};
/** Mass slider (scene 6): grams of O2 used and MgO formed for m grams of Mg. */
export const o2For = (mMg: number) => (mMg / AR.Mg / 2) * MM.O2;
export const mgoFor = (mMg: number) => (mMg / AR.Mg) * MM.MgO;
