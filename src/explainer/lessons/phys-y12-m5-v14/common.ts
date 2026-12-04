// phys-y12-m5-v14 (Year 12 Physics M5 V14: banked roads, how does a banked road reduce reliance on friction?).
// Lesson lookups and every displayed number. Every change is keyed to the frame at which its cue PHRASE is
// spoken (cueFrame throws if a phrase is missing), never to a fixed frame, so switching the import below to the
// measured take re-times the whole video. Keyframe lists go through `mono`, so a later cue that lands earlier in
// the real take can never make a sequence run backwards.
// Numbers (design "Numbers used", all recomputed here): site worked example 2 (r = 80 m, 12 degrees, g = 9.8:
// v_design = 12.909 m/s, 46.47 km/h), the friction saved for v12's 1200 kg car (2499.7 N), the three steady trips
// at 8, 12.909 and 18 m/s from N sin + f cos = mv^2/r and N cos - f sin = mg (f positive down the slope:
// -1506.0 N, 0, +2308.8 N), the flat-road curve mv^2/r, the crossing at sqrt(rg tan 6) = 9.08 m/s, the bank-angle
// readouts sqrt(784 tan theta), attempt 1 (150 m, 5 degrees: 11.34 m/s, 40.8 km/h; tan 5 rad = -3.38) and
// attempt 2 (designed for 90 km/h, a steady 60 km/h).
// The steady-trips narration says "around the bend" after the brief 284 rewording; the provisional file (made
// from the brief 259 source audit) still says "round". No cue in this build uses that word, so both match.
// MEASURED TIMING (voiced; switched 4 Dec 2026)
import lessonJson from '../../../../docs/production/claude-pm/lessons/p-y12-m5-v14/measured/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';

/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = false;

export const lesson = lessonJson;
type Scene = (typeof lessonJson.scenes)[number] & {responseHold?: {startFrame: number; endFrame: number}};
const byId: Record<string, Scene> = Object.fromEntries(lessonJson.scenes.map(s => [s.id, s as Scene]));
export const sc = (id: string): Scene => {
	const s = byId[id];
	if (!s) throw new Error('phys-y12-m5-v14: no scene ' + id);
	return s;
};
/** Scene-local frame at which `phrase` starts (occurrence n, 1-based). */
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id) as unknown as CueScene, phrase, n);
export const dur = (id: string) => sc(id).durationInFrames;
export const hold = (id: string) => {
	const h = sc(id).responseHold;
	if (!h) throw new Error('phys-y12-m5-v14: no response hold in ' + id);
	return h;
};
/** Keyframes forced to strictly increasing frames (each at least `gap` after the last). */
export const mono = (pts: readonly (readonly [number, number])[], gap = 8): [number, number][] => {
	const out: [number, number][] = [];
	for (const [t, v] of pts) out.push([out.length ? Math.max(t, out[out.length - 1][0] + gap) : t, v]);
	return out;
};

export const G = 9.8;
export const rad = (d: number) => (d * Math.PI) / 180;

/** The bend (site worked example 2) and v12's 1200 kg car. */
export const BEND_R = 80, BANK = 12, MASS = 1200;
export const MG = MASS * G; // 11 760 N
/** Design speed (m/s) of an r = 80 m bend banked at th degrees (the bank-angle control). */
export const vDesign = (th: number, r = BEND_R) => Math.sqrt(r * G * Math.tan(rad(th)));
export const WE = (() => {
	const rgt = BEND_R * G * Math.tan(rad(BANK));
	const v = Math.sqrt(rgt);
	return {r: BEND_R, th: BANK, rgt, v, kmh: v * 3.6, Ndesign: MG / Math.cos(rad(BANK))};
})();
/** The flat-road comparison: friction must supply all of mv^2/r. */
export const FLAT = {f: (MASS * WE.v * WE.v) / BEND_R};

/**
 * A steady trip at speed v on the 12 degree bank (m = 1200 kg, r = 80 m): N, friction f (positive DOWN the
 * slope), the inward force needed, the inward part of N, the inward part of f, and the bank's inward push with no
 * friction (N = mg / cos, so mg tan theta). From N sin + f cos = mv^2/r and N cos - f sin = mg.
 */
export const trip = (v: number) => {
	const t = rad(BANK), need = (MASS * v * v) / BEND_R;
	const N = MG * Math.cos(t) + need * Math.sin(t);
	const f = need * Math.cos(t) - MG * Math.sin(t);
	return {v, need, N, f, nIn: N * Math.sin(t), fIn: f * Math.cos(t), nUp: N * Math.cos(t), bankOnly: MG * Math.tan(t), flat: need};
};
/** The three separate steady trips (illustrative 8 and 18 m/s, and the design speed). */
export const TRIPS = [trip(8), trip(WE.v), trip(18)] as const;
/** Banked and flat friction magnitudes are equal at v = sqrt(rg tan(theta / 2)) = 9.08 m/s. */
export const V_CROSS = Math.sqrt(BEND_R * G * Math.tan(rad(BANK / 2)));

/** Attempt 1 (site Activity 1 Q2): r = 150 m, 5 degrees. */
export const A1 = (() => {
	const r = 150, th = 5, rgt = r * G * Math.tan(rad(th)), v = Math.sqrt(rgt);
	return {r, th, rgt, v, kmh: Number(v.toFixed(2)) * 3.6, tanRad: Math.tan(th)};
})();
/** Attempt 2 (site MC): designed for 90 km/h, a car at a steady 60 km/h. */
export const A2 = {design: 90, actual: 60};

export const HEAD = 'How does a banked road reduce reliance on friction?';
export const HEAD_SIZE = 48;
export const ACCENT = '#9c5a00';
