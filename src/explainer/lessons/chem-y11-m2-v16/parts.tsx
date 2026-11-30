// Drawing parts for Y11 Chem M2 V16 (Avogadro's law). Reuses the M2 V15 parts (and through them V11's to V02's text,
// chips, framed answers, pen marks, plates, the bridge strip, gloss cards and the V04 particle-box hook `useRun`),
// read-only. Every window of moving gas is a particle-box run (src/explainer/sims/particle-box.ts, radius 4 to 5 px so
// it behaves as an ideal gas); hit counts are read from the run. New here:
// - Mol: one gas particle in HSC atom colours (H2 white, O2 red, N2 blue, CO2 grey and red, He pale yellow);
// - GasWin: a run drawn in a fixed window (no piston), clipped; JarGas: the painted gas jar with a run in its glass;
// - Syringe: the painted barrel over the painted plunger, the plunger seal following the run's piston (mirrored so
//   the nozzle is the fixed wall), a coded cap on the nozzle; hitsAt: cumulative hits on the plunger from the run;
// - CondStrip: the conditions strip with the painted thermometer thumbnail; Cube: an isometric volume cube.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxRun} from '../../sims/particle-box';
import {BARREL, JAR, JAR_W, PLUNGER, SYR_N, THERMO} from './common';
import type {PDef} from './common';
import {INK, NAVY_T, PAPER, PB, Plate, Rich, Sx, prog} from '../chem-y11-m2-v15/parts';

export * from '../chem-y11-m2-v15/parts';
export {useRun} from '../chem-y11-m2-v04/parts';
export type {BoxRun};

export const SLATE_T2 = '#3f5f8a';
export const ATOM = {H: '#ffffff', O: '#d8483b', N: '#3f6fb5', C: '#3b3a38', He: '#f3e48a'};
export type MolK = 'H2' | 'O2' | 'N2' | 'CO2' | 'He';
const Ball: React.FC<{x: number; y: number; r: number; c: string}> = ({x, y, r, c}) => <circle cx={x} cy={y} r={r} fill={c} stroke={c === ATOM.H ? '#4a4540' : 'rgba(35,28,20,0.75)'} strokeWidth={c === ATOM.H ? Math.max(2.6, r * 0.3) : Math.max(1.4, r * 0.14)} />;
export const Mol: React.FC<{k: MolK; x: number; y: number; u: number; rot?: number; split?: number}> = ({k, x, y, u, rot = 0, split = 0}) => {
	if (k === 'He') return <Ball x={x} y={y} r={u * 0.95} c={ATOM.He} />;
	if (k === 'CO2') return <g transform={`rotate(${rot},${x},${y})`}><Ball x={x - u * 1.45} y={y} r={u * 0.9} c={ATOM.O} /><Ball x={x + u * 1.45} y={y} r={u * 0.9} c={ATOM.O} /><Ball x={x} y={y} r={u} c={ATOM.C} /></g>;
	const c = k === 'H2' ? ATOM.H : k === 'O2' ? ATOM.O : ATOM.N;
	const uu = k === 'H2' ? u * 0.7 : u;
	const d = uu * (0.74 + split * 0.9);
	return <g transform={`rotate(${rot},${x},${y})`}><Ball x={x - d} y={y} r={uu} c={c} /><Ball x={x + d} y={y} r={uu} c={c} /></g>;
};
const runF = (run: BoxRun, f: number) => Math.min(run.frames - 1, Math.max(0, Math.round(f)));
/** A run drawn in a window at (x, y); the window is the run's box (volume 1). */
export const GasWin: React.FC<{run: BoxRun; x: number; y: number; k: MolK; u: number; id: string; f0?: number; split?: number; scale?: number; frame?: boolean; fill?: string}> = ({run, x, y, k, u, id, f0 = 0, split = 0, scale = 1, frame = false, fill}) => {
	const f = useCurrentFrame();
	const sf = runF(run, f + f0);
	const out: React.ReactNode[] = [];
	for (let i = 0; i < run.slots; i++) {
		const q = sf * run.slots + i;
		if (run.sp[q] < 0) continue;
		out.push(<Mol key={i} k={k} x={x + run.x[q] * scale} y={y + run.y[q] * scale} u={u} rot={(i * 53 + sf * 1.1) % 360} split={split} />);
	}
	const w = run.config.w * scale, h = run.config.h * scale;
	return (
		<g>
			<defs><clipPath id={id}><rect x={x - 2} y={y - 2} width={w + 4} height={h + 4} /></clipPath></defs>
			{fill ? <rect x={x} y={y} width={w} height={h} fill={fill} /> : null}
			<g clipPath={`url(#${id})`}>{out}</g>
			{frame ? <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} /> : null}
		</g>
	);
};
/** Window size (screen) of a jar placed by bottom centre at height h. */
export const jarWin = (cx: number, bottom: number, h: number) => {
	const k = h / JAR.box[3];
	const x0 = cx - (JAR.box[2] * k) / 2;
	const top = bottom - h;
	return {x: x0 + (JAR_W.x0 - JAR.box[0]) * k, y: top + (JAR_W.y0 - JAR.box[1]) * k, w: (JAR_W.x1 - JAR_W.x0) * k, h: (JAR_W.y1 - JAR_W.y0) * k};
};
/** The painted jar with a run in its glass (the run's box is scaled to fill the window). */
export const JarGas: React.FC<{cx: number; bottom: number; h: number; run?: BoxRun; k: MolK; u: number; id: string; o?: number; split?: number}> = ({cx, bottom, h, run, k, u, id, o = 1, split = 0}) => {
	if (o <= 0.005) return null;
	const w = jarWin(cx, bottom, h);
	return (
		<g opacity={o}>
			<PB p={JAR} cx={cx} bottom={bottom} h={h} />
			{run ? <GasWin run={run} x={w.x} y={w.y} k={k} u={u} id={id} scale={w.w / run.config.w} split={split} /> : null}
		</g>
	);
};

// ---------- hits on the piston, read from the run ----------
const HITS = new WeakMap<BoxRun, Uint32Array>();
/** Running total of hits on the run's piston (its right wall) up to frame f. */
export const hitsAt = (run: BoxRun, f: number) => {
	let c = HITS.get(run);
	if (!c) {
		c = new Uint32Array(run.frames);
		const S = run.slots;
		let tot = 0;
		for (let fr = 1; fr < run.frames - 1; fr++) {
			for (let i = 0; i < S; i++) {
				const a = (fr - 1) * S + i, b = fr * S + i, d = (fr + 1) * S + i;
				if (run.sp[a] < 0 || run.sp[b] < 0 || run.sp[d] < 0) continue;
				if (run.x[b] > run.x[a] && run.x[d] < run.x[b] && run.x[b] > run.wallX[fr] - 20) tot++;
			}
			c[fr] = tot;
		}
		HITS.set(run, c);
	}
	return c[runF(run, f)];
};

// ---------- the syringe ----------
export type SyrG = {x: number; y: number; h: number; k: number; X: (u: number) => number; Y: (v: number) => number};
/** Barrel placed with its alpha box top-left at (x, y), box height h. */
export const syrGeo = (x: number, y: number, h: number): SyrG => {
	const k = h / BARREL.box[3];
	return {x, y, h, k, X: u => x + (u - BARREL.box[0]) * k, Y: v => y + (v - BARREL.box[1]) * k};
};
/** Run box for a syringe at geometry g (volume 1 = the painted plunger position). */
export const syrBox = (g: SyrG) => ({w: (SYR_N.end - SYR_N.seal) * g.k, h: (SYR_N.bot - SYR_N.top) * g.k});
/** The syringe: plunger seal at the run's piston (mirrored: nozzle on the right is the fixed wall). `wall` overrides. */
export const Syringe: React.FC<{g: SyrG; run?: BoxRun; k?: MolK; u?: number; id: string; f0?: number; wall?: number; cap?: boolean; o?: number; ghostWall?: number}> = ({g, run, k = 'O2', u = 6, id, f0 = 0, wall, cap = true, o = 1, ghostWall}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const right = g.X(SYR_N.end), top = g.Y(SYR_N.top);
	const sf = run ? runF(run, f + f0) : 0;
	const wx = wall ?? (run ? run.wallX[sf] : syrBox(g).w);
	const sealX = right - wx;
	const dx = sealX - g.X(SYR_N.seal);
	const pk = g.k;
	const plX = g.X(PLUNGER.box[0]) + dx, plY = g.Y(PLUNGER.box[1]);
	const out: React.ReactNode[] = [];
	if (run) for (let i = 0; i < run.slots; i++) {
		const q = sf * run.slots + i;
		if (run.sp[q] < 0) continue;
		out.push(<Mol key={i} k={k} x={right - run.x[q]} y={top + run.y[q]} u={u} rot={(i * 53 + sf * 1.1) % 360} />);
	}
	return (
		<g opacity={o}>
			<defs><clipPath id={id}><rect x={sealX} y={top - 4} width={right - sealX} height={(SYR_N.bot - SYR_N.top) * pk + 8} /></clipPath></defs>
			<Plate p={PLUNGER} x={plX} y={plY} h={PLUNGER.box[3] * pk} />
			<g clipPath={`url(#${id})`}>{out}</g>
			<Plate p={BARREL} x={g.x} y={g.y} h={g.h} />
			{ghostWall !== undefined ? <rect x={right - ghostWall - 6} y={top - 8} width={12} height={(SYR_N.bot - SYR_N.top) * pk + 16} rx={4} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="12 8" /> : null}
			{cap ? <rect x={g.X(SYR_N.nozzle[0]) - 4} y={g.Y(SYR_N.noseY) - 34 * pk * 1.6} width={(SYR_N.nozzle[1] - SYR_N.nozzle[0]) * pk + 26 * pk} height={68 * pk * 1.6} rx={8 * pk} fill="#3b3a38" stroke={INK} strokeWidth={2} /> : null}
		</g>
	);
};
/** Screen x of the plunger seal for a wall position (px). */
export const sealAt = (g: SyrG, wall: number) => g.X(SYR_N.end) - wall;

// ---------- conditions strip ----------
export const CondStrip: React.FC<{text: string; at?: number; flash?: number; x?: number; y?: number; w?: number}> = ({text, at = -1000, flash, x = 1290, y = 96, w = 534}) => {
	const f = useCurrentFrame();
	const o = prog(f, at, 12);
	if (o <= 0.005) return null;
	const glow = flash === undefined ? 0 : Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (f - flash) / 30))));
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={w} height={64} rx={16} fill={glow > 0.05 ? '#fff0cf' : PAPER} stroke={NAVY_T} strokeWidth={3 + 3 * glow} />
			<Plate p={THERMO} x={x + 14} y={y + 6} h={52} />
			<Sx x={x + 44} y={y + 44} text={text} size={30} color={NAVY_T} weight={800} at={-1000} />
		</g>
	);
};

// ---------- an isometric volume cube ----------
export const Cube: React.FC<{x: number; y: number; s: number; fill?: string; stroke?: string; o?: number; dash?: boolean}> = ({x, y, s, fill = 'none', stroke = SLATE_T2, o = 1, dash = false}) => {
	if (o <= 0.005 || s <= 0.5) return null;
	const d = s * 0.4;
	const da = dash ? '10 7' : undefined;
	return (
		<g opacity={o} strokeLinejoin="round">
			<path d={`M${x},${y} L${x + s},${y} L${x + s},${y - s} L${x},${y - s} Z`} fill={fill} stroke={stroke} strokeWidth={4} strokeDasharray={da} />
			<path d={`M${x},${y - s} L${x + d},${y - s - d} L${x + s + d},${y - s - d} L${x + s},${y - s} Z`} fill={fill === 'none' ? 'none' : '#bcd3ee'} stroke={stroke} strokeWidth={4} strokeDasharray={da} />
			<path d={`M${x + s},${y} L${x + s + d},${y - d} L${x + s + d},${y - s - d} L${x + s},${y - s} Z`} fill={fill === 'none' ? 'none' : '#8fb2db'} stroke={stroke} strokeWidth={4} strokeDasharray={da} />
		</g>
	);
};
/** A label with a small fill swatch (volume block legend). */
export const Block: React.FC<{x: number; y: number; w: number; h: number; fill: string; label: string; size?: number; o?: number}> = ({x, y, w, h, fill, label, size = 32, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={INK} strokeWidth={3} />
		<Rich x={x + w / 2} y={y + h / 2 + size * 0.36} segs={[{t: label}]} size={size} anchor="middle" />
	</g>
));
export type {PDef};
