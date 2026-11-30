// Drawing parts for Y11 Chem M2 V05 (empirical formulae). Reuses the M2 V04 parts (and through them the V03, V02,
// M1 V06, M1 V01 and M2 V06 chains: text, chips, framed answers, readouts, pen marks, plates, the task strip, givens,
// the question tag, the pause ring) read-only.
// New here, all coded (abstract diagrams): element tiles in element colours, the copper sulfate tile and the water
// icon, the two-segment mass bar, the four-step method strip (large and thin), the share bars (by mass, by atoms),
// the water slider and the balance display.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BALANCE, BAL_DISP} from './common';
import {AMB_S, AMB_T, FONT_DISPLAY, INK, NAVY_T, PAPER, Plate, Rich, Sx, TEAL_S, TEAL_T, clamp01, plateMap, prog, richW, smooth} from '../chem-y11-m2-v04/parts';
import type {Seg} from '../chem-y11-m2-v04/parts';

export * from '../chem-y11-m2-v04/parts';

// ---------- colour roles (design Decisions, fixed for the whole video) ----------
/** element tile fills (design colour key) and their letter colours */
export const ELC: Record<string, {f: string; t: string}> = {
	C: {f: '#4a4744', t: '#ffffff'},
	H: {f: '#ffffff', t: INK},
	O: {f: '#d8483b', t: '#ffffff'},
	P: {f: '#e0862a', t: '#ffffff'},
	Fe: {f: '#9a4f2c', t: '#ffffff'},
	Cu: {f: '#b0643a', t: '#ffffff'},
	S: {f: '#e8c547', t: INK},
	Mg: {f: '#b9dca8', t: INK},
	Na: {f: '#8a5bb5', t: '#ffffff'},
	Cl: {f: '#4f9a5a', t: '#ffffff'},
};
export const CU_F = '#b0643a', CU_T = '#8a4a26';
export const WAT_F = '#cfe6f5', WAT_S = '#3f86bf', WAT_T = '#245f8f';
export const GREY_F = '#dedad2';
export const GOLD = '#8a6a0e', GOLD_F = '#f4e6b8';
export const RED = '#c4362f', GREEN = '#2f8a5b';

// ---------- tiles ----------
/** An element tile (rounded square, letter in the middle). x, y top-left; s the side. */
export const ETile: React.FC<{el: string; x: number; y: number; s: number; o?: number; half?: boolean}> = ({el, x, y, s, o = 1, half = false}) => {
	if (o <= 0.005) return null;
	const c = ELC[el];
	const w = half ? s / 2 : s;
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={w} height={s} rx={s * 0.16} fill={c.f} stroke={el === 'H' ? '#7d766b' : 'rgba(35,28,20,0.65)'} strokeWidth={Math.max(2, s * 0.05)} />
			{half ? null : <text x={x + s / 2} y={y + s * 0.66} textAnchor="middle" fill={c.t} style={{fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: s * 0.5}}>{el}</text>}
		</g>
	);
};
/** The copper sulfate formula unit as one large copper-brown tile, centre (cx, cy). */
export const CuTile: React.FC<{cx: number; cy: number; s: number; o?: number; label?: boolean}> = ({cx, cy, s, o = 1, label = true}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<rect x={cx - s / 2} y={cy - s / 2} width={s} height={s} rx={s * 0.14} fill={CU_F} stroke="rgba(35,28,20,0.7)" strokeWidth={Math.max(2.5, s * 0.03)} />
		{label ? <Rich x={cx} y={cy + s * 0.12} segs={[{t: 'CuSO_4', c: '#ffffff'}]} size={Math.max(26, s * 0.27)} anchor="middle" weight={800} /> : null}
	</g>
));
/** The magnesium sulfate formula unit (pale green tile). */
export const MgTile: React.FC<{cx: number; cy: number; s: number; o?: number}> = ({cx, cy, s, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<rect x={cx - s / 2} y={cy - s / 2} width={s} height={s} rx={s * 0.14} fill={ELC.Mg.f} stroke="rgba(35,28,20,0.7)" strokeWidth={Math.max(2.5, s * 0.03)} />
		<Rich x={cx} y={cy + s * 0.12} segs={[{t: 'MgSO_4', c: INK}]} size={Math.max(26, s * 0.25)} anchor="middle" weight={800} />
	</g>
));
/** A water molecule icon: pale-blue disc with a small bent O-H-H model. */
export const WaterIcon: React.FC<{cx: number; cy: number; r: number; o?: number}> = ({cx, cy, r, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<circle cx={cx} cy={cy} r={r} fill={WAT_F} stroke={WAT_S} strokeWidth={Math.max(2, r * 0.08)} />
		<circle cx={cx - r * 0.42} cy={cy + r * 0.3} r={r * 0.26} fill="#ffffff" stroke="#7d766b" strokeWidth={Math.max(1.4, r * 0.05)} />
		<circle cx={cx + r * 0.42} cy={cy + r * 0.3} r={r * 0.26} fill="#ffffff" stroke="#7d766b" strokeWidth={Math.max(1.4, r * 0.05)} />
		<circle cx={cx} cy={cy - r * 0.08} r={r * 0.42} fill={ELC.O.f} stroke="rgba(35,28,20,0.6)" strokeWidth={Math.max(1.4, r * 0.05)} />
	</g>
));
/** A copper sulfate tile with n waters round it (the hydrate's formula unit). w: how many waters show (fractional fades). */
export const HydrateUnit: React.FC<{cx: number; cy: number; s: number; n: number; w: number; R?: number; o?: number; label?: boolean; mg?: boolean}> = ({cx, cy, s, n, w, R, o = 1, label = true, mg = false}) => {
	if (o <= 0.005) return null;
	const rr = R ?? s * 0.95;
	return (
		<g opacity={o}>
			{mg ? <MgTile cx={cx} cy={cy} s={s} /> : <CuTile cx={cx} cy={cy} s={s} label={label} />}
			{Array.from({length: n}, (_, i) => {
				const a = clamp01(w - i);
				if (a <= 0.01) return null;
				const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
				const k = 1.4 - 0.4 * smooth(a);
				return <WaterIcon key={i} cx={cx + Math.cos(ang) * rr * k} cy={cy + Math.sin(ang) * rr * k} r={s * 0.24} o={a} />;
			})}
		</g>
	);
};

// ---------- mass bar (ws-v05's two segments) ----------
export type BarG = {x: number; y: number; h: number; k: number};
/** Two-segment mass bar: CuSO4 (grey) then H2O (pale blue), k px per gram. Labels under each segment. */
export const MassBar: React.FC<{g: BarG; labels?: boolean; o?: number; valSize?: number}> = ({g, labels = true, o = 1, valSize = 56}) => {
	if (o <= 0.005) return null;
	const wC = 1.6 * g.k, wW = 0.9 * g.k;
	return (
		<g opacity={o}>
			<rect x={g.x} y={g.y} width={wC} height={g.h} rx={10} fill={GREY_F} stroke={INK} strokeWidth={4} />
			<rect x={g.x + wC} y={g.y} width={wW} height={g.h} rx={10} fill={WAT_F} stroke={WAT_S} strokeWidth={4} />
			<Sx x={g.x + wC / 2} y={g.y + g.h / 2 + valSize * 0.36} text="1.60 g" size={valSize} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={g.x + wC + wW / 2} y={g.y + g.h / 2 + valSize * 0.36} text="0.90 g" size={valSize} color={WAT_T} anchor="middle" weight={800} at={-1000} />
			{labels ? (
				<>
					<Rich x={g.x + 10} y={g.y + g.h + 48} segs={[{t: 'CuSO_4 (white powder)'}]} size={36} weight={700} />
					<Rich x={g.x + wC + 10} y={g.y + g.h + 48} segs={[{t: 'H_2O (lost)', c: WAT_T}]} size={36} weight={700} />
				</>
			) : null}
		</g>
	);
};
export const segX = (g: BarG) => ({cu: [g.x, g.x + 1.6 * g.k] as [number, number], w: [g.x + 1.6 * g.k, g.x + 2.5 * g.k] as [number, number]});
export const lerpG = (a: BarG, b: BarG, t: number): BarG => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, h: a.h + (b.h - a.h) * t, k: a.k + (b.k - a.k) * t});

// ---------- the method strip ----------
export const STEPS: Seg[][] = [
	[{t: '1. assume 100 g: % → g'}],
	[{t: '2. g → mol (n = m ÷ MM)'}],
	[{t: '3. ÷ smallest'}],
	[{t: '4. × 2, 3 or 4 until whole'}],
];
/** The thin method strip across the top (y is the chip top). lit: index of the current step (others solid, unlit). */
export const ThinStrip: React.FC<{lit?: number[]; cur?: number; y?: number; o?: number}> = ({lit = [], cur = -1, y = 112, o = 1}) => {
	if (o <= 0.005) return null;
	const W = 420, G = 16, H = 52;
	return (
		<g opacity={o}>
			{STEPS.map((s, i) => {
				const x = 96 + i * (W + G);
				const on = lit.includes(i), now = i === cur;
				return (
					<g key={i}>
						<rect x={x} y={y} width={W} height={H} rx={H / 2} fill={now ? '#d6eeee' : on ? '#eef7f6' : PAPER} stroke={now ? TEAL_S : on ? TEAL_T : 'rgba(60,45,20,0.45)'} strokeWidth={now ? 5 : 3} />
						<Rich x={x + W / 2} y={y + H / 2 + 10} segs={s.map(q => ({...q, c: now || on ? TEAL_T : INK}))} size={28} anchor="middle" weight={800} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- share bars ----------
export type Share = {lab: string; v: number; fill: string; tc?: string; hi?: boolean};
/** A horizontal share bar of width w split by v (fractions sum to 1); grow 0..1 draws it left to right. */
export const ShareBar: React.FC<{x: number; y: number; w: number; h: number; parts: Share[]; grow?: number; title: string; titleColor?: string; size?: number}> = ({x, y, w, h, parts, grow = 1, title, titleColor = INK, size = 34}) => {
	let acc = 0;
	const total = parts.reduce((a, p) => a + p.v, 0);
	return (
		<g>
			<Sx x={x} y={y - 16} text={title} size={size} color={titleColor} weight={800} at={-1000} />
			<rect x={x} y={y} width={w} height={h} rx={8} fill={PAPER} stroke="rgba(60,45,20,0.35)" strokeWidth={2} />
			{parts.map((p, i) => {
				const x0 = x + (acc / total) * w;
				acc += p.v;
				const pw = (p.v / total) * w;
				const vis = clamp01((grow * w - (x0 - x)) / Math.max(1, pw));
				if (vis <= 0) return null;
				return (
					<g key={i}>
						<rect x={x0} y={y} width={pw * vis} height={h} fill={p.fill} stroke={p.hi ? AMB_S : 'rgba(35,28,20,0.6)'} strokeWidth={p.hi ? 5 : 2.5} />
						{pw > 44 && vis > 0.9 ? <Sx x={x0 + pw / 2} y={y + h / 2 + 12} text={p.lab} size={32} color={p.tc ?? INK} anchor="middle" weight={800} at={-1000} /> : null}
					</g>
				);
			})}
		</g>
	);
};

// ---------- balance with a coded display ----------
const LCD = '#ffc35a';
export const BalanceRead: React.FC<{x: number; y: number; h: number; reading: string; size?: number; o?: number}> = ({x, y, h, reading, size = 48, o = 1}) => {
	if (o <= 0.005) return null;
	const m = plateMap(BALANCE, x, y, h);
	const [d0, d1, d2, d3] = BAL_DISP;
	return (
		<g opacity={o}>
			<Plate p={BALANCE} x={x} y={y} h={h} />
			{reading ? <Sx x={(m.X(d0) + m.X(d2)) / 2} y={(m.Y(d1) + m.Y(d3)) / 2 + size * 0.36} text={reading} size={size} color={LCD} anchor="middle" weight={800} at={-1000} /> : null}
		</g>
	);
};

// ---------- water slider (scene 3) ----------
export const WaterSlider: React.FC<{x0: number; x1: number; y: number; g: number; max?: number; ticks?: number[]; dp?: number}> = ({x0, x1, y, g, max = 0.9, ticks = [0, 0.18, 0.36, 0.54, 0.72, 0.9], dp = 2}) => {
	const hx = x0 + (g / max) * (x1 - x0);
	return (
		<g>
			<rect x={x0 - 12} y={y - 9} width={hx - x0 + 12} height={18} rx={9} fill={AMB_S} />
			<rect x={hx} y={y - 9} width={x1 - hx + 12} height={18} rx={9} fill={GREY_F} stroke="rgba(60,45,20,0.35)" strokeWidth={2} />
			{ticks.map(t => (
				<g key={t}>
					<line x1={x0 + (t / max) * (x1 - x0)} x2={x0 + (t / max) * (x1 - x0)} y1={y + 16} y2={y + 28} stroke={INK} strokeWidth={3} />
					<Sx x={x0 + (t / max) * (x1 - x0)} y={y + 60} text={t.toFixed(dp)} size={28} color={INK} anchor="middle" weight={700} at={-1000} />
				</g>
			))}
			<circle cx={hx} cy={y} r={24} fill={PAPER} stroke={AMB_T} strokeWidth={5} />
			<circle cx={hx} cy={y} r={8} fill={AMB_T} />
		</g>
	);
};

/** A labelled box (molecule card, rule card). */
export const BoxCard: React.FC<{x: number; y: number; w: number; h: number; stroke?: string; fill?: string; o?: number; children?: React.ReactNode}> = ({x, y, w, h, stroke = 'rgba(60,45,20,0.3)', fill = PAPER, o = 1, children}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<rect x={x} y={y} width={w} height={h} rx={18} fill={fill} stroke={stroke} strokeWidth={3} />
		{children}
	</g>
));
/** Width of a rich line. */
export const segW = (segs: Seg[], size: number) => richW(segs, size);
export const useF = () => useCurrentFrame();
export const p01 = (f: number, a: number, d = 12) => prog(f, a, d);
void NAVY_T;
