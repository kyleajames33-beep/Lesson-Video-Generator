// Drawing parts for Y11 Chem M1 V27 (why some things dissolve). Reuses the V26 parts read-only (and through them the
// V25 and V21 chains). New here, all coded:
// - Ion2 (Na+ purple, Cl- green, Ag+ grey) and Water2 (a flat water glyph turned to any angle: O red-brown, two H, with
//   optional delta labels), Chain2 (a zigzag carbon chain: hexane, oil, alcohols, with a light blue non-polar band);
// - Ledger: the trade strip across the top ("given up" in grey, "formed" in teal) with the balance-arm icon that
//   levels or tips (it is not a mass balance);
// - SolBar: a solubility bar with an optional scale break.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CARD_F, DISP_F, DISP_S, DM, DP, INK, Sx, clamp01, lerp, prog, smooth, vis} from '../chem-y11-m1-v26/parts';

export * from '../chem-y11-m1-v26/parts';

export const NA_F = '#8a5bb5', NA_T = '#6b3fa0', CL_F = '#4f9a5a', CL_T = '#2f7a3f', AG_F = '#a7adb5';
export const ID_S = '#e07b12', ID_T = '#a35400';
export const GIVE_T = '#4f5862', FORM_T = '#12827b';
export const OXW = '#b5583c';

/** An ion: Na+ (purple), Cl- (green) or Ag+ (grey). */
export const Ion2: React.FC<{k: 'Na' | 'Cl' | 'Ag'; x: number; y: number; s?: number; o?: number}> = ({k, x, y, s = 1, o = 1}) => {
	if (o <= 0.005) return null;
	const cat = k !== 'Cl';
	const r = (cat ? 24 : 34) * s;
	return (
		<g opacity={o}>
			<circle cx={x} cy={y} r={r} fill={k === 'Na' ? NA_F : k === 'Cl' ? CL_F : AG_F} stroke={INK} strokeWidth={2.5} />
			<Sx x={x} y={y + (cat ? 11 : 12) * s} text={cat ? '+' : '−'} size={(cat ? 32 : 38) * s} color="#ffffff" anchor="middle" weight={800} at={-1000} />
		</g>
	);
};
/** A flat water molecule: O at (x, y); the two H point along angle a (radians, screen). */
export const Water2: React.FC<{x: number; y: number; a: number; s?: number; o?: number; deltas?: number}> = ({x, y, a, s = 1, o = 1, deltas = 0}) => {
	if (o <= 0.005) return null;
	const hs = [a - 0.91, a + 0.91].map(t => [x + Math.cos(t) * 28 * s, y + Math.sin(t) * 28 * s] as [number, number]);
	return (
		<g opacity={o}>
			{hs.map((h, i) => <line key={i} x1={x} y1={y} x2={h[0]} y2={h[1]} stroke={INK} strokeWidth={4 * s} />)}
			{hs.map((h, i) => <circle key={'h' + i} cx={h[0]} cy={h[1]} r={10 * s} fill="#f3ede1" stroke={INK} strokeWidth={2.5} />)}
			<circle cx={x} cy={y} r={16 * s} fill={OXW} stroke={INK} strokeWidth={2.5} />
			{deltas > 0.01 ? (
				<g opacity={deltas}>
					<Sx x={x - Math.cos(a) * 36 * s} y={y - Math.sin(a) * 36 * s + 10} text="δ−" size={30} color={DM} anchor="middle" weight={800} at={-1000} />
					<Sx x={x + Math.cos(a) * 58 * s} y={y + Math.sin(a) * 58 * s + 10} text="δ+" size={30} color={DP} anchor="middle" weight={800} at={-1000} />
				</g>
			) : null}
		</g>
	);
};
/** Angle that points a water's H toward (tx, ty) (hydrogen first) or its O toward it (oxygen first). */
export const faceAngle = (x: number, y: number, tx: number, ty: number, hFirst: boolean) => {
	const a = Math.atan2(ty - y, tx - x);
	return hFirst ? a : a + Math.PI;
};
/** Shortest-way angle interpolation. */
export const lerpAngle = (a: number, b: number, t: number) => {
	let d = ((b - a + Math.PI) % (2 * Math.PI)) - Math.PI;
	if (d < -Math.PI) d += 2 * Math.PI;
	return a + d * t;
};
/** A zigzag carbon chain of n carbons from (x, y) at angle ang; band shades the non-polar part light blue. An OH end optional. */
export const Chain2: React.FC<{x: number; y: number; n: number; ang?: number; step?: number; o?: number; band?: boolean; oh?: boolean; ohRing?: number; r?: number}> = ({x, y, n, ang = 0, step = 34, o = 1, band = true, oh = false, ohRing = 0, r = 9}) => {
	if (o <= 0.005 || n <= 0) return null;
	const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
	const pts = Array.from({length: n}, (_, i) => [x + ux * i * step + nx * (i % 2 ? -12 : 12), y + uy * i * step + ny * (i % 2 ? -12 : 12)] as [number, number]);
	const ohP: [number, number] = [x + ux * n * step + nx * (n % 2 ? -12 : 12), y + uy * n * step + ny * (n % 2 ? -12 : 12)];
	const end = pts[n - 1];
	return (
		<g opacity={o}>
			{band ? <line x1={pts[0][0] - ux * 14} y1={pts[0][1] - uy * 14} x2={end[0] + ux * 14} y2={end[1] + uy * 14} stroke={DISP_F} strokeWidth={46} strokeLinecap="round" /> : null}
			{band ? <line x1={pts[0][0] - ux * 14} y1={pts[0][1] - uy * 14} x2={end[0] + ux * 14} y2={end[1] + uy * 14} stroke={DISP_S} strokeWidth={2} strokeDasharray="6 6" opacity={0.9} /> : null}
			{pts.slice(1).map((p, i) => <line key={i} x1={pts[i][0]} y1={pts[i][1]} x2={p[0]} y2={p[1]} stroke={INK} strokeWidth={5} strokeLinecap="round" />)}
			{oh ? <line x1={end[0]} y1={end[1]} x2={ohP[0]} y2={ohP[1]} stroke={INK} strokeWidth={5} /> : null}
			{pts.map((p, i) => <circle key={'c' + i} cx={p[0]} cy={p[1]} r={r} fill="#4a4540" stroke={INK} strokeWidth={2} />)}
			{oh ? (
				<g>
					<circle cx={ohP[0]} cy={ohP[1]} r={r + 3} fill={OXW} stroke={INK} strokeWidth={2} />
					<circle cx={ohP[0] + ux * 22 + nx * 12} cy={ohP[1] + uy * 22 + ny * 12} r={r - 1} fill="#f3ede1" stroke={INK} strokeWidth={2} />
					{ohRing > 0.01 ? <circle cx={ohP[0] + ux * 8} cy={ohP[1] + uy * 8} r={30} fill="none" stroke="#5b2aa8" strokeWidth={4} opacity={ohRing} /> : null}
				</g>
			) : null}
		</g>
	);
};
/** Carbon (and O-H) points of a Chain2, for keeping other molecules clear of it. */
export const chainPts = (x: number, y: number, n: number, ang = 0, step = 34, oh = false): [number, number][] => {
	const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
	return Array.from({length: n + (oh ? 1 : 0)}, (_, i) => [x + ux * i * step + nx * (i % 2 ? -12 : 12), y + uy * i * step + ny * (i % 2 ? -12 : 12)] as [number, number]);
};
/** Opacity for a molecule at p: 0 when any of pts is within d (it has been pushed aside), 1 when clear by d + 20. */
export const clearOf = (p: [number, number], pts: [number, number][], d = 44) => {
	const m = Math.min(...pts.map(q => Math.hypot(p[0] - q[0], p[1] - q[1])));
	return clamp01((m - d) / 20);
};
/** End point of a Chain2 (where its O-H sits). */
export const chainEnd = (x: number, y: number, n: number, ang = 0, step = 34): [number, number] => {
	const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
	return [x + ux * n * step + nx * (n % 2 ? -12 : 12), y + uy * n * step + ny * (n % 2 ? -12 : 12)];
};

// ---------- the trade ledger ----------
export type LedgerRow = {give: string; form: string; tilt: number; verdict?: string; at: number; out?: number; verdictColor?: string};
export const LEDGER = {y: 196, h: 128, gx0: 96, gx1: 700, ax0: 720, ax1: 1200, fx0: 1220, fx1: 1824};
/** The balance-arm icon: tilt -1 (given-up side heavy, left down) to 0 (level). */
export const Arm: React.FC<{cx: number; cy: number; tilt: number; w?: number}> = ({cx, cy, tilt, w = 200}) => {
	const a = tilt * 0.32;
	const dx = Math.cos(a) * w / 2, dy = -Math.sin(a) * w / 2;
	return (
		<g>
			<path d={`M${cx - 16},${cy + 40} L${cx + 16},${cy + 40} L${cx},${cy + 4} Z`} fill={INK} />
			<line x1={cx - dx} y1={cy - dy} x2={cx + dx} y2={cy + dy} stroke={INK} strokeWidth={6} strokeLinecap="round" />
			<circle cx={cx - dx} cy={cy - dy + 14} r={14} fill={CARD_F} stroke={GIVE_T} strokeWidth={4} />
			<circle cx={cx + dx} cy={cy + dy + 14} r={14} fill={CARD_F} stroke={FORM_T} strokeWidth={4} />
		</g>
	);
};
/** The ledger strip; rows are cases that replace each other in time (each fades in at `at`, out at `out`). */
export const Ledger: React.FC<{rows: LedgerRow[]; o?: number; size?: number}> = ({rows, o = 1, size = 34}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const L = LEDGER;
	// the arm follows the latest row that has arrived
	let tilt = 0;
	for (const r of rows) if (f >= r.at) tilt = lerp(tilt, r.tilt, smooth(prog(f, r.at, 20)));
	return (
		<g opacity={o}>
			<rect x={L.gx0} y={L.y} width={L.gx1 - L.gx0} height={L.h} rx={14} fill={CARD_F} stroke={GIVE_T} strokeWidth={3.5} />
			<rect x={L.fx0} y={L.y} width={L.fx1 - L.fx0} height={L.h} rx={14} fill={CARD_F} stroke={FORM_T} strokeWidth={3.5} />
			<Sx x={L.gx0 + 20} y={L.y + 38} text="given up (energy in)" size={28} color={GIVE_T} weight={800} at={-1000} />
			<Sx x={L.fx0 + 20} y={L.y + 38} text="formed (energy out)" size={28} color={FORM_T} weight={800} at={-1000} />
			<Arm cx={(L.ax0 + L.ax1) / 2} cy={L.y + 44} tilt={tilt} />
			{rows.map((r, i) => {
				const v = vis(f, r.at, r.out);
				if (v <= 0.005) return null;
				return (
					<g key={i} opacity={v}>
						<Sx x={L.gx0 + 20} y={L.y + 96} text={r.give} size={size} color={INK} weight={800} at={-1000} />
						<Sx x={L.fx0 + 20} y={L.y + 96} text={r.form} size={size} color={INK} weight={800} at={-1000} />
						{r.verdict ? <Sx x={(L.ax0 + L.ax1) / 2} y={L.y + L.h - 6} text={r.verdict} size={28} color={r.verdictColor ?? INK} anchor="middle" weight={800} at={-1000} /> : null}
					</g>
				);
			})}
		</g>
	);
};

// ---------- a solubility bar ----------
export const SolBar: React.FC<{x: number; base: number; w: number; h: number; color: string; label: string; sub?: string; at?: number; brk?: boolean; grow?: number}> = ({x, base, w, h, color, label, sub, at = -1000, brk = false, grow = 1}) => {
	const f = useCurrentFrame();
	const o = prog(f, at, 12);
	if (o <= 0.005) return null;
	const hh = Math.max(4, h * clamp01(grow));
	return (
		<g opacity={o}>
			<rect x={x} y={base - hh} width={w} height={hh} rx={6} fill={color} stroke={INK} strokeWidth={3} />
			{brk ? <path d={`M${x - 10},${base - hh * 0.55} l${w + 20},-14 M${x - 10},${base - hh * 0.55 + 16} l${w + 20},-14`} stroke={CARD_F} strokeWidth={8} /> : null}
			<Sx x={x + w / 2} y={base - hh - 46} text={label} size={36} color={INK} anchor="middle" weight={800} at={-1000} />
			{sub ? <Sx x={x + w / 2} y={base - hh - 12} text={sub} size={30} color={INK} anchor="middle" weight={700} at={-1000} /> : null}
		</g>
	);
};
