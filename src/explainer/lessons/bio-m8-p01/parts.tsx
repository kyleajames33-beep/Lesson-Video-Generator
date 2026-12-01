// P8-01 Biology coded parts (lesson-local). Real objects stay painted plates at uniform scale; code adds only what the
// plates leave out: probe readouts, a clock, heat arrows leaving the flask sides, water tints, the lid and probe dropping
// into place, the still-air magnifier, the method step rail (top right, clear of the bottom of the frame), cards, brackets
// and the bench strip. Nothing here draws people, hands or faces.
import React from 'react';
import {staticFile, useCurrentFrame} from 'remotion';
import {AMBER, AMBER_INK, BLUE, CARD, DrawPath, EDGE, GREYT, INK, INK_SOFT, PlateB, Sx, mw, prog, smooth, vis, wrapM} from '../bio-m8-g01/board';
import type {PB} from '../bio-m8-g01/board';
import {WARM} from '../m8-shared/parts';
import {FL, PL, WATCH_HUB} from './assets';
import {STEPS} from './common';

export * from '../bio-m8-g01/board';
export {WARM};
export type P2 = [number, number];
export const WATER = '#3c85b6';
export const TERRA = '#b5502b';
export const GREENC = '#2f8a5b';
export const BENCH = '#e9e1d1';
export const ON = -1000;

// ---------- plates placed by a natural anchor ----------
/** Screen point of a natural point for a plate whose natural anchor (u0, v0) sits at screen (x, y) at scale k. */
export const natPt = (x: number, y: number, k: number, u0: number, v0: number) => (u: number, v: number): P2 => [x + (u - u0) * k, y + (v - v0) * k];
/** The whole canvas of a plate at uniform scale k, natural (u0, v0) at screen (x, y), optionally clipped by natural rects. */
export const PlateAt: React.FC<{p: PB; x: number; y: number; k: number; u0: number; v0: number; o?: number; clip?: [number, number, number, number][]; id?: string}> = ({p, x, y, k, u0, v0, o = 1, clip, id}) => {
	if (o <= 0.01) return null;
	return (
		<g opacity={o} transform={`translate(${x - u0 * k},${y - v0 * k}) scale(${k})`}>
			{clip && id ? <defs><clipPath id={id} clipPathUnits="userSpaceOnUse">{clip.map((r, i) => <rect key={i} x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} />)}</clipPath></defs> : null}
			<image href={staticFile(p.src)} x={0} y={0} width={p.nat[0]} height={p.nat[1]} clipPath={clip && id ? `url(#${id})` : undefined} />
		</g>
	);
};

// ---------- the model flasks ----------
type R4 = [number, number, number, number];
/** The card lid (with its probe hole left open) cut from the bare plate. */
const LID: R4[] = [[690, 505, 966, 600], [1034, 505, 1300, 600]];
/** Screen mapping of the flask canvas: base centre (natural 1000, 1715) at (x, base), scale k. */
export const flaskPt = (x: number, base: number, k: number) => natPt(x, base, k, FL.base[0], FL.base[1]);
export type FlaskProps = {x: number; base: number; k: number; id: string; wrap?: number; open?: boolean; lid?: number; probe?: number; o?: number; tint?: number; tintO?: number};
/** The model flask. Normally the whole bare or wrapped plate (`wrap` between 0 and 1 wipes the wrapped plate on from the
 *  top). With `open`, the set-up sequence: an empty open conical flask plate (matched to the model's body height) takes
 *  the pour (`tint`), the wool wipes on with `wrap`, the card lid (probe hole open) drops on with `lid`, and the complete
 *  model plate (lid, probe and cable) settles in with `probe`. */
export const Flask: React.FC<FlaskProps> = ({x, base, k, id, wrap = 0, open = false, lid = 1, probe = 1, o = 1, tint, tintO = 0.5}) => {
	if (o <= 0.01) return null;
	const P = flaskPt(x, base, k);
	const wipeV = 860 + 900 * smooth(wrap);
	const common = {x, y: base, k, u0: FL.base[0], v0: FL.base[1]};
	let tintEl: React.ReactNode = null;
	if (tint !== undefined && tint > 0.005) {
		const top = 1690 - (1690 - FL.water) * Math.min(1, tint);
		const vs: number[] = [];
		for (let v = top; v < 1690; v += 30) vs.push(v);
		vs.push(1690);
		const L = vs.map(v => P(1000 - FL.innerHalf(v) * 0.92, v)), Rr = vs.map(v => P(1000 + FL.innerHalf(v) * 0.92, v)).reverse();
		tintEl = <path d={'M' + [...L, ...Rr].map(p => p.join(',')).join(' L') + ' Z'} fill="#9fcbe6" opacity={tintO} />;
	}
	const whole = (
		<g>
			{wrap < 0.999 ? <PlateAt p={PL.bare} {...common} /> : null}
			{wrap > 0.005 ? <PlateAt p={PL.wrap} {...common} clip={[[0, 0, 2000, wipeV]]} id={id + '-w' + Math.round(wipeV)} /> : null}
		</g>
	);
	if (!open) return <g opacity={o}>{whole}{tintEl}</g>;
	const pv = smooth(probe);
	const km = ((FL.base[1] - FL.neck.top) * k) / (PL.conical.box[3] - PL.conical.box[1]);
	return (
		<g opacity={o}>
			{pv < 0.999 ? <g opacity={1 - pv}>
				<PlateAt p={PL.conical} x={x} y={base} k={km} u0={(PL.conical.box[0] + PL.conical.box[2]) / 2} v0={PL.conical.box[3]} />
				{tintEl}
				{wrap > 0.005 ? <PlateAt p={PL.wrap} {...common} clip={[[0, 900, 2000, Math.max(900, wipeV)]]} id={id + '-ww' + Math.round(wipeV)} /> : null}
				{lid > 0.01 ? <g transform={`translate(0,${-(1 - smooth(lid)) * 60})`}><PlateAt p={PL.bare} {...common} clip={LID} id={id + '-l'} o={Math.min(1, lid * 1.5)} /></g> : null}
			</g> : null}
			{pv > 0.001 ? <g opacity={pv}>{whole}</g> : null}
		</g>
	);
};
/** Screen y of the top of the flask plate (cable top). */
export const flaskTop = (base: number, k: number) => base - (FL.base[1] - FL.cableTop) * k;

/** An amber digital readout, linked by a short lead to the probe cable's connector. (x, y) is the readout's centre. */
export const Readout: React.FC<{x: number; y: number; text: string; at?: number; out?: number; size?: number; lead?: P2; glow?: number; o?: number; dim?: number}> = ({x, y, text, at = ON, out, size = 48, lead, glow = 0, o = 1, dim = 0}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 10) * o;
	if (v <= 0.01) return null;
	const w = mw('88.8 °C', size, false, 800) + 40, h = size * 1.45;
	return (
		<g opacity={v}>
			{lead ? <path d={`M${lead[0]},${lead[1]} L${x},${y + h / 2}`} stroke="#3a3530" strokeWidth={3} strokeDasharray="6 5" fill="none" /> : null}
			{glow > 0.01 ? <rect x={x - w / 2 - 10} y={y - h / 2 - 10} width={w + 20} height={h + 20} rx={16} fill={AMBER} opacity={0.45 * glow} /> : null}
			<rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={12} fill="#2e2a25" stroke="#141210" strokeWidth={3} />
			<Sx x={x} y={y + size * 0.36} text={text} size={size} color={dim > 0.5 ? '#9f8a62' : '#f6be4a'} anchor="middle" weight={800} at={ON} />
		</g>
	);
};
/** Readout centre for a flask: above the cable, centred over the lid. */
export const readoutAt = (x: number, base: number, k: number, size = 48): P2 => [x + 140 * k, flaskTop(base, k) - size * 0.95];
export const connectorAt = (x: number, base: number, k: number) => flaskPt(x, base, k)(FL.connector[0] + 6, FL.connector[1]);

/** Wavy heat arrows leaving both sloped sides of a flask, in a slow loop. `len` and `n` set the strength; `scale(f)` grows them. */
export const SideHeat: React.FC<{x: number; base: number; k: number; at: number; out?: number; n?: number; len?: number; o?: number; scale?: (f: number) => number; period?: number; width?: number; color?: string}> = ({x, base, k, at, out, n = 3, len = 90, o = 1, scale, period = 50, width = 5, color = WARM}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 12) * o;
	if (v <= 0.01) return null;
	const s = scale ? scale(f) : 1;
	if (s <= 0.01) return null;
	const P = flaskPt(x, base, k);
	const [a, b] = FL.side;
	const out2: React.ReactNode[] = [];
	for (const side of [-1, 1]) {
		for (let i = 0; i < n; i++) {
			const u = (i + 0.6) / (n + 0.4);
			const nu = a[0] + (b[0] - a[0]) * u, nv = a[1] + (b[1] - a[1]) * u;
			const [sx, sy] = P(side < 0 ? nu - 14 : 2000 - nu + 14, nv);
			const ph = ((f - at) / period + i * 0.41 + (side > 0 ? 0.2 : 0)) % 1;
			const L = len * s;
			const x0 = sx + side * (8 + ph * 26);
			const pts = Array.from({length: 9}, (_, j) => [x0 + (side * L * j) / 8, sy + Math.sin(j * 1.25 + i) * 7] as P2);
			const [ex, ey] = pts[8];
			out2.push(
				<g key={side + '-' + i} opacity={Math.sin(ph * Math.PI)}>
					<path d={'M' + pts.map(p => p.join(',')).join(' L')} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
					<path d={`M${ex - side * 12},${ey - 11} L${ex},${ey} L${ex - side * 12},${ey + 11}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
				</g>,
			);
		}
	}
	return <g opacity={v}>{out2}</g>;
};

// ---------- bench ----------
export const Bench: React.FC<{x: number; w: number; y: number}> = ({x, w, y}) => <rect x={x} y={y} width={w} height={18} rx={9} fill={BENCH} />;

// ---------- step rail (top right) ----------
export const StepRail: React.FC<{cur: number}> = ({cur}) => {
	const size = 30, gap = 8, pad = 26;
	const ws = STEPS.map(s => mw(s, size, true, 700) + pad);
	let x = 1824 - ws.reduce((a, b) => a + b, 0) - gap * (STEPS.length - 1);
	return (
		<g>
			{STEPS.map((s, i) => {
				const on = i === cur;
				const node = (
					<g key={s}>
						<rect x={x} y={10} width={ws[i]} height={46} rx={23} fill={on ? BLUE : CARD} stroke={on ? BLUE : EDGE} strokeWidth={2.5} />
						<Sx x={x + ws[i] / 2} y={43} text={s} size={size} color={on ? CARD : GREYT} anchor="middle" hand weight={700} at={ON} />
					</g>
				);
				x += ws[i] + gap;
				return node;
			})}
		</g>
	);
};

// ---------- cards ----------
export type Item = {t: string; at: number; color?: string; size?: number; sub?: string};
/** A card listing items: each shows faint from the first frame and lights on its cue (the newest gets an amber marker). */
export const ItemCard: React.FC<{x: number; y: number; w: number; title?: string; items: Item[]; gap?: number; size?: number; o?: number; faint?: number; titleColor?: string; h?: number; titleSize?: number}> = ({x, y, w, title, items, gap = 18, size = 38, o = 1, faint = 0.4, titleColor = BLUE, h, titleSize = 40}) => {
	const f = useCurrentFrame();
	if (o <= 0.01) return null;
	let yy = y + (title ? 70 : 30);
	let litEnd = yy;
	const live = items.filter(it => f >= it.at);
	const newest = live.length ? live[live.length - 1] : undefined;
	const rows = items.map((it, i) => {
		const sz = it.size ?? size;
		const lines = wrapM(it.t, sz, w - 64, true, 700);
		const sub = it.sub ? wrapM(it.sub, 30, w - 64, true, 700) : [];
		const L = Math.round(sz * 1.12);
		const y0 = yy + sz * 0.8;
		const hh = lines.length * L + sub.length * 34;
		yy += hh + gap;
		if (f >= it.at) litEnd = yy;
		const lit = prog(f, it.at, 12);
		return (
			<g key={i} opacity={faint + (1 - faint) * lit}>
				{it === newest ? <rect x={x + 16} y={y0 - sz * 0.8} width={7} height={hh - 6} rx={3} fill={AMBER} /> : null}
				{lines.map((ln, j) => <Sx key={j} x={x + 36} y={y0 + j * L} text={ln} size={sz} color={it.color ?? INK} hand weight={700} at={ON} />)}
				{sub.map((ln, j) => <Sx key={'s' + j} x={x + 36} y={y0 + lines.length * L + j * 34} text={ln} size={30} color={INK_SOFT} hand weight={700} at={ON} />)}
			</g>
		);
	});
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={w} height={h ?? (faint <= 0.01 ? Math.max(title ? 80 : 60, litEnd - y + 10) : yy - y + 10)} rx={20} fill={CARD} stroke={titleColor} strokeWidth={3.5} />
			{title ? <Sx x={x + 24} y={y + 50} text={title} size={titleSize} color={titleColor} hand weight={700} at={ON} /> : null}
			{rows}
		</g>
	);
};

// ---------- stopwatch ----------
/** The painted stopwatch with a coded amber arc sweeping the dial from `at` over `dur` frames (sped-up time). */
export const Watch: React.FC<{cx: number; cy: number; h: number; at?: number; dur?: number; o?: number}> = ({cx, cy, h, at, dur = 60, o = 1}) => {
	const f = useCurrentFrame();
	if (o <= 0.01) return null;
	const w = (h * (PL.watch.box[2] - PL.watch.box[0])) / (PL.watch.box[3] - PL.watch.box[1]);
	const k = w / (PL.watch.box[2] - PL.watch.box[0]);
	const hx = cx + (WATCH_HUB[0] - (PL.watch.box[0] + PL.watch.box[2]) / 2) * k, hy = cy + (WATCH_HUB[1] - (PL.watch.box[1] + PL.watch.box[3]) / 2) * k;
	const R = 360 * k;
	const t = at === undefined ? 0 : smooth(prog(f, at, dur));
	const a1 = -Math.PI / 2 + t * Math.PI * 2 * 0.999;
	return (
		<g opacity={o}>
			<PlateB p={PL.watch} cx={cx} cy={cy} w={w} />
			{t > 0.005 ? <path d={`M${hx},${hy - R} A${R},${R} 0 ${t > 0.5 ? 1 : 0} 1 ${hx + R * Math.cos(a1)},${hy + R * Math.sin(a1)}`} fill="none" stroke={AMBER} strokeWidth={Math.max(6, R * 0.12)} strokeLinecap="round" opacity={0.85} /> : null}
		</g>
	);
};

/** A small clock chip "t = 0 min" counting to a value with the sped-up run. */
export const Clock: React.FC<{x: number; y: number; t: number; at?: number; out?: number; label?: string; size?: number; labelSize?: number}> = ({x, y, t, at = ON, out, label, size = 44, labelSize = 30}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 10);
	if (v <= 0.01) return null;
	const r = size * 0.62;
	const a = -Math.PI / 2 + (t / 20) * Math.PI * 2 * 0.999;
	return (
		<g opacity={v}>
			<circle cx={x} cy={y} r={r} fill={CARD} stroke={INK} strokeWidth={4} />
			{t > 0.05 ? <path d={`M${x},${y - r + 6} A${r - 6},${r - 6} 0 ${t > 10 ? 1 : 0} 1 ${x + (r - 6) * Math.cos(a)},${y + (r - 6) * Math.sin(a)}`} fill="none" stroke={AMBER} strokeWidth={7} strokeLinecap="round" /> : null}
			<Sx x={x + r + 16} y={y + size * 0.36} text={`${Math.floor(t + 1e-6)} min`} size={size} color={INK} weight={800} at={ON} />
			{label ? <Sx x={x + r + 16} y={y + size * 0.36 + labelSize * 1.2} text={label} size={labelSize} color={GREYT} hand weight={700} at={ON} /> : null}
		</g>
	);
};

// ---------- brackets ----------
/** A vertical bracket from y1 to y2 at x, ticks pointing left (side -1) or right (side 1), label beside it. */
export const VBracket: React.FC<{x: number; y1: number; y2: number; at: number; out?: number; label?: string; side?: 1 | -1; size?: number; color?: string; o?: number; labelY?: number}> = ({x, y1, y2, at, out, label, side = 1, size = 40, color = AMBER_INK, o = 1, labelY}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 12) * o;
	if (v <= 0.01) return null;
	const d = 18 * -side;
	return (
		<g opacity={v}>
			<path d={`M${x + d},${y1} L${x},${y1} L${x},${y2} L${x + d},${y2}`} fill="none" stroke={color} strokeWidth={5} strokeLinejoin="round" />
			{label ? <Sx x={x + side * 16} y={labelY ?? (y1 + y2) / 2 + size * 0.34} text={label} size={size} color={color} anchor={side > 0 ? 'start' : 'end'} hand weight={700} at={ON} /> : null}
		</g>
	);
};

// ---------- the still-air magnifier ----------
/** A coded magnifier: a magnified plate crop washed pale, a warm surface band (skin or glass) at the bottom, short hair or
 *  fibre strokes with pale still-air dots held between them, and heat arrows rising from the surface that slow in the
 *  layer. `raise` lifts the hairs and thickens the layer; `wet` drops water in and fades the air dots. */
export const StillAir: React.FC<{cx: number; cy: number; r: number; id: string; crop?: {p: PB; u: number; v: number; k: number}; mode?: 'fur' | 'wool'; o?: number; dots?: number; dotPulse?: number; arrows?: number; slow?: number; raise?: number; wet?: number}> = ({cx, cy, r, id, crop, mode = 'fur', o = 1, dots = ON, dotPulse, arrows, slow, raise = 0, wet = 0}) => {
	const f = useCurrentFrame();
	if (o <= 0.01) return null;
	const skinY = cy + r * 0.55;
	const H = r * 0.62 * (1 + 0.55 * smooth(raise));
	const layerTop = skinY - H;
	const n = 9;
	const dv = prog(f, dots, 12) * (1 - 0.85 * smooth(wet));
	const pu = dotPulse === undefined ? 0 : Math.max(0, Math.sin(Math.min(1, Math.max(0, (f - dotPulse) / 36)) * Math.PI));
	const sl = slow === undefined ? 0 : smooth(prog(f, slow, 30));
	const av = arrows === undefined ? 0 : prog(f, arrows, 12);
	const hairs = Array.from({length: n}, (_, i) => {
		const x0 = cx - r * 0.82 + (i * r * 1.64) / (n - 1);
		const lean = (1 - smooth(raise)) * H * 0.55 * (i % 2 ? 1 : 0.8);
		return mode === 'fur'
			? <path key={i} d={`M${x0},${skinY} Q${x0 + lean * 0.2},${skinY - H * 0.6} ${x0 + lean},${layerTop + (1 - smooth(raise)) * H * 0.25}`} fill="none" stroke="#6d6258" strokeWidth={6} strokeLinecap="round" />
			: <path key={i} d={`M${x0 - 20},${skinY - 6 - (i % 3) * H * 0.3} q14,-${H * 0.25} 28,0 t28,0 t28,0`} fill="none" stroke="#b9b2a6" strokeWidth={5} strokeLinecap="round" />;
	});
	const dotsEl = dv > 0.01 ? Array.from({length: 14}, (_, i) => {
		const col = i % 7, row = Math.floor(i / 7);
		const x = cx - r * 0.72 + col * (r * 1.44) / 6 + (row ? r * 0.1 : 0);
		const y = skinY - H * (0.3 + row * 0.38);
		return <circle key={i} cx={x} cy={y} r={9 + 4 * pu} fill="#eef7fd" stroke="#7fb2cf" strokeWidth={2.5} />;
	}) : null;
	const arrowsEl = av > 0.01 ? Array.from({length: 3}, (_, i) => {
		const x = cx - r * 0.5 + i * r * 0.5;
		const speed = 1 - 0.6 * sl;
		const ph = (((f - (arrows ?? 0)) * speed) / 46 + i * 0.33) % 1;
		const len = H * (1 - 0.45 * sl);
		const y0 = skinY - 6 - ph * 14;
		const pts = Array.from({length: 7}, (_, j) => [x + Math.sin(j * 1.3 + i) * 6, y0 - (len * j) / 6] as P2);
		const [ex, ey] = pts[6];
		return <g key={i} opacity={Math.sin(ph * Math.PI) * av}><path d={'M' + pts.map(p => p.join(',')).join(' L')} fill="none" stroke={WARM} strokeWidth={5} strokeLinecap="round" /><path d={`M${ex - 10},${ey + 11} L${ex},${ey} L${ex + 10},${ey + 11}`} fill="none" stroke={WARM} strokeWidth={5} strokeLinecap="round" /></g>;
	}) : null;
	const drops = wet > 0.01 ? [-0.5, 0.05, 0.45].map((u, i) => {
		const t = smooth(Math.min(1, wet * 1.6 - i * 0.25));
		if (t <= 0.01) return null;
		const y = (cy - r * 0.9) + (skinY - H * 0.5 - (cy - r * 0.9)) * t;
		return <ellipse key={i} cx={cx + u * r} cy={y} rx={13} ry={18} fill="#8fc3e3" stroke={WATER} strokeWidth={3} />;
	}) : null;
	return (
		<g opacity={o}>
			<defs><clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath></defs>
			<circle cx={cx} cy={cy} r={r + 8} fill={CARD} stroke={INK_SOFT} strokeWidth={4} />
			<g clipPath={`url(#${id})`}>
				{crop ? <g opacity={0.55}><PlateAt p={crop.p} x={cx} y={cy} k={crop.k} u0={crop.u} v0={crop.v} /></g> : null}
				<rect x={cx - r} y={cy - r} width={2 * r} height={2 * r} fill={CARD} opacity={0.55} />
				<rect x={cx - r} y={skinY} width={2 * r} height={r} fill={mode === 'fur' ? '#e9b8a0' : '#d7e6ee'} />
				<line x1={cx - r} x2={cx + r} y1={skinY} y2={skinY} stroke={mode === 'fur' ? '#b5765a' : '#7fa7bd'} strokeWidth={4} />
				{arrowsEl}
				{hairs}
				{dotsEl}
				{drops}
			</g>
			<circle cx={cx} cy={cy} r={r} fill="none" stroke={INK_SOFT} strokeWidth={4} />
		</g>
	);
};

/** A dashed pen link (quadratic) that draws on at `at`. */
export const PenLink: React.FC<{a: P2; b: P2; at: number; out?: number; color?: string; bow?: number; o?: number}> = ({a, b, at, out, color = INK_SOFT, bow = -60, o = 1}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 10) * o;
	if (v <= 0.01) return null;
	const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + bow;
	return (
		<g opacity={v}>
			<DrawPath d={`M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`} at={at} dur={16} color={color} width={4} dash="10 8" />
			<circle cx={b[0]} cy={b[1]} r={7} fill={color} opacity={prog(f, at + 12, 6)} />
		</g>
	);
};
export {GREYT, INK_SOFT};
