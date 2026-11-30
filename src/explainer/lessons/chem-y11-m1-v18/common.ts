// Y11 Chem M1 V18 (balanced nuclear equations) shared pieces: lesson lookups, response holds, plates and the one data
// table every on-screen nuclide, particle number, balance-row sum, counter readout and element-strip box is drawn from.
// Sources (design author notes a and "Numbers used"): NNDC NuDat 3 decay modes (U-238 alpha; C-14 beta; Tc-99m
// isomeric transition, gamma; Co-60 beta; Am-241 alpha; 14N(n,p)14C; 235U(n,f) to Ba-141 + Kr-92 + 3n, one textbook
// split); atomic numbers from the IUPAC periodic table.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v18/measured/lesson.json when voiced
import lessonJson from '../../../../work/chem-prebuild/c-y11-m1-v18/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {ALARM, ORE, POT, TREE, VIAL, ph, pw} from '../chem-y11-m1-v17/common';
import type {PDef} from '../chem-y11-m1-v17/common';

/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

export const lesson = lessonJson;
type Scene = (typeof lessonJson.scenes)[number] & {responseHold?: {startFrame: number; endFrame: number}};
const byId: Record<string, Scene> = Object.fromEntries(lessonJson.scenes.map(s => [s.id, s as Scene]));
export const sc = (id: string): Scene => {
	const s = byId[id];
	if (!s) throw new Error('chem-y11-m1-v18: no scene ' + id);
	return s;
};
/** Scene-local frame at which `phrase` starts (occurrence n, 1-based). */
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id) as unknown as CueScene, phrase, n);
/** Named cues for one scene: K('hook', {a: 'phrase', b: ['phrase', 2]}). */
export const cuesOf = <K extends string>(id: string, map: Record<K, string | [string, number]>): Record<K, number> => {
	const out = {} as Record<K, number>;
	for (const [k, v] of Object.entries(map) as [K, string | [string, number]][]) out[k] = Array.isArray(v) ? cue(id, v[0], v[1]) : cue(id, v);
	return out;
};
export const dur = (id: string) => sc(id).durationInFrames;
export const hold = (id: string) => {
	const h = sc(id).responseHold;
	if (!h) throw new Error('chem-y11-m1-v18: no response hold in ' + id);
	return h;
};
/** Keyframe times forced to strictly increasing frames (each at least `gap` after the last). */
export const mono = (ts: readonly number[], gap = 8): number[] => {
	const out: number[] = [];
	for (const t of ts) out.push(out.length ? Math.max(t, out[out.length - 1] + gap) : t);
	return out;
};

// ---------- plates (V17's set, alpha boxes measured there; uniform scale only) ----------
export {ALARM, ORE, POT, TREE, VIAL, ph, pw};
export type {PDef};
export const PLATES: PDef[] = [ORE, ALARM, VIAL, POT, TREE];

// ---------- the data table ----------
/** Atomic numbers (IUPAC) for every element on screen. */
export const SYM: Record<number, string> = {5: 'B', 6: 'C', 7: 'N', 8: 'O', 11: 'Na', 17: 'Cl', 26: 'Fe', 27: 'Co', 28: 'Ni', 29: 'Cu', 36: 'Kr', 43: 'Tc', 53: 'I', 54: 'Xe', 56: 'Ba', 88: 'Ra', 89: 'Ac', 90: 'Th', 91: 'Pa', 92: 'U', 93: 'Np', 94: 'Pu', 95: 'Am'};
export const NAME: Record<number, string> = {6: 'carbon', 7: 'nitrogen', 27: 'cobalt', 28: 'nickel', 43: 'technetium', 90: 'thorium', 91: 'protactinium', 92: 'uranium', 93: 'neptunium'};
/** A nuclide or particle: mass number (top) and atomic number or charge (bottom). */
export type NT = {sym: string; A: number; Z: number; m?: boolean};
export const nt = (Z: number, A: number, m = false): NT => ({sym: SYM[Z], A, Z, m});
/** The five particles (design "Particle notation"): gamma is written alone and adds 0 to each row. */
export const PART = {
	alpha: {sym: 'He', A: 4, Z: 2} as NT,
	beta: {sym: 'e', A: 0, Z: -1} as NT,
	neutron: {sym: 'n', A: 1, Z: 0} as NT,
	proton: {sym: 'p', A: 1, Z: 1} as NT,
};
/** Signed numbers as printed: −1 with a real minus sign. */
export const sn = (v: number) => (v < 0 ? `−${-v}` : `${v}`);
export const sp = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');
/** Each emission's change to (A, Z). */
export const DECAY = {alpha: {dA: -4, dZ: -2}, beta: {dA: 0, dZ: 1}, gamma: {dA: 0, dZ: 0}};
export const after = (n: NT, k: keyof typeof DECAY): NT => nt(n.Z + DECAY[k].dZ, n.A + DECAY[k].dA);

/** The worked reactions (every equation balances in both rows; checked by `balanced` at load). */
export const U238 = nt(92, 238), TH234 = after(U238, 'alpha');
export const C14 = nt(6, 14), N14 = after(C14, 'beta');
export const TC99M = nt(43, 99, true), TC99 = nt(43, 99);
export const CO59 = nt(27, 59), CO60 = nt(27, 60), NI60 = after(CO60, 'beta');
export const U235 = nt(92, 235), BA141 = nt(56, 141), KR92 = nt(36, 92);
export const N14b = nt(7, 14);
export const AM241 = nt(95, 241), NP237 = after(AM241, 'alpha');
/** The real uranium-238 chain (scene 8): alpha, beta, beta. */
export const CHAIN: NT[] = [U238, TH234, after(TH234, 'beta'), after(after(TH234, 'beta'), 'beta')];

type Side = {n: NT; k?: number}[];
const sum = (s: Side, f: (x: NT) => number) => s.reduce((a, x) => a + (x.k ?? 1) * f(x.n), 0);
/** True when both rows balance. */
export const balanced = (l: Side, r: Side) => sum(l, x => x.A) === sum(r, x => x.A) && sum(l, x => x.Z) === sum(r, x => x.Z);
const CHECKS: [Side, Side][] = [
	[[{n: U238}], [{n: TH234}, {n: PART.alpha}]],
	[[{n: C14}], [{n: N14}, {n: PART.beta}]],
	[[{n: CO59}, {n: PART.neutron}], [{n: CO60}]],
	[[{n: U235}, {n: PART.neutron}], [{n: BA141}, {n: KR92}, {n: PART.neutron, k: 3}]],
	[[{n: N14b}, {n: PART.neutron}], [{n: C14}, {n: PART.proton}]],
	[[{n: AM241}], [{n: NP237}, {n: PART.alpha}]],
	[[{n: CO60}], [{n: NI60}, {n: PART.beta}]],
];
CHECKS.forEach(([l, r], i) => { if (!balanced(l, r)) throw new Error('chem-y11-m1-v18: equation ' + i + ' does not balance'); });
if (TH234.sym !== 'Th' || N14.sym !== 'N' || NP237.sym !== 'Np' || NI60.sym !== 'Ni' || CHAIN[3].sym !== 'U') throw new Error('chem-y11-m1-v18: element lookup');

/** Model nucleon counts for drawing (the readouts carry the real numbers). */
export const MODEL = {U: {p: 24, n: 30}, C: {p: 6, n: 8}, Tc: {p: 14, n: 18}, Co: {p: 12, n: 15}};

export const HEAD = 'Balancing nuclear equations: make both rows match';
export const NEXT17 = "Next: how do ion charges decide a compound's formula?";
