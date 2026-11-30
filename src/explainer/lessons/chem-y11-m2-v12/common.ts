// Y11 Chem M2 V12 (preparing a standard solution) shared pieces: lesson lookups, response holds, plates with their
// measured native points, and the one data table every on-screen mass, amount, volume and concentration is drawn from.
// Sources (design author notes a to h): MM(Na2CO3) = 2(22.99) + 12.01 + 3(16.00) = 105.99; target 0.1000 x 0.2500 =
// 0.02500 mol, x 105.99 = 2.650 g; recorded 2.657 g (illustrative) / 105.99 = 0.025068 mol, / 0.2500 = 0.1003 mol/L;
// share bars 0.001 / 1.000 = 0.1%, 0.001 / 2.657 = 0.04%; the volume slider 0.025068 / V for V 249.0 to 251.0 mL
// (0.1007, 0.1003, 0.0999); A1 KHC8H4O4 204.22, 0.0500 x 0.2500 = 0.01250 mol, x 204.22 = 2.553 g (slip 2553 g);
// handoff 0.1003 / 10 = 0.01003 mol/L, 2.657 / 10 = 0.2657 g, 0.001 / 0.2657 = 0.4%.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v12/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v12/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {BAL} from '../chem-y11-m2-v01/common';
import {PIPETTE, PIP_N, VFLASK, VF_N} from '../chem-y11-m2-v10/common';

export type {PDef};
export {BAL, PIPETTE, PIP_N, VFLASK, VF_N};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M2 V12 scene not found ' + id);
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
/** Analytical balance with a draught shield; a small beaker of white powder painted on its pan. */
export const ABAL = mkp(C + 'm6-analytical-balance-v1.png', [2000, 2000], [546, 371, 1567, 1681]);
/** The same balance with a watch glass (paper boat and powder) on the pan; same frame as ABAL. */
export const WGBAL = mkp(C + 'm8-balance-watch-glass-v1.png', [2000, 2000], [548, 373, 1567, 1681]);
/** Native points shared by both balance plates: the blank display window and the pan load. */
export const BAL_N = {disp: [745, 1310, 1115, 1440] as [number, number, number, number], beaker: [990, 905, 1170, 1085] as [number, number, number, number], watch: [950, 1010, 1240, 1120] as [number, number, number, number], heap: [1030, 1030, 1190, 1102] as [number, number, number, number]};
export const BEAKER = mkp(C + 'm6-beaker-v1.png', [2048, 2048], [278, 164, 1769, 1884]);
/** Beaker inside (native): walls x 455 to 1694, floor about y 1800; spout tip at (278, 388). */
export const BK_N = {l: 455, r: 1694, top: 420, floor: 1800, spout: [278, 388] as [number, number], ml50: 1560};
export const WASH = mkp(C + 'm6-wash-bottle-v1.png', [2048, 2048], [587, 164, 1460, 1884]);
/** Wash-bottle nozzle tip (native). */
export const WASH_TIP: [number, number] = [1456, 434];
export const FUNNEL = mkp(C + 'm6-funnel-v1.png', [2048, 2048], [470, 164, 1578, 1884]);
/** Funnel: stem from y 1010 (inside x 958 to 1089), tip at (1050, 1884); cone centre x 1024. */
export const FUN_N = {cx: 1024, stemTop: 1010, tip: [1050, 1884] as [number, number]};
/** Dropper with a painted hanging drop below y 1565 (clipped off; the coded drop forms there). Tip at (1000, 1560). */
export const DROPPER = mkp(C + 'm5x-dropper-clear-v1.png', [2000, 2000], [847, 328, 1151, 1672]);
export const DROP_N = {clipY: 1565, tip: [1000, 1562] as [number, number]};
export const MCYL = mkp(C + 'm6-measuring-cylinder-v1.png', [2000, 2000], [737, 200, 1262, 1800]);
export const DESIC = mkp(C + 'm8-desiccator-v1.png', [2000, 2000], [298, 220, 1702, 1780]);
export const DES_N = {beads: [1020, 1560, 450, 140] as [number, number, number, number]};
export const OVEN = mkp(C + 'm8-drying-oven-v1.png', [2000, 2000], [221, 230, 1780, 1769]);
/** Volumetric flask: stopper (knob and flange) above native y 352; the open neck below it. */
export const VF_STOP = 352;
export const PLATES: PDef[] = [BAL, ABAL, WGBAL, BEAKER, WASH, FUNNEL, VFLASK, DROPPER, MCYL, PIPETTE, DESIC, OVEN];
/** Width of a plate drawn at height h. */
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];

// ---------- the data table ----------
export const AR = {Na: 22.99, C: 12.01, O: 16.0, H: 1.008, K: 39.1};
export const STD = {V: 0.25, c: 0.1, n: 0.025, MM: 105.99, m: 2.65, rec: 2.657, nRec: 0.02507, cRec: 0.1003};
export const NAOH = {r0: 1.0, r1: 1.003, r2: 1.007};
export const SHARE = {small: 1.0, big: 2.657, pSmall: 0.1, pBig: 0.04};
export const A1 = {V: 0.25, c: 0.05, MM: 204.22, n: 0.0125, m: 2.553, slip: 2553};
export const HAND = {c: 0.01003, m: 0.2657, pct: 0.4};
/** The volume slider: c = n / V with n fixed at the recorded moles. */
export const cOfV = (mL: number) => (STD.rec / STD.MM) / (mL / 1000);
const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;
const mm = 2 * AR.Na + AR.C + 3 * AR.O;
if (!near(mm, STD.MM, 1e-9) || !near(STD.c * STD.V, STD.n, 1e-12) || !near(STD.n * STD.MM, STD.m, 0.0005)) throw new Error('V12 target');
if (!near(STD.rec / STD.MM, STD.nRec, 0.000005) || !near(STD.rec / STD.MM / STD.V, STD.cRec, 0.00005)) throw new Error('V12 recorded');
if (!near(0.001 / SHARE.small * 100, SHARE.pSmall, 1e-9) || !near(0.001 / SHARE.big * 100, SHARE.pBig, 0.005)) throw new Error('V12 share');
if (!near(cOfV(249.0), 0.1007, 0.00005) || !near(cOfV(250.0), 0.1003, 0.00005) || !near(cOfV(251.0), 0.0999, 0.00005)) throw new Error('V12 slider');
if (!near(AR.K + 5 * AR.H + 8 * AR.C + 4 * AR.O, A1.MM, 0.005) || !near(A1.c * A1.V, A1.n, 1e-12) || !near(A1.n * A1.MM, A1.m, 0.0005) || !near(A1.c * 250.0 * A1.MM, A1.slip, 0.5)) throw new Error('V12 A1');
if (!near(STD.cRec / 10, HAND.c, 1e-9) || !near(STD.rec / 10, HAND.m, 1e-9) || !near(0.001 / HAND.m * 100, HAND.pct, 0.05)) throw new Error('V12 handoff');
