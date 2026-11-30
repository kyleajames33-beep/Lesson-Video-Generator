// Drawing parts for Y11 Chem M2 V10 (concentration). Reuses the M2 V09 parts (and through them V04's, V03's, V02's,
// M1 V06's balance and V01's text, chips, framed answers, pen marks and plates), read-only. New here:
// - calcium chloride formula units (one Ca with two Cl, HSC colours) and the "1 mL" sample window (a pale blue field
//   with a fixed count of units, so equal windows compare crowding directly);
// - the bulb pipette stood upright by code (uniform scale, rotated about its tip) with a coded liquid column;
// - the volumetric flask with a coded liquid line that rises to its etched mark;
// - the litre bar (1000 mL = 1 L, with an optional lit segment), label cards and the equation strip with one letter
//   in amber (the solved-for letter).
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {PIPETTE, PIP_N, VFLASK, VF_N} from './common';
import {AMB_T, INK, NAVY_T, PAPER, Plate, Rich, Sx, TEAL_T, VIO_S, VIO_T, clamp01, lerp, prog, smooth, vis} from '../chem-y11-m2-v09/parts';
import type {Seg} from '../chem-y11-m2-v09/parts';

export * from '../chem-y11-m2-v09/parts';

// ---------- colour roles (design: masses amber, moles teal, volumes navy, concentrations violet) ----------
export const MASS_T = AMB_T, MOL_T = TEAL_T, VOL_T = NAVY_T, CONC_T = VIO_T, CONC_S = VIO_S;
export const CA_F = '#c9d4b4', CL_F = '#a9c93c', WATER_F = '#dcecf8';

// ---------- formula units and sample windows ----------
/** One CaCl2 formula unit: a Ca ball with two Cl balls either side (r = Cl radius). */
export const Unit: React.FC<{x: number; y: number; r?: number; rot?: number; o?: number}> = ({x, y, r = 16, rot = 0, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o} transform={`rotate(${rot},${x},${y})`}>
		<circle cx={x - r * 1.45} cy={y} r={r} fill={CL_F} stroke={INK} strokeWidth={2.2} />
		<circle cx={x + r * 1.45} cy={y} r={r} fill={CL_F} stroke={INK} strokeWidth={2.2} />
		<circle cx={x} cy={y} r={r * 0.9} fill={CA_F} stroke={INK} strokeWidth={2.2} />
	</g>
));
/** Fixed unit positions in a unit square (8 slots; 4 uses every second one). */
const SLOTS: [number, number, number][] = [[0.24, 0.2, 10], [0.7, 0.16, -20], [0.46, 0.38, 35], [0.18, 0.56, -10], [0.76, 0.48, 15], [0.4, 0.72, -30], [0.72, 0.8, 5], [0.2, 0.86, 25]];
const SLOTS4: [number, number, number][] = [[0.28, 0.24, 10], [0.72, 0.34, -20], [0.3, 0.7, 25], [0.72, 0.78, -10]];
/** The "1 mL" window: a square of solution (pale blue) with n formula units, gently drifting. */
export const Window: React.FC<{x: number; y: number; s: number; n: 4 | 8; label?: string; o?: number; stroke?: string; ur?: number}> = ({x, y, s, n, label = '1 mL', o = 1, stroke = INK, ur}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const pts = n === 8 ? SLOTS : SLOTS4;
	const r = ur ?? s * 0.05;
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={s} height={s} rx={10} fill={WATER_F} stroke={stroke} strokeWidth={5} />
			{pts.map(([u, v, a], i) => <Unit key={i} x={x + s * u + Math.sin(f / 31 + i) * s * 0.012} y={y + s * v + Math.cos(f / 37 + i * 2) * s * 0.012} r={r} rot={a + Math.sin(f / 50 + i) * 6} />)}
			{label ? <Sx x={x + 10} y={y - 14} text={label} size={Math.max(30, Math.round(s * 0.11))} color={INK} weight={800} at={-1000} /> : null}
		</g>
	);
};

// ---------- the pipette, upright ----------
/** Height (fraction of the pipette length from the tip) of the coded calibration ring on the upper stem; a full
 *  25.0 mL pipette is filled to this ring. */
export const PIP_MARK = 0.68;
/** The bulb pipette rotated upright about its tip; its tip at (tx, ty), length len (tip to filler top). `fill` 0..1
 *  is the height of the coded liquid column along the stem (PIP_MARK, on the upper stem, is the 25.0 mL ring), `tilt`
 *  extra degrees (positive leans the top right). */
export const Pipette: React.FC<{tx: number; ty: number; len: number; fill?: number; tilt?: number; o?: number}> = ({tx, ty, len, fill = 0, tilt = 0, o = 1}) => {
	if (o <= 0.005) return null;
	const k = len / PIP_N.len;
	const h = PIPETTE.box[3] * k;
	const x = tx - (PIP_N.tip[0] - PIPETTE.box[0]) * k, y = ty - (PIP_N.tip[1] - PIPETTE.box[1]) * k;
	const L = len * clamp01(fill);
	return (
		<g opacity={o} transform={`rotate(${tilt},${tx},${ty})`}>
			{L > 1 ? (
				<g>
					<line x1={tx} y1={ty - 4} x2={tx} y2={ty - Math.min(L, len * PIP_N.bulb[0])} stroke="#8ec3ea" strokeWidth={Math.max(5, len * 0.012)} strokeLinecap="round" />
					{L > len * PIP_N.bulb[0] ? <ellipse cx={tx} cy={ty - len * ((PIP_N.bulb[0] + Math.min(L / len, PIP_N.bulb[1])) / 2)} rx={len * 0.024} ry={len * ((Math.min(L / len, PIP_N.bulb[1]) - PIP_N.bulb[0]) / 2)} fill="#8ec3ea" opacity={0.85} /> : null}
					{L > len * PIP_N.bulb[1] ? <line x1={tx} y1={ty - len * PIP_N.bulb[1]} x2={tx} y2={ty - L} stroke="#8ec3ea" strokeWidth={Math.max(5, len * 0.012)} strokeLinecap="round" /> : null}
				</g>
			) : null}
			<g transform={`rotate(${-PIP_N.ang},${tx},${ty})`}>
				<Plate p={PIPETTE} x={x} y={y} h={h} o={0.92} />
			</g>
			{/* the calibration ring on the upper stem */}
			<line x1={tx - len * 0.026} x2={tx + len * 0.026} y1={ty - len * PIP_MARK} y2={ty - len * PIP_MARK} stroke={INK} strokeWidth={Math.max(3, len * 0.006)} strokeLinecap="round" />
		</g>
	);
};

// ---------- the volumetric flask with its liquid line ----------
export const vfMap = (x: number, y: number, h: number) => {
	const k = h / VFLASK.box[3];
	return {k, X: (u: number) => x + (u - VFLASK.box[0]) * k, Y: (v: number) => y + (v - VFLASK.box[1]) * k, w: VFLASK.box[2] * k};
};
/** The volumetric flask; `level` 0..1 moves a navy liquid line from the bulb's shoulder up to the etched mark. */
/** Native stopper parts (the plate's stopper sits above y 462: ball, flange, ground taper) and the neck's open lip. */
const VF_TOP = {cut: 462, lipRx: 78, cx: 1024};
/** A coded glass stopper in native units with the bottom of its taper at (cx, by). */
export const VStopper: React.FC<{cx: number; by: number; rot?: number}> = ({cx, by, rot = 0}) => (
	<g transform={`rotate(${rot},${cx},${by - 120})`}>
		<path d={`M${cx - 70},${by - 96} L${cx - 62},${by} L${cx + 62},${by} L${cx + 70},${by - 96} Z`} fill="#e9eef1" stroke="#7d776d" strokeWidth={5} />
		<rect x={cx - 96} y={by - 136} width={192} height={40} rx={14} fill="#eef3f5" stroke="#7d776d" strokeWidth={5} />
		<rect x={cx - 22} y={by - 176} width={44} height={42} fill="#eef3f5" stroke="#7d776d" strokeWidth={5} />
		<circle cx={cx} cy={by - 236} r={70} fill="#eef3f5" stroke="#7d776d" strokeWidth={5} />
		<path d={`M${cx - 36},${by - 262} q16,-26 46,-24`} fill="none" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" />
	</g>
);
/** The stopper's native position for out 0 (in the neck) to 1 (lifted and held to the right of the neck). */
const stopPos = (out: number): [number, number, number] => {
	const u = smooth(clamp01(out));
	const up = clamp01(u / 0.55), side = clamp01((u - 0.45) / 0.55);
	return [VF_TOP.cx + 300 * smooth(side), 462 - 320 * smooth(up) + 200 * smooth(side), 14 * smooth(side)];
};
/** The volumetric flask; `level` 0..1 moves a navy liquid line from the bulb's shoulder up to the etched mark. While
 *  `open` > 0 the painted stopper is cropped off (uniform scale, crop only above native y 462), the open lip is coded and
 *  a coded stopper is lifted and held aside; `pour` > 0 draws a thin stream of water falling into the open neck. */
export const VFlask: React.FC<{x: number; y: number; h: number; level?: number; o?: number; open?: number; pour?: number}> = ({x, y, h, level = 0, o = 1, open = 0, pour = 0}) => {
	const id = 'vf' + useId().replace(/[^a-zA-Z0-9]/g, '');
	if (o <= 0.005) return null;
	const m = vfMap(x, y, h);
	const v = lerp(VF_N.bulbTop + 60, VF_N.mark, clamp01(level));
	// inside width at native y: neck above the bulb, then the bulb widening (from the measured alpha profile)
	const half = v >= VF_N.bulbTop ? lerp(66, 300, clamp01((v - VF_N.bulbTop) / 320)) : 66;
	return (
		<g opacity={o}>
			{open > 0.002 ? <>
				<defs><clipPath id={id}><rect x={x - 200} y={m.Y(VF_TOP.cut)} width={h * 2} height={h * 2} /></clipPath></defs>
				<g clipPath={`url(#${id})`}><Plate p={VFLASK} x={x} y={y} h={h} /></g>
			</> : <Plate p={VFLASK} x={x} y={y} h={h} />}
			{level > 0.005 ? <g>
				<rect x={m.X(VF_N.cx - half)} y={m.Y(v)} width={half * 2 * m.k} height={Math.max(0, m.Y(VF_N.base - 40) - m.Y(v))} fill="#bfe0f6" opacity={0.42} />
				<line x1={m.X(VF_N.cx - half)} x2={m.X(VF_N.cx + half)} y1={m.Y(v)} y2={m.Y(v)} stroke={NAVY_T} strokeWidth={5} strokeLinecap="round" />
			</g> : null}
			{pour > 0.005 && open > 0.98 ? <line x1={m.X(VF_TOP.cx + 10)} x2={m.X(VF_TOP.cx + 10)} y1={m.Y(VF_TOP.cut - 150)} y2={m.Y(v) - 2} stroke="#8ec3ea" strokeWidth={Math.max(4, 14 * m.k)} strokeLinecap="round" opacity={pour} /> : null}
			{open > 0.002 ? <g transform={`translate(${m.X(0)},${m.Y(0)}) scale(${m.k})`}>
				<ellipse cx={VF_TOP.cx} cy={VF_TOP.cut + 4} rx={VF_TOP.lipRx} ry={12} fill="#eef1f2" stroke="#6f6a60" strokeWidth={5} />
				<ellipse cx={VF_TOP.cx} cy={VF_TOP.cut + 2} rx={VF_TOP.lipRx - 18} ry={7} fill="#c9cdd2" stroke="#7b7872" strokeWidth={3} />
				{(() => { const [sx, sy, sr] = stopPos(open); return <VStopper cx={sx} by={sy} rot={sr} />; })()}
			</g> : null}
		</g>
	);
};

// ---------- the litre bar ----------
/** A ruler bar 0 to 1000 mL (= 1 L), ticks every 100 mL; `lit` lights 0..litTo mL from `litAt`. */
export const LitreBar: React.FC<{x: number; y: number; w: number; h?: number; at?: number; litTo?: number; litAt?: number; size?: number; lab?: boolean}> = ({x, y, w, h = 54, at = -1000, litTo, litAt = -1000, size = 30, lab = true}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	const lw = litTo === undefined ? 0 : (litTo / 1000) * w * prog(f, litAt, 18);
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={h} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} />
			{lw > 1 ? <rect x={x} y={y} width={lw} height={h} rx={8} fill="#cfe0f6" stroke={NAVY_T} strokeWidth={4} /> : null}
			{Array.from({length: 11}, (_, i) => <line key={i} x1={x + (i * w) / 10} x2={x + (i * w) / 10} y1={y + h} y2={y + h - (i % 5 === 0 ? h * 0.6 : h * 0.35)} stroke={INK} strokeWidth={3} />)}
			{lab ? <>
				<Sx x={x} y={y + h + size + 8} text="0" size={size} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={x + w / 2} y={y + h + size + 8} text="500 mL" size={size} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={x + w} y={y + h + size + 8} text="1000 mL = 1 L" size={size} color={NAVY_T} anchor="middle" weight={800} at={-1000} />
			</> : null}
		</g>
	);
};

// ---------- cards and strips ----------
/** A label card (two lines) like a bottle or bag label. */
export const LabelCard: React.FC<{x: number; y: number; w: number; lines: Seg[][]; at?: number; size?: number; stroke?: string}> = ({x, y, w, lines, at = -1000, size = 38, stroke = INK}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, undefined, 14);
	if (v <= 0.005) return null;
	const lh = size * 1.35;
	return (
		<g opacity={v} transform={`translate(0,${(1 - v) * 20})`}>
			<rect x={x} y={y} width={w} height={lh * lines.length + size * 0.9} rx={16} fill="#fffaf0" stroke={stroke} strokeWidth={4} />
			{lines.map((l, i) => <Rich key={i} x={x + 24} y={y + size * 1.25 + i * lh} segs={l} size={size} />)}
		</g>
	);
};
/** The equation strip (boxed), e.g. c = n ÷ V, with role colours per letter. */
export const EqStrip: React.FC<{x: number; y: number; segs: Seg[]; size?: number; at?: number; anchor?: 'start' | 'middle'}> = ({x, y, segs, size = 64, at = -1000, anchor = 'start'}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	const w = segs.reduce((a, s) => a + s.t.length * size * 0.52, 0) + size;
	const x0 = anchor === 'middle' ? x - w / 2 : x;
	return (
		<g opacity={v}>
			<rect x={x0} y={y - size * 1.05} width={w} height={size * 1.5} rx={16} fill={PAPER} stroke={INK} strokeWidth={4} />
			<Rich x={x0 + w / 2} y={y} segs={segs} size={size} anchor="middle" />
		</g>
	);
};
export const C_EQ: Seg[] = [{t: 'c', c: VIO_T}, {t: ' = '}, {t: 'n', c: TEAL_T}, {t: ' ÷ '}, {t: 'V', c: NAVY_T}];
