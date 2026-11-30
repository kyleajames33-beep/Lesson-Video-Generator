// Drawing parts for Y11 Chem M2 V09 (a mass-balance investigation). Reuses the M2 V04 parts (and through them V03's,
// V02's, M1 V06's painted balance with its coded display, and V01's text, chips, framed answers, pen marks and plates)
// and M2 V01's dashed system boundary and slate gas wisps, all read-only. New here:
// - the rig: the painted balance with one of the three painted plugged-flask states on its pan (cross-fading in place,
//   uniform scale), with a function that maps native flask points to the screen;
// - pale-blue liquid droplets that rise and fall back (or cross a rim and leave);
// - the neck close-up (coded glass neck, cotton wool plug, liquid surface, bubbles);
// - the results table (time, mass, mass lost; rows written as readings tick, the live row lit);
// - the comparison bars (predicted gold dashed, measured teal, the amber gap);
// - the time scrubber, the small mass-time graph, a mini beam icon and a blinking cursor.
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {Boundary, Wisps} from '../chem-y11-m2-v01/parts';
import {CAxes, CPts, CSeg, gx, gy} from '../chem-m8-c04/parts';
import type {CG} from '../chem-m8-c04/parts';
import {FL_FIZZ, FL_N, FL_SPENT, FL_START, M, RUN1} from './common';
import type {PDef} from './common';
import {
	AMB_S, AMB_T, Balance, GOLD_S, GOLD_T, INK, PAPER, Plate, ROSE_S, Sx, TEAL_S, TEAL_T, Write, balGeo, clamp01, lerp, prog, richW, smooth, vis,
} from '../chem-y11-m2-v04/parts';
import type {BalG} from '../chem-y11-m1-v06/parts';

export * from '../chem-y11-m2-v04/parts';
export {Boundary, Wisps, CAxes, CPts, CSeg, gx, gy};
export type {CG, BalG};

// ---------- colour roles (design colour key, fixed for the whole video) ----------
/** CO2 and other gases: solid slate */
export const GAS = '#4f5862', GAS_T = '#3d454e';
/** liquid droplets: pale blue with a blue ink edge */
export const DROP = '#8cc2e8', DROP_INK = '#2d6f9c', DROP_T = '#2a6590';

// ---------- the rig: balance with a plugged flask on its pan ----------
export type Rig = {g: BalG; fx: number; fy: number; fh: number; kf: number; F: (u: number, v: number) => [number, number]};
/** Balance at (x, top) with height h; the flask is fk x h tall with its base on the pan. */
export const rigGeo = (x: number, top: number, h: number, fk = 0.92): Rig => {
	const g = balGeo(x, top, h);
	const fh = fk * h, kf = fh / FL_START.box[3];
	const fx = g.pan[0] - (FL_N.cx - FL_START.box[0]) * kf;
	const fy = g.pan[1] + 0.035 * h - fh;
	return {g, fx, fy, fh, kf, F: (u, v) => [fx + (u - FL_START.box[0]) * kf, fy + (v - FL_START.box[1]) * kf]};
};
/** Flask on its own (no balance): box top-left at (x, y), height h. */
export const flaskGeo = (x: number, y: number, h: number) => {
	const kf = h / FL_START.box[3];
	return {fx: x, fy: y, fh: h, kf, F: (u: number, v: number): [number, number] => [x + (u - FL_START.box[0]) * kf, y + (v - FL_START.box[1]) * kf]};
};
export type FS = {start?: number; fizz?: number; spent?: number};
/** The three flask states cross-faded in place (weights 0..1, drawn start, fizz, spent). */
export const FlaskStates: React.FC<{fx: number; fy: number; fh: number; s: FS; o?: number}> = ({fx, fy, fh, s, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		{(s.start ?? 0) > 0.005 ? <Plate p={FL_START} x={fx} y={fy} h={fh} o={s.start} /> : null}
		{(s.fizz ?? 0) > 0.005 ? <Plate p={FL_FIZZ} x={fx} y={fy} h={fh} o={s.fizz} /> : null}
		{(s.spent ?? 0) > 0.005 ? <Plate p={FL_SPENT} x={fx} y={fy} h={fh} o={s.spent} /> : null}
	</g>
));
export const RigView: React.FC<{r: Rig; text: string; s: FS; o?: number; flaskO?: number}> = ({r, text, s, o = 1, flaskO = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<Balance g={r.g} text={text} />
		<FlaskStates fx={r.fx} fy={r.fy} fh={r.fh} s={s} o={flaskO} />
	</g>
));
// ---------- the plug taken out (open neck) ----------
/** Glass colour across the painted neck (native x 443 to 656), sampled from the plates' row y 562 to 568, so the coded
 *  neck joins the painted flask without a seam. */
const NECK_GRAD: [number, string][] = [[443, '#776e5e'], [449, '#f3f0e9'], [455, '#968774'], [461, '#c7bcb2'], [467, '#cdd0d5'], [473, '#ced1d4'], [479, '#dddee1'], [485, '#f8f2ed'], [491, '#f5efe8'], [497, '#f5f1ec'], [503, '#e7e7e7'], [509, '#e2e3e6'], [521, '#dee0e3'], [539, '#e4e5e7'], [557, '#e0e2e5'], [575, '#dee0e3'], [593, '#dadbdd'], [599, '#f6f0ea'], [605, '#f7f2ec'], [611, '#efe8e1'], [617, '#d4d7db'], [623, '#c8cbcf'], [629, '#d4d6d9'], [635, '#bfc3c5'], [641, '#7b7872'], [647, '#605443'], [653, '#715e50']];
/** Native neck geometry: glass from x 443 to 656, lip at y 374, plates clipped below y 560 (the plug ends at 545). */
const NK = {x0: 443, x1: 656, lip: 374, cut: 560};
/** Cotton wool plug blobs in native units about (0, 0): a puff above the rim and a narrower part that sits in the neck. */
const PLUG_BLOBS: [number, number, number][] = (() => {
	const b: [number, number, number][] = [];
	for (let i = 0; i < 18; i++) b.push([((((i * 37) % 23) / 22) - 0.5) * 200, -150 + (((i * 53) % 19) / 18) * 100, 30 + ((i * 7) % 11)]);
	for (let i = 0; i < 20; i++) b.push([((((i * 41) % 21) / 20) - 0.5) * 120, -40 + (((i * 29) % 17) / 16) * 150, 26 + ((i * 5) % 9)]);
	return b;
})();
/** A coded cotton wool plug, native units, centred at (cx, cy) (the plate's plug sits at about (553, 400)). */
export const PlugBlob: React.FC<{cx: number; cy: number; rot?: number}> = ({cx, cy, rot = 0}) => (
	<g transform={`translate(${cx},${cy}) rotate(${rot})`}>
		{PLUG_BLOBS.map(([bx, by, br], i) => <circle key={'o' + i} cx={bx} cy={by} r={br + 4} fill="#a49e92" />)}
		{PLUG_BLOBS.map(([bx, by, br], i) => <circle key={i} cx={bx} cy={by} r={br} fill="#fbfaf6" />)}
		{PLUG_BLOBS.map(([bx, by, br], i) => <path key={'s' + i} d={`M${bx - br * 0.6},${by} q${br * 0.6},${-br * 0.5} ${br * 1.2},0`} fill="none" stroke="#d9d4c9" strokeWidth={3} />)}
	</g>
);
/** Plug position for out = 0 (in the neck) to 1 (lifted clear and held aside, up and to one side: dir -1 left, 1 right). */
export const plugPos = (out: number, dir = -1, dist = 330, rest?: [number, number]): [number, number, number] => {
	const u = smooth(clamp01(out));
	const up = clamp01(u / 0.55), side = clamp01((u - 0.45) / 0.55);
	// with a rest point (native units), the plug lifts clear of the neck, then is set down there (e.g. beside the flask)
	if (rest) return [lerp(553, rest[0], smooth(side)), lerp(400 - 330 * smooth(up), rest[1], smooth(side)), 0];
	return [553 + dir * dist * smooth(side), 400 - 330 * smooth(up) + 90 * smooth(side), dir * 18 * smooth(side)];
};
/** The plugged flask with its plug taken out by code: while `out` > 0 the painted plug is clipped away (plates kept
 *  at uniform scale, only cropped above native y 560), a coded open neck and lip are drawn in its place, and a coded
 *  plug lifts out and is held aside (out 1); `out` back to 0 puts it back in the neck. */
export const OpenFlask: React.FC<{fx: number; fy: number; fh: number; s: FS; out: number; o?: number; dir?: number; dist?: number; rest?: [number, number]}> = ({fx, fy, fh, s, out, o = 1, dir = -1, dist = 330, rest}) => {
	const id = 'nk' + useId().replace(/[^a-zA-Z0-9]/g, '');
	if (o <= 0.005) return null;
	if (out <= 0.002) return <FlaskStates fx={fx} fy={fy} fh={fh} s={s} o={o} />;
	const kf = fh / FL_START.box[3];
	const [px, py, pr] = plugPos(out, dir, dist, rest);
	const T = `translate(${fx},${fy}) scale(${kf}) translate(${-FL_START.box[0]},${-FL_START.box[1]})`;
	return (
		<g opacity={o}>
			<defs>
				<clipPath id={id + 'c'}><rect x={fx - 400} y={fy + (NK.cut - FL_START.box[1]) * kf} width={fh * 2} height={fh * 2} /></clipPath>
				<linearGradient id={id + 'g'} gradientUnits="userSpaceOnUse" x1={NK.x0} x2={NK.x1} y1={0} y2={0}>
					{NECK_GRAD.map(([x, c]) => <stop key={x} offset={(x - NK.x0) / (NK.x1 - NK.x0)} stopColor={c} />)}
				</linearGradient>
			</defs>
			<g clipPath={`url(#${id}c)`}><FlaskStates fx={fx} fy={fy} fh={fh} s={s} /></g>
			<g transform={T}>
				{/* the open neck: glass from the lip down to the painted shoulder */}
				<rect x={NK.x0} y={NK.lip} width={NK.x1 - NK.x0} height={NK.cut - NK.lip + 2} fill={`url(#${id}g)`} />
				<ellipse cx={(NK.x0 + NK.x1) / 2} cy={NK.lip} rx={127} ry={17} fill="#ece6dc" stroke="#5b5248" strokeWidth={5} />
				<ellipse cx={(NK.x0 + NK.x1) / 2} cy={NK.lip - 2} rx={98} ry={10} fill="#c9cdd2" stroke="#7b7872" strokeWidth={3} />
				<PlugBlob cx={px} cy={py} rot={pr} />
			</g>
		</g>
	);
};
/** Screen box round the flask (and its pan foot), padded; for the system boundary. */
export const flaskBox = (r: {F: (u: number, v: number) => [number, number]}, pad = 26) => {
	const [x0, y0] = r.F(FL_START.box[0], FL_START.box[1]);
	const [x1, y1] = r.F(FL_START.box[0] + FL_START.box[2], FL_START.box[1] + FL_START.box[3]);
	return {x: x0 - pad, y: y0 - pad, w: x1 - x0 + 2 * pad, h: y1 - y0 + 2 * pad};
};
/** A plate placed by its bottom centre. */
export const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; out?: number; o?: number}> = ({p, cx, bottom, h, at = -1000, out, o = 1}) => <Plate p={p} x={cx - (h / p.box[3]) * p.box[2] / 2} y={bottom - h} h={h} at={at} out={out} o={o} />;

// ---------- hand tags and small text ----------
export const Tag: React.FC<{x: number; y: number; t: string; at: number; out?: number; color?: string; size?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, t, at, out, color = INK, size = 38, anchor = 'start'}) => <Write x={x} y={y} text={t} at={at} out={out} size={size} color={color} anchor={anchor} />;
export const Illus: React.FC<{x: number; y: number; at?: number; out?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, at = -1000, out, anchor = 'start'}) => <Sx x={x} y={y} text="illustrative data" size={28} color={INK} anchor={anchor} weight={700} at={at} out={out} />;
/** Display text that writes on left to right. */
export const Line: React.FC<{x: number; y: number; t: string; at: number; out?: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number}> = ({x, y, t, at, out, size = 44, color = INK, anchor = 'start', weight = 800}) => {
	const f = useCurrentFrame();
	const o = vis(f, at, out, 10);
	if (o <= 0.005) return null;
	const p = prog(f, at, 16);
	return <g opacity={o} style={p >= 1 ? undefined : {clipPath: `inset(-40% ${100 - p * 100}% -40% -5%)`}}><Sx x={x} y={y} text={t} size={size} color={color} anchor={anchor} weight={weight} at={-1000} /></g>;
};

// ---------- liquid droplets ----------
/** Droplets that rise from y0 towards y1 and fall back (bounce) or carry on past y1 and leave (escape). */
export const Droplets: React.FC<{x0: number; x1: number; y0: number; y1: number; at: number; out?: number; n?: number; escape?: boolean; r?: number; period?: number}> = ({x0, x1, y0, y1, at, out, n = 6, escape = false, r = 9, period = 46}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 10);
	if (v <= 0.005) return null;
	return (
		<g opacity={v}>
			{Array.from({length: n}, (_, i) => {
				const t = ((((f - at) / period + i / n) % 1) + 1) % 1;
				const x = lerp(x0, x1, (i * 0.618) % 1) + Math.sin(t * 6 + i) * 6;
				const up = escape ? t : t < 0.55 ? t / 0.55 : 1 - (t - 0.55) / 0.45;
				const y = escape ? lerp(y0, y1 - (y0 - y1) * 0.5, t) : lerp(y0, y1, Math.sin((up * Math.PI) / 2));
				const o = escape ? Math.min(1, (1 - t) * 3) : 1;
				return <path key={i} d={`M${x},${y - r * 1.5} q${r},${r * 1.4} 0,${r * 2.3} q${-r},${-r * 0.9} 0,${-r * 2.3} Z`} fill={DROP} stroke={DROP_INK} strokeWidth={2.4} opacity={o} />;
			})}
		</g>
	);
};

// ---------- the neck close-up ----------
/** Coded close-up of the flask neck: glass walls, a cotton wool plug and the liquid surface with bubbles below. */
export const NeckView: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const cx = x + w / 2, nw = w * 0.36;
	const plugTop = y + h * 0.1, plugBot = y + h * 0.36, surf = y + h * 0.86;
	const blobs: [number, number, number][] = [];
	for (let i = 0; i < 34; i++) blobs.push([cx + (((i * 37) % 21) / 20 - 0.5) * nw * 0.7, lerp(plugTop + 22, plugBot - 18, ((i * 53) % 17) / 16), 26 + ((i * 7) % 9)]);
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={w} height={h} rx={22} fill={PAPER} stroke={INK} strokeWidth={4} />
			{/* glass: a straight neck widening into the cone */}
			<path d={`M${cx - nw / 2},${y + 6} L${cx - nw / 2},${y + h * 0.5} L${x + w * 0.1},${y + h - 6}`} fill="none" stroke="#7d8a92" strokeWidth={9} strokeLinejoin="round" />
			<path d={`M${cx + nw / 2},${y + 6} L${cx + nw / 2},${y + h * 0.5} L${x + w * 0.9},${y + h - 6}`} fill="none" stroke="#7d8a92" strokeWidth={9} strokeLinejoin="round" />
			{/* acid below the surface */}
			<path d={`M${lerp(cx - nw / 2, x + w * 0.1, (surf - y - h * 0.5) / (h * 0.5))},${surf} L${lerp(cx + nw / 2, x + w * 0.9, (surf - y - h * 0.5) / (h * 0.5))},${surf} L${x + w * 0.9 + 3},${y + h - 6} L${x + w * 0.1 - 3},${y + h - 6} Z`} fill="#dceef8" stroke="none" />
			<line x1={lerp(cx - nw / 2, x + w * 0.1, (surf - y - h * 0.5) / (h * 0.5))} x2={lerp(cx + nw / 2, x + w * 0.9, (surf - y - h * 0.5) / (h * 0.5))} y1={surf} y2={surf} stroke={DROP_INK} strokeWidth={4} />
			{Array.from({length: 7}, (_, i) => {
				const t = ((((f / 40) + i / 7) % 1) + 1) % 1;
				return <circle key={i} cx={cx + (i - 3) * w * 0.07} cy={lerp(y + h - 14, surf + 8, t)} r={7 + (i % 3) * 2} fill="none" stroke={DROP_INK} strokeWidth={2.5} opacity={1 - t * 0.6} />;
			})}
			{/* the cotton wool plug */}
			<g>
				{blobs.map(([bx, by, br], i) => <circle key={'o' + i} cx={bx} cy={by} r={br + 3} fill="#9c968a" />)}
				{blobs.map(([bx, by, br], i) => <circle key={i} cx={bx} cy={by} r={br} fill="#fbfaf6" />)}
				{blobs.map(([bx, by, br], i) => <path key={'s' + i} d={`M${bx - br * 0.6},${by} q${br * 0.6},${-br * 0.5} ${br * 1.2},0`} fill="none" stroke="#d9d4c9" strokeWidth={2} />)}
			</g>
		</g>
	);
};
export const neckPts = (x: number, y: number, w: number, h: number) => ({cx: x + w / 2, plugTop: y + h * 0.1, plugBot: y + h * 0.36, surf: y + h * 0.86, nw: w * 0.36});

// ---------- the results table ----------
export type TRow = {t: string; m: string; l: string; at: number};
export const ResultsTable: React.FC<{x: number; y: number; rows: TRow[]; colW?: [number, number, number]; size?: number; rh?: number; lit?: number; o?: number; at?: number; head?: boolean}> = ({x, y, rows, colW = [170, 220, 260], size = 36, rh = 58, lit = -1, o = 1, at = -1000, head = true}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, undefined, 12) * o;
	if (v <= 0.005) return null;
	const W = colW[0] + colW[1] + colW[2];
	const hh = head ? rh + 6 : 0;
	const cx = [x + colW[0] / 2, x + colW[0] + colW[1] / 2, x + colW[0] + colW[1] + colW[2] / 2];
	// header size: 32 px unless a heading would overrun its column, then shrunk to fit (never below 22 px)
	const HEADS = ['time (s)', 'mass (g)', 'mass lost (g)'];
	const hs = Math.max(22, Math.min(32, ...HEADS.map((t, i) => Math.floor(((colW[i] - 14) / textW(t, 32)) * 32))));
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={W} height={hh + rh * rows.length + 8} rx={14} fill={PAPER} stroke={INK} strokeWidth={3.5} />
			{head ? <>
				<rect x={x} y={y} width={W} height={hh} rx={14} fill="#eef2fa" />
				<Sx x={cx[0]} y={y + rh * 0.7} text="time (s)" size={hs} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={cx[1]} y={y + rh * 0.7} text="mass (g)" size={hs} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={cx[2]} y={y + rh * 0.7} text="mass lost (g)" size={hs} color={INK} anchor="middle" weight={800} at={-1000} />
				<line x1={x} x2={x + W} y1={y + hh} y2={y + hh} stroke={INK} strokeWidth={3} />
			</> : null}
			<line x1={x + colW[0]} x2={x + colW[0]} y1={y + 6} y2={y + hh + rh * rows.length} stroke={INK} strokeWidth={2} />
			<line x1={x + colW[0] + colW[1]} x2={x + colW[0] + colW[1]} y1={y + 6} y2={y + hh + rh * rows.length} stroke={INK} strokeWidth={2} />
			{rows.map((r, i) => {
				const rv = prog(f, r.at, 10);
				if (rv <= 0.005) return null;
				const yy = y + hh + rh * i;
				return (
					<g key={i} opacity={rv}>
						{i === lit ? <rect x={x + 4} y={yy + 3} width={W - 8} height={rh - 6} rx={8} fill="#d6eeee" stroke={TEAL_S} strokeWidth={3} /> : null}
						<Sx x={cx[0]} y={yy + rh * 0.68} text={r.t} size={size} color={INK} anchor="middle" weight={800} at={-1000} />
						<Sx x={cx[1]} y={yy + rh * 0.68} text={r.m} size={size} color={AMB_T} anchor="middle" weight={800} at={-1000} />
						<Sx x={cx[2]} y={yy + rh * 0.68} text={r.l} size={size} color={TEAL_T} anchor="middle" weight={800} at={-1000} />
					</g>
				);
			})}
		</g>
	);
};
/** Rows of run 1 (every 30 s), each written from at[i]. */
export const run1Rows = (at: (i: number) => number): TRow[] => RUN1.map(([t, m], i) => ({t: `${t}`, m: m.toFixed(2), l: (M.start - m).toFixed(2), at: at(i)}));

// ---------- the comparison bars ----------
export type BarG = {x: number; w: number; max: number};
export const bx = (b: BarG, v: number) => b.x + (v / b.max) * b.w;
/** One horizontal bar from 0 to v, growing from `at`; gold dashed outline for predicted, teal fill for measured. */
export const VBar: React.FC<{b: BarG; y: number; v: number; at: number; out?: number; kind: 'pred' | 'meas' | 'ghost'; h?: number; label?: string; value?: string; size?: number; o?: number; grow?: number}> = ({b, y, v, at, out, kind, h = 56, label, value, size = 36, o = 1, grow = 22}) => {
	const f = useCurrentFrame();
	const vv = vis(f, at, out, 12) * o;
	if (vv <= 0.005) return null;
	const p = smooth(prog(f, at, grow));
	const w = (v / b.max) * b.w * p;
	const fill = kind === 'pred' ? '#fbf3d9' : kind === 'meas' ? '#bfe3df' : '#f7dcd8';
	const stroke = kind === 'pred' ? GOLD_S : kind === 'meas' ? TEAL_S : ROSE_S;
	const tc = kind === 'pred' ? GOLD_T : kind === 'meas' ? TEAL_T : '#b8322a';
	return (
		<g opacity={vv}>
			<rect x={b.x} y={y} width={Math.max(2, w)} height={h} rx={8} fill={fill} stroke={stroke} strokeWidth={kind === 'pred' ? 5 : 4} strokeDasharray={kind === 'pred' ? '14 9' : kind === 'ghost' ? '10 7' : undefined} />
			{label ? <Sx x={b.x - 18} y={y + h * 0.5 + size * 0.36} text={label} size={size} color={tc} anchor="end" weight={800} at={-1000} /> : null}
			{value ? <Sx x={b.x + w + 16} y={y + h * 0.5 + size * 0.36} text={value} size={size} color={tc} weight={800} at={-1000} opacity={prog(f, at + grow - 6, 8)} /> : null}
		</g>
	);
};
/** The amber gap between the end of a measured bar and the predicted end. */
export const GapBox: React.FC<{b: BarG; y: number; h: number; from: number; to: number; at: number; out?: number; o?: number}> = ({b, y, h, from, to, at, out, o = 1}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 12) * o;
	if (v <= 0.005) return null;
	const x0 = bx(b, from), x1 = bx(b, to);
	return <rect x={x0} y={y} width={Math.max(8, x1 - x0)} height={h} rx={4} fill="#fbe3b8" stroke={AMB_S} strokeWidth={4} opacity={v} />;
};
/** Dashed gold mark at the predicted value, full height of the bar area. */
export const PredLine: React.FC<{b: BarG; y0: number; y1: number; at?: number; o?: number}> = ({b, y0, y1, at = -1000, o = 1}) => {
	const f = useCurrentFrame();
	const v = vis(f, at) * o;
	if (v <= 0.005) return null;
	const x = bx(b, M.predicted);
	return <line x1={x} x2={x} y1={y0} y2={y1} stroke={GOLD_S} strokeWidth={4} strokeDasharray="12 8" opacity={v} />;
};

// ---------- the time scrubber ----------
export const Scrubber: React.FC<{x0: number; x1: number; y: number; t: number; tMax?: number; o?: number; size?: number}> = ({x0, x1, y, t, tMax = 270, o = 1, size = 30}) => {
	if (o <= 0.005) return null;
	const hx = x0 + (clamp01(t / tMax)) * (x1 - x0);
	return (
		<g opacity={o}>
			<rect x={x0 - 12} y={y - 10} width={x1 - x0 + 24} height={20} rx={10} fill="#ede4d3" stroke="rgba(60,45,20,0.3)" strokeWidth={2} />
			<rect x={x0 - 12} y={y - 10} width={hx - x0 + 12} height={20} rx={10} fill={TEAL_S} />
			{Array.from({length: 10}, (_, i) => i * 30).map(v => (
				<g key={v}>
					<line x1={x0 + (v / tMax) * (x1 - x0)} x2={x0 + (v / tMax) * (x1 - x0)} y1={y + 16} y2={y + 28} stroke={INK} strokeWidth={3} />
					{v % 90 === 0 ? <Sx x={x0 + (v / tMax) * (x1 - x0)} y={y + 28 + size} text={`${v} s`} size={size} color={INK} anchor="middle" weight={700} at={-1000} /> : null}
				</g>
			))}
			<circle cx={hx} cy={y} r={24} fill={PAPER} stroke={INK} strokeWidth={5} />
			<circle cx={hx} cy={y} r={8} fill={INK} />
		</g>
	);
};

// ---------- the mass-time graph ----------
export const graphG = (x: number, y: number, w: number, h: number): CG => ({x, y, w, h, x0: 0, x1: 270, y0: 149.7, y1: 150.7});
/** The run 1 curve through the readings, drawn up to time tUp (s). */
export const RunCurve: React.FC<{g: CG; tUp: number; color?: string; width?: number; o?: number}> = ({g, tUp, color = TEAL_S, width = 6, o = 1}) => {
	if (o <= 0.005 || tUp <= 0) return null;
	const pts: string[] = [];
	for (let i = 0; i <= 90; i++) {
		const t = (i / 90) * Math.min(270, tUp);
		pts.push(`${gx(g, t).toFixed(1)},${gy(g, smoothMass(t)).toFixed(1)}`);
	}
	return <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
};
/** A smooth curve through the run 1 readings (monotone cubic between points). */
export const smoothMass = (t: number) => {
	const P = RUN1;
	if (t <= 0) return P[0][1];
	if (t >= 270) return P[P.length - 1][1];
	const i = Math.min(P.length - 2, Math.floor(t / 30));
	const [t0, m0] = P[i], [t1, m1] = P[i + 1];
	const s = (t - t0) / (t1 - t0);
	const d = (k: number) => (k <= 0 ? (P[1][1] - P[0][1]) / 30 : k >= P.length - 1 ? 0 : (P[k + 1][1] - P[k - 1][1]) / 60);
	const d0 = d(i) * 30, d1 = d(i + 1) * 30;
	const h00 = 2 * s ** 3 - 3 * s ** 2 + 1, h10 = s ** 3 - 2 * s ** 2 + s, h01 = -2 * s ** 3 + 3 * s ** 2, h11 = s ** 3 - s ** 2;
	return h00 * m0 + h10 * d0 + h01 * m1 + h11 * d1;
};
/** Small static mass-time graph (axes, points, curve and the constant-mass line). */
export const MiniGraph: React.FC<{g: CG; o?: number; at?: number; size?: number}> = ({g, o = 1, at = -1000, size = 26}) => {
	const f = useCurrentFrame();
	const v = vis(f, at) * o;
	if (v <= 0.005) return null;
	return (
		<g opacity={v}>
			<CAxes g={g} at={-1000} xLabel="time (s)" yLabel="mass (g)" xTicks={[0, 90, 180, 270]} yTicks={[149.8, 150.6]} fy={n => n.toFixed(1)} size={size} />
			<RunCurve g={g} tUp={270} width={5} />
			<CPts g={g} pts={RUN1.map(([t, m]) => ({x: t, y: m, at: -1000, color: INK}))} r={7} />
			<line x1={g.x} x2={g.x + g.w} y1={gy(g, M.end)} y2={gy(g, M.end)} stroke={TEAL_T} strokeWidth={3} strokeDasharray="10 7" />
		</g>
	);
};

// ---------- small marks ----------
/** A mini beam balance icon tipping by `tilt` (radians, positive = right pan down). */
export const MiniBeam: React.FC<{cx: number; cy: number; tilt: number; o?: number; L?: number}> = ({cx, cy, tilt, o = 1, L = 70}) => {
	if (o <= 0.005) return null;
	const dx = Math.cos(tilt) * L, dy = Math.sin(tilt) * L;
	return (
		<g opacity={o}>
			<path d={`M${cx - 18},${cy + 46} L${cx + 18},${cy + 46} L${cx},${cy} Z`} fill="#ede4d3" stroke={INK} strokeWidth={3} />
			<line x1={cx - dx} y1={cy - dy} x2={cx + dx} y2={cy + dy} stroke={INK} strokeWidth={5} strokeLinecap="round" />
			<path d={`M${cx - dx - 22},${cy - dy + 18} q22,16 44,0`} fill="none" stroke={INK} strokeWidth={4} />
			<path d={`M${cx + dx - 22},${cy + dy + 18} q22,16 44,0`} fill="none" stroke={INK} strokeWidth={4} />
			<line x1={cx - dx} y1={cy - dy} x2={cx - dx} y2={cy - dy + 18} stroke={INK} strokeWidth={3} />
			<line x1={cx + dx} y1={cy + dy} x2={cx + dx} y2={cy + dy + 18} stroke={INK} strokeWidth={3} />
		</g>
	);
};
/** Blinking amber text cursor. */
export const Cursor: React.FC<{x: number; y: number; h?: number; at?: number}> = ({x, y, h = 52, at = -1000}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	const on = Math.floor(Math.max(0, f - at) / 15) % 2 === 0 || f < at + 15;
	return <rect x={x} y={y - h} width={6} height={h} fill={AMB_S} opacity={v * (on ? 1 : 0.15)} />;
};
/** A coded marble chip (small grey-white polygon). */
export const ChipBit: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => (o <= 0.005 ? null : (
	<path d={`M${x - 14 * s},${y + 6 * s} L${x - 6 * s},${y - 10 * s} L${x + 12 * s},${y - 7 * s} L${x + 15 * s},${y + 8 * s} L${x + 2 * s},${y + 12 * s} Z`} fill="#eeebe4" stroke="#7d776d" strokeWidth={2.4} transform={`rotate(${rot},${x},${y})`} opacity={o} />
));
/** Width of a one-line display text at a size. */
export const textW = (t: string, size: number) => richW([{t}], size);
