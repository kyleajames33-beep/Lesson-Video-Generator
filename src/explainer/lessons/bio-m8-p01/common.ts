// P8-01 Biology (insulation model practical): lesson lookups, the example data every on-screen number is drawn from, the
// two worded questions (stem and demands as an exam prints them) and the step rail labels. Lesson key m8p01b.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never to a
// fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/m8p01b/measured/lesson.json when voiced
import lessonJson from '../../../../work/bio-prebuild/m8p01b/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {blk} from '../bio-m8-g01/board';

/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; responseHold?: {startFrame: number; endFrame: number}; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('P8-01 Biology scene not found ' + id);
	return s;
};
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id), phrase, n);
export const K = <T extends string>(id: string, m: Record<T, string | [string, number]>): Record<T, number> => {
	const out = {} as Record<T, number>;
	for (const [k, v] of Object.entries(m) as [T, string | [string, number]][]) out[k] = Array.isArray(v) ? cue(id, v[0], v[1]) : cue(id, v);
	return out;
};
export const dur = (id: string) => sc(id).durationInFrames;
/** The response hold: the measured responseHold when present, else voice end plus the scene's hold seconds. */
export const hold = (id: string) => {
	const s = sc(id);
	if (s.responseHold) return s.responseHold;
	const end = s.voiceover.endFrame ?? s.durationInFrames;
	return {startFrame: end, endFrame: Math.min(s.durationInFrames, end + Math.round((s.holdSeconds ?? 0) * 30))};
};

// ---------- example data (labelled "example data" on screen) ----------
/** Room 21 °C; T = 21 + 24 e^(-kt), t in minutes; k = 0.035 (bare) and 0.015 (wrapped) per minute. */
export const ROOM = 21;
export const KB = 0.035, KW = 0.015;
export const temp = (k: number, t: number) => ROOM + 24 * Math.exp(-k * t);
export const TIMES = [0, 4, 8, 12, 16, 20];
export const BARE = [45.0, 41.9, 39.1, 36.8, 34.7, 32.9];
export const WRAP = [45.0, 43.6, 42.3, 41.0, 39.9, 38.8];
export const REP = {bare: [12.1, 11.7, 12.2], wrap: [6.2, 6.5, 5.9], meanB: 12.0, meanW: 6.2, spreadB: 0.5, spreadW: 0.6, gap: 5.8};
// Load-time checks: the table is the model rounded to 0.1 °C; drops, rates, means, spreads and the gap follow from it.
const r1 = (v: number) => Math.round(v * 10) / 10;
TIMES.forEach((t, i) => {
	if (r1(temp(KB, t)) !== BARE[i] || r1(temp(KW, t)) !== WRAP[i]) throw new Error('P8-01 cooling table ' + t);
});
const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
if (r1(45 - BARE[5]) !== 12.1 || r1(45 - WRAP[5]) !== 6.2) throw new Error('P8-01 drops');
if (r1(mean(REP.bare)) !== REP.meanB || r1(mean(REP.wrap)) !== REP.meanW) throw new Error('P8-01 means');
if (r1(Math.max(...REP.bare) - Math.min(...REP.bare)) !== REP.spreadB || r1(Math.max(...REP.wrap) - Math.min(...REP.wrap)) !== REP.spreadW) throw new Error('P8-01 spreads');
if (r1(REP.meanB - REP.meanW) !== REP.gap) throw new Error('P8-01 gap');
if (r1(12.1 / 20) !== 0.6 || r1(6.2 / 20) !== 0.3 || r1(9.0 / 10) !== 0.9 || r1(3.0 / 10) !== 0.3) throw new Error('P8-01 rates');
if (60 - ROOM !== 39 || 45 - ROOM !== 24) throw new Error('P8-01 differences');
/** Display a temperature to 0.1 °C. */
export const t1 = (v: number) => v.toFixed(1);

export const STEPS = ['1 the model', '2 plan', '3 set up', '4 measure', '5 graph', '6 what it shows', '7 stay safe'];

// ---------- Q1: two beakers ----------
export const Q1_STEM = [blk('Two glass beakers of the same shape were placed side by side in the same room. The small beaker held 50 mL of water and the large beaker held 400 mL. Both started at 45.0 °C. After 10 minutes, the water in the small beaker had cooled by 9.0 °C and the water in the large beaker by 3.0 °C.')];
export const Q1_DEM = [
	blk('(a) Calculate the average rate of cooling of each beaker. (2 marks)', true, 600),
	blk('(b) Explain the difference between the two rates, with reference to surface area to volume ratio (the surface through which heat leaves for each millilitre of water). (2 marks)', true, 600),
];

// ---------- Q2: a flawed method ----------
export const Q2_STEM = [blk('A student set up two identical flasks. She poured 200 mL of water at 50 °C into a bare flask, and 100 mL of water at 40 °C into a flask wrapped in a layer of wool. After 20 minutes, the water in the bare flask had cooled by more than the water in the wrapped flask. She concluded that wool reduces heat loss.')];
export const Q2_DEM = [blk('Identify TWO problems with her method and propose a change that fixes each problem. (4 marks)', true, 600)];
