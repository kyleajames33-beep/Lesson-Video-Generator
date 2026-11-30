// Drawing parts for Y11 Chem M2 V11 (comparing concentration units). Reuses the M2 V10 parts (and through them V09's,
// V04's to V02's, M1 V06's balance and basin bowl, and V01's text, chips, framed answers and pen marks), read-only.
// New here: sodium and chloride ions with their signs, the unit ladder (rungs with live readouts and the factor links
// between them), the small ladder card used as a reminder from scene 6 on, and the units-cancel row.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {AMB_T, CONC_T, GOLD_T, INK, MOL_T, PAPER, Rich, Sx, VOL_T, prog, richW, vis} from '../chem-y11-m2-v10/parts';
import type {Seg} from '../chem-y11-m2-v10/parts';

export * from '../chem-y11-m2-v10/parts';
export {BasinBowl} from '../chem-y11-m1-v06/parts';

// ---------- colour roles (design: percentages rose-violet, guideline values gold) ----------
export const PCT_T = '#a0306e', PCT_S = '#c0508a', GUIDE_T = GOLD_T;
export const NA_F = '#9b8fc4', CL_F2 = '#a9c93c';

// ---------- ions ----------
export const Ion: React.FC<{x: number; y: number; kind: 'Na' | 'Cl'; r?: number; o?: number}> = ({x, y, kind, r = 22, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<circle cx={x} cy={y} r={kind === 'Na' ? r * 0.8 : r} fill={kind === 'Na' ? NA_F : CL_F2} stroke={INK} strokeWidth={2.4} />
		<text x={x} y={y + 10} textAnchor="middle" style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 800, fontSize: 28}} fill={INK}>{kind === 'Na' ? '+' : '−'}</text>
	</g>
));

// ---------- the ladder ----------
export type Rung = {key: 'mol' | 'g' | 'pct' | 'mg'; title: Seg[]; value: string; x: number; y: number; color: string};
export const RungBox: React.FC<{r: Rung; w?: number; h?: number; lit?: number; o?: number}> = ({r, w = 380, h = 130, lit = 0, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<rect x={r.x} y={r.y} width={w} height={h} rx={18} fill={lit > 0.01 ? '#fff4dc' : PAPER} stroke={r.color} strokeWidth={4 + 2 * lit} />
		<Rich x={r.x + 22} y={r.y + 44} segs={r.title} size={34} />
		<Sx x={r.x + 22} y={r.y + 108} text={r.value} size={50} color={r.color} weight={800} at={-1000} />
	</g>
));
/** A factor link between two rungs: a line with a head at b and a label; lit 0..1 thickens and colours it. */
export const Link: React.FC<{a: [number, number]; b: [number, number]; label: string; lx: number; ly: number; lit?: number; pulse?: number; o?: number; color?: string}> = ({a, b, label, lx, ly, lit = 0, pulse = 1, o = 1, color = INK}) => {
	if (o <= 0.005) return null;
	const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), hd = 18;
	const c = lit > 0.5 ? AMB_T : color;
	return (
		<g opacity={o}>
			<line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={5 + 3 * lit} strokeLinecap="round" />
			<path d={`M${b[0] - hd * Math.cos(ang - 0.5)},${b[1] - hd * Math.sin(ang - 0.5)} L${b[0]},${b[1]} L${b[0] - hd * Math.cos(ang + 0.5)},${b[1] - hd * Math.sin(ang + 0.5)}`} fill="none" stroke={c} strokeWidth={5 + 3 * lit} strokeLinecap="round" />
			<g transform={`translate(${lx},${ly}) scale(${pulse}) translate(${-lx},${-ly})`}><Sx x={lx} y={ly} text={label} size={40} color={c} weight={800} at={-1000} /></g>
		</g>
	);
};
/** The small ladder reminder card (top right from scene 6 on). */
export const LadderCard: React.FC<{x?: number; y?: number; at?: number; lit?: 'mm' | 'ten' | 'k'}> = ({x = 1180, y = 186, at = -1000, lit}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	const L = (k: string, t: string): Seg => ({t, c: lit === k ? AMB_T : INK});
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={1824 - x} height={112} rx={14} fill={PAPER} stroke={INK} strokeWidth={3} />
			<Rich x={x + 18} y={y + 44} segs={[{t: '% (w/v)', c: '#a0306e'}, L('ten', ' × 10 → '), {t: 'g L^{−1}', c: AMB_T}, L('k', ' × 1000 → '), {t: 'mg L^{−1}', c: GOLD_T}]} size={28} weight={800} />
			<Rich x={x + 18} y={y + 90} segs={[{t: 'g L^{−1}', c: AMB_T}, L('mm', ' ÷ MM → '), {t: 'mol L^{−1}', c: CONC_T}, {t: '   (× MM back)'}]} size={28} weight={800} />
		</g>
	);
};
/** The units-cancel row: (g L^-1) ÷ (g mol^-1) = mol L^-1 with the two g struck in red from `strike`. */
export const UnitsRow: React.FC<{x: number; y: number; at: number; strike: number}> = ({x, y, at, strike}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	const s = prog(f, strike, 10);
	const g1 = x + richW([{t: '('}], 44), g2 = x + richW([{t: '(g L^{−1}) ÷ ('}], 44), gw = richW([{t: 'g'}], 44);
	return (
		<g opacity={v}>
			<Rich x={x} y={y} segs={[{t: '(g L^{−1}) ÷ (g mol^{−1}) = '}, {t: 'mol L^{−1}', c: CONC_T}]} size={44} />
			<line x1={g1 - 4} x2={g1 - 4 + (gw + 8) * s} y1={y - 28 + 0} y2={y - 28 + 34 * s} stroke="#c4362f" strokeWidth={6} strokeLinecap="round" />
			<line x1={g2 - 4} x2={g2 - 4 + (gw + 8) * s} y1={y - 28} y2={y - 28 + 34 * s} stroke="#c4362f" strokeWidth={6} strokeLinecap="round" />
		</g>
	);
};
void MOL_T; void VOL_T;
