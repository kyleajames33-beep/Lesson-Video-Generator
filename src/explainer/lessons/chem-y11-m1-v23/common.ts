// Y11 Chem M1 V23 (molecular shape and polarity) shared pieces: lesson lookups, response holds, plates and the one
// data table every on-screen electronegativity, bond-dipole arrow length, bond angle, electron-group count, shape-table
// row, dipole-adder readout and 3D model is drawn from.
// Sources (design author notes a and b): Pauling electronegativities (PubChem) H 2.20, B 2.04, C 2.55, N 3.04, O 3.44,
// Si 1.90, P 2.19, S 2.58, Cl 3.16 (shown to one decimal); VSEPR angles (OpenStax Chemistry 2e, 7.6): 180°, 120°,
// 109.5°, NH3 107°, H2O 104.5°. VSEPR unit directions ported as logic from the frozen
// src/slides/diagrams/Molecule3DDiagram.tsx (not imported or edited).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v23/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 30 Nov 2026.
import lessonJson from '../../../../work/chem-prebuild/c-y11-m1-v23/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import type {Vec3} from '../chem-m7-c01/molecules';

export type {PDef, Vec3};
/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

type SceneL = CueScene & {durationInFrames: number; holdSeconds?: number; voiceover: {endFrame?: number}};
const L = lessonJson as unknown as {scenes: SceneL[]};
export const lesson = lessonJson;
export const sc = (id: string) => {
	const s = L.scenes.find(x => x.id === id);
	if (!s) throw new Error('Y11 M1 V23 scene not found ' + id);
	return s;
};
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id), phrase, n);
export const hold = (id: string) => {
	const s = sc(id);
	const end = s.voiceover.endFrame ?? s.durationInFrames;
	return {startFrame: end, endFrame: Math.min(s.durationInFrames, end + Math.round((s.holdSeconds ?? 0) * 30))};
};
export const dur = (id: string) => sc(id).durationInFrames;

// ---------- plates (uniform scale only) ----------
const C = 'assets/chemistry/';
export const DRYICE = mkp(C + 'y11c-dry-ice-v1.png', [1619, 972], [121, 113, 1468, 921]);
export const BEAKER = mkp(C + 'y11c-beaker-water-36ml-v1.png', [1254, 1254], [236, 226, 967, 1027]);
export const SULFUR = mkp(C + 'y11c-sample-sulfur-v1.png', [1466, 1073], [249, 325, 1216, 788]);
export const SILICON = mkp(C + 'y11c-sample-silicon-v1.png', [1254, 1254], [139, 243, 1115, 995]);
export const PHOS = mkp(C + 'y11c-sample-red-phosphorus-v1.png', [1254, 1254], [378, 163, 870, 1090]);
export const WIRE = mkp(C + 'y11c-copper-wire-bent-v1.png', [1500, 1049], [223, 415, 1277, 663]);
export const PLATES: PDef[] = [DRYICE, BEAKER, SULFUR, SILICON, PHOS, WIRE];
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];
export const ph = (p: PDef, w: number) => (w / p.box[2]) * p.box[3];

// ---------- electronegativity (Pauling, PubChem) ----------
export const EN: Record<string, number> = {H: 2.20, B: 2.04, C: 2.55, N: 3.04, O: 3.44, Si: 1.90, P: 2.19, S: 2.58, Cl: 3.16};
export const en1 = (el: string) => EN[el].toFixed(1);
/** Arrow lengths in proportion to the Pauling difference: the largest here (Si–Cl, 1.26) is drawn 0.7 bond long. */
const D_REF = EN.Cl - EN.Si;
export const arrowLen = (a: string, b: string) => 0.7 * (Math.abs(EN[a] - EN[b]) / D_REF);

// ---------- VSEPR directions (ported logic) ----------
const S = Math.sin, Co = Math.cos;
const B107 = (az: number): Vec3 => [0.9278 * Co(az), -0.373, 0.9278 * S(az)];
export const DIRS = {
	linear: [[1, 0, 0], [-1, 0, 0]] as Vec3[],
	planar: [[0, 1, 0], [0.866, -0.5, 0], [-0.866, -0.5, 0]] as Vec3[],
	bent: [[0.7908, -0.6122, 0], [-0.7908, -0.6122, 0]] as Vec3[],
	bentLone: [[0, 0.6122, 0.7908], [0, 0.6122, -0.7908]] as Vec3[],
	pyr: [B107(Math.PI / 2), B107((7 * Math.PI) / 6), B107((11 * Math.PI) / 6)] as Vec3[],
	pyrLone: [[0, 1, 0]] as Vec3[],
	tetra: [[0, 1, 0], [0.9428, -0.3333, 0], [-0.4714, -0.3333, 0.8165], [-0.4714, -0.3333, -0.8165]] as Vec3[],
};
const k3 = (v: Vec3, k: number): Vec3 => [v[0] * k, v[1] * k, v[2] * k];
/** A molecule: centre atom at the origin, outer atoms along dirs at bond length bl; lone-pair directions. */
export type Mol = {centre: string; outer: string[]; dirs: Vec3[]; bl: number[]; orders: number[]; lone: Vec3[]};
const mol = (centre: string, outer: string[], dirs: Vec3[], bl: number | number[], orders: number | number[] = 1, lone: Vec3[] = []): Mol => ({
	centre, outer, dirs, lone,
	bl: Array.isArray(bl) ? bl : outer.map(() => bl), orders: Array.isArray(orders) ? orders : outer.map(() => orders),
});
export const MOL = {
	CO2: mol('C', ['O', 'O'], DIRS.linear, 1.15, 2),
	H2O: mol('O', ['H', 'H'], DIRS.bent, 0.95, 1, DIRS.bentLone),
	BCl3: mol('B', ['Cl', 'Cl', 'Cl'], DIRS.planar, 1.15),
	CH4: mol('C', ['H', 'H', 'H', 'H'], DIRS.tetra, 1.0),
	NH3: mol('N', ['H', 'H', 'H'], DIRS.pyr, 0.95, 1, DIRS.pyrLone),
	CCl4: mol('C', ['Cl', 'Cl', 'Cl', 'Cl'], DIRS.tetra, 1.15),
	CH3Cl: mol('C', ['Cl', 'H', 'H', 'H'], DIRS.tetra, [1.15, 0.95, 0.95, 0.95]),
	H2S: mol('S', ['H', 'H'], DIRS.bent, 1.05, 1, DIRS.bentLone),
	SiCl4: mol('Si', ['Cl', 'Cl', 'Cl', 'Cl'], DIRS.tetra, 1.2),
	PCl3: mol('P', ['Cl', 'Cl', 'Cl'], DIRS.pyr, 1.15, 1, DIRS.pyrLone),
};
export const outerPos = (m: Mol, i: number): Vec3 => k3(m.dirs[i], m.bl[i]);
/** Bond dipole of bond i (3D, from the δ+ end toward the δ− end): [tail, tip] along the bond, length by the difference. */
export const dipole = (m: Mol, i: number, len?: number): [Vec3, Vec3] => {
	const o = outerPos(m, i);
	const L = len ?? arrowLen(m.centre, m.outer[i]);
	const out = EN[m.outer[i]] > EN[m.centre];
	const mid: Vec3 = k3(o, 0.5);
	const u = k3(m.dirs[i], (out ? 1 : -1) * L * 0.5);
	return [[mid[0] - u[0], mid[1] - u[1], mid[2] - u[2]], [mid[0] + u[0], mid[1] + u[1], mid[2] + u[2]]];
};

// ---------- angles, the dipole adder, the group stepper ----------
export const ANGLE = {linear: 180, planar: 120, tetra: 109.5, pyr: 107, bent: 104.5};
/** Overall pull of two equal bond dipoles at bond angle a (degrees), in units of one bond dipole. */
export const pull = (a: number) => 2 * Math.cos(((a / 2) * Math.PI) / 180);
export const f2 = (v: number) => (Math.abs(v) < 0.005 ? '0.00' : v.toFixed(2));
export const deg = (a: number) => (Math.abs(a - Math.round(a)) < 0.05 ? `${Math.round(a)}°` : `${a.toFixed(1)}°`);
/** The group stepper: angle between n groups. */
export const GROUP_ANGLE: Record<number, number> = {2: ANGLE.linear, 3: ANGLE.planar, 4: ANGLE.tetra};
/** Shape table rows: groups, lone pairs, shape, angle, example. */
export const ROWS: [string, string, string, string, string][] = [
	['2', '0', 'linear', deg(ANGLE.linear), 'CO_2'],
	['3', '0', 'trigonal planar', deg(ANGLE.planar), 'BCl_3'],
	['4', '0', 'tetrahedral', deg(ANGLE.tetra), 'CH_4'],
	['4', '1', 'trigonal pyramidal', deg(ANGLE.pyr), 'NH_3'],
	['4', '2', 'bent', deg(ANGLE.bent), 'H_2O'],
];

export const HEAD = 'Shape decides whether bond dipoles cancel';
export const NEXT23 = 'Next: why can a metal bend and still conduct electricity?';
