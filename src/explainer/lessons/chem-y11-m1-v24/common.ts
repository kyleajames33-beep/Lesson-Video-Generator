// Y11 Chem M1 V24 (metallic bonding) shared pieces: lesson lookups, response holds, plates and the one data table every
// on-screen melting point, ion charge, electrons-per-atom value, coin and sterling-silver composition, metallic radius,
// electron count and slide readout is drawn from.
// Sources (design author notes a to c): sodium 97.8 °C (shown 98), magnesium 650 °C (CRC via PubChem); coins:
// aluminium bronze, about 92% Cu, 6% Al, 2% Ni (Royal Australian Mint; as v01); metallic radii Cu 128 pm, Al 143 pm,
// Ni 124 pm, Ag 144 pm; sterling silver 92.5% Ag, 7.5% Cu.
// Every change is keyed to the frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never
// to a fixed frame, so switching the import below to the measured take re-times the whole video.
// PROVISIONAL TIMING: switch to docs/production/claude-pm/lessons/c-y11-m1-v24/measured/lesson.json when voiced
// Plate alpha boxes measured from the alpha channel (bounding box of alpha > 8), 30 Nov 2026. The bent wire's ends
// are at native (224, 433) and (1276, 432); the loop's lowest point at (735, 661).
import lessonJson from '../../../../work/chem-prebuild/c-y11-m1-v24/lesson.json';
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
	if (!s) throw new Error('Y11 M1 V24 scene not found ' + id);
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
const C = 'assets/chemistry/', B = 'assets/biology/';
export const WIRE = mkp(C + 'y11c-copper-wire-bent-v1.png', [1500, 1049], [223, 415, 1277, 663]);
export const WIRE_ENDS: [number, number][] = [[224, 433], [1276, 432]];
export const LOOP_LOW: [number, number] = [735, 661];
export const COINS = mkp(B + 'y11-coins-v1.png', [1200, 900], [108, 137, 1092, 762]);
export const ALFOIL = mkp(C + 'y11c-sample-aluminium-v1.png', [1254, 1254], [132, 392, 1120, 947]);
export const SPOON = mkp(C + 'y11c-sterling-silver-spoon-v1.png', [1586, 992], [292, 398, 1289, 611]);
export const PENCIL = mkp(C + 'y11c-pencil-graphite-v1.png', [1983, 793], [235, 327, 1747, 485]);
export const DIAMOND = mkp(C + 'y11c-diamond-v1.png', [1254, 1254], [150, 247, 1095, 1055]);
export const QUARTZ = mkp(C + 'y11c-quartz-crystal-v1.png', [1173, 1341], [329, 109, 822, 1213]);
export const PLATES: PDef[] = [WIRE, COINS, ALFOIL, SPOON, PENCIL, DIAMOND, QUARTZ];
export const pw = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];
export const ph = (p: PDef, w: number) => (w / p.box[2]) * p.box[3];
export const at = (p: PDef, x: number, y: number, h: number, u: number, v: number): [number, number] => {
	const k = h / p.box[3];
	return [x + (u - p.box[0]) * k, y + (v - p.box[1]) * k];
};

// ---------- the data table ----------
export const MP = {Na: 98, Mg: 650};
export const METAL = {Na: {q: '+', e: 1}, Mg: {q: '2+', e: 2}, Al: {q: '3+', e: 3}, Cu: {q: '+', e: 1}};
export const COIN = {Cu: 92, Al: 6, Ni: 2};
export const STERLING = {Ag: 92.5, Cu: 7.5};
/** Metallic radii (pm). */
export const RADIUS = {Cu: 128, Al: 143, Ni: 124, Ag: 144};
/** Attraction lines drawn from the ringed cation (a sketch: the eight nearest electrons). */
export const RING_LINES = 8;

/** Deterministic hash in [0, 1). */
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

export const HEAD = 'Metals: bend and still conduct';
export const NEXT24 = 'Next: why do diamond, graphite and silicon dioxide have different properties?';
