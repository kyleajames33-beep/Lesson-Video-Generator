// Drawing parts for Y11 Chem M1 V26 (intermolecular forces). Reuses the V25 parts read-only (Net3, Lens, the boiling
// point strip, readouts, chips, framed answers, pen marks, plates). New here, all coded:
// - force colours (dispersion light blue, dipole-dipole orange, hydrogen bonds violet; delta-minus red, delta-plus blue)
//   and FLine, a dotted attraction line in a force colour;
// - Cloud: an electron cloud over a molecule (pale blue fill with a solid blue rim) that can slosh to one side, with
//   the temporary delta labels;
// - molecule builders for the halogens, CH3F, CH3OH, H2S, HF, HCl and the three 26-electron molecules (from the M7 kit);
// - Lobes (violet lone pairs), DipoleArrow (the red resultant arrow with its crossed tail), ETag ("10 e-").
import React from 'react';
import {alkane3d, ethanol3d, methoxymethane3d} from '../chem-m7-c01/molecules';
import type {Mol3} from '../chem-m7-c01/molecules';
import {INK, Sx, projP} from '../chem-y11-m1-v25/parts';
import type {El3, Net, NetView, StripG, Vec3} from '../chem-y11-m1-v25/parts';

export * from '../chem-y11-m1-v25/parts';

// ---------- force colours (design Decisions, fixed for the whole video) ----------
export const DISP_S = '#3d8fd0', DISP_T = '#1f6fb2', DISP_F = '#d6e8f8';
export const DD_S = '#e07b12', DD_T = '#a35400';
export const HB_S = '#7a4fb0', HB_T = '#5b2aa8';
export const DM = '#1f4f9e', DP = '#c4362f'; // series convention: δ+ red, δ− blue (root ruling 1 Dec 2026)
export const STRIP26: StripG = {x: 1640, top: 300, bot: 880, tmin: -200, tmax: 200};
export const TICKS26 = [-200, -100, 0, 100, 200];

/** A dotted attraction line in a force colour. */
export const FLine: React.FC<{a: [number, number]; b: [number, number]; color: string; o?: number; width?: number; dash?: string}> = ({a, b, color, o = 1, width = 5, dash = '2 10'}) => (o <= 0.005 ? null : <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" opacity={o} />);
/** An electron cloud (ellipse) that can slosh: s from -1 (left heavy) to 1 (right heavy). Delta labels optional. */
export const Cloud: React.FC<{cx: number; cy: number; rx: number; ry: number; s?: number; o?: number; deltas?: number; size?: number}> = ({cx, cy, rx, ry, s = 0, o = 1, deltas = 0, size = 40}) => {
	if (o <= 0.005) return null;
	const sh = s * rx * 0.38;
	return (
		<g opacity={o}>
			<ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={DISP_F} stroke={DISP_S} strokeWidth={3.5} />
			<ellipse cx={cx + sh} cy={cy} rx={rx * (0.62 + Math.abs(s) * 0.05)} ry={ry * 0.7} fill="#a9cdef" opacity={0.9} />
			{deltas > 0.01 && Math.abs(s) > 0.05 ? (
				<g opacity={deltas}>
					<Sx x={cx + Math.sign(s) * rx * 0.72} y={cy - ry - 14} text="δ−" size={size} color={DM} anchor="middle" weight={800} at={-1000} />
					<Sx x={cx - Math.sign(s) * rx * 0.72} y={cy - ry - 14} text="δ+" size={size} color={DP} anchor="middle" weight={800} at={-1000} />
				</g>
			) : null}
		</g>
	);
};

// ---------- molecules ----------
const tetFrom = (dir: Vec3): Vec3[] => {
	// three directions completing a tetrahedron with `dir` (dir along +x or -x)
	const sx = Math.sign(dir[0]) || 1;
	return [[-0.333 * sx, 0.943, 0], [-0.333 * sx, -0.471, 0.816], [-0.333 * sx, -0.471, -0.816]];
};
const sc3 = (v: Vec3, k: number): Vec3 => [v[0] * k, v[1] * k, v[2] * k];
const add3 = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
/** A diatomic molecule along x; bond length d. */
export const diatomic = (el: El3, d = 1.1, el2?: El3): Net => ({atoms: [{el, p: [-d / 2, 0, 0]}, {el: el2 ?? el, p: [d / 2, 0, 0]}], bonds: [[0, 1]]});
/** Halogen bond lengths for the drawn models (grow with the atom). */
export const HAL_D: Record<string, number> = {F: 1.05, Cl: 1.45, Br: 1.65, I: 1.95};
/** CH3X with C at the origin and X along +x. */
export const ch3x = (x: El3, d = 1.15): Net => {
	const atoms = [{el: 'C' as El3, p: [0, 0, 0] as Vec3}, {el: x, p: [d, 0, 0] as Vec3}, ...tetFrom([1, 0, 0]).map(v => ({el: 'H' as El3, p: sc3(v, 0.78)}))];
	return {atoms, bonds: [[0, 1], [0, 2], [0, 3], [0, 4]]};
};
/** Methanol: C at (-0.65, 0, 0), O at (0.6, 0, 0), the O-H hydrogen below right. Atom 1 is O, atom 2 is the O-H H. */
export const METHANOL_LP: Vec3[] = [[0.35, 0.8, 0.5], [0.35, 0.8, -0.5]];
export const methanolNet = (): Net => {
	const C: Vec3 = [-0.65, 0, 0], O: Vec3 = [0.6, 0, 0];
	const atoms = [{el: 'C' as El3, p: C}, {el: 'O' as El3, p: O}, {el: 'H' as El3, p: add3(O, [0.25, -0.62, 0])}, ...tetFrom([1, 0, 0]).map(v => ({el: 'H' as El3, p: add3(C, sc3(v, 0.75))}))];
	return {atoms, bonds: [[0, 1], [1, 2], [0, 3], [0, 4], [0, 5]]};
};
/** A bent X-H2 molecule (water or H2S): X at the origin, H below at the given angle. Lone pairs point up. */
export const bentNet = (x: El3, angle: number, d: number): Net => {
	const a = (angle / 2) * (Math.PI / 180);
	return {atoms: [{el: x, p: [0, 0.25, 0]}, {el: 'H', p: [-d * Math.sin(a), 0.25 - d * Math.cos(a), 0]}, {el: 'H', p: [d * Math.sin(a), 0.25 - d * Math.cos(a), 0]}], bonds: [[0, 1], [0, 2]]};
};
export const water26 = () => bentNet('O', 104.5, 0.8);
export const h2s26 = () => bentNet('S', 92, 1.05);
/** From the M7 kit's Mol3 (C, H, O only). */
export const fromMol3 = (m: Mol3): Net => ({atoms: m.atoms.map(a => ({el: a.el as El3, p: a.p})), bonds: m.bonds, orders: m.orders});
export const propaneNet = () => fromMol3(alkane3d(3));
export const dmeNet = () => fromMol3(methoxymethane3d());
export const ethanolNet = () => fromMol3(ethanol3d());

/** Screen point of a molecule's atom (or of an offset from it). */
export const atomXY = (net: Net, i: number, v: NetView, off: Vec3 = [0, 0, 0]): [number, number] => {
	const q = projP(add3(net.atoms[i].p, off), v);
	return [q.x, q.y];
};
/** Two violet lone-pair lobes at screen point p, pointing along the screen directions given (unit vectors). */
export const Lobes: React.FC<{p: [number, number]; dirs: [number, number][]; o?: number; r?: number; hi?: number}> = ({p, dirs, o = 1, r = 36, hi = 0}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		{dirs.map(([dx, dy], i) => {
			const cx = p[0] + dx * r, cy = p[1] + dy * r;
			const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
			return <ellipse key={i} cx={cx} cy={cy} rx={18} ry={11} fill={hi > 0.5 && i === 0 ? '#9d7fd6' : '#c9b6ee'} stroke={HB_T} strokeWidth={3} transform={`rotate(${ang},${cx},${cy})`} />;
		})}
	</g>
));
/** The resultant dipole arrow: from a (delta-plus end, crossed tail) to b (delta-minus end). */
export const DipoleArrow: React.FC<{a: [number, number]; b: [number, number]; o?: number; color?: string}> = ({a, b, o = 1, color = '#c4362f'}) => {
	if (o <= 0.005) return null;
	const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
	const t: [number, number] = [a[0] + ux * 18, a[1] + uy * 18];
	return (
		<g opacity={o}>
			<line x1={a[0]} y1={a[1]} x2={b[0] - ux * 10} y2={b[1] - uy * 10} stroke={color} strokeWidth={6} strokeLinecap="round" />
			<line x1={t[0] - uy * 13} y1={t[1] + ux * 13} x2={t[0] + uy * 13} y2={t[1] - ux * 13} stroke={color} strokeWidth={6} strokeLinecap="round" />
			<path d={`M${b[0]},${b[1]} L${b[0] - ux * 22 - uy * 12},${b[1] - uy * 22 + ux * 12} L${b[0] - ux * 22 + uy * 12},${b[1] - uy * 22 - ux * 12} Z`} fill={color} />
		</g>
	);
};
/** Electron count tag, e.g. "18 e-". */
export const ETag: React.FC<{x: number; y: number; n: number; at?: number; size?: number; anchor?: 'start' | 'middle' | 'end'; color?: string}> = ({x, y, n, at = -1000, size = 36, anchor = 'start', color = DISP_T}) => <Sx x={x} y={y} text={`${n} e^{−}`} size={size} color={color} anchor={anchor} weight={800} at={at} />;
export {INK};
