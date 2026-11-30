// Y11 Chem M1 V26 (intermolecular forces and boiling points) shared pieces: lesson lookups, response holds, plates
// and the one data table every on-screen boiling point, electron count and difference is drawn from.
// Sources (design author notes a to c): boiling points at 1 atm from the NIST Chemistry WebBook (F2 -188, CH3F -78,
// CH3OH 65, H2O 100, H2S -60, Cl2 -34, propane -42, methoxymethane -24, ethanol 78, HF 19.5, CH4 -162) and PubChem
// (I2 184, Br2 59, HCl -85); electron counts by atomic number (F2 18, Cl2 34, Br2 70, I2 106, CH3F 18, CH3OH 18,
// H2O 10, CH4 10, H2S 18, HF 10, HCl 18; propane, methoxymethane and ethanol 26).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v26/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 30 Nov 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m1-v26/lesson.json';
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
	if (!s) throw new Error('Y11 M1 V26 scene not found ' + id);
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
export const BEAKER = mkp(C + 'y11c-beaker-water-36ml-v1.png', [1254, 1254], [236, 226, 967, 1027]);
export const BUNSEN = mkp(C + 'm5x-bunsen-burner-v1.png', [2000, 2000], [686, 242, 1313, 1733]);
export const GASJAR = mkp(C + 'y11c-gas-jar-v2.png', [935, 1683], [205, 278, 717, 1393]);
export const CAMPGAS = mkp(C + 'm7-camping-gas-burner-v1.png', [2000, 2000], [399, 202, 1600, 1800]);
export const SALTSOL = mkp(C + 'm5x-unsaturated-beaker-v1.png', [2000, 2000], [339, 200, 1661, 1800]);
export const OILTUBE = mkp(C + 'm7-oil-water-tube-layers-v1.png', [2000, 2000], [701, 250, 1299, 1749]);
export const I2TUBE = mkp(C + 'y11c-iodine-hexane-water-tube-v1.png', [1254, 1254], [439, 156, 817, 1097]);
export const PLATES: PDef[] = [BEAKER, BUNSEN, GASJAR, CAMPGAS, SALTSOL, OILTUBE, I2TUBE];
/** Width of a plate drawn at height h. */
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];

// ---------- the data table ----------
export type Sub = {f: string; name: string; bp: number; e: number};
const s = (f: string, name: string, bp: number, e: number): Sub => ({f, name, bp, e});
/** Boiling point (°C, as shown) and electrons per molecule. */
export const SUB = {
	F2: s('F_2', 'fluorine', -188, 18), Cl2: s('Cl_2', 'chlorine', -34, 34), Br2: s('Br_2', 'bromine', 59, 70), I2: s('I_2', 'iodine', 184, 106),
	CH3F: s('CH_3F', 'fluoromethane', -78, 18), CH3OH: s('CH_3OH', 'methanol', 65, 18),
	H2O: s('H_2O', 'water', 100, 10), H2S: s('H_2S', 'hydrogen sulfide', -60, 18), CH4: s('CH_4', 'methane', -162, 10),
	HF: s('HF', 'hydrogen fluoride', 19.5, 10), HCl: s('HCl', 'hydrogen chloride', -85, 18),
	C3H8: s('C_3H_8', 'propane', -42, 26), DME: s('CH_3OCH_3', 'methoxymethane', -24, 26), EtOH: s('CH_3CH_2OH', 'ethanol', 78, 26),
};
export type SubKey = keyof typeof SUB;
/** "−188 °C" with a true minus sign. */
export const degC = (t: number) => `${String(t).replace('-', '−')} °C`;
/** Gap between two boiling points, rounded to the nearest 10 (the "about" figures spoken). */
export const gap10 = (a: number, b: number) => Math.round(Math.abs(a - b) / 10) * 10;
export const SRC_BP = 'NIST; PubChem';
