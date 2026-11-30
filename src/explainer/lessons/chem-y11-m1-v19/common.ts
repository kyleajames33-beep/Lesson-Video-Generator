// Y11 Chem M1 V19 (ion charges and ionic formulae) shared pieces: lesson lookups, response holds, plates and the one
// data table every on-screen ion charge, group charge, shell arrangement, charge total and formula is drawn from.
// Sources (design author notes a to e and "Numbers used"): main-group ion charges by group (site table; Stage 5 shell
// model); Fe2+/Fe3+ and Cu+/Cu2+ (site); the six polyatomic ions (OH-, NO3-, CO3 2-, SO4 2-, PO4 3-, NH4+).
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v19/measured/lesson.json when voiced
import lessonJson from '../../../../work/chem-prebuild/c-y11-m1-v19/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';

/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

export const lesson = lessonJson;
type Scene = (typeof lessonJson.scenes)[number] & {responseHold?: {startFrame: number; endFrame: number}};
const byId: Record<string, Scene> = Object.fromEntries(lessonJson.scenes.map(s => [s.id, s as Scene]));
export const sc = (id: string): Scene => {
	const s = byId[id];
	if (!s) throw new Error('chem-y11-m1-v19: no scene ' + id);
	return s;
};
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id) as unknown as CueScene, phrase, n);
export const cuesOf = <K extends string>(id: string, map: Record<K, string | [string, number]>): Record<K, number> => {
	const out = {} as Record<K, number>;
	for (const [k, v] of Object.entries(map) as [K, string | [string, number]][]) out[k] = Array.isArray(v) ? cue(id, v[0], v[1]) : cue(id, v);
	return out;
};
export const dur = (id: string) => sc(id).durationInFrames;
export const hold = (id: string) => {
	const h = sc(id).responseHold;
	if (!h) throw new Error('chem-y11-m1-v19: no response hold in ' + id);
	return h;
};

// ---------- plates (alpha boxes measured from the alpha channel, alpha > 8; uniform scale only) ----------
const C = 'assets/chemistry/';
export type {PDef};
export const SALT = mkp(C + 'y11c-watch-glass-salt-v1.png', [1671, 941], [145, 225, 1515, 728]);
export const RUST = mkp(C + 'y11c-rusty-nail-v1.png', [1663, 946], [249, 316, 1420, 662]);
export const MGRIB = mkp(C + 'y11c-sample-magnesium-ribbon-v1.png', [1254, 1254], [127, 384, 1122, 935]);
export const CUO = mkp(C + 'y11c-copper-oxide-black-v1.png', [1564, 1006], [136, 276, 1419, 748]);
export const CU2O = mkp(C + 'y11c-copper-oxide-red-v1.png', [1564, 1006], [136, 278, 1419, 747]);
export const PLATES: PDef[] = [SALT, RUST, MGRIB, CUO, CU2O];
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];
export const ph = (p: PDef, w: number) => (w / p.box[2]) * p.box[3];

// ---------- the data table ----------
/** An ion: formula markup (subscripts as _n), charge, polyatomic flag, name. */
export type Ion = {f: string; q: number; poly?: boolean; name: string};
export const ion = (f: string, q: number, name: string, poly = false): Ion => ({f, q, name, poly});
export const ION = {
	Na: ion('Na', 1, 'sodium'), Mg: ion('Mg', 2, 'magnesium'), Ca: ion('Ca', 2, 'calcium'), Al: ion('Al', 3, 'aluminium'),
	Cl: ion('Cl', -1, 'chloride'), O: ion('O', -2, 'oxide'), N: ion('N', -3, 'nitride'),
	Fe3: ion('Fe', 3, 'iron(III)'), Fe2: ion('Fe', 2, 'iron(II)'), Cu2: ion('Cu', 2, 'copper(II)'), Cu1: ion('Cu', 1, 'copper(I)'),
	OH: ion('OH', -1, 'hydroxide', true), NO3: ion('NO_3', -1, 'nitrate', true), CO3: ion('CO_3', -2, 'carbonate', true),
	SO4: ion('SO_4', -2, 'sulfate', true), PO4: ion('PO_4', -3, 'phosphate', true), NH4: ion('NH_4', 1, 'ammonium', true),
};
/** Charge as a superscript string: +, 2+, −, 3−. */
export const qs = (q: number) => (q === 1 ? '+' : q === -1 ? '−' : q > 0 ? `${q}+` : `${-q}−`);
/** Signed total: +6, −6, 0. */
export const sg = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');
/** Ion label markup: Al^{3+}, NO_3^{−}. */
export const il = (i: Ion) => `${i.f}^{${qs(i.q)}}`;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
/** Smallest neutral counts for a cation and an anion. */
export const ratio = (c: Ion, a: Ion): [number, number] => {
	const qc = c.q, qa = -a.q, g = gcd(qc, qa);
	return [qa / g, qc / g];
};
/** Formula markup: counts of 1 omitted; a polyatomic ion with count > 1 is bracketed. */
export const formula = (c: Ion, nc: number, a: Ion, na: number) => {
	const part = (i: Ion, n: number) => (n === 1 ? i.f : i.poly ? `(${i.f})_${n}` : `${i.f}_${n}`);
	return part(c, nc) + part(a, na);
};
/** Every formula on screen, checked neutral at load. */
const CHECK: [Ion, Ion, string][] = [
	[ION.Na, ION.Cl, 'NaCl'], [ION.Mg, ION.Cl, 'MgCl_2'], [ION.Al, ION.O, 'Al_2O_3'], [ION.Mg, ION.O, 'MgO'], [ION.Ca, ION.Cl, 'CaCl_2'],
	[ION.Fe3, ION.O, 'Fe_2O_3'], [ION.Fe2, ION.O, 'FeO'], [ION.Fe3, ION.Cl, 'FeCl_3'], [ION.Fe2, ION.Cl, 'FeCl_2'], [ION.Ca, ION.NO3, 'Ca(NO_3)_2'],
	[ION.Mg, ION.N, 'Mg_3N_2'], [ION.Al, ION.SO4, 'Al_2(SO_4)_3'], [ION.Cu2, ION.O, 'CuO'], [ION.Cu1, ION.O, 'Cu_2O'], [ION.Na, ION.O, 'Na_2O'],
];
CHECK.forEach(([c, a, want]) => {
	const [nc, na] = ratio(c, a);
	if (nc * c.q + na * a.q !== 0 || formula(c, nc, a, na) !== want) throw new Error('chem-y11-m1-v19: formula check ' + want);
});
/** Group charges (design "Group charges"). */
export const GROUPQ: Record<number, number> = {1: 1, 2: 2, 13: 3, 15: -3, 16: -2, 17: -1};
/** The mini periodic table: groups 1, 2, 13 to 18 for periods 2 to 4. */
export const GROUPS = [1, 2, 13, 14, 15, 16, 17, 18];
export const PERIODS: string[][] = [
	['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'],
	['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'],
	['K', 'Ca', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'],
];
export const HEAD = 'Ion charges: how they decide a formula';
export const NEXT18 = 'Next: how do we name an inorganic compound from its formula?';
