// Y11 Chem M1 V20 (naming inorganic compounds) shared pieces: lesson lookups, response holds, plates and the one data
// table every on-screen name, Roman numeral, prefix, charge total and formula is drawn from.
// Sources (design author notes a to g): Stock names (IUPAC Red Book 2005, IR-5) as the taught route; compositional names
// valid; prefixes mono to hexa; "monoxide" and "tetroxide" (also tetraoxide); copper(I) oxide red, copper(II) oxide black.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v20/measured/lesson.json when voiced
import lessonJson from '../../../../work/chem-prebuild/c-y11-m1-v20/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {mkp} from '../chem-y11-m1-v01/common';
import type {PDef} from '../chem-y11-m1-v01/common';
import {CU2O, CUO, ION, RUST, SALT, formula, il, ratio} from '../chem-y11-m1-v19/common';
import type {Ion} from '../chem-y11-m1-v19/common';

/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = true;

export const lesson = lessonJson;
type Scene = (typeof lessonJson.scenes)[number] & {responseHold?: {startFrame: number; endFrame: number}};
const byId: Record<string, Scene> = Object.fromEntries(lessonJson.scenes.map(s => [s.id, s as Scene]));
export const sc = (id: string): Scene => {
	const s = byId[id];
	if (!s) throw new Error('chem-y11-m1-v20: no scene ' + id);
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
	if (!h) throw new Error('chem-y11-m1-v20: no response hold in ' + id);
	return h;
};

// ---------- plates (alpha boxes measured from the alpha channel, alpha > 8; uniform scale only) ----------
const C = 'assets/chemistry/';
export type {PDef, Ion};
export {CU2O, CUO, ION, RUST, SALT, il};
export const PBO2 = mkp(C + 'y11c-lead-dioxide-v1.png', [1565, 1005], [134, 273, 1420, 750]);
export const CUCL2 = mkp(C + 'y11c-copper-chloride-crystals-v1.png', [1565, 1005], [136, 275, 1419, 748]);
export const PLATES: PDef[] = [CUO, CU2O, RUST, SALT, PBO2, CUCL2];
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];

// ---------- the data table ----------
export const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
export const PREFIX = ['', 'mono', 'di', 'tri', 'tetra', 'penta', 'hexa'];
/** Ionic name: metal (with a Stock numeral when its charge can vary), then the anion name. */
export const ionicName = (c: Ion, a: Ion, variable: boolean) => `${c.name.replace(/\(.*\)$/, '')}${variable ? `(${ROMAN[c.q]})` : ''} ${a.name}`;
/** The metal's charge worked back from a formula's anion total. */
export const backCharge = (nc: number, a: Ion, na: number) => (-a.q * na) / nc;
/** Covalent name from counts: no "mono" on the first element; vowel dropped before "oxide". */
export const covName = (n1: number, el1: string, n2: number, stem2: string) => {
	const p2 = PREFIX[n2];
	const second = stem2 === 'oxide' && (p2.endsWith('o') || p2.endsWith('a')) ? p2.slice(0, -1) + stem2 : p2 + stem2;
	return `${n1 > 1 ? PREFIX[n1] : ''}${el1} ${second}`;
};
// checks against "Numbers used" (throws at load if a name or charge disagrees)
const ck = (got: string | number, want: string | number) => { if (got !== want) throw new Error(`chem-y11-m1-v20: ${got} should be ${want}`); };
ck(ionicName(ION.Cu2, ION.O, true), 'copper(II) oxide');
ck(ionicName(ION.Cu1, ION.O, true), 'copper(I) oxide');
ck(formula(ION.Cu1, ratio(ION.Cu1, ION.O)[0], ION.O, ratio(ION.Cu1, ION.O)[1]), 'Cu_2O');
ck(backCharge(1, ION.Cl, 3), 3);
ck(backCharge(1, ION.SO4, 1), 2);
ck(backCharge(1, ION.O, 2), 4);
ck(backCharge(2, ION.SO4, 3), 3);
ck(backCharge(1, ION.Cl, 2), 2);
ck(covName(1, 'carbon', 2, 'oxide'), 'carbon dioxide');
ck(covName(1, 'carbon', 1, 'oxide'), 'carbon monoxide');
ck(covName(1, 'sulfur', 3, 'oxide'), 'sulfur trioxide');
ck(covName(2, 'nitrogen', 4, 'oxide'), 'dinitrogen tetroxide');
ck(covName(1, 'phosphorus', 5, 'chloride'), 'phosphorus pentachloride');
ck(covName(1, 'sulfur', 6, 'fluoride'), 'sulfur hexafluoride');

export const HEAD = 'Naming compounds: from formula to name';
export const OPEN_FS = ['FeCl_3', 'Cu_2O', 'Ca(NO_3)_2', 'CO_2'];
