// Drawing parts for Y11 Chem M2 V13 (dilution). Reuses the M2 V12 parts (the gauge, flask with its stopper and
// clipped liquid, beaker, wash bottle and streams, dropper, lens, neck close-up, trays, cards, and through them the
// whole M2 chain of text, chips, framed answers and pen marks), read-only. New here:
// - the bulb pipette with its filler, upright by code at uniform scale, with a coded liquid column, its etched line,
//   a tip drop, and the ten drawn solute dots in its bulb;
// - violet solute dots (a drawing: ten of them stand for the solute, not real numbers) and the dilution box, whose
//   side grows with the square root of the final volume so the same ten dots spread out;
// - volume cards (term, meaning, value) and the memory card "Water adds volume, not moles."
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {PIPETTE, PIP_N} from './common';
import {INK, PAPER, Plate, Rich, Sx, VOL_C, MOL_C, clamp01, lerp, richW, vis} from '../chem-y11-m2-v12/parts';
import type {Seg} from '../chem-y11-m2-v12/parts';

export * from '../chem-y11-m2-v12/parts';

export const HEAD13 = 'Dilution';
export const DOT_C = '#7a4fb0';
/** The etched line on the upper stem, as a fraction of the pipette length from its tip. */
export const PIP_LINE = 0.68;

// ---------- the pipette ----------
/** The bulb pipette rotated upright about its tip (tip at tx, ty; length len from tip to filler top). `fill` 0..1 is
 *  the liquid height along the stem as a fraction of len; `dots` solute dots sit in the bulb; `drop` 0..1 the tip drop;
 *  `tilt` extra degrees about the tip. */
export const Pip: React.FC<{tx: number; ty: number; len: number; fill?: number; dots?: number; drop?: number; tilt?: number; o?: number; dotO?: number}> = ({tx, ty, len, fill = 0, dots = 0, drop = 0, tilt = 0, o = 1, dotO = 1}) => {
	if (o <= 0.005) return null;
	const k = len / PIP_N.len;
	const h = PIPETTE.box[3] * k;
	const x = tx - (PIP_N.tip[0] - PIPETTE.box[0]) * k, y = ty - (PIP_N.tip[1] - PIPETTE.box[1]) * k;
	const L = len * clamp01(fill);
	const [b0, b1] = PIP_N.bulb;
	const sw = Math.max(5, len * 0.012), bw = len * 0.026;
	const bulbY = (u: number) => ty - len * u;
	return (
		<g opacity={o} transform={tilt ? `rotate(${tilt},${tx},${ty})` : undefined}>
			{L > 1 ? (
				<g>
					<line x1={tx} y1={ty - 2} x2={tx} y2={ty - Math.min(L, len * b0)} stroke="#8ec3ea" strokeWidth={sw} strokeLinecap="round" />
					{L > len * b0 ? <ellipse cx={tx} cy={ty - len * ((b0 + Math.min(L / len, b1)) / 2)} rx={bw} ry={len * ((Math.min(L / len, b1) - b0) / 2)} fill="#8ec3ea" opacity={0.85} /> : null}
					{L > len * b1 ? <line x1={tx} y1={bulbY(b1)} x2={tx} y2={ty - L} stroke="#8ec3ea" strokeWidth={sw} strokeLinecap="round" /> : null}
				</g>
			) : null}
			<g transform={`rotate(${-PIP_N.ang},${tx},${ty})`}>
				<Plate p={PIPETTE} x={x} y={y} h={h} o={0.92} />
			</g>
			<line x1={tx - len * 0.03} x2={tx + len * 0.03} y1={ty - len * PIP_LINE} y2={ty - len * PIP_LINE} stroke={INK} strokeWidth={Math.max(3, len * 0.006)} strokeLinecap="round" />
			{dots > 0 ? Array.from({length: dots}, (_, i) => {
				const u = lerp(b0 + 0.012, b1 - 0.012, ((i * 0.618) % 1)), side = ((i % 3) - 1) * 0.55;
				return <circle key={i} cx={tx + bw * side} cy={bulbY(u)} r={Math.max(6, len * 0.011)} fill={DOT_C} stroke={INK} strokeWidth={1.5} opacity={dotO} />;
			}) : null}
			{drop > 0.01 ? <path d={`M${tx},${ty} q${7 * drop},${8 * drop} 0,${13 * drop} q${-7 * drop},${-5 * drop} 0,${-13 * drop} Z`} fill="#8ec3ea" stroke="#2d6f9c" strokeWidth={2} /> : null}
		</g>
	);
};
/** Screen point of the bulb centre (for dots that fly out). */
export const pipBulb = (tx: number, ty: number, len: number): [number, number] => [tx, ty - len * ((PIP_N.bulb[0] + PIP_N.bulb[1]) / 2)];

// ---------- dots ----------
/** Ten fixed dot slots in a unit square (spread evenly). */
export const DOT10: [number, number][] = [[0.18, 0.2], [0.55, 0.14], [0.84, 0.3], [0.32, 0.42], [0.68, 0.5], [0.12, 0.66], [0.46, 0.72], [0.82, 0.78], [0.28, 0.9], [0.62, 0.92]];
export const Dot: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 10, o = 1}) => (o <= 0.005 ? null : <circle cx={x} cy={y} r={r} fill={DOT_C} stroke={INK} strokeWidth={1.8} opacity={o} />);
/** The dilution box: bottom centre (cx, by), side s; pale liquid and the ten dots at their slots. */
export const DilBox: React.FC<{cx: number; by: number; s: number; n?: number; o?: number; label?: string}> = ({cx, by, s, n = 10, o = 1, label}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const x = cx - s / 2, y = by - s;
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={s} height={s} rx={8} fill="#dcecf8" stroke={VOL_C} strokeWidth={5} />
			{DOT10.slice(0, n).map(([u, v], i) => <Dot key={i} x={x + 14 + (s - 28) * u + Math.sin(f / 25 + i) * 2} y={y + 14 + (s - 28) * v + Math.cos(f / 31 + i) * 2} r={11} />)}
			{label ? <Sx x={cx} y={by + 44} text={label} size={34} color={VOL_C} anchor="middle" weight={800} at={-1000} /> : null}
		</g>
	);
};

// ---------- cards ----------
/** A volume card: the term and its meaning on line 1 (or lines), the value on the last line. */
export const VolCard: React.FC<{x: number; y: number; w: number; lines: Seg[][]; at: number; color?: string; size?: number; o?: number}> = ({x, y, w, lines, at, color = INK, size = 34, o = 1}) => {
	const f = useCurrentFrame();
	const v = vis(f, at) * o;
	if (v <= 0.005) return null;
	const lh = size * 1.32;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={lh * lines.length + size * 0.7} rx={14} fill="#fffaf0" stroke={color} strokeWidth={4} />
			{lines.map((l, i) => <Rich key={i} x={x + 22} y={y + size * 1.15 + i * lh} segs={l} size={size} />)}
		</g>
	);
};
export const MemCard13: React.FC<{x: number; y: number; w: number; h: number; size?: number; atA?: number; atB?: number; at?: number}> = ({x, y, w, h, size = 52, atA = -1000, atB = -1000, at = -1000}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	const wa = richW([{t: 'Water adds volume,'}], size, true, 700), wb = richW([{t: ' not moles.'}], size, true, 700);
	const x0 = x + w / 2 - (wa + wb) / 2, yy = y + h / 2 + size * 0.36;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
			<rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx={16} fill="none" stroke={INK} strokeWidth={2} />
			<Sx x={x0} y={yy} text="Water adds volume," size={size} color={VOL_C} hand weight={700} at={atA} />
			<Sx x={x0 + wa} y={yy} text=" not moles." size={size} color={MOL_C} hand weight={700} at={atB} />
		</g>
	);
};
void PAPER;
