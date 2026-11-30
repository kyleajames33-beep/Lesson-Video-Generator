// Drawing parts for Y11 Chem M1 V24 (metallic bonding). Reuses the V23 parts (and through them V22's ions, sliders,
// readouts, bubbles, cross-section and framed answers, and V21 to V01's text, chips, pen marks, plates, countdown)
// read-only. New here, all coded and read from common.ts:
// - Sea: the electron-sea lattice (copper-brown cations, blue delocalised electrons wandering between them): electrons
//   lift off neutral atoms, drift on a voltage (crossings of a marked line are counted from the same run), flow with a
//   sliding layer, follow a bend, and stall the slide at larger alloy atoms; one ringed cation draws its attraction
//   lines to the eight nearest electrons (a sketch, not a count);
// - Lens (round zoom with optional "−" and "+" terminals), Switch, MeltBars, Spark.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, PAPER, Sx, clamp01, lerp, prog} from '../chem-y11-m1-v23/parts';
import {RING_LINES, hash} from './common';

export * from '../chem-y11-m1-v23/parts';

// ---------- colour roles (design, fixed for the whole video) ----------
export const CU_S = '#9c5a2a', CU_F = '#f0c9a8', CU_T = '#8a4a1f';
export const NEU_F = '#eadbcd';
export const EL = '#2f6fd0', EL_T = '#1f4f9e', WASH = '#d6e5f8';
export const AL_S = '#5f6873', AL_F = '#d9dde2';
export const FORCE = '#5a6470';
export const TERRA_S2 = '#c4582f', TERRA_T2 = '#a8421c';

// ---------- the electron-sea lattice ----------
export type SeaG = {x0: number; y0: number; sp: number; cols: number; rows: number};
export type SeaOpts = {
	s?: number; q?: string; free?: number; cation?: number; wash?: number; ePer?: number;
	drift?: number; speed?: number; slide?: {s: number; rows: number}; bend?: number;
	alloy?: {big: number[]; scale: number; pinch: number; label?: string; small?: boolean; fill?: string; stroke?: string};
	base?: {fill: string; stroke: string; text: string};
	ring?: {i: number; o: number; thick?: number}; seed?: number; o?: number; dots?: number;
};
/** Lattice coordinates (u along, v across) to the screen, with an optional bend (radians over the whole strip). */
export const seaXY = (g: SeaG, u: number, v: number, bend = 0): [number, number] => {
	if (Math.abs(bend) < 0.01) return [g.x0 + u * g.sp, g.y0 + v * g.sp];
	const uc = (g.cols - 1) / 2, vc = (g.rows - 1) / 2;
	const R = (g.cols * g.sp) / bend;
	const phi = ((u - uc) * g.sp) / R;
	const lift = (R * (1 - Math.cos(bend / 2))) / 2;
	const cx = g.x0 + uc * g.sp + R * Math.sin(phi), cy = g.y0 + vc * g.sp - R * (1 - Math.cos(phi)) + lift;
	return [cx + Math.sin(phi) * (v - vc) * g.sp, cy + Math.cos(phi) * (v - vc) * g.sp];
};
type E = {u0: number; v0: number; ph: number; c: number; k: number};
const elecs = (g: SeaG, ePer: number, seed: number): E[] => {
	const out: E[] = [];
	for (let j = 0; j < g.rows; j++) for (let i = 0; i < g.cols; i++) for (let k = 0; k < ePer; k++) {
		const n = (j * g.cols + i) * 7 + k * 3 + seed;
		// sites between cations: across a row (i + 0.5, j) or down a column (i, j + 0.5), alternating
		const across = (i + j + k) % 2 === 0 || j === g.rows - 1;
		out.push({u0: across ? i + 0.5 + (hash(n) - 0.5) * 0.3 : i + (hash(n) - 0.5) * 0.3, v0: across ? j + (hash(n + 1) - 0.5) * 0.3 : j + 0.5 + (hash(n + 1) - 0.5) * 0.3, ph: hash(n + 2) * 6.28, c: j * g.cols + i, k});
	}
	return out;
};
/** Electrons that have crossed the marked line (u = cols / 2 − 0.5) after t frames of drift: read from the same run. */
export const crossings = (g: SeaG, ePer: number, speed: number, t: number, seed = 0) => {
	if (t <= 0) return 0;
	const W = g.cols, ul = g.cols / 2 - 0.5;
	return elecs(g, ePer, seed).reduce((a, e) => a + Math.floor((e.u0 + 0.5 + speed * t - (ul + 0.5)) / W) - Math.floor((e.u0 + 0.5 - (ul + 0.5)) / W), 0);
};
export const Sea: React.FC<{g: SeaG} & SeaOpts> = ({g, s = 1, q = '+', free = 1, cation = 1, wash = 0, ePer = 1, drift = -1, speed = 0.02, slide, bend = 0, alloy, base, ring, seed = 0, o = 1, dots = 1}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const W = g.cols;
	const big = new Set(alloy?.big ?? []);
	const cat: {x: number; y: number; big: boolean}[] = [];
	for (let j = 0; j < g.rows; j++) for (let i = 0; i < g.cols; i++) {
		let u = i, v = j;
		if (slide && j < slide.rows) u += slide.s;
		if (alloy && alloy.pinch > 0 && !big.has(j * g.cols + i)) {
			for (const b of alloy.big) {
				const bi = b % g.cols, bj = Math.floor(b / g.cols), du = i - bi, dv = j - bj, d = Math.hypot(du, dv);
				if (d > 0 && d < 1.5) { u += (du / d) * 0.1 * alloy.pinch * (alloy.small ? -1 : 1); v += (dv / d) * 0.1 * alloy.pinch * (alloy.small ? -1 : 1); }
			}
		}
		u += 0.03 * Math.sin(f * 0.6 + hash(j * 31 + i) * 6.28);
		v += 0.03 * Math.cos(f * 0.5 + hash(j * 17 + i + 5) * 6.28);
		const [x, y] = seaXY(g, u, v, bend);
		cat.push({x, y, big: big.has(j * g.cols + i)});
	}
	const es = elecs(g, ePer, seed).map(e => {
		let u = e.u0 + 0.18 * Math.sin(f * 0.07 + e.ph), v = e.v0 + 0.16 * Math.cos(f * 0.06 + e.ph * 1.3);
		if (drift > 0) u = ((u + 0.5 + speed * drift) % W + W) % W - 0.5;
		if (slide) u += slide.s * clamp01(slide.rows - v + 0.5);
		const [fx, fy] = seaXY(g, u, v, bend);
		const c = cat[e.c];
		const a = e.k * 2.4 + 0.8;
		const ax = c.x + Math.cos(a) * 30 * s * 1.05, ay = c.y + Math.sin(a) * 30 * s * 1.05;
		return {x: lerp(ax, fx, free), y: lerp(ay, fy, free)};
	});
	const r = 30 * s;
	// attraction lines from the ringed cation to its eight nearest electrons (a sketch)
	let lines: React.ReactNode = null;
	if (ring && ring.o > 0.005) {
		const c = cat[ring.i];
		const near = es.map((e, n) => ({n, d: Math.hypot(e.x - c.x, e.y - c.y)})).sort((a, b) => a.d - b.d).slice(0, RING_LINES);
		lines = (
			<g opacity={ring.o}>
				{near.map(({n}) => <line key={n} x1={c.x} y1={c.y} x2={es[n].x} y2={es[n].y} stroke={INK} strokeWidth={ring.thick ?? 3} strokeLinecap="round" />)}
				<circle cx={c.x} cy={c.y} r={r + 12} fill="none" stroke={CU_T} strokeWidth={6} />
			</g>
		);
	}
	const x0 = g.x0 - g.sp * 0.6, y0 = g.y0 - g.sp * 0.6;
	return (
		<g opacity={o}>
			{wash > 0.005 && Math.abs(bend) < 0.01 ? <rect x={x0} y={y0} width={g.sp * (g.cols + 0.2)} height={g.sp * (g.rows + 0.2)} rx={g.sp * 0.4} fill={WASH} opacity={wash} /> : null}
			{lines}
			{cat.map((c, n) => {
				const rr = c.big ? r * (alloy?.scale ?? 1) : r;
				const fill = c.big ? alloy?.fill ?? AL_F : cation > 0.5 ? base?.fill ?? CU_F : NEU_F;
				const stroke = c.big ? alloy?.stroke ?? AL_S : base?.stroke ?? CU_S;
				const lab = c.big ? alloy?.label ?? 'Al' : q;
				return (
					<g key={n}>
						<circle cx={c.x} cy={c.y} r={rr} fill={fill} stroke={stroke} strokeWidth={Math.max(2.5, 4 * s)} />
						<g opacity={c.big ? 1 : cation}>
							<Sx x={c.x} y={c.y + rr * 0.36 * (lab.length > 1 ? 0.9 : 1.15)} text={lab} size={Math.max(26, rr * (lab.length > 1 ? 0.8 : 1.15))} color={c.big ? alloy?.stroke ?? AL_S : base?.text ?? CU_T} anchor="middle" weight={800} at={-1000} />
						</g>
					</g>
				);
			})}
			<g opacity={dots}>{es.map((e, n) => <circle key={n} cx={e.x} cy={e.y} r={Math.max(5, 8 * s)} fill={EL} stroke={EL_T} strokeWidth={2} />)}</g>
		</g>
	);
};

// ---------- the lens ----------
export type LensG = {cx: number; cy: number; r: number};
export const Lens: React.FC<{g: LensG; id: string; o?: number; src?: [number, number]; poles?: number; mark?: number; children?: React.ReactNode; grow?: number}> = ({g, id, o = 1, src, poles = 0, mark = 0, children, grow = 1}) => {
	if (o <= 0.005) return null;
	const r = g.r * grow;
	return (
		<g opacity={o}>
			{src ? <g stroke={INK} strokeWidth={3} strokeDasharray="10 8"><line x1={src[0]} y1={src[1]} x2={g.cx - r * 0.72} y2={g.cy + r * 0.69} /><line x1={src[0]} y1={src[1]} x2={g.cx - r * 0.72} y2={g.cy - r * 0.69} /></g> : null}
			<defs><clipPath id={id}><circle cx={g.cx} cy={g.cy} r={r} /></clipPath></defs>
			<circle cx={g.cx} cy={g.cy} r={r} fill={PAPER} />
			<g clipPath={`url(#${id})`}>
				{children}
				{poles > 0.005 ? (
					<g opacity={poles}>
						<rect x={g.cx - r} y={g.cy - r} width={r * 0.12} height={r * 2} fill={EL_T} />
						<rect x={g.cx + r * 0.88} y={g.cy - r} width={r * 0.12} height={r * 2} fill="#c4362f" />
					</g>
				) : null}
				{mark > 0.005 ? <line x1={g.cx} x2={g.cx} y1={g.cy - r} y2={g.cy + r} stroke={INK} strokeWidth={4} strokeDasharray="12 8" opacity={mark} /> : null}
			</g>
			<circle cx={g.cx} cy={g.cy} r={r} fill="none" stroke={INK} strokeWidth={5} />
			{poles > 0.005 ? (
				<g opacity={poles}>
					<Sx x={g.cx - r - 34} y={g.cy + 18} text="−" size={60} color={EL_T} anchor="middle" weight={800} at={-1000} />
					<Sx x={g.cx + r + 34} y={g.cy + 18} text="+" size={60} color="#c4362f" anchor="middle" weight={800} at={-1000} />
				</g>
			) : null}
		</g>
	);
};

// ---------- a switch ----------
export const Switch: React.FC<{x: number; y: number; on: number; o?: number}> = ({x, y, on, o = 1}) => {
	if (o <= 0.005) return null;
	const a = lerp(-0.6, 0, clamp01(on));
	return (
		<g opacity={o}>
			<line x1={x - 90} x2={x - 40} y1={y} y2={y} stroke={INK} strokeWidth={6} strokeLinecap="round" />
			<line x1={x + 40} x2={x + 90} y1={y} y2={y} stroke={INK} strokeWidth={6} strokeLinecap="round" />
			<circle cx={x - 40} cy={y} r={9} fill={INK} />
			<circle cx={x + 40} cy={y} r={9} fill="none" stroke={INK} strokeWidth={4} />
			<line x1={x - 40} y1={y} x2={x - 40 + 80 * Math.cos(a)} y2={y + 80 * Math.sin(a)} stroke={INK} strokeWidth={7} strokeLinecap="round" />
			<Sx x={x} y={y + 64} text={on > 0.5 ? 'switch: on' : 'switch: off'} size={36} color={INK} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};

// ---------- melting bars ----------
export const MeltBars: React.FC<{x: number; top: number; bottom: number; max: number; bars: {label: string; v: number; shown: number}[]; gap?: number; o?: number}> = ({x, top, bottom, max, bars, gap = 200, o = 1}) => {
	if (o <= 0.005) return null;
	const yv = (v: number) => bottom - (v / max) * (bottom - top);
	return (
		<g opacity={o}>
			{[0, 200, 400, 600].map(t => (
				<g key={t}>
					<line x1={x - 70} x2={x + gap + 50} y1={yv(t)} y2={yv(t)} stroke="#d8cfbf" strokeWidth={2} />
					<Sx x={x - 80} y={yv(t) + 10} text={`${t} °C`} size={28} color={INK} anchor="end" weight={800} at={-1000} />
				</g>
			))}
			{bars.map((b, i) => {
				const bx = x + i * gap;
				return (
					<g key={b.label}>
						<rect x={bx - 32} y={yv(b.shown)} width={64} height={bottom - yv(b.shown)} rx={10} fill={TERRA_S2} stroke={INK} strokeWidth={3} />
						<Sx x={bx} y={bottom + 44} text={b.label} size={40} color={INK} anchor="middle" weight={800} at={-1000} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- a spark (for "?" and current) ----------
export const Spark: React.FC<{x: number; y: number; r?: number; o?: number; text?: string}> = ({x, y, r = 46, o = 1, text}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<polygon points={Array.from({length: 12}, (_, i) => { const a = (i * Math.PI) / 6, rr = i % 2 ? r * 0.48 : r; return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`; }).join(' ')} fill="#ffd968" stroke="#9c5a00" strokeWidth={4} />
		{text ? <Sx x={x} y={y + r * 0.4} text={text} size={r * 1.1} color={INK} anchor="middle" weight={800} at={-1000} /> : null}
	</g>
));
/** A lamp glow ring that pulses. */
export const Glow2: React.FC<{x: number; y: number; r: number; at: number; o?: number}> = ({x, y, r, at, o = 1}) => {
	const f = useCurrentFrame();
	const v = prog(f, at, 10) * o;
	if (v <= 0.005) return null;
	const p = 0.5 + 0.5 * Math.sin((f - at) * 0.25);
	return <circle cx={x} cy={y} r={r * (1 + 0.12 * p)} fill="none" stroke="#e0a01a" strokeWidth={8} opacity={v * (0.55 + 0.45 * p)} />;
};
