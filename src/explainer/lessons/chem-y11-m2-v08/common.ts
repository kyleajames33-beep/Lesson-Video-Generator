// Y11 Chem M2 V08 (limiting and excess reagents) shared pieces: lesson lookups, response holds, plates and the one data
// table every on-screen mass, amount, run and leftover is drawn from (design author notes a to h; HSC data-sheet
// atomic masses).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m2-v08/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 1 Dec 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m2-v08/lesson.json';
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
	if (!s) throw new Error('Y11 M2 V08 scene not found ' + id);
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
export {RIBBON, DISH, GASJAR, BALANCE, BAL_DISP, AL} from '../chem-y11-m2-v07/common';
import {RIBBON, DISH, GASJAR, BALANCE, AL} from '../chem-y11-m2-v07/common';
export const SODIUM = mkp(C + 'y11c-sample-sodium-oil-v1.png', [1254, 1254], [244, 131, 1008, 1089]);
export const CL_JAR = mkp(C + 'y11c-gas-jar-chlorine-v1.png', [935, 1683], [203, 276, 714, 1394]);
export const FLASK = mkp(C + 'y11c-flask-chips-acid-plug-v1.png', [1106, 1422], [271, 254, 834, 1193]);
export const FLASK_FIZZ = mkp(C + 'y11c-flask-chips-acid-plug-fizz-v1.png', [1106, 1422], [271, 254, 834, 1195]);
export const SULFUR = mkp(C + 'y11c-sample-sulfur-v1.png', [1466, 1073], [249, 325, 1216, 788]);
export const BUNSEN = mkp(C + 'm5x-bunsen-burner-v1.png', [2000, 2000], [686, 242, 1313, 1733]);
export const PLATES: PDef[] = [RIBBON, DISH, GASJAR, BALANCE, AL, SODIUM, CL_JAR, FLASK, FLASK_FIZZ, SULFUR, BUNSEN];
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];
export const ph = (p: PDef, w: number) => (w / p.box[2]) * p.box[3];

// ---------- the data table ----------
export const AR = {Mg: 24.31, O: 16.0};
/** Scene 6 oxygen slider: MgO formed = 2 x min(m / 32.00, n(Mg) / 2) x 40.31. */
export const N_MG = 10.0 / AR.Mg;
export const mgoFromO2 = (m: number) => 2 * Math.min(m / 32.0, N_MG / 2) * (AR.Mg + AR.O);
