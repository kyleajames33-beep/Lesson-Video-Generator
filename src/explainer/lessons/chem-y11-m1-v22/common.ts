// Y11 Chem M1 V22 (ionic lattices and their properties) shared pieces: lesson lookups, response holds, plates and the
// one data table every on-screen melting point, ratio, coordination count, lattice ion, like-charge count, ion drift
// and "ions reaching the electrodes" count is drawn from.
// Sources (design author notes a to c, "Numbers used"): NaCl 801 °C, MgO 2852 °C (site; spoken "about 2850"),
// LiF 848 °C, CsI 632 °C (site, CRC); rock-salt coordination 6 : 6; the 3 x 3 x 3 cube holds 13 Na+ and 14 Cl-.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v22/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 30 Nov 2026.
// - Halite crystal and cleaved halite share one 1254 x 1254 canvas (same scale and angle): boxes (147, 110, 1089, 1145)
//   and (199, 220, 1057, 1052); placed through the canvas origin so the swap does not jump.
// - Conductivity beakers, dry and solution (1122 x 1402, same canvas): rod centres x 456 and 698, rod tips y 205.
// - Battery holder (1536 x 1024): brass terminals at (1049, 693) and (1238, 578).
// - Filament lamp, unlit (physics) and lit (chemistry), 1536 x 1024: the two-core lead ends at (1279, 822).
import lessonJson from '../../../../work/chem-prebuild/c-y11-m1-v22/lesson.json';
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
	if (!s) throw new Error('Y11 M1 V22 scene not found ' + id);
	return s;
};
/** Scene-local frame at which `phrase` starts (occurrence n, 1-based). */
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id), phrase, n);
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
const C = 'assets/chemistry/', PH = 'assets/physics/';
export const HALITE = mkp(C + 'y11c-halite-crystal-v1.png', [1254, 1254], [147, 110, 1089, 1145]);
export const CLEAVED = mkp(C + 'y11c-halite-cleaved-v1.png', [1254, 1254], [199, 220, 1057, 1052]);
export const DRY = mkp(C + 'y11c-conductivity-salt-dry-v1.png', [1122, 1402], [174, 199, 914, 1258]);
export const SOLN = mkp(C + 'y11c-conductivity-salt-solution-v1.png', [1122, 1402], [174, 199, 914, 1258]);
export const BATT = mkp(PH + 'phys-y11-battery-holder-v1.png', [1536, 1024], [162, 137, 1326, 896]);
export const LAMP = mkp(PH + 'phys-y11-filament-lamp-v1.png', [1536, 1024], [462, 38, 1281, 989]);
export const LAMP_LIT = mkp(C + 'y11c-filament-lamp-lit-v1.png', [1536, 1024], [462, 38, 1281, 989]);
export const CACL2 = mkp(C + 'y11c-calcium-chloride-v1.png', [1672, 941], [144, 226, 1516, 724]);
export const PLATES: PDef[] = [HALITE, CLEAVED, DRY, SOLN, BATT, LAMP, LAMP_LIT, CACL2];
/** Native anchor points (plate pixels). */
export const NATIVE = {rods: [456, 698] as [number, number], rodTop: 205, batt: [[1049, 693], [1238, 578]] as [number, number][], lead: [1279, 822] as [number, number]};
/** Width of a plate drawn at height h. */
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];
/** Screen point of native pixel (u, v) for a plate whose alpha box top-left is drawn at (x, y) with height h. */
export const at = (p: PDef, x: number, y: number, h: number, u: number, v: number): [number, number] => {
	const k = h / p.box[3];
	return [x + (u - p.box[0]) * k, y + (v - p.box[1]) * k];
};
/** Halite pair: place both through the shared canvas. k = screen px per canvas px; (X0, Y0) = canvas origin. */
export const halitePlace = (p: PDef, X0: number, Y0: number, k: number) => ({x: X0 + p.box[0] * k, y: Y0 + p.box[1] * k, h: p.box[3] * k});

// ---------- the data table ----------
/** Melting points in °C (site). MgO: the card value 2852; spoken and on the thermometer "about 2850". */
export const MP = {NaCl: 801, MgO: 2852, MgOSpoken: 2850, LiF: 848, CsI: 632};
export const THERMO_MAX = 3000;
/** The crossed Celsius ratio (2850 ÷ 801 and 2852 ÷ 801). */
export const RATIO_SPOKEN = MP.MgOSpoken / MP.NaCl;
export const RATIO_CARD = MP.MgO / MP.NaCl;
export const f2 = (v: number) => v.toFixed(2);
export const f1 = (v: number) => v.toFixed(1);
/** Rock-salt neighbours of one ion. */
export const COORD = 6;
/** The 3 x 3 x 3 cube: an ion is a cation (Na+) when i + j + k is odd, so the centre (1, 1, 1) is Na+. */
export const isCation3 = (i: number, j: number, k: number) => (i + j + k) % 2 === 1;
export const CUBE_IDX: [number, number, number][] = [];
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) CUBE_IDX.push([i, j, k]);
export const CUBE_COUNT = {cation: CUBE_IDX.filter(([i, j, k]) => isCation3(i, j, k)).length, anion: CUBE_IDX.filter(([i, j, k]) => !isCation3(i, j, k)).length};
/** Neighbour bonds of the cube (index pairs one step apart). */
export const CUBE_BONDS: [number, number][] = [];
CUBE_IDX.forEach((a, ia) => CUBE_IDX.forEach((b, ib) => {
	if (ib <= ia) return;
	const d = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
	if (d === 1) CUBE_BONDS.push([ia, ib]);
}));
export const CENTRE = CUBE_IDX.findIndex(([i, j, k]) => i === 1 && j === 1 && k === 1);
export const CENTRE_NB = CUBE_BONDS.filter(([a, b]) => a === CENTRE || b === CENTRE).map(([a, b]) => (a === CENTRE ? b : a));

/** Deterministic hash in [0, 1). */
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------- the cross-section and the layer slider ----------
/** Four rows of eight; an ion is a cation when i + j is even. Rows 0 and 1 are the layer that shifts. */
export const SEC = {cols: 8, rows: 4};
export const isCation2 = (i: number, j: number) => (i + j) % 2 === 0;
/** Column i's shift (0..1 positions) at slider progress g: the shift runs along the row from the left. */
export const colShift = (g: number, i: number) => {
	const u = Math.max(0, Math.min(1, (g - i * 0.07) / 0.51));
	return u * u * (3 - 2 * u);
};
/** Like-charge pairs across the plane: shifted ions of row 1 that now sit over an ion of the same charge in row 2. */
export const likePairs = (g: number) => {
	let n = 0;
	for (let i = 0; i < SEC.cols; i++) {
		if (colShift(g, i) < 0.5 || i + 1 >= SEC.cols) continue;
		if (isCation2(i, 1) === isCation2(i + 1, 2)) n++;
	}
	return n;
};
export const LIKE_MAX = likePairs(1);

// ---------- ion drift in the zoom bubble (molten and aqueous) ----------
/** Ions in the bubble, in bubble units (-1..1). Cations drift toward the "−" electrode (right), anions toward "+". */
export type Drifter = {cat: boolean; x0: number; y0: number; v: number; ph: number};
export const DRIFT_SPAN = 1.6;
export const DRIFTERS: Drifter[] = Array.from({length: 14}, (_, n) => ({
	cat: n % 2 === 0,
	x0: -0.8 + 1.6 * hash(n + 3),
	y0: -0.62 + 1.24 * ((n + 0.5) / 14) + (hash(n + 40) - 0.5) * 0.06,
	v: 0.010 + 0.006 * hash(n + 70),
	ph: hash(n + 90) * 6.28,
}));
/** Position of drifter d, t frames after the drift starts (t < 0: no drift yet); and its arrivals so far. */
export const driftAt = (d: Drifter, t: number) => {
	const travel = Math.max(0, t) * d.v;
	const s = d.x0 + 0.8 + travel; // distance along its path from the far side
	const k = Math.floor(s / DRIFT_SPAN);
	const u = s - k * DRIFT_SPAN;
	const x = d.cat ? -0.8 + u : 0.8 - u;
	return {x, y: d.y0, arrivals: k, edge: Math.min(u, DRIFT_SPAN - u)};
};
/** The "ions reaching the electrodes" count: the sum of every drifter's arrivals (read from the same run). */
export const arrivalsAt = (t: number) => DRIFTERS.reduce((a, d) => a + driftAt(d, t).arrivals, 0);

export const HEAD = 'Ionic lattices: hard, brittle, and conducting only sometimes';
export const NEXT22 = 'Next: how does molecular shape determine whether bond dipoles cancel?';
