// Drawing parts for Y11 Chem M1 V25 (covalent networks). Reuses the V21 parts (and through them the V14 to V01 chains:
// text, chips, framed answers, pen marks, plates, readouts, the question card, the pause ring) read-only.
// New here, all coded (V26 and V27 import them read-only):
// - Net3: an ink ball-and-stick for any element set (C charcoal, Si tan, O red-brown, H, halogens, S, N), using the
//   projection maths of the M7 kit (rotate3, project3), painter-sorted by depth, solid at every depth (no ghosts);
// - structure builders: a diamond fragment (29 C, tetrahedral), graphite sheets (hexagons, sheets 2.36 bond lengths
//   apart, AB stacked), an SiO2 fragment (Si on diamond sites, O between each Si pair), SiC, C60 (the truncated
//   icosahedron), CO2, water and methane;
// - Lens: a round paper window with an ink rim that clips what it shows;
// - MohsBar, PropTable (hardness, conducts?, on strong heating), HSlider (a labelled control with a knob),
//   BoilStrip (the vertical boiling point strip with the dashed 25 °C line and marks that drop to their values).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rotate3} from '../chem-m7-c01/molecules';
import type {Vec3} from '../chem-m7-c01/molecules';
import {INK, INK_SOFT, Sx, clamp01, lerp, prog, smooth, vis} from '../chem-y11-m1-v21/parts';
import {MOHS, T} from './common';

export * from '../chem-y11-m1-v21/parts';
export type {Vec3};

// ---------- colour roles (design Decisions, fixed for the whole video) ----------
export const CHAR = '#4a4540', CHAR_HI = '#6e675f';
export const SI_F = '#c9a06a', SI_HI = '#e6cb9d', SI_T = '#8a5f22';
export const OX_F = '#b5583c', OX_HI = '#d88a6e', OX_T = '#8f3f26';
export const BLUE = '#2f6fd0', BLUE_T = '#1f4f9e';
export const TERRA = '#c4582f', TERRA_T = '#a8421c';
export const WEAK = '#4f5862';
export const VIOL_T = '#5b2aa8', VIOL_F = '#b9a2e6';
export const GREEN_T = '#2f8a5b', RED_T = '#c4362f', NAVY_T = '#24407a';
export const CARD_F = '#fffdf8';

// ---------- 3D ball and stick ----------
export type El3 = 'C' | 'Si' | 'O' | 'H' | 'F' | 'Cl' | 'Br' | 'I' | 'S' | 'N';
export type A3 = {el: El3; p: Vec3};
export type Net = {atoms: A3[]; bonds: [number, number][]; orders?: number[]};
export const STY: Record<El3, {r: number; fill: string; hi: string}> = {
	C: {r: 30, fill: CHAR, hi: CHAR_HI},
	Si: {r: 34, fill: SI_F, hi: SI_HI},
	O: {r: 27, fill: OX_F, hi: OX_HI},
	H: {r: 18, fill: '#f3ede1', hi: '#ffffff'},
	F: {r: 25, fill: '#a7cf5a', hi: '#cfe79a'},
	Cl: {r: 32, fill: '#4f9a4f', hi: '#8cc58a'},
	Br: {r: 36, fill: '#a4522a', hi: '#d38a5e'},
	I: {r: 42, fill: '#6b3fa0', hi: '#a283cf'},
	S: {r: 34, fill: '#e0b92a', hi: '#f3dd85'},
	N: {r: 28, fill: '#3a63c4', hi: '#89a6e6'},
};
export type NetView = {cx: number; cy: number; u: number; yaw: number; pitch: number};
const CAM = 4.2;
/** Screen position (and depth) of a 3D point in a view. Points are first scaled by 1/span so the camera works. */
export const projP = (p: Vec3, v: NetView, span = 4) => {
	const q = rotate3([p[0] / span, p[1] / span, p[2] / span], v.yaw, v.pitch);
	const s = CAM / (CAM - q[2]);
	return {x: v.cx + q[0] * v.u * span * s, y: v.cy - q[1] * v.u * span * s, s, z: q[2]};
};
export const Net3: React.FC<{
	net: Net; v: NetView; span?: number; o?: number; atomO?: (i: number) => number; bondO?: (k: number) => number; bondColor?: (k: number) => string | undefined;
	bondW?: (k: number) => number; ring?: (i: number) => string | undefined; shift?: (i: number) => Vec3; scaleR?: number; rScale?: number;
}> = ({net, v, span = 4, o = 1, atomO, bondO, bondColor, bondW, ring, shift, scaleR = 1, rScale}) => {
	if (o <= 0.01) return null;
	const P = net.atoms.map((a, i) => {
		const d = shift ? shift(i) : ([0, 0, 0] as Vec3);
		return projP([a.p[0] + d[0], a.p[1] + d[1], a.p[2] + d[2]], v, span);
	});
	const k0 = rScale ?? v.u / 90;
	const items: {d: number; el: React.ReactNode}[] = [];
	net.bonds.forEach(([a, b], k) => {
		const bo = (bondO ? bondO(k) : 1) * Math.min(atomO ? atomO(a) : 1, atomO ? atomO(b) : 1);
		if (bo <= 0.01) return;
		const pa = P[a], pb = P[b];
		const ord = net.orders?.[k] ?? 1;
		const sw = (bondW ? bondW(k) : 7) * ((pa.s + pb.s) / 2) * Math.max(0.5, k0) * (ord > 1 ? 0.62 : 1);
		const L = Math.hypot(pb.x - pa.x, pb.y - pa.y) || 1;
		const nx = (-(pb.y - pa.y) / L) * sw * 1.3, ny = ((pb.x - pa.x) / L) * sw * 1.3;
		const offs = ord === 1 ? [0] : ord === 2 ? [-0.5, 0.5] : [-1, 0, 1];
		const col = bondColor?.(k) ?? INK;
		items.push({d: (pa.z + pb.z) / 2 - 0.001, el: <g key={'b' + k} opacity={bo}>{offs.map((m, j) => <line key={j} x1={pa.x + nx * m} y1={pa.y + ny * m} x2={pb.x + nx * m} y2={pb.y + ny * m} stroke={col} strokeWidth={sw} strokeLinecap="round" />)}</g>});
	});
	net.atoms.forEach((a, i) => {
		const ao = atomO ? atomO(i) : 1;
		if (ao <= 0.01) return;
		const p = P[i];
		const st = STY[a.el];
		const r = st.r * p.s * Math.max(0.42, k0) * scaleR;
		const rc = ring?.(i);
		items.push({d: p.z, el: (
			<g key={'a' + i} opacity={ao}>
				<circle cx={p.x} cy={p.y} r={r} fill={st.fill} stroke={INK} strokeWidth={2.6 * Math.max(0.6, k0)} />
				<circle cx={p.x - r * 0.3} cy={p.y - r * 0.3} r={r * 0.22} fill={st.hi} />
				{rc ? <circle cx={p.x} cy={p.y} r={r + 9} fill="none" stroke={rc} strokeWidth={5} /> : null}
			</g>
		)});
	});
	return <g opacity={o}>{[...items].sort((x, y) => x.d - y.d).map(q => q.el)}</g>;
};

// ---------- structure builders (bond length 1) ----------
const dist3 = (a: Vec3, b: Vec3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const bondsAt = (pts: Vec3[], d = 1, tol = 0.02): [number, number][] => {
	const out: [number, number][] = [];
	for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (Math.abs(dist3(pts[i], pts[j]) - d) < tol) out.push([i, j]);
	return out;
};
/** Diamond-lattice sites within radius R (in cubic cells) of a site at the origin, scaled to bond length 1. Second value: which sublattice. */
export const diamondSites = (R: number): {p: Vec3; sub: 0 | 1}[] => {
	const B: Vec3[] = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]];
	const k = 1 / (Math.sqrt(3) / 4);
	const out: {p: Vec3; sub: 0 | 1}[] = [];
	for (let i = -3; i < 3; i++) for (let j = -3; j < 3; j++) for (let l = -3; l < 3; l++) for (const b of B) for (const sub of [0, 1] as const) {
		const o = sub ? 0.25 : 0;
		const p: Vec3 = [i + b[0] + o, j + b[1] + o, l + b[2] + o];
		if (Math.hypot(p[0], p[1], p[2]) <= R + 1e-9) out.push({p: [p[0] * k, p[1] * k, p[2] * k], sub});
	}
	return out;
};
/** Rotate so the centre atom's first bond points up (looks like the textbook tetrahedron). */
const UPR = (p: Vec3): Vec3 => {
	// rotate (1,1,1) onto (0,1,0): about the axis (1,0,-1)/√2 by acos(1/√3)
	const ax: Vec3 = [1 / Math.SQRT2, 0, -1 / Math.SQRT2];
	const th = Math.acos(1 / Math.sqrt(3));
	const c = Math.cos(th), s = Math.sin(th);
	const dot = ax[0] * p[0] + ax[1] * p[1] + ax[2] * p[2];
	const cr: Vec3 = [ax[1] * p[2] - ax[2] * p[1], ax[2] * p[0] - ax[0] * p[2], ax[0] * p[1] - ax[1] * p[0]];
	return [p[0] * c + cr[0] * s + ax[0] * dot * (1 - c), p[1] * c + cr[1] * s + ax[1] * dot * (1 - c), p[2] * c + cr[2] * s + ax[2] * dot * (1 - c)];
};
/** Diamond fragment: 29 carbons (R 0.9), the centre carbon at index of distance 0. */
export const diamondNet = (R = 0.9): Net => {
	const s = diamondSites(R).map(x => UPR(x.p));
	return {atoms: s.map(p => ({el: 'C' as El3, p})), bonds: bondsAt(s)};
};
/** SiO2 fragment: Si on diamond sites (R 0.8, 17 Si) and one O between each bonded Si pair. Si-O is 1 unit. */
export const sio2Net = (R = 0.8): Net => {
	const si = diamondSites(R).map(x => UPR(x.p)).map(p => [p[0] * 2, p[1] * 2, p[2] * 2] as Vec3);
	const atoms: A3[] = si.map(p => ({el: 'Si', p}));
	const bonds: [number, number][] = [];
	bondsAt(si, 2).forEach(([a, b]) => {
		const m: Vec3 = [(si[a][0] + si[b][0]) / 2, (si[a][1] + si[b][1]) / 2, (si[a][2] + si[b][2]) / 2];
		atoms.push({el: 'O', p: m});
		const o = atoms.length - 1;
		bonds.push([a, o], [o, b]);
	});
	return {atoms, bonds};
};
/** SiC fragment: diamond sites, one sublattice Si and the other C. */
export const sicNet = (R = 0.9): Net => {
	const s = diamondSites(R);
	const p = s.map(x => UPR(x.p));
	return {atoms: s.map((x, i) => ({el: (x.sub ? 'Si' : 'C') as El3, p: p[i]})), bonds: bondsAt(p)};
};
/** Hexagonal sheet points (2D, bond 1), pointy-top hexagons centred within radius Rc of the centre hexagon. */
export const hexSheet2 = (Rc: number): [number, number][] => {
	const pts: [number, number][] = [];
	const key = (x: number, y: number) => `${Math.round(x * 100)},${Math.round(y * 100)}`;
	const seen = new Set<string>();
	for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) {
		const cx = i * Math.sqrt(3) + j * (Math.sqrt(3) / 2), cy = j * 1.5;
		if (Math.hypot(cx, cy) > Rc + 1e-6) continue;
		for (let k = 0; k < 6; k++) {
			const x = cx + Math.sin((k * Math.PI) / 3), y = cy + Math.cos((k * Math.PI) / 3);
			const kk = key(x, y);
			if (!seen.has(kk)) { seen.add(kk); pts.push([x, y]); }
		}
	}
	return pts;
};
export const SHEET_GAP = 2.36;
/** Graphite: n sheets in the x-z plane, stacked down the y axis from the top, AB stacked. sheetOf[i] gives each atom's sheet. */
export const graphiteNet = (n: number, Rc = 1.8): Net & {sheetOf: number[]; centre: number} => {
	const base = hexSheet2(Rc);
	const atoms: A3[] = [], sheetOf: number[] = [];
	const bonds: [number, number][] = [];
	for (let s = 0; s < n; s++) {
		const off = s % 2 ? 1 : 0;
		const y = ((n - 1) / 2 - s) * SHEET_GAP;
		const i0 = atoms.length;
		base.forEach(([x, z]) => { atoms.push({el: 'C', p: [x, y, z + off - 0.5]}); sheetOf.push(s); });
		const pts = base.map(([x, z]) => [x, 0, z] as Vec3);
		bondsAt(pts).forEach(([a, b]) => bonds.push([i0 + a, i0 + b]));
	}
	// the ringed carbon: in the top sheet, nearest the middle
	let centre = 0, best = 1e9;
	atoms.forEach((a, i) => { if (sheetOf[i] === 0) { const d = Math.hypot(a.p[0], a.p[2] + 0.2); if (d < best) { best = d; centre = i; } } });
	return {atoms, bonds, sheetOf, centre};
};
/** C60: the truncated icosahedron (cyclic permutations of the standard coordinates), scaled to bond 1. */
export const c60Net = (): Net => {
	const ph = (1 + Math.sqrt(5)) / 2;
	const seeds: Vec3[] = [[0, 1, 3 * ph], [1, 2 + ph, 2 * ph], [ph, 2, 2 * ph + 1]];
	const pts: Vec3[] = [];
	const has = (p: Vec3) => pts.some(q => dist3(p, q) < 1e-6);
	for (const s of seeds) for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) {
		const b: Vec3 = [s[0] * sx, s[1] * sy, s[2] * sz];
		for (const p of [b, [b[1], b[2], b[0]] as Vec3, [b[2], b[0], b[1]] as Vec3]) if (!has(p)) pts.push(p);
	}
	const sc = pts.map(p => [p[0] / 2, p[1] / 2, p[2] / 2] as Vec3);
	return {atoms: sc.map(p => ({el: 'C' as El3, p})), bonds: bondsAt(sc)};
};
/** CO2 (O=C=O, C=O 1.0) centred at the origin, along x. */
export const co2Net = (): Net => ({atoms: [{el: 'O', p: [-1.05, 0, 0]}, {el: 'C', p: [0, 0, 0]}, {el: 'O', p: [1.05, 0, 0]}], bonds: [[0, 1], [1, 2]], orders: [2, 2]});
/** Water: O at the origin, two H at 104.5°, O-H 0.8. */
export const waterNet = (): Net => {
	const a = (104.5 / 2) * (Math.PI / 180);
	return {atoms: [{el: 'O', p: [0, 0.2, 0]}, {el: 'H', p: [-0.8 * Math.sin(a), 0.2 - 0.8 * Math.cos(a), 0]}, {el: 'H', p: [0.8 * Math.sin(a), 0.2 - 0.8 * Math.cos(a), 0]}], bonds: [[0, 1], [0, 2]]};
};
/** Methane: C at the origin, four H tetrahedral, C-H 0.85. */
export const methaneNet = (): Net => {
	const d: Vec3[] = [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]];
	return {atoms: [{el: 'C', p: [0, 0, 0]}, ...d.map(v => ({el: 'H' as El3, p: [v[0] * 0.85, v[1] * 0.85, v[2] * 0.85] as Vec3}))], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]]};
};
/** Index of the atom nearest the origin, and its bonded neighbours. */
export const centreOf = (net: Net) => net.atoms.reduce((b, a, i) => (Math.hypot(...a.p) < Math.hypot(...net.atoms[b].p) ? i : b), 0);
export const nbrs = (net: Net, i: number) => net.bonds.flatMap(([a, b], k) => (a === i ? [{j: b, k}] : b === i ? [{j: a, k}] : []));
/** Graph distance (in bonds) of every atom from atom i. */
export const hops = (net: Net, i: number) => {
	const d = net.atoms.map(() => 1e9);
	d[i] = 0;
	const q = [i];
	while (q.length) { const a = q.shift() as number; for (const {j} of nbrs(net, a)) if (d[j] > d[a] + 1) { d[j] = d[a] + 1; q.push(j); } }
	return d;
};

// ---------- the lens ----------
export const Lens: React.FC<{id: string; cx: number; cy: number; r: number; o?: number; stroke?: string; fill?: string; children?: React.ReactNode}> = ({id, cx, cy, r, o = 1, stroke = INK, fill = CARD_F, children}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<defs><clipPath id={id}><circle cx={cx} cy={cy} r={r - 3} /></clipPath></defs>
		<circle cx={cx} cy={cy} r={r} fill={fill} />
		<g clipPath={`url(#${id})`}>{children}</g>
		<circle cx={cx} cy={cy} r={r} fill="none" stroke={stroke} strokeWidth={5} />
	</g>
));

// ---------- the Mohs bar ----------
export type MohsG = {x0: number; x1: number; y: number};
export const mx = (g: MohsG, v: number) => g.x0 + ((v - 1) / 9) * (g.x1 - g.x0);
export const MohsBar: React.FC<{g: MohsG; at?: number; out?: number; title?: boolean}> = ({g, at = -1000, out, title = true}) => {
	const f = useCurrentFrame();
	const o = vis(f, at, out);
	if (o <= 0.005) return null;
	const p = smooth(prog(f, at, 20));
	return (
		<g opacity={o}>
			{title ? <Sx x={g.x0 - 10} y={g.y - 70} text="Mohs scale (scratch test, 1 to 10)" size={30} color={INK} weight={800} at={-1000} /> : null}
			<rect x={g.x0} y={g.y - 9} width={(g.x1 - g.x0) * p} height={18} rx={9} fill="#e9e1d1" stroke={INK} strokeWidth={3} />
			{Array.from({length: 10}, (_, i) => i + 1).map(v => (
				<g key={v} opacity={clamp01((p * 10 - v + 1))}>
					<line x1={mx(g, v)} x2={mx(g, v)} y1={g.y + 9} y2={g.y + 20} stroke={INK} strokeWidth={3} />
					<Sx x={mx(g, v)} y={g.y + 50} text={String(v)} size={28} color={INK} anchor="middle" weight={700} at={-1000} />
				</g>
			))}
		</g>
	);
};
/** A Mohs marker: a dropped pin and its label above the bar. */
export const MohsMark: React.FC<{g: MohsG; v: number; label: string; at: number; out?: number; color?: string; size?: number; dy?: number}> = ({g, v, label, at, out, color = INK, size = 32, dy = 0}) => {
	const f = useCurrentFrame();
	const o = vis(f, at, out);
	if (o <= 0.005) return null;
	const x = mx(g, v);
	const drop = (1 - smooth(prog(f, at, 14))) * -24;
	return (
		<g opacity={o} transform={`translate(0,${drop})`}>
			<path d={`M${x},${g.y - 12} l-12,-20 l24,0 z`} fill={color} />
			<line x1={x} x2={x} y1={g.y - 32} y2={g.y - 30 - 8 + dy} stroke={color} strokeWidth={3} />
			<Sx x={x} y={g.y - 44 + dy} text={label} size={size} color={color} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};
export {MOHS};

// ---------- the property table (from scene 3) ----------
export type TRow = {name: string; cells: [string, string, string]; at: number; colors?: [string?, string?, string?]; nameColor?: string; cellAt?: [number?, number?, number?]};
export const TABLE_X = [110, 380, 760, 1140];
export const PropTable: React.FC<{y: number; rows: TRow[]; o?: number; size?: number; rh?: number; hi?: number}> = ({y, rows, o = 1, size = 32, rh = 58, hi}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const W = 1820 - 96;
	const n = rows.length;
	return (
		<g opacity={o}>
			<rect x={96} y={y - 44} width={W} height={56 + n * rh} rx={14} fill={CARD_F} stroke="rgba(60,45,20,0.28)" strokeWidth={3} />
			{['hardness', 'conducts?', 'on strong heating (normal pressure)'].map((h, i) => <Sx key={h} x={TABLE_X[i + 1]} y={y} text={h} size={28} color={INK_SOFT} weight={800} at={-1000} />)}
			<line x1={110} x2={1806} y1={y + 14} y2={y + 14} stroke="rgba(60,45,20,0.28)" strokeWidth={2} />
			{rows.map((r, i) => {
				const ry = y + 14 + (i + 1) * rh - 16;
				const ro = prog(f, r.at, 12);
				if (ro <= 0.005) return null;
				return (
					<g key={r.name} opacity={ro}>
						{hi === i ? <rect x={102} y={ry - size - 6} width={W - 12} height={size + 24} rx={8} fill="#f8e8c8" /> : null}
						<Sx x={TABLE_X[0]} y={ry} text={r.name} size={size + 2} color={r.nameColor ?? INK} weight={800} at={-1000} />
						{r.cells.map((c, k) => <Sx key={k} x={TABLE_X[k + 1]} y={ry} text={c} size={size} color={r.colors?.[k] ?? INK} weight={800} at={r.cellAt?.[k] ?? r.at + k * 8} />)}
					</g>
				);
			})}
		</g>
	);
};

// ---------- a horizontal control ----------
export const HSlider: React.FC<{x0: number; x1: number; y: number; v: number; label: string; color?: string; zone?: {from: number; text: string}; ends?: [string, string]; o?: number}> = ({x0, x1, y, v, label, color = INK, zone, ends, o = 1}) => {
	if (o <= 0.005) return null;
	const kx = lerp(x0, x1, clamp01(v));
	return (
		<g opacity={o}>
			<Sx x={x0} y={y - 34} text={label} size={30} color={color} weight={800} at={-1000} />
			<rect x={x0} y={y - 7} width={x1 - x0} height={14} rx={7} fill="#e9e1d1" stroke={INK} strokeWidth={2.5} />
			{zone ? <rect x={lerp(x0, x1, zone.from)} y={y - 7} width={(x1 - x0) * (1 - zone.from)} height={14} rx={7} fill={TERRA} opacity={0.85} /> : null}
			<rect x={x0} y={y - 7} width={kx - x0} height={14} rx={7} fill={color} opacity={0.5} />
			<circle cx={kx} cy={y} r={17} fill={CARD_F} stroke={color} strokeWidth={5} />
			{ends ? <><Sx x={x0} y={y + 44} text={ends[0]} size={28} color={INK} weight={700} at={-1000} /><Sx x={x1} y={y + 44} text={ends[1]} size={28} color={INK} anchor="end" weight={700} at={-1000} /></> : null}
		</g>
	);
};

// ---------- the boiling point strip (M7 C03 style, larger type) ----------
export type StripG = {x: number; top: number; bot: number; tmin: number; tmax: number};
export const STRIP25: StripG = {x: 1060, top: 350, bot: 900, tmin: -200, tmax: 150};
export const sty = (g: StripG, t: number) => g.bot - ((t - g.tmin) / (g.tmax - g.tmin)) * (g.bot - g.top);
export const BoilStrip: React.FC<{g?: StripG; at?: number; out?: number; o?: number; ticks?: number[]; roomRight?: boolean}> = ({g = STRIP25, at = -1000, out, o = 1, ticks = [-200, -150, -100, -50, 0, 50, 100, 150], roomRight = false}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out) * o;
	if (v <= 0.005) return null;
	const ry = sty(g, T.room);
	return (
		<g opacity={v}>
			<Sx x={g.x} y={g.top - 34} text="boiling point (°C)" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
			<line x1={g.x} y1={g.top} x2={g.x} y2={g.bot} stroke={INK} strokeWidth={5} strokeLinecap="round" />
			{ticks.map(t => (
				<g key={t}>
					<line x1={g.x - 14} x2={g.x} y1={sty(g, t)} y2={sty(g, t)} stroke={INK} strokeWidth={3} />
					<Sx x={g.x - 22} y={sty(g, t) + 10} text={String(t).replace('-', '−')} size={28} color={INK} anchor="end" weight={700} at={-1000} />
				</g>
			))}
			<line x1={roomRight ? g.x - 20 : g.x - 130} x2={roomRight ? g.x + 110 : g.x + 30} y1={ry} y2={ry} stroke={NAVY_T} strokeWidth={3.5} strokeDasharray="12 8" />
			<Sx x={roomRight ? g.x + 120 : g.x - 140} y={ry + 10} text="25 °C" size={30} color={NAVY_T} anchor={roomRight ? 'start' : 'end'} weight={800} at={-1000} />
		</g>
	);
};
/** A boiling point mark that drops from the top of the strip to its value, with its label to the right. */
export const StripMark: React.FC<{g?: StripG; t: number; label: string; at: number; out?: number; color?: string; size?: number; dx?: number; dy?: number}> = ({g = STRIP25, t, label, at, out, color = TERRA_T, size = 36, dx = 30, dy = 0}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out);
	if (v <= 0.005) return null;
	const y = lerp(g.top, sty(g, t), smooth(prog(f, at, 22)));
	return (
		<g opacity={v}>
			<circle cx={g.x} cy={y} r={13} fill={color} stroke={INK} strokeWidth={2.5} />
			<line x1={g.x + 14} x2={g.x + dx - 6} y1={y} y2={y + dy} stroke={color} strokeWidth={3} />
			<Sx x={g.x + dx} y={y + dy + size * 0.36} text={label} size={size} color={color} weight={800} at={-1000} />
		</g>
	);
};

// ---------- small marks ----------
/** A blue free electron dot. */
export const EDot: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 9, o = 1}) => (o <= 0.005 ? null : <circle cx={x} cy={y} r={r} fill={BLUE} stroke={BLUE_T} strokeWidth={2} opacity={o} />);
/** A coded scratch line from a to b that draws to `stop` (0..1) of its length, ending in a red stop bar if stopped. */
export const Scratch: React.FC<{a: [number, number]; b: [number, number]; at: number; stop?: number; color?: string; out?: number}> = ({a, b, at, stop = 1, color = '#8a8478', out}) => {
	const f = useCurrentFrame();
	const o = vis(f, at, out, 8);
	if (o <= 0.005) return null;
	const p = smooth(prog(f, at, 26)) * stop;
	const x = lerp(a[0], b[0], p), y = lerp(a[1], b[1], p);
	const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
	const done = stop < 1 && prog(f, at + 26, 8);
	return (
		<g opacity={o}>
			<line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={color} strokeWidth={6} strokeLinecap="round" strokeDasharray="4 7" />
			{done ? <line x1={x + Math.cos(ang) * 30} y1={y + Math.sin(ang) * 30} x2={x - Math.cos(ang) * 30} y2={y - Math.sin(ang) * 30} stroke={RED_T} strokeWidth={9} strokeLinecap="round" opacity={done} /> : null}
		</g>
	);
};
/** A dotted weak-attraction line (grey-ink, solid strength). */
export const WeakLine: React.FC<{a: [number, number]; b: [number, number]; o?: number; color?: string; width?: number}> = ({a, b, o = 1, color = WEAK, width = 4}) => (o <= 0.005 ? null : <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={width} strokeDasharray="3 9" strokeLinecap="round" opacity={o} />);
