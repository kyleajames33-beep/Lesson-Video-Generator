// Drawing parts for Y11 Chem M1 V22 (ionic lattices and their properties). Reuses the V21 parts (and through them the
// V14 to V01 chains: text, chips, framed answers, pen marks, plates, countdown) read-only. New here, all coded and all
// read from the data table in common.ts:
// - Ion: Na+ small with a red edge, Cl- larger with a blue edge (v21's layer); other ions take their own labels;
// - Cube: the 3 x 3 x 3 rock-salt lattice in a slow turn, with vibration, loosening (melting), a tried escape, the lit
//   centre with its six neighbours and the attraction web;
// - Thermo: the terracotta thermometer, 0 to 3000 °C, with marks; Section: the four-row cross-section with the layer
//   slider's staggered shift, the dent, like-pair glows and repulsion arrows;
// - the tester panel (state switch, temperature, "ions reaching the electrodes"), the zoom bubble with electrodes,
//   drifting ions and water molecules, the coded crucible, leads, the small circuit sketches of the hook, the impact
//   mark, the property row, multi-line framed answers, the memory card and crossed-tail dipole arrows.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
	AMB_DOT, AMB_DOT_T, E_BL, E_BL_T, GREEN_C, INK, NAVY_C, PAPER, RED_C, Rich, Sx, TEAL_C, TickMark, clamp01, lerp, prog, richW, smooth,
} from '../chem-y11-m1-v21/parts';
import type {Seg} from '../chem-y11-m1-v21/parts';
import {CENTRE, CENTRE_NB, CUBE_BONDS, CUBE_IDX, DRIFTERS, SEC, THERMO_MAX, colShift, driftAt, hash, isCation2, isCation3} from './common';

export * from '../chem-y11-m1-v21/parts';

// ---------- colour roles (design, fixed for the whole video) ----------
export const CAT_S = '#c4362f', CAT_F = '#fde3df', AN_S = '#1f4f9e', AN_F = '#dfe9f8';
export const TERRA_S = '#c4582f', TERRA_T = '#a8421c';
export const BOND = '#6b6358';
export const TEAL_T = '#0b625d';

// ---------- ions ----------
export const ionR = (cat: boolean, s = 1) => (cat ? 30 : 46) * s;
export const Ion: React.FC<{x: number; y: number; cat: boolean; s?: number; o?: number; q?: string; qColor?: string; ring?: number; ringColor?: string; fillO?: number}> = ({x, y, cat, s = 1, o = 1, q, qColor, ring = 0, ringColor = AMB_DOT, fillO = 1}) => {
	if (o <= 0.005) return null;
	const r = ionR(cat, s);
	const t = q ?? (cat ? '+' : '−');
	// the charge sign scales with its ion, with a 26 px floor so it stays readable on small or distant ions
	const fs = Math.max(26, (t.length > 1 ? (cat ? 1.0 : 0.8) : cat ? 1.3 : 0.95) * r);
	return (
		<g opacity={o}>
			{ring > 0.005 ? <circle cx={x} cy={y} r={r + 9 * s} fill="none" stroke={ringColor} strokeWidth={7 * s} opacity={ring} /> : null}
			<circle cx={x} cy={y} r={r} fill={cat ? CAT_F : AN_F} fillOpacity={fillO} stroke={cat ? CAT_S : AN_S} strokeWidth={Math.max(2.5, 5 * s)} />
			<Sx x={x} y={y + fs * 0.34} text={t} size={fs} color={qColor ?? (cat ? CAT_S : AN_S)} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};

// ---------- the 3 x 3 x 3 cube ----------
export type CubeG = {cx: number; cy: number; sp: number; s?: number};
export type CubeView = {th: number; ph: number; ext?: number};
const proj = (X: number, Y: number, Z: number, th: number, ph: number) => {
	const x1 = X * Math.cos(th) + Z * Math.sin(th);
	const z1 = -X * Math.sin(th) + Z * Math.cos(th);
	const y2 = Y * Math.cos(ph) - z1 * Math.sin(ph);
	const z2 = Y * Math.sin(ph) + z1 * Math.cos(ph);
	return {x: x1, y: y2, z: z2};
};
/** Screen positions of the cube's ions (index order of CUBE_IDX). */
export const cubePts = (g: CubeG, v: CubeView, f: number, vib = 0, loosen = 0, leave?: {idx: number; d: number}) => CUBE_IDX.map(([i, j, k], n) => {
	const ext = v.ext ?? 1;
	const Z = k === 0 ? -1 : lerp(-1, k - 1, ext);
	const p = proj(i - 1, j - 1, Z, v.th, v.ph);
	const sc = 1 / (1 + p.z * 0.1);
	let x = g.cx + p.x * g.sp * sc, y = g.cy + p.y * g.sp * sc;
	if (vib > 0) {
		x += vib * Math.sin(f * 0.55 + hash(n) * 6.28);
		y += vib * Math.cos(f * 0.47 + hash(n + 17) * 6.28);
	}
	if (loosen > 0) {
		x += loosen * g.sp * 0.9 * (hash(n + 33) - 0.5) + loosen * g.sp * 0.35 * Math.sin(f * 0.05 + hash(n + 5) * 6.28);
		y += loosen * g.sp * 0.7 * (hash(n + 51) - 0.5) + loosen * g.sp * 0.25 * Math.cos(f * 0.045 + hash(n + 9) * 6.28);
	}
	if (leave && leave.idx === n && leave.d > 0) {
		const dx = x - g.cx, dy = y - g.cy, L = Math.hypot(dx, dy) || 1;
		x += (dx / L) * leave.d;
		y += (dy / L) * leave.d;
	}
	return {x, y, z: p.z, sc, cat: isCation3(i, j, k), o: k === 0 ? 1 : clamp01(ext * 1.6)};
});
export const Cube: React.FC<{g: CubeG; v: CubeView; vib?: number; loosen?: number; web?: number; lit?: number; thick?: number; bondO?: number; leave?: {idx: number; d: number; amber: number}; qCat?: string; qAn?: string; qColor?: string; o?: number}> = ({g, v, vib = 0, loosen = 0, web = 0, lit = 0, thick = 3, bondO = 1, leave, qCat, qAn, qColor, o = 1}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const s = g.s ?? 1;
	const P = cubePts(g, v, f, vib, loosen, leave);
	const order = P.map((p, n) => n).sort((a, b) => P[b].z - P[a].z);
	const bondFade = bondO * (1 - clamp01(loosen * 1.6));
	return (
		<g opacity={o}>
			{bondFade > 0.005 ? CUBE_BONDS.map(([a, b], n) => {
				const isC = a === CENTRE || b === CENTRE;
				const isL = leave && (a === leave.idx || b === leave.idx);
				const amb = Math.max(web, isC ? lit : 0, isL ? leave.amber : 0);
				const op = bondFade * Math.min(P[a].o, P[b].o);
				return (
					<g key={n} opacity={op}>
						<line x1={P[a].x} y1={P[a].y} x2={P[b].x} y2={P[b].y} stroke={BOND} strokeWidth={thick} />
						{amb > 0.005 ? <line x1={P[a].x} y1={P[a].y} x2={P[b].x} y2={P[b].y} stroke={AMB_DOT} strokeWidth={thick + 4} opacity={amb} strokeLinecap="round" /> : null}
					</g>
				);
			}) : null}
			{order.map(n => {
				const p = P[n];
				const ring = n === CENTRE || CENTRE_NB.includes(n) ? lit : 0;
				return <Ion key={n} x={p.x} y={p.y} cat={p.cat} s={s * p.sc * 0.86} o={p.o} q={p.cat ? qCat : qAn} qColor={qColor} ring={ring} />;
			})}
		</g>
	);
};

// ---------- the thermometer ----------
export type ThermoG = {x: number; top: number; bottom: number};
export const ty = (g: ThermoG, v: number) => g.bottom - (v / THERMO_MAX) * (g.bottom - g.top);
export type TMark = {v: number; label: string; at: number; side?: 'l' | 'r'; color?: string; size?: number; dy?: number};
export const Thermo: React.FC<{g: ThermoG; level?: number; marks?: TMark[]; o?: number; ticks?: boolean}> = ({g, level = 0, marks = [], o = 1, ticks = true}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const w = 22;
	return (
		<g opacity={o}>
			<rect x={g.x - w} y={g.top - 20} width={w * 2} height={g.bottom - g.top + 30} rx={w} fill={PAPER} stroke={INK} strokeWidth={4} />
			<rect x={g.x - w + 8} y={ty(g, level)} width={w * 2 - 16} height={g.bottom - ty(g, level) + 10} fill={TERRA_S} />
			<circle cx={g.x} cy={g.bottom + 38} r={38} fill={TERRA_S} stroke={INK} strokeWidth={4} />
			{ticks ? [0, 500, 1000, 1500, 2000, 2500, 3000].map(t => (
				<g key={t}>
					<line x1={g.x - w - 16} x2={g.x - w} y1={ty(g, t)} y2={ty(g, t)} stroke={INK} strokeWidth={3} />
					{t % 1000 === 0 ? <Sx x={g.x - w - 24} y={ty(g, t) + 10} text={`${t} °C`} size={28} color={INK} anchor="end" weight={800} at={-1000} /> : null}
				</g>
			)) : null}
			{marks.map((m, i) => {
				const v = prog(f, m.at, 12);
				if (v <= 0.005) return null;
				const y = ty(g, m.v), side = m.side ?? 'r', c = m.color ?? TERRA_T;
				const x1 = side === 'r' ? g.x + w + 4 : g.x - w - 4, x2 = side === 'r' ? g.x + w + 46 : g.x - w - 46;
				return (
					<g key={i} opacity={v}>
						<line x1={x1} x2={x2} y1={y} y2={y} stroke={c} strokeWidth={5} strokeLinecap="round" />
						<circle cx={g.x} cy={y} r={9} fill={c} />
						<Sx x={side === 'r' ? x2 + 12 : x2 - 12} y={y + (m.dy ?? 0) + 12} text={m.label} size={m.size ?? 36} color={c} anchor={side === 'r' ? 'start' : 'end'} weight={800} at={-1000} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- the cross-section and layer slider ----------
export type SecG = {x0: number; y0: number; sp: number; s?: number};
export const secXY = (G: SecG, i: number, j: number, g: number, lift: number, dent?: {col: number; d: number}): [number, number] => {
	const sh = j < 2 ? colShift(g, i) : 0;
	let y = G.y0 + j * G.sp - (j < 2 ? lift : 0);
	if (dent && dent.d > 0) y += dent.d * Math.max(0, 1 - Math.abs(i - dent.col) * 0.55) * (j === 0 ? 1 : j === 1 ? 0.5 : 0);
	return [G.x0 + (i + sh) * G.sp, y];
};
export const Section: React.FC<{G: SecG; g?: number; lift?: number; dent?: {col: number; d: number}; pulse?: number; unlike?: number; like?: number; repel?: number; o?: number}> = ({G, g = 0, lift = 0, dent, pulse = 0, unlike = 0, like = 0, repel = 0, o = 1}) => {
	if (o <= 0.005) return null;
	const s = G.s ?? 1;
	const xy = (i: number, j: number) => secXY(G, i, j, g, lift, dent);
	const lines: React.ReactNode[] = [];
	const across = 1 - clamp01(g * 2.4);
	for (let j = 0; j < SEC.rows; j++) for (let i = 0; i < SEC.cols; i++) {
		const [x, y] = xy(i, j);
		if (i + 1 < SEC.cols) { const [x2, y2] = xy(i + 1, j); lines.push(<line key={`h${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={BOND} strokeWidth={3} />); }
		if (j + 1 < SEC.rows) {
			const [x2, y2] = xy(i, j + 1);
			const op = j === 1 ? across : 1;
			if (op > 0.005) lines.push(<line key={`v${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={BOND} strokeWidth={3} opacity={op} />);
		}
	}
	const glow: React.ReactNode[] = [];
	if (pulse > 0.005) for (let j = 0; j < SEC.rows; j++) for (let i = 0; i < SEC.cols; i++) {
		const [x, y] = xy(i, j);
		if (i + 1 < SEC.cols) { const [x2, y2] = xy(i + 1, j); glow.push(<line key={`ph${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={AMB_DOT} strokeWidth={8} opacity={pulse} strokeLinecap="round" />); }
		if (j + 1 < SEC.rows && j !== 1) { const [x2, y2] = xy(i, j + 1); glow.push(<line key={`pv${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={AMB_DOT} strokeWidth={8} opacity={pulse} strokeLinecap="round" />); }
	}
	// pairs across the plane: unlike (before) and like (after)
	const pairs: React.ReactNode[] = [];
	for (let i = 0; i < SEC.cols; i++) {
		const [xa, ya] = xy(i, 1);
		if (unlike * across > 0.005) {
			const [xb, yb] = xy(i, 2);
			pairs.push(<line key={`u${i}`} x1={xa} y1={ya + 30 * s} x2={xb} y2={yb - 46 * s} stroke={AMB_DOT} strokeWidth={10} strokeLinecap="round" opacity={unlike * across} />);
		}
		if (i + 1 < SEC.cols && colShift(g, i) >= 0.5 && (like > 0.005 || repel > 0.005)) {
			const cat = isCation2(i, 1);
			const c = cat ? CAT_S : AN_S;
			const [xb, yb] = xy(i + 1, 2);
			const ra = ionR(cat, s), mid = (ya + ra + yb - ra) / 2;
			pairs.push(<line key={`l${i}`} x1={xa} y1={ya + ra} x2={xb} y2={yb - ra} stroke={c} strokeWidth={9} strokeLinecap="round" opacity={like} />);
			if (repel > 0.005) {
				const L = 26 + 30 * repel;
				const ax = (xa + xb) / 2 + G.sp * 0.5;
				const head = (y0: number, dir: number) => `M${ax - 12},${y0 + dir * 14} L${ax},${y0} L${ax + 12},${y0 + dir * 14}`;
				pairs.push(
					<g key={`r${i}`} opacity={clamp01(repel * 2)} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round">
						<line x1={ax} y1={mid - 4} x2={ax} y2={mid - 4 - L} />
						<path d={head(mid - 4 - L, 1)} />
						<line x1={ax} y1={mid + 4} x2={ax} y2={mid + 4 + L} />
						<path d={head(mid + 4 + L, -1)} />
					</g>,
				);
			}
		}
	}
	const ions: React.ReactNode[] = [];
	for (let j = 0; j < SEC.rows; j++) for (let i = 0; i < SEC.cols; i++) {
		const [x, y] = xy(i, j);
		ions.push(<Ion key={`${i}-${j}`} x={x} y={y} cat={isCation2(i, j)} s={s} />);
	}
	return <g opacity={o}>{lines}{glow}{pairs}{ions}</g>;
};
/** The plane between rows 1 and 2 (y). */
export const planeY = (G: SecG, lift = 0) => G.y0 + 1.5 * G.sp - lift / 2;

// ---------- a horizontal slider ----------
export const Slider: React.FC<{x0: number; x1: number; y: number; u: number; color?: string; o?: number; left?: string; right?: string}> = ({x0, x1, y, u, color = TERRA_S, o = 1, left, right}) => {
	if (o <= 0.005) return null;
	const hx = lerp(x0, x1, clamp01(u));
	return (
		<g opacity={o}>
			<rect x={x0} y={y - 8} width={x1 - x0} height={16} rx={8} fill="#ede4d3" stroke={INK} strokeWidth={2} />
			<rect x={x0} y={y - 8} width={hx - x0} height={16} rx={8} fill={color} />
			<circle cx={hx} cy={y} r={22} fill={PAPER} stroke={INK} strokeWidth={5} />
			<circle cx={hx} cy={y} r={7} fill={INK} />
			{left ? <Sx x={x0} y={y + 52} text={left} size={30} color={INK} weight={800} at={-1000} /> : null}
			{right ? <Sx x={x1} y={y + 52} text={right} size={30} color={INK} anchor="end" weight={800} at={-1000} /> : null}
		</g>
	);
};
/** Framed live readout with a label above. x, y top-left of the box. */
export const Read: React.FC<{x: number; y: number; w: number; label?: string; label2?: string; text: string; color?: string; size?: number; o?: number; frame?: string; anchor?: 'start' | 'middle'}> = ({x, y, w, label, label2, text, color = INK, size = 52, o = 1, frame = INK, anchor = 'start'}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		{label ? <Sx x={x} y={y - (label2 ? 48 : 12)} text={label} size={30} color={INK} weight={800} at={-1000} /> : null}
		{label2 ? <Sx x={x} y={y - 12} text={label2} size={30} color={INK} weight={800} at={-1000} /> : null}
		<rect x={x} y={y} width={w} height={size * 1.5} rx={14} fill={PAPER} stroke={frame} strokeWidth={4} />
		<Sx x={anchor === 'middle' ? x + w / 2 : x + 20} y={y + size * 1.12} text={text} size={size} color={color} anchor={anchor} weight={800} at={-1000} />
	</g>
));

// ---------- the tester panel (right column) ----------
export const PANEL = {x: 1584, w: 240, swY: 300, tY: 566, cY: 764};
export type TState = 'solid' | 'molten' | 'aqueous';
export const TesterPanel: React.FC<{state: TState; flip?: number; temp: string; count: string; heat?: number; o?: number}> = ({state, flip = 1, temp, count, heat, o = 1}) => {
	if (o <= 0.005) return null;
	const P = PANEL;
	const states: TState[] = ['solid', 'molten', 'aqueous'];
	return (
		<g opacity={o}>
			<Sx x={P.x} y={P.swY - 14} text="state" size={30} color={INK} weight={800} at={-1000} />
			{states.map((s, i) => {
				const on = s === state ? flip : 0;
				const y = P.swY + i * 70;
				return (
					<g key={s}>
						<rect x={P.x} y={y} width={P.w} height={58} rx={29} fill={on > 0.5 ? NAVY_C : PAPER} stroke={NAVY_C} strokeWidth={4} />
						<Sx x={P.x + P.w / 2} y={y + 41} text={s} size={34} color={on > 0.5 ? '#ffffff' : NAVY_C} anchor="middle" weight={800} at={-1000} />
					</g>
				);
			})}
			<Read x={P.x} y={P.tY} w={P.w} label="temperature" text={temp} color={TERRA_T} frame={TERRA_S} size={44} anchor="middle" />
			{heat !== undefined ? <Slider x0={P.x + 14} x1={P.x + P.w - 14} y={P.tY + 94} u={heat} /> : null}
			<Read x={P.x} y={P.cY} w={P.w} label="ions reaching" label2="the electrodes" text={count} size={52} anchor="middle" />
		</g>
	);
};

// ---------- the zoom bubble ----------
export type BubG = {cx: number; cy: number; r: number};
export const Bubble: React.FC<{g: BubG; id: string; src?: [number, number]; o?: number; warm?: number; poles?: number; glowPoles?: number; children?: React.ReactNode}> = ({g, id, src, o = 1, warm = 0, poles = 1, glowPoles = 0, children}) => {
	if (o <= 0.005) return null;
	const {cx, cy, r} = g;
	const bw = 30;
	return (
		<g opacity={o}>
			{src ? (
				<g stroke={INK} strokeWidth={3} strokeDasharray="10 8">
					<line x1={src[0]} y1={src[1] - 30} x2={cx - r * 0.7} y2={cy - r * 0.72} />
					<line x1={src[0]} y1={src[1] + 30} x2={cx - r * 0.7} y2={cy + r * 0.72} />
					<circle cx={src[0]} cy={src[1]} r={34} fill="none" strokeDasharray="none" />
				</g>
			) : null}
			<defs><clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath></defs>
			<circle cx={cx} cy={cy} r={r} fill={PAPER} />
			<g clipPath={`url(#${id})`}>
				{warm > 0.005 ? <circle cx={cx} cy={cy} r={r} fill="#f8d9b8" opacity={warm} /> : null}
				{poles > 0.005 ? (
					<g opacity={poles}>
						<rect x={cx - r} y={cy - r} width={bw + r * 0.06} height={r * 2} fill="#4a4743" />
						<rect x={cx + r - bw - r * 0.06} y={cy - r} width={bw + r * 0.06} height={r * 2} fill="#4a4743" />
						{glowPoles > 0.005 ? <rect x={cx - r} y={cy - r} width={bw + r * 0.06 + 8} height={r * 2} fill={CAT_S} opacity={glowPoles * 0.75} /> : null}
						{glowPoles > 0.005 ? <rect x={cx + r - bw - r * 0.06 - 8} y={cy - r} width={bw + r * 0.06 + 8} height={r * 2} fill={AN_S} opacity={glowPoles * 0.75} /> : null}
					</g>
				) : null}
				{children}
			</g>
			<circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={5} />
			{poles > 0.005 ? (
				<g opacity={poles}>
					<Sx x={cx - r * 0.78} y={cy - r * 0.78} text="+" size={56} color={CAT_S} anchor="middle" weight={800} at={-1000} />
					<Sx x={cx + r * 0.78} y={cy - r * 0.74} text="−" size={56} color={AN_S} anchor="middle" weight={800} at={-1000} />
				</g>
			) : null}
		</g>
	);
};
/** A small fixed lattice inside the bubble (cols x rows), vibrating by vib px, loosening by `loosen`. */
export const BubLattice: React.FC<{g: BubG; cols: number; rows: number; sp: number; s: number; vib?: number; dx?: number; dy?: number; hide?: (i: number, j: number) => number; o?: number}> = ({g, cols, rows, sp, s, vib = 0, dx = 0, dy = 0, hide, o = 1}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const x0 = g.cx - ((cols - 1) * sp) / 2 + dx, y0 = g.cy - ((rows - 1) * sp) / 2 + dy;
	const els: React.ReactNode[] = [];
	const pos = (i: number, j: number): [number, number] => {
		const n = j * cols + i;
		return [x0 + i * sp + vib * Math.sin(f * 0.55 + hash(n) * 6.28), y0 + j * sp + vib * Math.cos(f * 0.47 + hash(n + 17) * 6.28)];
	};
	for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
		const [x, y] = pos(i, j);
		const ho = hide ? hide(i, j) : 1;
		if (i + 1 < cols && ho > 0.5 && (!hide || hide(i + 1, j) > 0.5)) { const [x2, y2] = pos(i + 1, j); els.push(<line key={`h${i}${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={BOND} strokeWidth={3} />); }
		if (j + 1 < rows && ho > 0.5 && (!hide || hide(i, j + 1) > 0.5)) { const [x2, y2] = pos(i, j + 1); els.push(<line key={`v${i}${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={BOND} strokeWidth={3} />); }
	}
	for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
		const [x, y] = pos(i, j);
		const ho = hide ? hide(i, j) : 1;
		els.push(<Ion key={`${i}-${j}`} x={x} y={y} cat={(i + j) % 2 === 0} s={s} o={ho} />);
	}
	return <g opacity={o}>{els}</g>;
};
/** The drifting ions (bubble units -> screen). t = frames since the drift began (negative: not yet drifting). */
export const bubXY = (g: BubG, x: number, y: number): [number, number] => [g.cx + x * g.r * 0.92, g.cy + y * g.r * 0.92];
export const Drift: React.FC<{g: BubG; t: number; s: number; jig?: number; o?: number; wrap?: number}> = ({g, t, s, jig = 6, o = 1, wrap = 0}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	return (
		<g opacity={o}>
			{DRIFTERS.map((d, n) => {
				const p = driftAt(d, t);
				const [x, y] = bubXY(g, p.x, p.y);
				const e = clamp01(p.edge / 0.12);
				return (
					<g key={n}>
						{wrap > 0.005 ? <WaterRing x={x + jig * Math.sin(f * 0.4 + d.ph)} y={y + jig * Math.cos(f * 0.36 + d.ph)} cat={d.cat} s={s} o={wrap * e} rot={f * 0.6 + n * 40} /> : null}
						<Ion x={x + jig * Math.sin(f * 0.4 + d.ph)} y={y + jig * Math.cos(f * 0.36 + d.ph)} cat={d.cat} s={s} o={e} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- water molecules (O end δ− blue, H ends δ+ red) ----------
/** A water molecule at (x, y); ang = direction (radians) its O end points. */
export const WaterMol: React.FC<{x: number; y: number; ang: number; s?: number; o?: number}> = ({x, y, ang, s = 1, o = 1}) => {
	if (o <= 0.005) return null;
	const ox = x + Math.cos(ang) * 8 * s, oy = y + Math.sin(ang) * 8 * s;
	const h = (da: number): [number, number] => [x - Math.cos(ang + da) * 14 * s, y - Math.sin(ang + da) * 14 * s];
	const [h1x, h1y] = h(0.9), [h2x, h2y] = h(-0.9);
	return (
		<g opacity={o}>
			<circle cx={h1x} cy={h1y} r={7 * s} fill="#ffffff" stroke={CAT_S} strokeWidth={2.5 * s} />
			<circle cx={h2x} cy={h2y} r={7 * s} fill="#ffffff" stroke={CAT_S} strokeWidth={2.5 * s} />
			<circle cx={ox} cy={oy} r={11 * s} fill={AN_F} stroke={AN_S} strokeWidth={3 * s} />
		</g>
	);
};
/** Water molecules wrapped round an ion: O ends point in to a cation, H ends point in to an anion. */
export const WaterRing: React.FC<{x: number; y: number; cat: boolean; s: number; o?: number; rot?: number; n?: number; gap?: number}> = ({x, y, cat, s, o = 1, rot = 0, n = 4, gap = 1}) => {
	if (o <= 0.005) return null;
	const R = (ionR(cat, s) + 18 * s * 1.1) * gap;
	return (
		<g opacity={o}>
			{Array.from({length: n}, (_, i) => {
				const a = (rot * Math.PI) / 180 + (i * 2 * Math.PI) / n;
				const mx = x + Math.cos(a) * R, my = y + Math.sin(a) * R;
				const inward = a + Math.PI;
				return <WaterMol key={i} x={mx} y={my} ang={cat ? inward : a} s={s * 1.1} />;
			})}
		</g>
	);
};

// ---------- apparatus pieces ----------
/** A lead: a dark cable with a clip dot at the end. */
export const Lead: React.FC<{d: string; end?: [number, number]; o?: number; color?: string}> = ({d, end, o = 1, color = '#2e2b28'}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<path d={d} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
		{end ? <circle cx={end[0]} cy={end[1]} r={9} fill="#b4413a" stroke={INK} strokeWidth={2} /> : null}
	</g>
));
/** A coded crucible of molten salt (no school vessel suggested): orange melt, two rods, heat waves under it. */
export const Crucible: React.FC<{cx: number; top: number; w: number; h: number; rods: [number, number]; rodTop: number; o?: number}> = ({cx, top, w, h, rods, rodTop, o = 1}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const bw = w * 0.66;
	const body = `M${cx - w / 2},${top} L${cx + w / 2},${top} L${cx + bw / 2},${top + h} L${cx - bw / 2},${top + h} Z`;
	const mt = top + h * 0.32;
	const melt = `M${cx - w / 2 + (w - bw) * 0.16},${mt} L${cx + w / 2 - (w - bw) * 0.16},${mt} L${cx + bw / 2 + 4},${top + h - 10} L${cx - bw / 2 - 4},${top + h - 10} Z`;
	return (
		<g opacity={o}>
			{[0, 1, 2].map(i => {
				const x = cx - 60 + i * 60, y0 = top + h + 24;
				const ph = f * 0.18 + i;
				return <path key={i} d={`M${x},${y0 + 60} C${x + 14 * Math.sin(ph)},${y0 + 40} ${x - 14 * Math.sin(ph)},${y0 + 20} ${x},${y0}`} fill="none" stroke={TERRA_S} strokeWidth={5} strokeLinecap="round" />;
			})}
			<path d={body} fill="#e9e4dc" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
			<path d={melt} fill="#f0a24a" stroke="#c4582f" strokeWidth={3} />
			<ellipse cx={cx} cy={mt} rx={(w - (w - bw) * 0.32) / 2} ry={10} fill="#f6bd6d" stroke="#c4582f" strokeWidth={3} />
			{rods.map((x, i) => <rect key={i} x={x - 9} y={rodTop} width={18} height={top + h - 30 - rodTop} rx={5} fill="#4a4743" stroke={INK} strokeWidth={2} />)}
		</g>
	);
};
/** The hook's small circuit sketch: battery, lamp, a vessel with two rods; the lamp dark or lit. */
export const MiniCircuit: React.FC<{x: number; y: number; kind: TState; lit: number; label: string; o?: number; labelColor?: string}> = ({x, y, kind, lit, label, o = 1, labelColor = INK}) => {
	if (o <= 0.005) return null;
	const W = 300;
	const lampC: [number, number] = [x + W - 70, y + 40];
	const by = y + 40;
	const vx0 = x + 90, vx1 = x + 210, vy0 = y + 120, vy1 = y + 230;
	const r1 = x + 125, r2 = x + 175;
	const fill = kind === 'solid' ? '#ffffff' : kind === 'molten' ? '#f0a24a' : '#cfe3f5';
	const lvl = kind === 'aqueous' ? vy0 + 30 : kind === 'molten' ? vy0 + 40 : vy0 + 64;
	return (
		<g opacity={o}>
			{/* wires */}
			<path d={`M${x + 60},${by} L${lampC[0] - 26},${by}`} stroke={INK} strokeWidth={4} fill="none" />
			<path d={`M${x + 20},${by} L${x},${by} L${x} ${vy0 - 30} L${r1},${vy0 - 30} L${r1},${vy0 - 6}`} stroke={INK} strokeWidth={4} fill="none" />
			<path d={`M${lampC[0] + 26},${by} L${x + W},${by} L${x + W},${vy0 - 30} L${r2},${vy0 - 30} L${r2},${vy0 - 6}`} stroke={INK} strokeWidth={4} fill="none" />
			{/* battery symbol */}
			<line x1={x + 22} x2={x + 22} y1={by - 26} y2={by + 26} stroke={INK} strokeWidth={5} />
			<line x1={x + 40} x2={x + 40} y1={by - 14} y2={by + 14} stroke={INK} strokeWidth={9} />
			<line x1={x + 58} x2={x + 58} y1={by - 26} y2={by + 26} stroke={INK} strokeWidth={5} />
			{/* lamp */}
			{lit > 0.005 ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => {
				const a = (i * Math.PI) / 4;
				return <line key={i} x1={lampC[0] + Math.cos(a) * 34} y1={lampC[1] + Math.sin(a) * 34} x2={lampC[0] + Math.cos(a) * 50} y2={lampC[1] + Math.sin(a) * 50} stroke="#e0a01a" strokeWidth={5} strokeLinecap="round" opacity={lit} />;
			}) : null}
			<circle cx={lampC[0]} cy={lampC[1]} r={26} fill={lit > 0.5 ? '#ffd968' : PAPER} stroke={INK} strokeWidth={4} />
			<line x1={lampC[0] - 18} y1={lampC[1] - 18} x2={lampC[0] + 18} y2={lampC[1] + 18} stroke={INK} strokeWidth={4} />
			<line x1={lampC[0] + 18} y1={lampC[1] - 18} x2={lampC[0] - 18} y2={lampC[1] + 18} stroke={INK} strokeWidth={4} />
			{/* vessel */}
			<path d={`M${vx0},${lvl} L${vx1},${lvl} L${vx1 - 6},${vy1} L${vx0 + 6},${vy1} Z`} fill={fill} stroke="none" />
			{kind === 'solid' ? Array.from({length: 9}, (_, i) => <rect key={i} x={vx0 + 10 + (i % 5) * 20} y={vy1 - 30 - Math.floor(i / 5) * 18} width={13} height={13} fill="#f1ede6" stroke={INK} strokeWidth={2} transform={`rotate(${i * 23},${vx0 + 16 + (i % 5) * 20},${vy1 - 24})`} />) : null}
			<path d={`M${vx0},${vy0} L${vx0 + 6},${vy1} L${vx1 - 6},${vy1} L${vx1},${vy0}`} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
			<rect x={r1 - 6} y={vy0 - 6} width={12} height={vy1 - vy0 - 12} fill="#4a4743" />
			<rect x={r2 - 6} y={vy0 - 6} width={12} height={vy1 - vy0 - 12} fill="#4a4743" />
			<Sx x={x + W / 2} y={y + 290} text={label} size={36} color={labelColor} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};
/** A coded impact mark (no hammer, no hand): a jagged burst with short crack lines. */
export const Impact: React.FC<{x: number; y: number; at: number; out?: number; r?: number}> = ({x, y, at, out, r = 70}) => {
	const f = useCurrentFrame();
	const v = prog(f, at, 6) * (out === undefined ? 1 : 1 - prog(f, out, 12));
	if (v <= 0.005) return null;
	const grow = 0.6 + 0.4 * smooth(prog(f, at, 10));
	const pts = Array.from({length: 16}, (_, i) => {
		const a = (i * Math.PI) / 8, rr = (i % 2 === 0 ? r : r * 0.45) * grow;
		return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`;
	}).join(' ');
	return (
		<g opacity={v}>
			<polygon points={pts} fill="#ffd968" stroke={RED_C} strokeWidth={5} strokeLinejoin="round" />
			{[0.6, 2.3, 3.9].map((a, i) => <line key={i} x1={x + Math.cos(a) * r * 1.1} y1={y + Math.sin(a) * r * 1.1} x2={x + Math.cos(a) * r * 1.6} y2={y + Math.sin(a) * r * 1.6} stroke={RED_C} strokeWidth={5} strokeLinecap="round" />)}
		</g>
	);
};

// ---------- property row (teal chips under the heading) ----------
export type Prop = {t: string; at: number};
export const PROP_Y = 192;
export const PropRow: React.FC<{items: Prop[]; x?: number; y?: number; size?: number; pulse?: number}> = ({items, x = 96, y = PROP_Y, size = 34, pulse = 0}) => {
	const f = useCurrentFrame();
	let cx = x;
	return (
		<g>
			{items.map((it, i) => {
				const W = richW([{t: it.t}], size, false, 700) + size * 1.1;
				const x0 = cx;
				cx += W + 18;
				const v = prog(f, it.at, 12);
				if (v <= 0.005) return null;
				const H = size * 1.55;
				return (
					<g key={i} opacity={v}>
						<rect x={x0} y={y} width={W} height={H} rx={H / 2} fill={pulse > 0.005 ? '#d6eeee' : PAPER} stroke={TEAL_C} strokeWidth={4 + 3 * pulse} />
						<Sx x={x0 + W / 2} y={y + H / 2 + size * 0.36} text={it.t} size={size} color={TEAL_T} anchor="middle" weight={700} at={-1000} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- multi-line framed answer (dark-ink box, green tick) ----------
export const FramedLines: React.FC<{x: number; y: number; lines: Seg[][]; at: number; size?: number; lh?: number; stroke?: string; hand?: boolean; w?: number}> = ({x, y, lines, at, size = 44, lh, stroke = INK, hand = false, w}) => {
	const f = useCurrentFrame();
	const v = prog(f, at, 12);
	if (v <= 0.005) return null;
	const L = lh ?? size * 1.3;
	const W = w ?? Math.max(...lines.map(l => richW(l, size, hand, hand ? 700 : 800))) + size * 0.9;
	const H = L * (lines.length - 1) + size * 1.45;
	const s = 0.92 + 0.08 * smooth(prog(f, at, 14));
	const cx = x + W / 2, cy = y - size + H / 2;
	return (
		<g opacity={v} transform={`translate(${cx},${cy}) scale(${s}) translate(${-cx},${-cy})`}>
			<rect x={x} y={y - size * 1.05} width={W} height={H} rx={12} fill={PAPER} stroke={stroke} strokeWidth={5} />
			{lines.map((l, i) => <Rich key={i} x={x + size * 0.45} y={y + i * L} segs={l} size={size} weight={hand ? 700 : 800} hand={hand} />)}
			<TickMark x={x + W + size * 0.55} y={cy} at={at + 10} s={size / 44} />
		</g>
	);
};

// ---------- the memory card ----------
export const MemoryCard: React.FC<{x: number; y: number; w: number; at: number; o?: number}> = ({x, y, w, at, o = 1}) => {
	const f = useCurrentFrame();
	const v = prog(f, at, 14) * o;
	if (v <= 0.005) return null;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={150} rx={22} fill={PAPER} stroke={NAVY_C} strokeWidth={5} />
			<Sx x={x + 28} y={y + 44} text="memory aid" size={30} color={INK} hand at={-1000} />
			<Sx x={x + 28} y={y + 112} text="No moving charges, no current." size={52} color={NAVY_C} hand weight={700} at={-1000} />
			<TickMark x={x + w - 44} y={y + 96} at={at + 12} s={1.1} />
		</g>
	);
};

// ---------- crossed-tail dipole arrow (from the δ+ end toward the δ− end) ----------
export const DipoleArrow: React.FC<{a: [number, number]; b: [number, number]; o?: number; color?: string; w?: number}> = ({a, b, o = 1, color = INK, w = 5}) => {
	if (o <= 0.005) return null;
	const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
	const nx = -Math.sin(ang), ny = Math.cos(ang);
	const t: [number, number] = [a[0] + Math.cos(ang) * 16, a[1] + Math.sin(ang) * 16];
	const hd = 18;
	return (
		<g opacity={o} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none">
			<line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
			<line x1={t[0] - nx * 12} y1={t[1] - ny * 12} x2={t[0] + nx * 12} y2={t[1] + ny * 12} />
			<path d={`M${b[0] - hd * Math.cos(ang - 0.45)},${b[1] - hd * Math.sin(ang - 0.45)} L${b[0]},${b[1]} L${b[0] - hd * Math.cos(ang + 0.45)},${b[1] - hd * Math.sin(ang + 0.45)}`} />
		</g>
	);
};
/** A ball atom with its symbol (HSC colours: O red, C dark, H white). */
export const BallAtom: React.FC<{x: number; y: number; r: number; sym: string; o?: number; glow?: number}> = ({x, y, r, sym, o = 1, glow = 0}) => {
	const fill = sym === 'O' ? '#d6402e' : sym === 'C' ? '#3b3a38' : '#ffffff';
	const tc = sym === 'H' ? INK : '#ffffff';
	return (
		<g opacity={o}>
			{glow > 0.005 ? <circle cx={x} cy={y} r={r + 10} fill="none" stroke={AMB_DOT} strokeWidth={7} opacity={glow} /> : null}
			<circle cx={x} cy={y} r={r} fill={fill} stroke={sym === 'H' ? '#7d766b' : INK} strokeWidth={4} />
			<Sx x={x} y={y + r * 0.36} text={sym} size={r} color={tc} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};
export {AMB_DOT_T, E_BL, E_BL_T, GREEN_C};
