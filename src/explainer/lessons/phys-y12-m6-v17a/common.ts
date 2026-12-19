// phys-y12-m6-v17a (Year 12 Physics M6 V17a: investigating the motor effect and the DC motor, how can we test the
// motor effect and a DC motor at the bench?). Lesson lookups and every displayed number. Every change is keyed to the
// frame at which its cue PHRASE is spoken (cueFrame throws if a phrase is missing), never to a fixed frame, so
// switching the import below to the measured take re-times the whole video. Keyframe lists go through `mono`.
// The prepared narration matched the current design (Revision 2a, 6,609 characters, 18 scenes; the brief 259 source
// audit carries the design's sha256), so the provisional file was made with the unchanged make-provisional script.
// Numbers (design "Numbers used", all recomputed here): the current balance (B = 0.050 T, l = 0.050 m, g = 9.8),
// the sample data and its least-squares fit, the repeats, the reversal pair, the resolution shares, the slanted wire
// (l = L / cos phi, F unchanged), the two motor starts and the back-emf bench on the circuits engine's `motor` with `k`
// (sims/circuits.ts `runCircuit`: held still 3.0 A, running 0.80 A, slowed back towards 3.0 A).
// Measured narration and word timings, 15 December 2026.
import lessonJson from '../../../../docs/production/claude-pm/lessons/p-y12-m6-v17a/measured/lesson.json';
import {cueFrame} from '../../cues';
import type {CueScene} from '../../cues';
import {circuitAt, motorSteady, runCircuit} from '../../sims/circuits';
import type {CircuitRun, Part} from '../../sims/circuits';

/** True while the word times are estimates (provisional lesson.json). Set false with the measured import. */
export const PROVISIONAL = false;

export const lesson = lessonJson;
type Scene = (typeof lessonJson.scenes)[number] & {responseHold?: {startFrame: number; endFrame: number}};
const byId: Record<string, Scene> = Object.fromEntries(lessonJson.scenes.map(s => [s.id, s as Scene]));
export const sc = (id: string): Scene => {
	const s = byId[id];
	if (!s) throw new Error('phys-y12-m6-v17a: no scene ' + id);
	return s;
};
export const cue = (id: string, phrase: string, n = 1) => cueFrame(sc(id) as unknown as CueScene, phrase, n);
export const dur = (id: string) => sc(id).durationInFrames;
export const hold = (id: string) => {
	const h = sc(id).responseHold;
	if (!h) throw new Error('phys-y12-m6-v17a: no response hold in ' + id);
	return h;
};
export const holdIf = (id: string) => sc(id).responseHold;
/** Latest safe frame for a visual change in a scene (no change in its last 2 s). */
export const cap = (id: string, f: number) => Math.min(f, dur(id) - 64);
export const mono = (pts: readonly (readonly [number, number])[], gap = 8): [number, number][] => {
	const out: [number, number][] = [];
	for (const [t, v] of pts) out.push([out.length ? Math.max(t, out[out.length - 1][0] + gap) : t, v]);
	return out;
};

// ---------------------------------------------------------------- the current balance
export const G = 9.8;
/** Design rig (illustrative of a school cradle): B = 0.050 T, l = 0.050 m along the pole faces, theta = 90 degrees. */
export const B_RIG = 0.05, L_RIG = 0.05;
/** Ideal change in reading (g) for a current I: BIl / g in kilograms, times 1000. */
export const dmIdeal = (I: number) => ((B_RIG * I * L_RIG) / G) * 1000;
/** Hook: 3.0 A gives 0.77 g (ideal 0.7653 g), so F = 0.00077 x 9.8 = 0.007546 N. */
export const HOOK = {I: 3.0, dm: 0.77, F: (0.77 / 1000) * G};
/** Sample data for processing practice (not primary data). */
export const SAMPLE = (() => {
	const I = [1.0, 2.0, 3.0, 4.0, 5.0], dm = [0.26, 0.5, 0.77, 1.01, 1.28];
	const F = dm.map(m => (m / 1000) * G);
	const n = I.length, mx = I.reduce((a, b) => a + b, 0) / n, my = F.reduce((a, b) => a + b, 0) / n;
	const sxy = I.reduce((a, x, i) => a + (x - mx) * (F[i] - my), 0), sxx = I.reduce((a, x) => a + (x - mx) ** 2, 0);
	const grad = sxy / sxx, icpt = my - grad * mx;
	return {I, dm, F, grad, icpt, B: grad / L_RIG, grad2: 2 * grad};
})();
/** The balance reading (g) shown for a current: the sample means at 1 to 5 A, joined by straight lines. */
export const dmShown = (I: number) => {
	if (I <= 0) return 0;
	const pts: [number, number][] = [[0, 0], ...SAMPLE.I.map((x, i) => [x, SAMPLE.dm[i]] as [number, number])];
	for (let i = 1; i < pts.length; i++) if (I <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + ((I - x0) / (x1 - x0)) * (y1 - y0); }
	return pts[pts.length - 1][1];
};
/** Scene 4 (illustrative values): forward +0.79 g, reversed -0.75 g, a zero drift of +0.02 g. */
export const PAIR = {fwd: 0.79, rev: -0.75, mean: (0.79 + 0.75) / 2, drift: (0.79 - 0.75) / 2};
export const DRIFT_A = [3.0, 2.98, 2.96];
/** Scene 6 (illustrative values): three repeats at 3.0 A. */
export const REPEATS = (() => { const r = [0.76, 0.77, 0.78]; return {r, mean: r.reduce((a, b) => a + b, 0) / 3, half: (Math.max(...r) - Math.min(...r)) / 2}; })();
export const RES = 0.01;
export const SHARE = {small: (100 * RES) / 0.26, big: (100 * RES) / 1.28};
/** Scene 8: the slanted wire. A turn phi of the magnet: theta = 90 - phi, l = L / cos phi, F = B I l sin theta. */
export const slant = (phiDeg: number) => {
	const p = (phiDeg * Math.PI) / 180;
	const l = L_RIG / Math.cos(p), th = 90 - phiDeg, s = Math.sin(((90 - phiDeg) * Math.PI) / 180);
	return {phi: phiDeg, theta: th, l, sin: s, F: B_RIG * 3.0 * l * s, gapNeeded: L_RIG * Math.tan(p)};
};
export const SLANTS = [0, 20, 30].map(slant);

// ---------------------------------------------------------------- the back-emf bench on the circuits engine
/** Our motor at 6.0 V with a 2.0 ohm coil; k and the load are chosen so the running current is 0.80 A. */
export const MV = 6.0, MR = 2.0, MK = 0.02, MLOAD = 0.016, MJ = 8e-5;
export const STEADY = motorSteady({voltage: MV, r: MR, k: MK, load: MLOAD});
/** The held-still current: no back emf, so I = V / R. */
export const HELD = {I: STEADY.stall, R: MV / STEADY.stall};
export const BACK = {I: STEADY.current, back: MV - STEADY.current * MR};
/** The slowed reading the design names (2.6 A): the load at which the steady current is 2.6 A. */
export const SLOW_I = 2.6, SLOW_LOAD = MK * 2.6;
const motorParts: Part[] = [
	{id: 'sup', kind: 'battery', from: 'n', to: 'p', emf: MV},
	{id: 'sw', kind: 'switch', from: 'p', to: 'a', closed: false},
	{id: 'A', kind: 'ammeter', from: 'a', to: 'm'},
	{id: 'mot', kind: 'motor', from: 'm', to: 'n', r: MR, k: MK, load: MLOAD, inertia: MJ, jammed: true},
];
let backRun: CircuitRun | null = null;
/**
 * Scene 11's one run: switch on held still (jammed), let go, press the block on again (the load rises to the 2.6 A
 * load by `slowBy`, then from `stallFrom` towards stall), and the block withdraws at `end` (the load falls back).
 */
export const backEmfRun = (c: {on: number; go: number; press: number; slowBy: number; stallFrom: number; end: number; frames: number}) => {
	if (backRun) return backRun;
	const stallAt = Math.max(c.stallFrom, c.slowBy + 1), stallOver = Math.max(4, c.end - stallAt);
	backRun = runCircuit(motorParts, [
		{at: c.on, set: {sw: {closed: true}}},
		{at: c.go, set: {mot: {jammed: false}}},
		{at: c.press, set: {mot: {load: SLOW_LOAD}}, over: Math.max(10, c.slowBy - c.press)},
		{at: stallAt, set: {mot: {load: MK * 3.0}}, over: stallOver},
		// the block withdraws: the load falls back and the motor picks up speed again
		{at: stallAt + stallOver + 1, set: {mot: {load: MLOAD}}},
	], {frames: c.frames});
	return backRun;
};
export const runI = (run: CircuitRun, f: number) => Math.abs(circuitAt(run, f).current.A ?? 0);
export const runSpeed = (run: CircuitRun, f: number) => circuitAt(run, f).speed?.mot ?? 0;
/** Ammeter text: two decimals, settled readings shown at their steady value (the spoken rounded number). */
export const ampText = (I: number, settle: readonly number[] = []) => {
	for (const s of settle) if (Math.abs(I - s) < 0.02) return `${s.toFixed(2)} A`;
	return `${(Math.round(I * 100) / 100).toFixed(2)} A`;
};

// ---------------------------------------------------------------- the motor model bench (scenes 9, 10)
/** Two illustrative starts from rest: 1.0 A, then 2.0 A (torque per amp fixed, so twice the starting torque). */
export const START_I = [1.0, 2.0];

// ---------------------------------------------------------------- attempts
/** Attempt 1: l = 4.0 cm, I = 2.5 A, reading +0.49 g. */
export const A1 = (() => { const I = 2.5, l = 0.04, dm = 0.49; const F = (dm / 1000) * G; return {I, l, dm, F, B: F / (I * l), slipF: dm * G, slipB: (dm * G) / (I * l)}; })();
/** Attempt 2: 6.0 V, held still 2.4 A, running 0.60 A. */
export const A2 = (() => { const V = 6.0, held = 2.4, run = 0.6; const R = V / held; return {V, held, run, R, back: V - run * R, slipR: V / run}; })();

export const HEAD = 'How can we test the motor effect and a DC motor at the bench?';
/** v18's learner question (its opening heading), for the handoff chip. */
export const HEAD_NEXT = 'How do simple AC and DC generators produce different outputs?';
export const HEAD_SIZE = 48;
export const ACCENT = '#9c5a00';
