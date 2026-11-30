// Drawing parts for Y11 Chem M2 V19 (the ideal gas law). Reuses the M2 V18 parts (and through them V17's to V02's
// text, chips, framed answers, pen marks, plates, the syringe whose plunger follows a particle-box run, the conditions
// strip, the temperature graph pieces and the bath rig), read-only. New here:
// - colour roles for the five symbols (P red, V slate, n teal, R navy, T deep orange) and EqSegs, which colours an
//   equation string symbol by symbol;
// - MiniCard: one of the four law cards, small, for the board corners (from M2 V18's final frame);
// - Slider3: a factor slider (× 1 to × 2) with its label;
// - GasSyr: the horizontal gas syringe mirrored so its nozzle faces left (collecting gas), with coded ticks every
//   10 mL to 100 mL and the plunger at a given volume;
// - Wisps: coded grey CO2 wisps travelling along a path.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BARREL, PLUNGER} from './common';
import {INK, K_T, NAVY_T, P_T, PAPER, Plate, Rich, Sx, TEAL_T, V_T, prog, richW} from '../chem-y11-m2-v18/parts';
import type {Seg} from '../chem-y11-m2-v18/parts';

export * from '../chem-y11-m2-v18/parts';

export const N_T = TEAL_T, R_T = NAVY_T, T_T = K_T, M_T = '#9c5a00';
const SYM: Record<string, string> = {P: P_T, V: V_T, n: N_T, R: R_T, T: T_T};
/** Colour an equation string: P, V, n, R, T in their roles (subscript markup kept with the letter). */
export const eq = (s: string, base = INK): Seg[] => {
	const out: Seg[] = [];
	for (let i = 0; i < s.length; i++) {
		const ch = s[i];
		if (SYM[ch] && !/[A-Za-z]/.test(s[i - 1] ?? ' ') && !/[a-z]/.test(s[i + 1] ?? ' ')) {
			let t = ch;
			if (s[i + 1] === '_') { t += s.slice(i + 1, i + 3); i += 2; }
			out.push({t, c: SYM[ch]});
		} else if (out.length && out[out.length - 1].c === base) out[out.length - 1].t += ch;
		else out.push({t: ch, c: base});
	}
	return out;
};

// ---------- small law cards ----------
export const LAWS: {chip: string; law: string; tk: boolean}[] = [
	{chip: 'Boyle: fixed T, n', law: 'PV = constant', tk: false},
	{chip: 'Charles: fixed P, n', law: 'V/T = constant', tk: true},
	{chip: 'Gay-Lussac: fixed V, n', law: 'P/T = constant', tk: true},
	{chip: 'Avogadro: fixed T, P', law: 'V/n = constant', tk: false},
];
export const CORNER: [number, number][] = [[96, 186], [1404, 186], [96, 790], [1404, 790]];
export const MiniCard: React.FC<{i: number; x?: number; y?: number; lit?: number; o?: number; tick?: number}> = ({i, x = CORNER[i][0], y = CORNER[i][1], lit = 0, o = 1, tick}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const c = LAWS[i];
	const tk = tick === undefined ? 0 : prog(f, tick, 10);
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={420} height={140} rx={16} fill={lit > 0.05 ? '#fff0cf' : PAPER} stroke={tk > 0.5 ? '#23704a' : INK} strokeWidth={3 + 3 * Math.max(lit, tk)} />
			<Sx x={x + 20} y={y + 48} text={c.chip} size={32} color={NAVY_T} weight={800} at={-1000} />
			<Rich x={x + 20} y={y + 112} segs={eq(c.law)} size={42} />
			{tk > 0.01 ? <path d={`M${x + 370},${y + 96} l14,14 l26,-30`} fill="none" stroke="#23704a" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={tk} /> : null}
		</g>
	);
};

// ---------- a factor slider ----------
export const Slider3: React.FC<{x: number; y: number; w: number; label: string; color: string; v: number}> = ({x, y, w, label, color, v}) => {
	const hx = x + w * Math.max(0, Math.min(1, v - 1));
	return (
		<g>
			<Sx x={x - 30} y={y + 14} text={label} size={40} color={color} anchor="end" weight={800} at={-1000} />
			<rect x={x} y={y - 7} width={w} height={14} rx={7} fill="#ede4d3" />
			<rect x={x} y={y - 7} width={hx - x} height={14} rx={7} fill={color} />
			{[1, 2].map(t => <Sx key={t} x={x + w * (t - 1)} y={y + 54} text={'× ' + t} size={30} color={INK} anchor="middle" weight={700} at={-1000} />)}
			<circle cx={hx} cy={y} r={20} fill={PAPER} stroke={color} strokeWidth={6} />
			<Sx x={x + w + 40} y={y + 14} text={'× ' + (Math.round(v * 10) / 10).toString()} size={40} color={color} weight={800} at={-1000} />
		</g>
	);
};

// ---------- the gas syringe, nozzle on the left ----------
/** Native px per mL along the barrel (100 mL = 1000 native px from the nozzle-side seal end at 1600). */
export const PX_ML = 10;
export type GS = {x: number; y: number; h: number; k: number};
/** Barrel placed with its nozzle tip at (x, y) (nozzle centre line), height h of the barrel alpha box. */
export const gsGeo = (x: number, y: number, h: number): GS => ({x, y, h, k: h / BARREL.box[3]});
/** Screen x of the seal for a volume in mL. */
export const gsSeal = (g: GS, mL: number) => g.x + (1833 - 1600 + mL * PX_ML) * g.k;
export const GasSyr: React.FC<{g: GS; mL: number; ticks?: boolean; o?: number}> = ({g, mL, ticks = true, o = 1}) => {
	if (o <= 0.005) return null;
	const k = g.k;
	// the native syringe (nozzle right) drawn in native pixels, mirrored about the nozzle tip
	const top = g.y - (505 - 366) * k;
	const sealNat = 1600 - mL * PX_ML;
	const mir = (u: number) => g.x + (1833 - u) * k;
	return (
		<g opacity={o}>
			<g transform={`translate(${g.x + 1833 * k},${top - 366 * k}) scale(${-k},${k})`}>
				<Plate p={PLUNGER} x={PLUNGER.box[0] + sealNat - 1262} y={PLUNGER.box[1]} h={PLUNGER.box[3]} />
				<Plate p={BARREL} x={BARREL.box[0]} y={BARREL.box[1]} h={BARREL.box[3]} />
			</g>
			{ticks ? Array.from({length: 11}, (_, i) => {
				const xx = mir(1600 - i * 10 * PX_ML);
				return <g key={i}><line x1={xx} x2={xx} y1={top + (428 - 366) * k - 14} y2={top + (428 - 366) * k + (i % 5 === 0 ? 18 : 8)} stroke={INK} strokeWidth={3} />{i % 5 === 0 ? <Sx x={xx} y={top - 12} text={String(i * 10)} size={28} color={V_T} anchor="middle" weight={800} at={-1000} /> : null}</g>;
			}) : null}
		</g>
	);
};

// ---------- CO2 wisps along a polyline ----------
export const Wisps: React.FC<{pts: [number, number][]; at: number; n?: number; speed?: number; o?: number}> = ({pts, at, n = 6, speed = 0.012, o = 1}) => {
	const f = useCurrentFrame();
	if (f < at || o <= 0.005) return null;
	const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
	const tot = segs.reduce((a, b) => a + b, 0);
	const at01 = (u: number): [number, number] => {
		let d = u * tot;
		for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const t = d / segs[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]; } d -= segs[i]; }
		return pts[pts.length - 1];
	};
	const a = prog(f, at, 12) * o;
	return (
		<g opacity={a}>
			{Array.from({length: n}, (_, i) => {
				const u = ((f - at) * speed + i / n) % 1;
				const [x, y] = at01(u);
				return <circle key={i} cx={x} cy={y + Math.sin((f + i * 17) / 6) * 3} r={7} fill="#9a9590" stroke={INK} strokeWidth={1.5} opacity={0.85} />;
			})}
		</g>
	);
};
export const textW = (t: string, size: number) => richW([{t}], size);
