// Y11 Chem M1 V27 (why some things dissolve) shared pieces: lesson lookups, response holds, plates and the one data
// table every on-screen solubility, ratio and mass is drawn from.
// Sources (design author notes b to h): NaCl about 360 g per litre of water (36.0 g per 100 g water, 25 °C, PubChem/CRC);
// AgCl about 0.002 g per litre (Ksp 1.77e-10, s = 1.33e-5 mol/L x 143.32 g/mol = 1.91 mg/L); hexan-1-ol about 6 g/L
// (5.9 g/L, PubChem); butan-1-ol about 70 g/L; pentan-1-ol about 22 g/L; methanol, ethanol and propan-1-ol mix in any
// amount; masses water 100.0 g + salt 10.0 g = 110.0 g (from chem-y11-m2-v01, whose opening is this video's final frame).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v27/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 30 Nov 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m1-v27/lesson.json';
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
	if (!s) throw new Error('Y11 M1 V27 scene not found ' + id);
	return s;
};
/** Scene-local frame at which `phrase` starts (occurrence n, 1-based). */
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id), phrase, n);
/** Named cues for one scene: K('hook', {paper: 'onto paper'}). A [phrase, n] pair picks the nth occurrence. */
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
/** Keyframes forced to strictly increasing frames (each at least `gap` after the last). */
export const mono = (pts: readonly (readonly [number, number])[], gap = 8): [number, number][] => {
	const out: [number, number][] = [];
	for (const [t, v] of pts) out.push([out.length ? Math.max(t, out[out.length - 1][0] + gap) : t, v]);
	return out;
};


// ---------- plates (uniform scale only) ----------
const C = 'assets/chemistry/';
export const SALTSOL = mkp(C + 'm5x-unsaturated-beaker-v1.png', [2000, 2000], [339, 200, 1661, 1800]);
export const OILTUBE = mkp(C + 'm7-oil-water-tube-layers-v1.png', [2000, 2000], [701, 250, 1299, 1749]);
export const I2TUBE = mkp(C + 'y11c-iodine-hexane-water-tube-v1.png', [1254, 1254], [439, 156, 817, 1097]);
export const SALTHEX = mkp(C + 'y11c-salt-hexane-tube-v1.png', [1254, 1254], [440, 155, 817, 1097]);
export const CANDLE = mkp(C + 'm7-paraffin-candle-v1.png', [2000, 2000], [605, 200, 1395, 1800]);
export const SUGAR = mkp(C + 'g1-sugar-bowl-v1.png', [1600, 1400], [128, 126, 1472, 1274]);
export const BK_EMPTY = mkp(C + 'm6-beaker-v1.png', [2048, 2048], [278, 164, 1769, 1884]);
export const PLATES: PDef[] = [SALTSOL, OILTUBE, I2TUBE, SALTHEX, CANDLE, SUGAR, BK_EMPTY];
/** Width of a plate drawn at height h. */
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];

// ---------- the data table ----------
/** Solubility in water near 25 °C (g per litre; null = mixes in any amount). */
export const ALC: {n: number; name: string; gL: number | null}[] = [
	{n: 1, name: 'methanol', gL: null}, {n: 2, name: 'ethanol', gL: null}, {n: 3, name: 'propan-1-ol', gL: null},
	{n: 4, name: 'butan-1-ol', gL: 70}, {n: 5, name: 'pentan-1-ol', gL: 22}, {n: 6, name: 'hexan-1-ol', gL: 6},
];
export const solText = (gL: number | null) => (gL === null ? 'mixes in any amount' : `about ${gL} g/L`);
export const NACL_GL = 360, AGCL_GL = 0.002;
/** NaCl / AgCl, rounded to two significant figures (360 / 0.002 = 180 000). */
export const RATIO_NA_AG = Math.round(NACL_GL / AGCL_GL / 10000) * 10000;
export const fmtThousands = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const SRC_SOL = 'PubChem; CRC';
