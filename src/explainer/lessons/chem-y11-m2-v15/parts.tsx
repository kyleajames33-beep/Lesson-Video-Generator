// Drawing parts for Y11 Chem M2 V15 (gravimetric analysis). Reuses the M2 V11 parts (and through them V10's, V09's,
// V04's to V02's, M1 V06's and V01's text, chips, framed answers, readouts, pen marks and plates) and the Y12 M6 P01
// dropper bottle (its dropper lifts on a coded arc and releases coded drops; no hands), all read-only. New here:
// - IonDot / Fleck: Cl- violet, Ag+ silver-grey, the spectators Na+ and NO3- pale grey (solid ink, dimmed by colour,
//   never struck); a white AgCl fleck (one Ag+ plus one Cl-);
// - IonLens: a circular lens of solution whose ions follow one counted script: each arriving Ag+ (with its NO3-)
//   either meets one Cl- (the pair becomes a fleck that sinks to the pile) or stays as a spare; spectators keep
//   moving. Counts are conserved: every fleck is one Ag+ and one Cl-;
// - BeakerLC: the empty beaker plate with a coded sample liquid and a coded white cloud of any density;
// - BridgeStrip: "mass -> moles -> ratio -> unknown" boxes with lit links; Gloss: a term and its plain meaning;
// - Trays: the "too low" and "too high" trays that error cards file into (scenes 5 to 7, gathered in 9);
// - BalDisp: a coded reading in the analytical balance's blank display.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ABAL, ABAL_N, BEAKER, BK_N, natB} from './common';
import type {PDef} from './common';
import {AMB_T, INK, PAPER, PB, RED_T, Rich, Sx, clamp01, lerp, prog, richW, smooth, vis} from '../chem-y11-m2-v11/parts';
import type {Seg} from '../chem-y11-m2-v11/parts';

export * from '../chem-y11-m2-v11/parts';
export {DBottle} from '../chem-m6-p01/parts';
export type {Trip} from '../chem-m6-p01/parts';

// ---------- colour roles (design: moles teal, masses amber, volumes slate, concentrations violet) ----------
export const CLI_F = '#b9a0e6', CLI_S = '#5b2aa8';
export const AG_F = '#c9cdd3', AG_S = '#4a5058';
export const SPEC_F = '#ebe7df', SPEC_S = '#6b6358';
export const LOW_T = '#b8322a', LOW_F = '#f7dcd8';
export const HIGH_T = '#9c5a00', HIGH_F = '#fbefd9';
export const GREY_T = '#4a4540';
export const LIQ = '#dcecf8';

// ---------- ions ----------
export type IonKind = 'Cl' | 'Ag' | 'Na' | 'NO3';
export const IonDot: React.FC<{x: number; y: number; kind: IonKind; r?: number; o?: number}> = ({x, y, kind, r = 21, o = 1}) => {
	if (o <= 0.005) return null;
	const fill = kind === 'Cl' ? CLI_F : kind === 'Ag' ? AG_F : SPEC_F;
	const stroke = kind === 'Cl' ? CLI_S : kind === 'Ag' ? AG_S : SPEC_S;
	const sign = kind === 'Ag' || kind === 'Na' ? '+' : '−';
	return (
		<g opacity={o}>
			{kind === 'NO3'
				? <rect x={x - r} y={y - r * 0.9} width={2 * r} height={1.8 * r} rx={r * 0.45} fill={fill} stroke={stroke} strokeWidth={2.6} />
				: <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={2.6} />}
			<text x={x} y={y + 10} textAnchor="middle" style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 800, fontSize: 28}} fill={INK}>{sign}</text>
		</g>
	);
};
/** A white AgCl fleck (one silver ion and one chloride ion locked together). */
export const Fleck: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 19, o = 1}) => (o <= 0.005 ? null : (
	<path opacity={o} d={`M${x - r},${y + r * 0.2} L${x - r * 0.55},${y - r * 0.75} L${x + r * 0.35},${y - r * 0.85} L${x + r},${y - r * 0.1} L${x + r * 0.6},${y + r * 0.8} L${x - r * 0.5},${y + r * 0.75} Z`} fill="#ffffff" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
));
/** Ion key row: dot and name, 30 px. */
export const IonKey: React.FC<{x: number; y: number; kinds: IonKind[]; at?: number; gap?: number}> = ({x, y, kinds, at = -1000, gap = 150}) => {
	const f = useCurrentFrame();
	const o = prog(f, at, 12);
	if (o <= 0.005) return null;
	const name: Record<IonKind, string> = {Cl: 'Cl^{−}', Ag: 'Ag^{+}', Na: 'Na^{+}', NO3: 'NO_3^{−}'};
	return (
		<g opacity={o}>
			{kinds.map((k, i) => (
				<g key={k}>
					<IonDot x={x + i * gap + 20} y={y - 10} kind={k} r={18} />
					<Rich x={x + i * gap + 46} y={y} segs={[{t: name[k]}]} size={30} weight={700} />
				</g>
			))}
		</g>
	);
};

// ---------- the ion lens: one counted script ----------
/** Homes in lens units (-1..1). Chloride and sodium start in the solution; nitrates and spare silvers settle here. */
const CL_H: [number, number][] = [[-0.55, -0.45], [0.05, -0.62], [0.55, -0.4], [-0.25, -0.1], [0.3, -0.05], [-0.65, 0.2], [0.65, 0.25], [0.0, 0.3]];
const NA_H: [number, number][] = [[-0.25, -0.7], [0.35, -0.68], [-0.7, -0.15], [0.72, -0.1], [-0.05, -0.32], [-0.38, 0.38], [0.38, 0.45], [0.15, 0.12]];
const NO3_H: [number, number][] = [[-0.45, -0.25], [0.15, -0.45], [0.55, 0.0], [-0.15, 0.15], [-0.55, 0.52], [0.5, 0.58], [-0.82, 0.05], [0.82, 0.32], [0.0, -0.82], [-0.1, 0.55]];
const AG_H: [number, number][] = [[0.25, -0.25], [-0.4, 0.05], [0.1, 0.5]];
/** An arriving silver ion (with its nitrate): pairs with chloride `cl`, or stays spare (cl = -1, slot in AG_H). */
export type AgEv = {at: number; cl: number; slot?: number};
const wob = (f: number, i: number, k: number): [number, number] => [0.06 * Math.sin(f * 0.055 + i * 1.7 + k), 0.06 * Math.cos(f * 0.047 + i * 2.3 + k * 1.3)];
const PILE = (k: number): [number, number] => [-0.66 + k * 0.19, 0.8 - (k % 2) * 0.05];
export type LensG = {cx: number; cy: number; r: number};
/**
 * The lens. `ev` is the whole script of silver arrivals in scene frames (already-finished arrivals at -1000).
 * nCl chloride ions and nNa sodium ions are in the sample from the start; `freeze` holds every ion still.
 * `salt`: wash-film mode extras are drawn by the caller as children.
 */
export const IonLens: React.FC<{g: LensG; ev: AgEv[]; nCl?: number; nNa?: number; o?: number; from?: [number, number]; id: string; ionR?: number; children?: React.ReactNode; hideSpect?: boolean}> = ({g, ev, nCl = 8, nNa = 8, o = 1, from, id, ionR, children, hideSpect}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const R = g.r, ir = ionR ?? Math.max(19, Math.min(23, R * 0.075));
	const P = (u: number, v: number): [number, number] => [g.cx + u * R * 0.86, g.cy + v * R * 0.86];
	const items: React.ReactNode[] = [];
	const paired = ev.filter(e => e.cl >= 0).sort((a, b) => a.at - b.at);
	// spectators
	if (!hideSpect) {
		for (let i = 0; i < nNa; i++) { const w = wob(f, i, 0.4); const p = P(NA_H[i][0] + w[0], NA_H[i][1] + w[1]); items.push(<IonDot key={'na' + i} x={p[0]} y={p[1]} kind="Na" r={ir} />); }
		ev.forEach((e, j) => {
			const q = smooth(prog(f, e.at, 34));
			if (f < e.at) return;
			const h = NO3_H[j % NO3_H.length], w = wob(f, j, 2.1);
			const p = P(lerp(h[0] * 0.4, h[0] + w[0], q), lerp(-1.25, h[1] + w[1], q));
			items.push(<IonDot key={'no' + j} x={p[0]} y={p[1]} kind="NO3" r={ir} />);
		});
	}
	// chloride, silver and flecks
	for (let i = 0; i < nCl; i++) {
		const e = ev.find(x => x.cl === i);
		const w = wob(f, i, 1.1);
		const home: [number, number] = [CL_H[i][0] + w[0], CL_H[i][1] + w[1]];
		const meet = e ? e.at + 26 : Infinity;
		if (f < meet) {
			const p = P(home[0], home[1]);
			items.push(<IonDot key={'cl' + i} x={p[0]} y={p[1]} kind="Cl" r={ir} />);
			if (e && f >= e.at) {
				const q = smooth((f - e.at) / 26);
				const a = P(lerp(home[0] * 0.6, home[0] + 0.12, q), lerp(-1.25, home[1] - 0.04, q));
				items.push(<IonDot key={'ag' + i} x={a[0]} y={a[1]} kind="Ag" r={ir} />);
			}
		} else {
			const k = paired.indexOf(e as AgEv);
			const q = smooth((f - meet) / 34);
			const pile = PILE(k);
			const p = P(lerp(CL_H[i][0], pile[0], q), lerp(CL_H[i][1], pile[1], q));
			const pair = 1 - smooth((f - meet) / 8);
			if (pair > 0.02) {
				items.push(<IonDot key={'cl' + i} x={p[0] - ir * 0.5} y={p[1]} kind="Cl" r={ir} o={pair} />);
				items.push(<IonDot key={'ag' + i} x={p[0] + ir * 0.5} y={p[1]} kind="Ag" r={ir} o={pair} />);
			}
			items.push(<Fleck key={'fl' + i} x={p[0]} y={p[1]} r={ir * 0.95} o={1 - pair} />);
		}
	}
	ev.filter(e => e.cl < 0).forEach((e, j) => {
		if (f < e.at) return;
		const q = smooth(prog(f, e.at, 34));
		const h = AG_H[(e.slot ?? j) % AG_H.length], w = wob(f, j + 5, 3.3);
		const p = P(lerp(h[0] * 0.5, h[0] + w[0], q), lerp(-1.25, h[1] + w[1], q));
		items.push(<IonDot key={'sp' + j} x={p[0]} y={p[1]} kind="Ag" r={ir} />);
	});
	return (
		<g opacity={o}>
			{from ? <path d={`M${from[0] - 30},${from[1]} L${g.cx - R * 0.55},${g.cy + R * 0.83} L${g.cx + R * 0.55},${g.cy + R * 0.83} L${from[0] + 30},${from[1]} Z`} fill="#dfe9f2" opacity={0.55} stroke="none" /> : null}
			<defs><clipPath id={id}><circle cx={g.cx} cy={g.cy} r={R} /></clipPath></defs>
			<circle cx={g.cx} cy={g.cy} r={R} fill={LIQ} />
			<g clipPath={`url(#${id})`}>{items}{children}</g>
			<circle cx={g.cx} cy={g.cy} r={R} fill="none" stroke={INK} strokeWidth={5} />
		</g>
	);
};
/** Count of chloride ions still dissolved at frame f. */
export const clLeft = (f: number, ev: AgEv[], nCl = 8) => nCl - ev.filter(e => e.cl >= 0 && f >= e.at + 26).length;

// ---------- beaker with a coded sample and cloud ----------
export const beakerPt = (cx: number, bottom: number, h: number, u: number, v: number) => natB(BEAKER, cx, bottom, h, u, v);
export const BeakerLC: React.FC<{cx: number; bottom: number; h: number; cloud?: number; o?: number; liquid?: boolean; plate?: PDef}> = ({cx, bottom, h, cloud = 0, o = 1, liquid = true, plate = BEAKER}) => {
	if (o <= 0.005) return null;
	const [x0, y0] = beakerPt(cx, bottom, h, BK_N.wallL, BK_N.surf), [x1, y1] = beakerPt(cx, bottom, h, BK_N.wallR, BK_N.floor);
	const w = x1 - x0, hh = y1 - y0;
	return (
		<g opacity={o}>
			<PB p={plate} cx={cx} bottom={bottom} h={h} />
			{liquid ? <path d={`M${x0},${y0} L${x1},${y0} L${x1},${y1 - hh * 0.06} Q${x1},${y1} ${x1 - w * 0.08},${y1} L${x0 + w * 0.08},${y1} Q${x0},${y1} ${x0},${y1 - hh * 0.06} Z`} fill={LIQ} opacity={0.55} /> : null}
			{liquid ? <ellipse cx={(x0 + x1) / 2} cy={y0} rx={w / 2} ry={hh * 0.06} fill="none" stroke="#9cc0dc" strokeWidth={3} /> : null}
			{cloud > 0.01 ? (
				<g opacity={clamp01(cloud)}>
					{[[0.3, 0.45, 0.28, 0.2], [0.62, 0.5, 0.3, 0.22], [0.45, 0.7, 0.4, 0.2], [0.5, 0.3, 0.22, 0.14], [0.25, 0.75, 0.2, 0.14], [0.75, 0.74, 0.2, 0.15]].map(([u, v, rx, ry], i) => (
						<ellipse key={i} cx={x0 + u * w} cy={y0 + v * hh} rx={rx * w} ry={ry * hh} fill="#ffffff" opacity={0.78} />
					))}
				</g>
			) : null}
		</g>
	);
};

// ---------- bridge strip ----------
export const BRIDGE_L = ['mass', 'moles', 'ratio', 'unknown'];
const BR_C = [AMB_T, '#0b625d', '#b8322a', '#5b2aa8'];
/** Four boxes joined by arrows. lit[i]: frame from which box i lights (amber fill). */
export const BridgeStrip: React.FC<{x: number; y: number; w: number; h?: number; size?: number; labels?: string[]; lit?: number[]; at?: number; o?: number}> = ({x, y, w, h = 62, size = 36, labels = BRIDGE_L, lit = [], at = -1000, o = 1}) => {
	const f = useCurrentFrame();
	const v = prog(f, at, 14) * o;
	if (v <= 0.005) return null;
	const gap = w * 0.08, bw = (w - 3 * gap) / 4;
	return (
		<g opacity={v}>
			{labels.map((t, i) => {
				const L = lit[i] === undefined ? 0 : prog(f, lit[i], 10);
				const bx = x + i * (bw + gap);
				return (
					<g key={i}>
						<rect x={bx} y={y} width={bw} height={h} rx={h * 0.3} fill={L > 0.5 ? '#fff0cf' : PAPER} stroke={BR_C[i]} strokeWidth={3 + 3 * L} />
						<Sx x={bx + bw / 2} y={y + h / 2 + size * 0.36} text={t} size={size} color={BR_C[i]} anchor="middle" weight={800} at={-1000} />
						{i < 3 ? <path d={`M${bx + bw + 8},${y + h / 2} L${bx + bw + gap - 8},${y + h / 2} M${bx + bw + gap - 20},${y + h / 2 - 10} L${bx + bw + gap - 8},${y + h / 2} L${bx + bw + gap - 20},${y + h / 2 + 10}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" /> : null}
					</g>
				);
			})}
		</g>
	);
};

// ---------- gloss card: a term and its plain meaning ----------
export const Gloss: React.FC<{x: number; y: number; term: string; lines: string[]; at: number; out?: number; color?: string; size?: number; w?: number}> = ({x, y, term, lines, at, out, color = INK, size = 34, w}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 12);
	if (v <= 0.005) return null;
	const first: Seg[] = [{t: term + ': ', c: color}, {t: lines[0], c: INK, w: 700}];
	const W = w ?? Math.max(richW(first, size), ...lines.slice(1).map(l => richW([{t: l}], size, false, 700))) + 44;
	const lh = size * 1.3;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={W} height={lines.length * lh + size * 0.75} rx={16} fill="#fffaf0" stroke={color} strokeWidth={3.5} />
			<Rich x={x + 22} y={y + size * 1.12} segs={first} size={size} />
			{lines.slice(1).map((l, i) => <Rich key={i} x={x + 22} y={y + size * 1.12 + (i + 1) * lh} segs={[{t: l}]} size={size} weight={700} />)}
		</g>
	);
};

// ---------- trays ----------
export const TRAY = {x: 1088, y: 744, w: 360, gap: 16, h: 192};
export type TCard = {t: string; side: 'low' | 'high'; at: number; from?: [number, number]};
const slotOf = (cards: TCard[], c: TCard) => cards.filter(x => x.side === c.side).indexOf(c);
export const trayXY = (side: 'low' | 'high', k: number, T = TRAY): [number, number] => [T.x + (side === 'low' ? 0 : T.w + T.gap) + 12, T.y + 50 + k * 46];
/** Two trays with filed cards. Cards fly from `from` (if given) to their slot over 20 frames. */
export const Trays: React.FC<{cards: TCard[]; at?: number; o?: number; T?: typeof TRAY}> = ({cards, at = -1000, o = 1, T = TRAY}) => {
	const f = useCurrentFrame();
	const v = prog(f, at, 14) * o;
	if (v <= 0.005) return null;
	return (
		<g opacity={v}>
			{(['low', 'high'] as const).map((s, i) => {
				const x = T.x + i * (T.w + T.gap);
				const c = s === 'low' ? LOW_T : HIGH_T;
				return (
					<g key={s}>
						<rect x={x} y={T.y} width={T.w} height={T.h} rx={16} fill={s === 'low' ? '#fdf1ef' : '#fdf6ea'} stroke={c} strokeWidth={3.5} />
						<path d={s === 'low' ? `M${x + 26},${T.y + 14} L${x + 26},${T.y + 36} M${x + 17},${T.y + 27} L${x + 26},${T.y + 38} L${x + 35},${T.y + 27}` : `M${x + 26},${T.y + 38} L${x + 26},${T.y + 14} M${x + 17},${T.y + 25} L${x + 26},${T.y + 12} L${x + 35},${T.y + 25}`} fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" />
						<Sx x={x + 46} y={T.y + 36} text={s === 'low' ? 'too low' : 'too high'} size={32} color={c} weight={800} at={-1000} />
					</g>
				);
			})}
			{cards.map((c, i) => {
				const p = prog(f, c.at, 12);
				if (p <= 0.005) return null;
				const [tx, ty] = trayXY(c.side, slotOf(cards, c), T);
				const q = c.from ? smooth(prog(f, c.at + 6, 20)) : 1;
				const x = c.from ? lerp(c.from[0], tx, q) : tx, y = c.from ? lerp(c.from[1], ty, q) : ty;
				const col = c.side === 'low' ? LOW_T : HIGH_T;
				return (
					<g key={i} opacity={p}>
						<rect x={x} y={y} width={T.w - 24} height={40} rx={10} fill={c.side === 'low' ? LOW_F : HIGH_F} stroke={col} strokeWidth={2.5} />
						<Sx x={x + 12} y={y + 29} text={c.t} size={28} color={INK} weight={700} at={-1000} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- the analytical balance display ----------
export const BalDisp: React.FC<{cx: number; bottom: number; h: number; text: string; color?: string; o?: number}> = ({cx, bottom, h, text, color = '#9fe3b0', o = 1}) => {
	if (o <= 0.005) return null;
	const [dx, dy] = natB(ABAL, cx, bottom, h, ABAL_N.display[0], ABAL_N.display[1]);
	const k = h / ABAL.box[3];
	const w = 380 * k, hh = 130 * k;
	return (
		<g opacity={o}>
			<rect x={dx - w / 2} y={dy - hh / 2} width={w} height={hh} rx={6} fill="#24302c" />
			<Sx x={dx} y={dy + hh * 0.3} text={text} size={Math.max(26, hh * 0.74)} color={color} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};
/** A red crossed hand tag line helper colour. */
export const CROSS_T = RED_T;
