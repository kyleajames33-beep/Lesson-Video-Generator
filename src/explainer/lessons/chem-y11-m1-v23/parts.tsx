// Drawing parts for Y11 Chem M1 V23 (molecular shape and polarity). Reuses the V22 parts (and through them the V21 to
// V01 chains: text, chips, framed answers, pen marks, plates, countdown) and the M7 molecule kit's projection maths,
// lobes, angle arcs and edges (chem-m7-c01/molecules.tsx), all read-only. New here, all coded and read from common.ts:
// - Mol3D: a turning ball-and-stick of one Mol (centre plus outer atoms), atoms in the series' soft element colours
//   (the M7 BallStick knows only C, H, O, Br and Cl, so this lesson carries its own element table rather than editing
//   that file), with violet lone-pair lobes, orange bond-dipole arrows (crossed tail at the δ+ end) and an element
//   morph (three Cl to H);
// - TipToTail: the bond-dipole arrows lifting off the model and sliding tip to tail, with the thick red resultant or a
//   grey "0" ring when they close (the sum is the true sum of the drawn screen vectors);
// - Adder: the dipole adder (two equal arrows at a bond angle, the red resultant 2 cos(angle / 2) long); Stepper: the
//   group stepper (2, 3 or 4 balloon groups pushing apart); ShapeTable; LewisCO2; MemCard (text by prop).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Lobes, depthLerp, project3, rotate3} from '../chem-m7-c01/molecules';
import type {V2} from '../chem-m7-c01/molecules';
import {INK, NAVY_C, PAPER, Rich, Sx, TickMark, clamp01, lerp, prog, richW, smooth} from '../chem-y11-m1-v22/parts';
import {ROWS, dipole, outerPos} from './common';
import type {Mol, Vec3} from './common';

export * from '../chem-y11-m1-v22/parts';
export {AngleArc, Edges, proj1} from '../chem-m7-c01/molecules';
export type {V2};

// ---------- colour roles (design, fixed for the whole video) ----------
export const DIP = '#e07b12', DIP_T = '#a35400';
export const RES = '#c4362f';
export const LONE = '#7a5bb5', LONE_SOFT = '#e6ddf5';
export const ANG = '#24407a';
export const GREY_T = '#5a6470';
/** Soft element colours (M7 kit's C, H, O, Cl; the series' others). */
export const ELC: Record<string, {fill: string; hi: string; r: number; text: string}> = {
	C: {fill: '#4a4540', hi: '#6e675f', r: 30, text: '#ffffff'},
	H: {fill: '#ebe6dc', hi: '#ffffff', r: 18, text: INK},
	O: {fill: '#b5583c', hi: '#d88a6e', r: 29, text: '#ffffff'},
	N: {fill: '#3f4fa0', hi: '#7480c4', r: 29, text: '#ffffff'},
	Cl: {fill: '#4f9a4f', hi: '#8cc58a', r: 32, text: '#ffffff'},
	B: {fill: '#e8907a', hi: '#f3b8a8', r: 27, text: INK},
	Si: {fill: '#c9a66b', hi: '#e1c896', r: 33, text: INK},
	P: {fill: '#e07b2a', hi: '#f0a868', r: 32, text: INK},
	S: {fill: '#e8c547', hi: '#f5df8a', r: 33, text: INK},
};
const mixHex = (a: string, b: string, t: number) => {
	const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
	const ch = (s: number) => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, t));
	return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};

// ---------- the 3D molecule ----------
export type View = {cx: number; cy: number; unit: number; yaw: number; pitch: number};
export const P3 = (v: View, p: Vec3) => project3(rotate3(p, v.yaw, v.pitch), v.cx, v.cy, v.unit);
export const p2 = (v: View, p: Vec3): V2 => { const q = P3(v, p); return [q.x, q.y]; };
/** Screen points: [centre, outer 0, outer 1, ...]. */
export const molPts = (m: Mol, v: View): V2[] => [p2(v, [0, 0, 0]), ...m.outer.map((_, i) => p2(v, outerPos(m, i)))];
/** Screen tail and tip of bond dipole i (with a small sideways screen offset so it sits beside the bond). */
export const dipPts = (m: Mol, v: View, i: number, len?: number, side = 22): [V2, V2] => {
	const [t3, h3] = dipole(m, i, len);
	const t = p2(v, t3), h = p2(v, h3);
	const dx = h[0] - t[0], dy = h[1] - t[1], L = Math.hypot(dx, dy) || 1;
	const nx = (-dy / L) * side, ny = (dx / L) * side;
	return [[t[0] + nx, t[1] + ny], [h[0] + nx, h[1] + ny]];
};
/** A 2D dipole arrow: orange shaft, crossed tail, head. */
export const DArrow: React.FC<{a: V2; b: V2; o?: number; color?: string; w?: number; cross?: boolean; head?: number}> = ({a, b, o = 1, color = DIP, w = 6, cross = true, head = 18}) => {
	if (o <= 0.005) return null;
	const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
	if (L < 2) return null;
	const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
	const nx = -Math.sin(ang), ny = Math.cos(ang);
	const hd = Math.min(head, L * 0.5);
	const t: V2 = [a[0] + Math.cos(ang) * Math.min(14, L * 0.25), a[1] + Math.sin(ang) * Math.min(14, L * 0.25)];
	return (
		<g opacity={o} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none">
			<line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
			{cross ? <line x1={t[0] - nx * 11} y1={t[1] - ny * 11} x2={t[0] + nx * 11} y2={t[1] + ny * 11} /> : null}
			<path d={`M${b[0] - hd * Math.cos(ang - 0.45)},${b[1] - hd * Math.sin(ang - 0.45)} L${b[0]},${b[1]} L${b[0] - hd * Math.cos(ang + 0.45)},${b[1] - hd * Math.sin(ang + 0.45)}`} />
		</g>
	);
};
export type MolOpts = {
	/** Element of outer atom i (for morphs: [from, to, t]). */
	morph?: {i: number[]; to: string; t: number};
	lone?: number; loneDash?: number; lonePulse?: number;
	dip?: number; dipLen?: (i: number) => number | undefined; dipHide?: number;
	bondGlow?: number; edges?: number; o?: number; labels?: boolean; glowAll?: number;
};
export const Mol3D: React.FC<{m: Mol; v: View; ar?: number} & MolOpts> = ({m, v, ar = 1.6, morph, lone = 0, loneDash = 0, lonePulse = 0, dip = 0, dipLen, dipHide = 0, bondGlow = 0, o = 1, labels = true, glowAll = 0}) => {
	if (o <= 0.005) return null;
	const k0 = Math.max(0.5, v.unit / 230);
	const els = [m.centre, ...m.outer];
	const P = [P3(v, [0, 0, 0]), ...m.outer.map((_, i) => P3(v, outerPos(m, i)))];
	const items: {d: number; el: React.ReactNode}[] = [];
	const style = (n: number) => {
		const e = els[n];
		if (morph && n > 0 && morph.i.includes(n - 1)) {
			const a = ELC[e], b = ELC[morph.to];
			return {fill: mixHex(a.fill, b.fill, morph.t), hi: mixHex(a.hi, b.hi, morph.t), r: lerp(a.r, b.r, morph.t), text: morph.t > 0.5 ? b.text : a.text, sym: morph.t > 0.5 ? morph.to : e};
		}
		return {...ELC[e], sym: e};
	};
	m.outer.forEach((_, i) => {
		const pa = P[0], pb = P[i + 1];
		const ord = m.orders[i];
		const sw = 8 * ((pa.s + pb.s) / 2) * k0 * (ord > 1 ? 0.62 : 1);
		const L = Math.hypot(pb.x - pa.x, pb.y - pa.y) || 1;
		const nx = (-(pb.y - pa.y) / L) * sw * 1.3, ny = ((pb.x - pa.x) / L) * sw * 1.3;
		const offs = ord === 1 ? [0] : [-0.5, 0.5];
		const op = depthLerp((pa.z + pb.z) / 2, 0.6, 1, 1.4);
		items.push({d: (pa.z + pb.z) / 2 - 0.01, el: (
			<g key={'b' + i} opacity={op}>
				{bondGlow > 0.005 ? <line x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke={DIP} strokeWidth={sw * (ord > 1 ? 4.2 : 2.6)} strokeLinecap="round" opacity={bondGlow} /> : null}
				{offs.map((mm, j) => <line key={j} x1={pa.x + nx * mm} y1={pa.y + ny * mm} x2={pb.x + nx * mm} y2={pb.y + ny * mm} stroke={INK} strokeWidth={sw} strokeLinecap="round" />)}
			</g>
		)});
	});
	els.forEach((_, n) => {
		const p = P[n];
		const st = style(n);
		const r = st.r * p.s * k0 * 1.15 * ar;
		items.push({d: p.z, el: (
			<g key={'a' + n} opacity={depthLerp(p.z, 0.75, 1, 1.4)}>
				{glowAll > 0.005 ? <circle cx={p.x} cy={p.y} r={r + 9} fill="none" stroke="#e0a01a" strokeWidth={7} opacity={glowAll} /> : null}
				<circle cx={p.x} cy={p.y} r={r} fill={st.fill} stroke={INK} strokeWidth={3 * k0} />
				<circle cx={p.x - r * 0.32} cy={p.y - r * 0.32} r={r * 0.2} fill={st.hi} />
				{labels ? <Sx x={p.x} y={p.y + r * 0.34} text={st.sym} size={Math.max(20, r * 0.95)} color={st.text} anchor="middle" weight={800} at={-1000} /> : null}
			</g>
		)});
	});
	const lobeO = lone * (1 - loneDash);
	return (
		<g opacity={o}>
			{lone > 0.005 && m.lone.length ? (
				<g>
					<Lobes cx={v.cx} cy={v.cy} unitPx={v.unit} dirs={m.lone} yaw={v.yaw} pitch={v.pitch} len={0.85} o={lobeO} color={LONE} fill={lonePulse > 0.005 ? '#d3c2f0' : LONE_SOFT} />
					{loneDash > 0.005 ? <LobeOutline m={m} v={v} o={lone * loneDash} /> : null}
				</g>
			) : null}
			{[...items].sort((a, b) => a.d - b.d).map(q => q.el)}
			{dip > 0.005 ? m.outer.map((_, i) => {
				const [a, b] = dipPts(m, v, i, dipLen ? dipLen(i) : undefined);
				return <DArrow key={i} a={a} b={lerpV(a, b, clamp01(dip * 1.4 - i * 0.12))} o={(1 - dipHide) * clamp01(dip * 3)} />;
			}) : null}
		</g>
	);
};
const lerpV = (a: V2, b: V2, t: number): V2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** Dashed outline where the lone pairs were (the shape is named from the atoms). */
const LobeOutline: React.FC<{m: Mol; v: View; o: number}> = ({m, v, o}) => (
	<g opacity={o}>
		{m.lone.map((d, i) => {
			const c = p2(v, [0, 0, 0]), t = p2(v, [d[0] * 0.85, d[1] * 0.85, d[2] * 0.85]);
			const dx = t[0] - c[0], dy = t[1] - c[1], L = Math.hypot(dx, dy);
			const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
			const w = v.unit * 0.85 * 0.2;
			return <ellipse key={i} cx={c[0] + dx * 0.55} cy={c[1] + dy * 0.55} rx={Math.max(L * 0.55, w * 0.9)} ry={w} transform={`rotate(${ang},${c[0] + dx * 0.55},${c[1] + dy * 0.55})`} fill="none" stroke={LONE} strokeWidth={4} strokeDasharray="10 8" />;
		})}
	</g>
);

// ---------- tip to tail ----------
/**
 * The drawn bond dipoles (screen tail and tip) slide from the model to a chain starting at `at`, tip to tail; then the
 * resultant (thick red) or, when the chain closes, a grey "0" ring. t: 0 on the model, 1 in the chain. res: 0..1.
 */
export const TipToTail: React.FC<{arrows: [V2, V2][]; at: V2; t: number; res: number; k?: number; o?: number; zeroR?: number; stagger?: number}> = ({arrows, at, t, res, k = 1, o = 1, zeroR = 34, stagger = 0}) => {
	if (o <= 0.005) return null;
	let cur: V2 = at;
	const moved = arrows.map(([a, b], i) => {
		const v: V2 = [(b[0] - a[0]) * k, (b[1] - a[1]) * k];
		const tail = cur, tip: V2 = [cur[0] + v[0], cur[1] + v[1]];
		cur = tip;
		const st = stagger * i;
		return [lerpV(a, [tail[0], tail[1] + st], t), lerpV(b, [tip[0], tip[1] + st], t)] as [V2, V2];
	});
	const R: V2 = [cur[0] - at[0], cur[1] - at[1]];
	const closed = Math.hypot(R[0], R[1]) < 8;
	const ru = smooth(clamp01(res));
	return (
		<g opacity={o}>
			{moved.map(([a, b], i) => <DArrow key={i} a={a} b={b} />)}
			{res > 0.005 && closed ? (
				<g opacity={ru}>
					<circle cx={at[0]} cy={at[1]} r={zeroR} fill={PAPER} stroke={GREY_T} strokeWidth={6} />
					<Sx x={at[0]} y={at[1] + 16} text="0" size={44} color={GREY_T} anchor="middle" weight={800} at={-1000} />
				</g>
			) : null}
			{res > 0.005 && !closed ? <DArrow a={at} b={[at[0] + R[0] * ru, at[1] + R[1] * ru]} color={RES} w={12} head={30} cross={false} /> : null}
		</g>
	);
};
/** Sum of screen vectors (for placing labels at the resultant's tip). */
export const sumV = (arrows: [V2, V2][], k = 1): V2 => arrows.reduce<V2>((s, [a, b]) => [s[0] + (b[0] - a[0]) * k, s[1] + (b[1] - a[1]) * k], [0, 0]);

// ---------- the dipole adder ----------
/** Two equal arrows from a centre at bond angle a (degrees), symmetric about the downward vertical; the red resultant. */
export const Adder: React.FC<{c: V2; L: number; a: number; res: number; o?: number}> = ({c, L, a, res, o = 1}) => {
	if (o <= 0.005) return null;
	const h = ((a / 2) * Math.PI) / 180;
	const e1: V2 = [c[0] + L * Math.sin(h), c[1] + L * Math.cos(h)], e2: V2 = [c[0] - L * Math.sin(h), c[1] + L * Math.cos(h)];
	const R = 2 * L * Math.cos(h);
	return (
		<g opacity={o}>
			<circle cx={c[0]} cy={c[1]} r={34} fill={ELC.C.fill} stroke={INK} strokeWidth={4} />
			<DArrow a={[c[0] + (e1[0] - c[0]) * 0.18, c[1] + (e1[1] - c[1]) * 0.18]} b={e1} w={8} head={26} />
			<DArrow a={[c[0] + (e2[0] - c[0]) * 0.18, c[1] + (e2[1] - c[1]) * 0.18]} b={e2} w={8} head={26} />
			{res > 0.005 && R > 6 ? <DArrow a={c} b={[c[0], c[1] + R * res]} color={RES} w={14} head={32} cross={false} /> : null}
		</g>
	);
};

// ---------- the group stepper ----------
const BAL = '#e9e4dc';
/** n balloon groups around a centre, spreading from bunched (spread 0) to their VSEPR directions (spread 1). */
export const Balloons: React.FC<{v: View; dirs: Vec3[]; spread: number; o?: number; len?: number}> = ({v, dirs, spread, o = 1, len = 1}) => {
	if (o <= 0.005) return null;
	const c = p2(v, [0, 0, 0]);
	const bunch: Vec3 = [0, 1, 0.2];
	const items = dirs.map((d0, i) => {
		const d1: Vec3 = [lerp(bunch[0] + 0.15 * i, d0[0], spread), lerp(bunch[1], d0[1], spread), lerp(bunch[2], d0[2], spread)];
		const n = Math.hypot(...d1) || 1;
		const d: Vec3 = [d1[0] / n * len, d1[1] / n * len, d1[2] / n * len];
		const q = P3(v, d);
		const dx = q.x - c[0], dy = q.y - c[1], L = Math.hypot(dx, dy);
		const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
		const w = v.unit * len * 0.26;
		return {z: q.z, el: <ellipse key={i} cx={c[0] + dx * 0.56} cy={c[1] + dy * 0.56} rx={Math.max(L * 0.56, w)} ry={w} transform={`rotate(${ang},${c[0] + dx * 0.56},${c[1] + dy * 0.56})`} fill={BAL} stroke={INK} strokeWidth={4} opacity={depthLerp(q.z, 0.75, 1, 1)} />};
	});
	return (
		<g opacity={o}>
			{items.sort((a, b) => a.z - b.z).map(q => q.el)}
			<circle cx={c[0]} cy={c[1]} r={30} fill={ELC.C.fill} stroke={INK} strokeWidth={4} />
		</g>
	);
};

// ---------- the shape table ----------
export const TAB = {cols: [110, 130, 270, 120, 120], head: ['groups', 'lone pairs', 'shape', 'angle', 'example'], rh: 58};
export const tabW = () => TAB.cols.reduce((a, b) => a + b, 0);
export const ShapeTable: React.FC<{x: number; y: number; rows: number[]; s?: number; o?: number; hi?: number}> = ({x, y, rows, s = 1, o = 1, hi = -1}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const W = tabW();
	const n = ROWS.length;
	return (
		<g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
			<rect x={0} y={0} width={W} height={TAB.rh * (n + 1)} rx={12} fill={PAPER} stroke={INK} strokeWidth={4} />
			{Array.from({length: n}, (_, r) => <line key={r} x1={0} x2={W} y1={TAB.rh * (r + 1)} y2={TAB.rh * (r + 1)} stroke={INK} strokeWidth={2} />)}
			{TAB.head.map((h, i) => {
				const cx = TAB.cols.slice(0, i).reduce((a, b) => a + b, 0) + TAB.cols[i] / 2;
				return <Sx key={h} x={cx} y={TAB.rh * 0.66} text={h} size={28} color={INK} anchor="middle" weight={800} at={-1000} />;
			})}
			{ROWS.map((row, r) => {
				const v = prog(f, rows[r] ?? 1e9, 12);
				if (v <= 0.005) return null;
				return (
					<g key={r} opacity={v}>
						{r === hi ? <rect x={4} y={TAB.rh * (r + 1) + 4} width={W - 8} height={TAB.rh - 8} rx={8} fill="#dfe7f5" /> : null}
						{row.map((t, i) => {
							const cx = TAB.cols.slice(0, i).reduce((a, b) => a + b, 0) + TAB.cols[i] / 2;
							return <Rich key={i} x={cx} y={TAB.rh * (r + 1) + TAB.rh * 0.68} segs={[{t, c: i === 3 ? ANG : i === 1 && t !== '0' ? LONE : INK}]} size={32} anchor="middle" weight={800} />;
						})}
					</g>
				);
			})}
		</g>
	);
};

// ---------- Lewis panel: CO2 ----------
export const LewisCO2: React.FC<{x: number; y: number; ring?: number; o?: number}> = ({x, y, ring = 0, o = 1}) => {
	if (o <= 0.005) return null;
	const dx = 150, s = 64;
	const dot = (cx: number, cy: number) => <circle cx={cx} cy={cy} r={7} fill={INK} />;
	const lp = (ox: number, side: number) => (
		<g>
			{dot(ox - 12, y - 52)}{dot(ox + 12, y - 52)}
			{dot(ox - 12, y + 34)}{dot(ox + 12, y + 34)}
			{dot(ox + side * 46, y - 22)}{dot(ox + side * 46, y + 2)}
		</g>
	);
	return (
		<g opacity={o}>
			<rect x={x - 290} y={y - 120} width={580} height={220} rx={18} fill={PAPER} stroke={INK} strokeWidth={4} />
			<Sx x={x - dx} y={y} text="O" size={s} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={x} y={y} text="C" size={s} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={x + dx} y={y} text="O" size={s} color={INK} anchor="middle" weight={800} at={-1000} />
			{[-1, 1].map(sd => [-8, 8].map(d => <line key={`${sd}${d}`} x1={x + sd * 34} x2={x + sd * (dx - 40)} y1={y - 22 + d} y2={y - 22 + d} stroke={INK} strokeWidth={6} />))}
			{lp(x - dx, -1)}{lp(x + dx, 1)}
			{ring > 0.005 ? (
				<g opacity={ring}>
					{[-1, 1].map(sd => <ellipse key={sd} cx={x + sd * 75} cy={y - 22} rx={52} ry={34} fill="none" stroke={ANG} strokeWidth={5} />)}
					<Sx x={x - 75} y={y - 72} text="1" size={40} color={ANG} anchor="middle" weight={800} at={-1000} />
					<Sx x={x + 75} y={y - 72} text="2" size={40} color={ANG} anchor="middle" weight={800} at={-1000} />
				</g>
			) : null}
		</g>
	);
};

// ---------- memory card (text by prop) ----------
export const MemCard: React.FC<{x: number; y: number; w: number; at: number; text: string; size?: number; o?: number}> = ({x, y, w, at, text, size = 48, o = 1}) => {
	const f = useCurrentFrame();
	const v = prog(f, at, 14) * o;
	if (v <= 0.005) return null;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={146} rx={22} fill={PAPER} stroke={NAVY_C} strokeWidth={5} />
			<Sx x={x + 28} y={y + 42} text="memory aid" size={30} color={INK} hand at={-1000} />
			<Sx x={x + 28} y={y + 108} text={text} size={size} color={NAVY_C} hand weight={700} at={-1000} />
			<TickMark x={x + w - 44} y={y + 92} at={at + 12} s={1.1} />
		</g>
	);
};
export const textW = (t: string, size: number, hand = false) => richW([{t}], size, hand, hand ? 700 : 800);
