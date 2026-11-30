// Y11 Chem M1 V25 (covalent networks and allotropes) shared pieces: lesson lookups, response holds, plates and the
// one data table every on-screen Mohs value, bond count, free-electron count, temperature, ratio and boiling point is
// drawn from.
// Sources (design author notes a to e, "Numbers used"): Mohs hardness diamond 10, quartz 7, glass about 5.5,
// graphite 1 to 2; SiO2 melts at 1713 °C (CRC via PubChem; spoken "about seventeen hundred"); graphite sublimes above
// about 3500 °C at normal pressure (shown only as a zone label); CO2 sublimes at -78 °C; water boils at 100 °C and
// methane at -162 °C; tetrahedral angle 109.5°; graphite sheet spacing 2.36 bond lengths (coded spacing only).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v25/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 30 Nov 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m1-v25/lesson.json';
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
	if (!s) throw new Error('Y11 M1 V25 scene not found ' + id);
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
export const PENCIL = mkp(C + 'y11c-pencil-graphite-v1.png', [1983, 793], [235, 327, 1747, 485]);
export const DIAMOND = mkp(C + 'y11c-diamond-v1.png', [1254, 1254], [150, 247, 1095, 1055]);
export const QUARTZ = mkp(C + 'y11c-quartz-crystal-v1.png', [1173, 1341], [329, 109, 822, 1213]);
export const DRYICE = mkp(C + 'y11c-dry-ice-v1.png', [1619, 972], [121, 113, 1468, 921]);
export const SICDISC = mkp(C + 'y11c-sic-cutting-disc-v1.png', [1254, 1254], [192, 341, 1057, 935]);
/** Polish (30 Nov): the padlock on a box (attempt 2 names graphite as a lock lubricant). Alpha box measured. */
export const PADLOCK = mkp(C + 'c4-icon-padlock-box-v1.png', [1600, 1600], [160, 182, 1280, 1236]);
export const PLATES: PDef[] = [PENCIL, DIAMOND, QUARTZ, DRYICE, SICDISC, PADLOCK];
/** Width of a plate drawn at height h. */
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];
/** Height of a plate drawn at width w. */
export const ph = (p: PDef, w: number) => (w / p.box[2]) * p.box[3];

// ---------- the data table ----------
/** Mohs hardness (design author note c). Graphite 1 to 2 is drawn at 1.5. */
export const MOHS = {graphite: 1.5, glass: 5.5, quartz: 7, diamond: 10};
/** Bonds per atom and free (delocalised) electrons per atom. */
export const BONDS = {diamond: {bonds: 4, free: 0}, graphite: {bonds: 3, free: 1}};
/** Temperatures shown (°C). */
export const T = {sio2Melt: 1713, graphiteZone: 3500, co2Sub: -78, water: 100, methane: -162, room: 25};
/** SiO2 sharing count: 1 Si, 4 O each shared by 2 Si, so 1 : 4 x 1/2 = 1 : 2 (root ruling 1 Dec 2026). */
export const PATCH = {si: 1, o: 2};
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
export const ratioOf = (a: number, b: number) => [a / gcd(a, b), b / gcd(a, b)] as const;
export const SRC_SIO2 = 'CRC via PubChem';
export const TET_ANGLE = 109.5;
