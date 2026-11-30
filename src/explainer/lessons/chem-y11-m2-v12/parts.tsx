// Drawing parts for Y11 Chem M2 V12 (preparing a standard solution). Reuses the M2 V11 parts (and through them V10's,
// V09's, V04's to V02's and M1 V01's text, chips, framed answers, pen marks, plates and the question parts), read-only.
// New here, all coded over painted plates at uniform scale:
// - the c = n / V gauge with two padlocks ("n known?", "V known?") that click shut;
// - gloss cards, a narrow task strip, a balance LCD laid over the painted blank display window;
// - NaOH pellets, Na+ and CO3 2- ions (charge signs at least 26 px), the round lens (magnifier) with its leader lines;
// - the volumetric flask split at its stopper (the stopper lifts away; the open neck), its liquid clipped to the
//   measured inside outline, a meniscus and a paler top layer; the beaker with liquid that stays level when it tilts;
//   the wash bottle and its stream, the funnel placed by its stem tip, the dropper clipped above its painted drop;
// - the neck close-up (walls, etched mark, meniscus, liquid with ions), the share bars, the error trays and cards.
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {BAL_N, BEAKER, BK_N, DROPPER, DROP_N, FUNNEL, FUN_N, VFLASK, VF_N, VF_STOP, WASH, WASH_TIP} from './common';
import type {PDef} from './common';
import {AMB_T, INK, NAVY_T, PAPER, Plate, Rich, ROSE_S, ROSE_T, SLATE_T, Sx, TEAL_T, VIO_T, clamp01, lerp, prog, richW, smooth, vis} from '../chem-y11-m2-v11/parts';
import type {Seg} from '../chem-y11-m2-v11/parts';

export * from '../chem-y11-m2-v11/parts';

// ---------- colour roles (design: moles teal, masses amber, volumes slate blue, concentrations violet, givens navy,
// "lower" rose, "higher" amber, "no effect" dark ink) ----------
export const MOL_C = TEAL_T, MASS_C = AMB_T, VOL_C = SLATE_T, CONC_C = VIO_T, GIV_C = NAVY_T, LOW_C = ROSE_T, HIGH_C = AMB_T, NONE_C = INK;
export const LIQ = '#bfe0f6', LIQ_EDGE = '#2d6f9c', NA_C = '#7a4fb0', CO3_C = '#24407a';
export const HEAD12 = 'Making a standard solution';

// ---------- the c = n / V gauge ----------
const Padlock: React.FC<{x: number; y: number; lock: number; color: string}> = ({x, y, lock, color}) => {
	const up = (1 - smooth(lock)) * 14;
	return (
		<g>
			<path d={`M${x + 7},${y - 22 - up} v-10 a10,10 0 0 1 20,0 v${10 + up * 0.0}`} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" />
			<rect x={x} y={y - 24} width={34} height={28} rx={5} fill={lock > 0.5 ? color : PAPER} stroke={color} strokeWidth={4} />
		</g>
	);
};
export const GAUGE_W = 440, GAUGE_H = 196;
/** The gauge: box top-left (x, y), scale s (s >= 0.78 keeps its labels at 26 px or more). */
export const Gauge: React.FC<{x: number; y: number; s?: number; nLock?: number; vLock?: number; at?: number; o?: number; ring?: 'n' | 'V'}> = ({x, y, s = 1, nLock = 0, vLock = 0, at = -1000, o = 1}) => {
	const f = useCurrentFrame();
	const v = vis(f, at) * o;
	if (v <= 0.005) return null;
	return (
		<g opacity={v} transform={`translate(${x},${y}) scale(${s})`}>
			<rect x={0} y={0} width={GAUGE_W} height={GAUGE_H} rx={18} fill={PAPER} stroke={INK} strokeWidth={4} />
			<Rich x={GAUGE_W / 2} y={74} segs={[{t: 'c', c: CONC_C}, {t: ' = '}, {t: 'n', c: MOL_C}, {t: ' ÷ '}, {t: 'V', c: VOL_C}]} size={56} anchor="middle" />
			<Padlock x={24} y={150} lock={nLock} color={MOL_C} />
			<Sx x={68} y={150} text={nLock > 0.5 ? 'n known' : 'n known?'} size={34} color={MOL_C} weight={800} at={-1000} />
			<Padlock x={232} y={150} lock={vLock} color={VOL_C} />
			<Sx x={276} y={150} text={vLock > 0.5 ? 'V known' : 'V known?'} size={34} color={VOL_C} weight={800} at={-1000} />
		</g>
	);
};
/** The small gauge at the top right (scenes 2 to 12). */
export const GaugeTR: React.FC<{nLock?: number; vLock?: number; at?: number; o?: number}> = (p) => <Gauge x={1824 - GAUGE_W * 0.8} y={182} s={0.8} {...p} />;

// ---------- cards and strips ----------
/** A gloss card: the term in its colour, then the plain meaning (one or two lines). */
export const Gloss: React.FC<{x: number; y: number; term: string; lines: string[]; at: number; out?: number; color?: string; size?: number; w?: number}> = ({x, y, term, lines, at, out, color = INK, size = 34, w}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out);
	if (v <= 0.005) return null;
	const first: Seg[] = [{t: term + ': ', c: color}, {t: lines[0], w: 700}];
	const W = w ?? Math.max(richW(first, size), ...lines.slice(1).map(t => richW([{t}], size, false, 700))) + 48;
	const lh = size * 1.3;
	return (
		<g opacity={v} transform={`translate(0,${(1 - v) * 14})`}>
			<rect x={x} y={y} width={W} height={lh * lines.length + size * 0.75} rx={14} fill="#fffaf0" stroke={color} strokeWidth={4} />
			<Rich x={x + 24} y={y + size * 1.2} segs={first} size={size} />
			{lines.slice(1).map((t, i) => <Rich key={i} x={x + 24} y={y + size * 1.2 + (i + 1) * lh} segs={[{t}]} size={size} weight={700} />)}
		</g>
	);
};
/** Task strip with a chosen width (the gauge keeps the top right). */
export const TaskW: React.FC<{text: string; x?: number; y?: number; w: number; at?: number; size?: number}> = ({text, x = 96, y = 196, w, at = -1000, size = 36}) => {
	const f = useCurrentFrame();
	const o = prog(f, at, 12);
	if (o <= 0.01) return null;
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={w} height={size * 1.8} rx={14} fill="#fffdf8" stroke={INK} strokeWidth={3} />
			<Rich x={x + 24} y={y + size * 1.25} segs={[{t: 'Task: ', c: '#a35c00'}, {t: text}]} size={size} weight={700} />
		</g>
	);
};
/** A criteria card: bold title and a "because" line under it; `ok` 0..1 draws a green tick at its right. */
export const Crit: React.FC<{x: number; y: number; w: number; title: string; why: string; at: number; whyAt?: number; size?: number}> = ({x, y, w, title, why, at, whyAt, size = 36}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={size * 2.75} rx={14} fill={PAPER} stroke={INK} strokeWidth={4} />
			<Sx x={x + 22} y={y + size * 1.15} text={title} size={size} color={INK} weight={800} at={-1000} />
			<Sx x={x + 22} y={y + size * 2.3} text={why} size={30} color={TEAL_T} weight={700} at={whyAt ?? at} />
		</g>
	);
};

// ---------- balances ----------
export const balMap = (p: PDef, cx: number, bottom: number, h: number) => {
	const k = h / p.box[3];
	const x = cx - (p.box[2] * k) / 2, y = bottom - h;
	return {k, x, y, h, X: (u: number) => x + (u - p.box[0]) * k, Y: (v: number) => y + (v - p.box[1]) * k};
};
export type BalM = ReturnType<typeof balMap>;
/** A balance plate with a lit LCD laid over its painted blank display window. */
export const BalanceLCD: React.FC<{p: PDef; m: BalM; text: string; o?: number; children?: React.ReactNode}> = ({p, m, text, o = 1, children}) => {
	if (o <= 0.005) return null;
	const [x0, y0, x1, y1] = BAL_N.disp;
	const X0 = m.X(x0), Y0 = m.Y(y0), W = (x1 - x0) * m.k, H = (y1 - y0) * m.k;
	return (
		<g opacity={o}>
			<Plate p={p} x={m.x} y={m.y} h={m.h} />
			{children}
			<rect x={X0} y={Y0} width={W} height={H} rx={8 * m.k * 2} fill="#26302b" stroke={INK} strokeWidth={3} />
			<Sx x={X0 + W - 12} y={Y0 + H * 0.76} text={text} size={Math.round(H * 0.62)} color="#d8fbe0" anchor="end" weight={800} at={-1000} />
		</g>
	);
};
/** Sodium hydroxide pellets heaped over the watch glass (covering the painted powder). */
export const Pellets: React.FC<{m: BalM; o?: number}> = ({m, o = 1}) => {
	if (o <= 0.005) return null;
	const [x0, y0, x1, y1] = BAL_N.heap;
	const pts: [number, number][] = [];
	for (let r = 0; r < 4; r++) for (let i = 0; i < 7 - r; i++) pts.push([x0 + 12 + (i + r * 0.5) * ((x1 - x0 - 24) / 6.4), y1 - 10 - r * 20]);
	const rx = 15 * m.k * 1.4, ry = 10 * m.k * 1.4;
	return (
		<g opacity={o}>
			<ellipse cx={m.X((x0 + x1) / 2)} cy={m.Y(y1 - 18)} rx={(x1 - x0) * m.k * 0.56} ry={(y1 - y0) * m.k * 0.5} fill="#f4f2ec" />
			{pts.map(([u, v], i) => <ellipse key={i} cx={m.X(u)} cy={m.Y(v)} rx={rx} ry={ry} fill="#fbfaf6" stroke="#6f6a60" strokeWidth={1.6} />)}
		</g>
	);
};

// ---------- ions ----------
export const Ion: React.FC<{x: number; y: number; kind: 'Na' | 'CO3'; r?: number; o?: number}> = ({x, y, kind, r = 18, o = 1}) => (o <= 0.005 ? null : kind === 'Na' ? (
	<g opacity={o}>
		<circle cx={x} cy={y} r={r} fill={NA_C} stroke={INK} strokeWidth={2} />
		<text x={x} y={y + 10} textAnchor="middle" style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 800, fontSize: 30}} fill="#ffffff">+</text>
	</g>
) : (
	<g opacity={o}>
		<circle cx={x} cy={y} r={r * 1.4} fill={CO3_C} stroke={INK} strokeWidth={2} />
		<text x={x} y={y + 9} textAnchor="middle" style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 800, fontSize: 26}} fill="#ffffff">2−</text>
	</g>
));
/** Fixed ion slots in a unit square: two Na+ for every CO3 2- (Na2CO3). */
export const ION_SLOTS: [number, number, 'Na' | 'CO3'][] = [
	[0.2, 0.22, 'CO3'], [0.42, 0.14, 'Na'], [0.1, 0.48, 'Na'], [0.72, 0.24, 'Na'], [0.55, 0.42, 'CO3'], [0.86, 0.5, 'Na'],
	[0.3, 0.66, 'Na'], [0.18, 0.86, 'CO3'], [0.5, 0.8, 'Na'], [0.78, 0.76, 'CO3'], [0.64, 0.62, 'Na'], [0.4, 0.94, 'Na'],
];
export const IonField: React.FC<{x: number; y: number; w: number; h: number; spread?: number; n?: number; r?: number; o?: number}> = ({x, y, w, h, spread = 1, n = 12, r = 16, o = 1}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	return (
		<g opacity={o}>
			{ION_SLOTS.slice(0, n).map(([u, v, k], i) => {
				// spread 0: a packed crystal (4 x 3 lattice, low in the field); 1: the ions spread through the water
				const uu = lerp(0.29 + (i % 4) * 0.14, u, spread), vv = lerp(0.6 + Math.floor(i / 4) * 0.14, v, spread);
				return <Ion key={i} x={x + w * uu + Math.sin(f / 23 + i) * 4} y={y + h * vv + Math.cos(f / 29 + i * 2) * 4} kind={k} r={r} />;
			})}
		</g>
	);
};

// ---------- the lens ----------
export const Lens: React.FC<{cx: number; cy: number; r: number; to?: [number, number]; o?: number; children?: React.ReactNode; fill?: string}> = ({cx, cy, r, to, o = 1, children, fill = '#eef6fc'}) => {
	const id = 'ln' + useId().replace(/[^a-zA-Z0-9]/g, '');
	if (o <= 0.005) return null;
	const s = 0.85 + 0.15 * o;
	return (
		<g opacity={o}>
			{to ? <>
				<line x1={to[0]} y1={to[1]} x2={cx - r * 0.7} y2={cy + r * 0.7} stroke={INK} strokeWidth={3} strokeDasharray="8 8" />
				<line x1={to[0]} y1={to[1]} x2={cx - r * 0.7} y2={cy - r * 0.7} stroke={INK} strokeWidth={3} strokeDasharray="8 8" />
				<circle cx={to[0]} cy={to[1]} r={14} fill="none" stroke={INK} strokeWidth={4} />
			</> : null}
			<g transform={`translate(${cx},${cy}) scale(${s}) translate(${-cx},${-cy})`}>
				<clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath>
				<circle cx={cx} cy={cy} r={r} fill={fill} />
				<g clipPath={`url(#${id})`}>{children}</g>
				<circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={8} />
			</g>
		</g>
	);
};

// ---------- the volumetric flask ----------
const VF_IN = 'M962,460 L963,1020 L953,1100 L915,1180 L848,1260 L784,1340 L737,1420 L708,1500 L698,1580 L707,1660 L739,1740 L806,1820 L870,1860 L1174,1860 L1240,1820 L1308,1740 L1340,1660 L1349,1580 L1340,1500 L1311,1420 L1265,1340 L1201,1260 L1134,1180 L1095,1100 L1085,1020 L1084,460 Z';
export const vfm = (cx: number, bottom: number, h: number) => {
	const k = h / VFLASK.box[3];
	const x = cx - (VFLASK.box[2] * k) / 2, y = bottom - h;
	return {k, x, y, h, X: (u: number) => x + (u - VFLASK.box[0]) * k, Y: (v: number) => y + (v - VFLASK.box[1]) * k};
};
export type VFM = ReturnType<typeof vfm>;
/** Liquid level (native y) for a 0..1 fill: 0 empty, 0.55 the bulb shoulder, 1 the etched mark; above 1 runs up the neck. */
export const vfLevel = (u: number) => (u <= 0 ? VF_N.base : u <= 0.55 ? lerp(VF_N.base - 10, 1180, u / 0.55) : u <= 1 ? lerp(1180, VF_N.mark, (u - 0.55) / 0.45) : VF_N.mark - (u - 1) * 400);
/** The flask: stopper 'on' (in place), 'off' (hidden) or lifted by (dx, dy); liquid to native level `lv`; a paler top
 *  layer `pale` 0..1 (unmixed water at the top); optional ions in the bulb. */
export const Flask: React.FC<{m: VFM; lv?: number; stopper?: 'on' | 'off' | [number, number]; pale?: number; o?: number; ions?: number; tint?: string; rot?: number}> = ({m, lv, stopper = 'on', pale = 0, o = 1, ions = 0, tint = LIQ, rot = 0}) => {
	const id = 'vf' + useId().replace(/[^a-zA-Z0-9]/g, '');
	if (o <= 0.005) return null;
	const img = (clip: string, dx = 0, dy = 0) => (
		<g clipPath={`url(#${clip})`} transform={dx || dy ? `translate(${dx},${dy})` : undefined}>
			<Plate p={VFLASK} x={m.x} y={m.y} h={m.h} />
		</g>
	);
	const t = `translate(${m.x - VFLASK.box[0] * m.k},${m.y - VFLASK.box[1] * m.k}) scale(${m.k})`;
	const hasLiq = lv !== undefined && lv < VF_N.base - 4;
	const neckHalf = 61;
	const curve = (y: number) => `M${VF_N.cx - neckHalf},${y - 14} Q${VF_N.cx},${y + 16} ${VF_N.cx + neckHalf},${y - 14}`;
	const cx = m.X(VF_N.cx), cy = m.y + m.h / 2;
	return (
		<g opacity={o} transform={rot ? `rotate(${rot},${cx},${cy})` : undefined}>
			<defs>
				<clipPath id={id + 'b'}><rect x={0} y={m.Y(VF_STOP)} width={1920} height={1200} /></clipPath>
				<clipPath id={id + 's'}><rect x={0} y={-200} width={1920} height={m.Y(VF_STOP) + 200} /></clipPath>
				<clipPath id={id + 'i'}><path d={VF_IN} transform={t} /></clipPath>
			</defs>
			{img(id + 'b')}
			{hasLiq ? (
				<g clipPath={`url(#${id}i)`}>
					<rect x={0} y={m.Y(lv as number)} width={1920} height={1200} fill={tint} opacity={0.62} />
					{pale > 0.005 ? <g opacity={pale}>
						<rect x={0} y={m.Y(lv as number) - 2} width={1920} height={Math.max(0, m.Y(Math.min(VF_N.base, (lv as number) + 520)) - m.Y(lv as number))} fill="#fbfdff" opacity={0.95} />
						<line x1={0} x2={1920} y1={m.Y(Math.min(VF_N.base, (lv as number) + 520))} y2={m.Y(Math.min(VF_N.base, (lv as number) + 520))} stroke={LIQ_EDGE} strokeWidth={3} strokeDasharray="10 8" />
					</g> : null}
					{ions > 0.005 ? <IonField x={m.X(740)} y={m.Y(1300)} w={580 * m.k} h={500 * m.k} r={15} n={6} o={ions} /> : null}
				</g>
			) : null}
			{hasLiq && (lv as number) < 1020 ? <path d={curve(lv as number)} transform={t} fill="none" stroke={LIQ_EDGE} strokeWidth={5 / m.k} strokeLinecap="round" /> : null}
			{hasLiq && (lv as number) >= 1020 ? <line x1={m.X(VF_N.cx - 200)} x2={m.X(VF_N.cx + 200)} y1={m.Y(lv as number)} y2={m.Y(lv as number)} stroke={LIQ_EDGE} strokeWidth={4} opacity={0} /> : null}
			{stopper === 'on' ? img(id + 's') : Array.isArray(stopper) ? img(id + 's', stopper[0], stopper[1]) : null}
		</g>
	);
};

// ---------- the beaker ----------
const BK_IN = `M${BK_N.l},${BK_N.top} L${BK_N.l},1590 Q470,1720 620,${BK_N.floor} L1530,${BK_N.floor} Q1680,1720 ${BK_N.r},1590 L${BK_N.r},${BK_N.top} Z`;
export const bkm = (cx: number, bottom: number, h: number) => {
	const k = h / BEAKER.box[3];
	const x = cx - (BEAKER.box[2] * k) / 2, y = bottom - h;
	return {k, x, y, h, X: (u: number) => x + (u - BEAKER.box[0]) * k, Y: (v: number) => y + (v - BEAKER.box[1]) * k};
};
export type BKM = ReturnType<typeof bkm>;
/** Beaker with liquid to native level `lv` (stays level in screen space when the beaker tilts `tilt` degrees about its
 *  spout tip), crystals 0..1 on the floor, `film` 0..1 drops left on the wall, `ions` 0..1 in the liquid. */
export const Beaker: React.FC<{m: BKM; lv?: number; crystals?: number; film?: number; ions?: number; tilt?: number; o?: number; children?: React.ReactNode}> = ({m, lv, crystals = 0, film = 0, ions = 0, tilt = 0, o = 1, children}) => {
	const id = 'bk' + useId().replace(/[^a-zA-Z0-9]/g, '');
	if (o <= 0.005) return null;
	const t = `translate(${m.x - BEAKER.box[0] * m.k},${m.y - BEAKER.box[1] * m.k}) scale(${m.k})`;
	const px = m.X(BK_N.spout[0]), py = m.Y(BK_N.spout[1]);
	// level in screen space: when tilted, the same volume sits higher towards the spout; approximate by keeping the
	// surface height at the level's screen y relative to the floor centre, rotated
	const ly = lv === undefined ? null : m.Y(lv);
	const xtl = Array.from({length: 18}, (_, i) => [lerp(BK_N.l + 260, BK_N.r - 260, ((i * 0.618) % 1)), BK_N.floor - 30 - (i % 4) * 22] as [number, number]);
	return (
		<g opacity={o}>
			<g transform={tilt ? `rotate(${tilt},${px},${py})` : undefined}>
				<defs><clipPath id={id}><path d={BK_IN} transform={t} /></clipPath></defs>
				<Plate p={BEAKER} x={m.x} y={m.y} h={m.h} />
				{ly !== null && lv !== undefined && lv < BK_N.floor - 4 ? (
					<g clipPath={`url(#${id})`}>
						<g transform={tilt ? `rotate(${-tilt},${m.X(1024)},${ly})` : undefined}>
							<rect x={m.X(1024) - 900} y={ly} width={1800} height={1400} fill={LIQ} opacity={0.6} />
							<line x1={m.X(1024) - 900} x2={m.X(1024) + 900} y1={ly} y2={ly} stroke={LIQ_EDGE} strokeWidth={4} />
						</g>
						{ions > 0.005 ? <IonField x={m.X(BK_N.l + 60)} y={Math.max(ly + 20, m.Y(BK_N.floor - 360))} w={(BK_N.r - BK_N.l - 120) * m.k} h={Math.min(320 * m.k, m.Y(BK_N.floor) - ly - 40)} r={Math.max(9, 30 * m.k)} o={ions} n={9} /> : null}
					</g>
				) : null}
				{crystals > 0.01 ? xtl.map(([u, v], i) => <rect key={i} x={m.X(u) - 9 * crystals} y={m.Y(v) - 9 * crystals} width={18 * crystals} height={18 * crystals} transform={`rotate(${i * 23},${m.X(u)},${m.Y(v)})`} fill="#ffffff" stroke="#6f6a60" strokeWidth={1.6} />) : null}
				{film > 0.01 ? [[BK_N.l + 30, 700], [BK_N.l + 26, 980], [BK_N.l + 34, 1260], [BK_N.r - 30, 820], [BK_N.r - 28, 1120], [BK_N.l + 120, BK_N.floor - 40], [BK_N.r - 150, BK_N.floor - 40]].map(([u, v], i) => (
					<g key={i} opacity={film}>
						<path d={`M${m.X(u)},${m.Y(v) - 16} q10,14 0,26 q-10,-12 0,-26 Z`} fill={LIQ} stroke={LIQ_EDGE} strokeWidth={2.4} />
					</g>
				)) : null}
				{children}
			</g>
		</g>
	);
};

// ---------- wash bottle, streams, funnel, dropper ----------
export const washm = (cx: number, bottom: number, h: number) => {
	const k = h / WASH.box[3];
	const x = cx - (WASH.box[2] * k) / 2, y = bottom - h;
	return {k, x, y, h, tip: [x + (WASH_TIP[0] - WASH.box[0]) * k, y + (WASH_TIP[1] - WASH.box[1]) * k] as [number, number]};
};
export const WashBottle: React.FC<{cx: number; bottom: number; h: number; rot?: number; o?: number}> = ({cx, bottom, h, rot = 0, o = 1}) => {
	if (o <= 0.005) return null;
	const m = washm(cx, bottom, h);
	return <g opacity={o} transform={rot ? `rotate(${rot},${cx},${bottom - h * 0.4})` : undefined}><Plate p={WASH} x={m.x} y={m.y} h={m.h} /></g>;
};
/** Rotated point helper (degrees, about c). */
export const rotP = (p: [number, number], c: [number, number], deg: number): [number, number] => {
	const a = (deg * Math.PI) / 180, dx = p[0] - c[0], dy = p[1] - c[1];
	return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};
/** A liquid stream from a to b (a gentle arc), flowing while 0 < v. */
export const Stream: React.FC<{a: [number, number]; b: [number, number]; v: number; bend?: number; w?: number}> = ({a, b, v, bend = 0.25, w = 7}) => {
	const f = useCurrentFrame();
	if (v <= 0.01) return null;
	const mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * bend * 0.3, my = Math.min(a[1], b[1]) - Math.abs(b[0] - a[0]) * bend;
	const d = `M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`;
	return (
		<g opacity={Math.min(1, v * 1.5)}>
			<path d={d} fill="none" stroke="#7fbde8" strokeWidth={w + 4} strokeLinecap="round" />
			<path d={d} fill="none" stroke={LIQ_EDGE} strokeWidth={3} strokeLinecap="round" strokeDasharray="14 18" strokeDashoffset={-f * 4} />
		</g>
	);
};
export const funm = (tip: [number, number], k: number) => ({k, x: tip[0] - (FUN_N.tip[0] - FUNNEL.box[0]) * k, y: tip[1] - (FUN_N.tip[1] - FUNNEL.box[1]) * k, h: FUNNEL.box[3] * k});
export const Funnel: React.FC<{tip: [number, number]; k: number; o?: number}> = ({tip, k, o = 1}) => {
	if (o <= 0.005) return null;
	const m = funm(tip, k);
	return <Plate p={FUNNEL} x={m.x} y={m.y} h={m.h} o={o} />;
};
/** The dropper placed by its tip (painted drop clipped off); `col` 0..1 coded liquid inside the glass. */
export const Dropper: React.FC<{tip: [number, number]; k: number; o?: number; col?: number}> = ({tip, k, o = 1, col = 0}) => {
	const id = 'dr' + useId().replace(/[^a-zA-Z0-9]/g, '');
	if (o <= 0.005) return null;
	const x = tip[0] - (DROP_N.tip[0] - DROPPER.box[0]) * k, y = tip[1] - (DROP_N.tip[1] - DROPPER.box[1]) * k;
	const Y = (v: number) => y + (v - DROPPER.box[1]) * k, X = (u: number) => x + (u - DROPPER.box[0]) * k;
	return (
		<g opacity={o}>
			<defs><clipPath id={id}><rect x={x - 50} y={y - 50} width={DROPPER.box[2] * k + 100} height={Y(DROP_N.clipY) - y + 50} /></clipPath></defs>
			{col > 0.01 ? <rect x={X(930)} y={Y(lerp(1540, 900, col))} width={140 * k} height={Y(1540) - Y(lerp(1540, 900, col))} fill={LIQ} opacity={0.8} /> : null}
			<g clipPath={`url(#${id})`}><Plate p={DROPPER} x={x} y={y} h={DROPPER.box[3] * k} /></g>
		</g>
	);
};
/** Drops falling one at a time from (x, y0) to y1: n drops every `every` frames from `at`. */
export const DropFall: React.FC<{x: number; y0: number; y1: number; at: number; n: number; every: number; r?: number}> = ({x, y0, y1, at, n, every, r = 8}) => {
	const f = useCurrentFrame();
	return (
		<g>
			{Array.from({length: n}, (_, i) => {
				const t = (f - at - i * every) / 14;
				if (t < -0.6 || t > 1) return null;
				const grow = t < 0 ? 1 + t / 0.6 : 1;
				const yy = t < 0 ? y0 : lerp(y0, y1, t * t);
				return <path key={i} d={`M${x},${yy - r * 1.4 * grow} q${r * grow},${r * 1.3 * grow} 0,${r * 2.2 * grow} q${-r * grow},${-r * 0.9 * grow} 0,${-r * 2.2 * grow} Z`} fill={LIQ} stroke={LIQ_EDGE} strokeWidth={2.4} />;
			})}
		</g>
	);
};

// ---------- the neck close-up ----------
/** A large coded view of the neck: walls x0..x1, the etched mark at markY, meniscus bottom `mY` (screen), ions below. */
export const NeckClose: React.FC<{x0: number; x1: number; top: number; bottom: number; markY: number; mY: number; ions?: number; o?: number; children?: React.ReactNode}> = ({x0, x1, top, bottom, markY, mY, ions = 1, o = 1, children}) => {
	const f = useCurrentFrame();
	const id = 'nc' + useId().replace(/[^a-zA-Z0-9]/g, '');
	if (o <= 0.005) return null;
	const w = x1 - x0, cx = (x0 + x1) / 2, dip = Math.min(34, w * 0.12);
	const surf = `M${x0},${mY - dip} Q${cx},${mY + dip} ${x1},${mY - dip}`;
	const pts: [number, number, 'Na' | 'CO3'][] = [[0.22, 0.12, 'Na'], [0.7, 0.2, 'CO3'], [0.4, 0.34, 'Na'], [0.18, 0.52, 'CO3'], [0.75, 0.48, 'Na'], [0.5, 0.64, 'Na'], [0.28, 0.8, 'Na'], [0.72, 0.84, 'CO3'], [0.52, 0.95, 'Na']];
	return (
		<g opacity={o}>
			<defs><clipPath id={id}><rect x={x0} y={top} width={w} height={bottom - top} /></clipPath></defs>
			<rect x={x0} y={top} width={w} height={bottom - top} fill="#f6fbff" />
			<g clipPath={`url(#${id})`}>
				<path d={`${surf} L${x1},${bottom + 10} L${x0},${bottom + 10} Z`} fill={LIQ} opacity={0.85} />
				{ions > 0.01 && mY < bottom - 80 ? pts.map(([u, v, k], i) => <Ion key={i} x={x0 + w * u + Math.sin(f / 21 + i) * 5} y={mY + 50 + (bottom - mY - 70) * v + Math.cos(f / 27 + i) * 5} kind={k} r={17} o={ions} />) : null}
				<path d={surf} fill="none" stroke={LIQ_EDGE} strokeWidth={6} strokeLinecap="round" />
				{children}
			</g>
			<line x1={x0 - 6} x2={x1 + 6} y1={markY} y2={markY} stroke={INK} strokeWidth={6} />
			<rect x={x0 - 22} y={top} width={22} height={bottom - top} fill="#dbe9f2" stroke={INK} strokeWidth={4} />
			<rect x={x1} y={top} width={22} height={bottom - top} fill="#dbe9f2" stroke={INK} strokeWidth={4} />
		</g>
	);
};

// ---------- share bars ----------
export const ShareBar: React.FC<{x: number; y: number; w: number; frac: number; label: string; at: number; color: string}> = ({x, y, w, frac, label, at, color}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	const p = smooth(prog(f, at, 20));
	return (
		<g opacity={v}>
			<Sx x={x} y={y} text={label} size={34} color={INK} weight={800} at={-1000} />
			<rect x={x} y={y + 18} width={w} height={34} rx={8} fill={PAPER} stroke={INK} strokeWidth={3} />
			<rect x={x} y={y + 18} width={w * frac * p} height={34} rx={8} fill={color} />
		</g>
	);
};

// ---------- error cards and trays ----------
export const ErrCard: React.FC<{x: number; y: number; w: number; text: string; color: string; at: number; size?: number; o?: number}> = ({x, y, w, text, color, at, size = 32, o = 1}) => {
	const f = useCurrentFrame();
	const v = vis(f, at) * o;
	if (v <= 0.005) return null;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={size * 1.7} rx={12} fill="#fffaf0" stroke={color} strokeWidth={4} />
			<Sx x={x + 18} y={y + size * 1.17} text={text} size={size} color={color} weight={800} at={-1000} />
		</g>
	);
};
/** Small tray at the right edge: a label and a slot. */
export const Tray: React.FC<{x: number; y: number; w: number; h: number; label: string; color: string; at: number}> = ({x, y, w, h, label, color, at}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={h} rx={14} fill="#fffaf0" stroke={color} strokeWidth={4} strokeDasharray="12 8" />
			<Sx x={x + 16} y={y + 38} text={label} size={32} color={color} weight={800} hand at={-1000} />
		</g>
	);
};

// ---------- memory card ----------
export const MemCard: React.FC<{x: number; y: number; w: number; h: number; size?: number; atA?: number; atB?: number; at?: number}> = ({x, y, w, h, size = 52, atA = -1000, atB = -1000, at = -1000}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	const wa = richW([{t: 'Every grain in,'}], size, true, 700), wb = richW([{t: ' not a drop over.'}], size, true, 700);
	const x0 = x + w / 2 - (wa + wb) / 2, yy = y + h / 2 + size * 0.36;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
			<rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx={16} fill="none" stroke={INK} strokeWidth={2} />
			<Sx x={x0} y={yy} text="Every grain in," size={size} color={MOL_C} hand weight={700} at={atA} />
			<Sx x={x0 + wa} y={yy} text=" not a drop over." size={size} color={VOL_C} hand weight={700} at={atB} />
		</g>
	);
};
void clamp01; void ROSE_S;
