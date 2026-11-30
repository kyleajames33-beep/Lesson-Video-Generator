// Drawing parts for Y11 Chem M2 V14 (titration). Reuses the M2 V13 parts (pipette, flask, beaker, gauge, lens, cards and
// the whole M2 chain) and chem-m6-c12's painted burette with its coded fill (BuretteFill, burAt, burPt), read-only.
// New here:
// - carbonate tokens (navy) and acid tokens (rose), drawn tokens for the 1 : 2 mole match;
// - the titration rig: white tile, conical flask states (empty, colourless, methyl orange yellow, orange, red: one
//   aligned outline, cross-faded in place) under the burette, with drops from the tip;
// - the bridge strip "known -> moles -> ratio -> unknown" with the current link lit; the memory card.
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {BuretteFill, burAt, burPt} from '../chem-m6-c12/parts';
import {BURETTE, BUR_G, CFLASK, MO, TILE} from './common';
import type {PDef} from './common';
import {CONC_C, INK, MOL_C, PAPER, Plate, Rich, ROSE_T, Sx, VOL_C, lerp, prog, richW, vis} from '../chem-y11-m2-v13/parts';
import type {Seg} from '../chem-y11-m2-v13/parts';

export * from '../chem-y11-m2-v13/parts';
export {BuretteFill, burAt, burPt};

export const HEAD14 = 'Titration: finding an unknown concentration';
export const CARB_C = '#24407a', ACID_C = '#c8443a';

// ---------- tokens ----------
export const Carb: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 16, o = 1}) => (o <= 0.005 ? null : <rect x={x - r} y={y - r} width={2 * r} height={2 * r} rx={r * 0.35} fill={CARB_C} stroke={INK} strokeWidth={2} opacity={o} />);
export const Acid: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 11, o = 1}) => (o <= 0.005 ? null : <circle cx={x} cy={y} r={r} fill={ACID_C} stroke={INK} strokeWidth={2} opacity={o} />);
/** The token match: n carbonate tokens in a grid inside (x, y, w, h); `paired` 0..n of them carry two acid tokens. */
export const TokenMatch: React.FC<{x: number; y: number; w: number; h: number; n?: number; paired: number; cols?: number; r?: number}> = ({x, y, w, h, n = 10, paired, cols = 5, r = 18}) => {
	const rows = Math.ceil(n / cols);
	return (
		<g>
			{Array.from({length: n}, (_, i) => {
				const cx = x + (w * ((i % cols) + 0.5)) / cols, cy = y + (h * (Math.floor(i / cols) + 0.5)) / rows;
				const p = Math.max(0, Math.min(1, paired - i));
				return (
					<g key={i}>
						<Carb x={cx} y={cy} r={r} />
						<Acid x={lerp(cx - r * 1.5, cx - r * 1.5, p)} y={lerp(cy - 120, cy - r * 1.35, p)} r={r * 0.62} o={p} />
						<Acid x={lerp(cx + r * 1.5, cx + r * 1.5, p)} y={lerp(cy - 120, cy - r * 1.35, p)} r={r * 0.62} o={p} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- the rig ----------
export type FlaskState = {empty?: number; clear?: number; yellow?: number; orange?: number; red?: number};
const picW = (p: PDef, h: number) => (h / p.box[3]) * p.box[2];
/** Flask states cross-faded at one place (cx, bottom, h): the conical flask plate and the aligned clip trio. */
export const FlaskSt: React.FC<{cx: number; bottom: number; h: number; s: FlaskState; o?: number}> = ({cx, bottom, h, s, o = 1}) => {
	if (o <= 0.005) return null;
	const P = (p: PDef, v?: number) => ((v ?? 0) > 0.005 ? <Plate p={p} x={cx - picW(p, h) / 2} y={bottom - h} h={h} o={v} /> : null);
	return (
		<g opacity={o}>
			{P(CFLASK as unknown as PDef, (s.empty ?? 0) + (s.clear ?? 0))}
			{(s.clear ?? 0) > 0.005 ? <path d={`M${cx - h * 0.27},${bottom - h * 0.06} L${cx - h * 0.17},${bottom - h * 0.3} L${cx + h * 0.17},${bottom - h * 0.3} L${cx + h * 0.27},${bottom - h * 0.06} Z`} fill="#dcecf8" opacity={0.7 * (s.clear ?? 0)} /> : null}
			{P(MO.yellow, s.yellow)}
			{P(MO.orange, s.orange)}
			{P(MO.red, s.red)}
		</g>
	);
};
/** White tile under a flask of height fh standing at (cx, bottom). */
export const Tile: React.FC<{cx: number; bottom: number; fh: number; o?: number}> = ({cx, bottom, fh, o = 1}) => {
	const tw = picW(CFLASK as unknown as PDef, fh) * 1.7, th = (tw * TILE.box[3]) / TILE.box[2];
	return o <= 0.005 ? null : <Plate p={TILE as unknown as PDef} x={cx - tw / 2} y={bottom - th * 0.55} h={th} o={o} />;
};
/** Burette (tip at tx, ty; height bh) with `reading` mL on the scale (0 = top mark), drops while `flow`. */
/** With `bench` (screen y), the painted stand base (below native y 1630) is clipped off and the rod is carried down by
 *  code to a coded base plate on the bench, so the flask and tile can stand on it under the tip at teaching size. */
export const Burette: React.FC<{tx: number; ty: number; bh: number; reading: number; flow?: boolean; o?: number; fill?: number; bench?: number}> = ({tx, ty, bh, reading, flow = false, o = 1, fill = 1, bench}) => {
	const f = useCurrentFrame();
	const id = 'bu' + useId().replace(/[^a-zA-Z0-9]/g, '');
	const b = burAt(tx, ty, bh);
	if (o <= 0.005) return null;
	const k = bh / BURETTE.box[3];
	const X = (u: number) => b.x + (u - BURETTE.box[0]) * k, Y = (v: number) => b.y + (v - BURETTE.box[1]) * k;
	return (
		<g opacity={o}>
			{bench !== undefined ? <>
				<defs><clipPath id={id}><rect x={0} y={-400} width={1920} height={Y(1630) + 400} /></clipPath></defs>
				<rect x={X(886)} y={Y(1600)} width={(927 - 886) * k} height={bench - Y(1600) - 6} fill="#9aa0a8" stroke="#5b6068" strokeWidth={2} />
				<rect x={X(760)} y={bench - 14} width={(1320 - 760) * k} height={16} rx={4} fill="#6b7078" stroke="#3d4148" strokeWidth={2} />
			</> : null}
			<g clipPath={bench !== undefined ? `url(#${id})` : undefined}>
				<BuretteFill x={b.x} y={b.y} h={bh} level={() => reading} fill={() => fill} color="#bfe0f6" />
			</g>
			{flow ? [0, 1].map(i => {
				const t = (((f / 12 + i / 2) % 1) + 1) % 1;
				return <circle key={i} cx={tx} cy={ty + 8 + t * 60} r={6} fill="#bfe0f6" stroke="#2d6f9c" strokeWidth={2} opacity={1 - t * 0.6} />;
			}) : null}
		</g>
	);
};
/** Screen y of a burette reading on the plate placed by its tip. */
export const burReadY = (tx: number, ty: number, bh: number, mL: number) => {
	const b = burAt(tx, ty, bh);
	return burPt(b.x, b.y, bh, BUR_G.tube[0], BUR_G.zero + (mL / 50) * (BUR_G.v50 - BUR_G.zero))[1];
};

// ---------- the bridge strip ----------
const BR = ['known', 'moles', 'ratio', 'unknown'];
const BR_C = [INK, MOL_C, ROSE_T, CONC_C];
/** Four linked boxes across (x, y) with total width w; `lit` 0..4 boxes lit; `sub` small rows under each. */
export const Bridge: React.FC<{x: number; y: number; w: number; size?: number; lit?: number; at?: number; sub?: (string | null)[]; subAt?: number[]}> = ({x, y, w, size = 40, lit = 0, at = -1000, sub, subAt = []}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	const gap = size * 1.6, bw = (w - gap * 3) / 4, bh = size * 1.7;
	return (
		<g opacity={v}>
			{BR.map((t, i) => {
				const bx = x + i * (bw + gap), on = lit > i;
				return (
					<g key={i}>
						<rect x={bx} y={y} width={bw} height={bh} rx={14} fill={on ? '#fff4dc' : PAPER} stroke={BR_C[i]} strokeWidth={on ? 6 : 4} />
						<Sx x={bx + bw / 2} y={y + bh * 0.66} text={t} size={size} color={BR_C[i]} anchor="middle" weight={800} at={-1000} />
						{i < 3 ? <Sx x={bx + bw + gap / 2} y={y + bh * 0.66} text="→" size={size} color={INK} anchor="middle" weight={800} at={-1000} /> : null}
						{sub && sub[i] ? <Sx x={bx + bw / 2} y={y + bh + size * 1.1} text={sub[i] as string} size={Math.max(32, size * 0.8)} color={BR_C[i]} anchor="middle" hand weight={700} at={subAt[i] ?? -1000} /> : null}
					</g>
				);
			})}
		</g>
	);
};
export const MemCard14: React.FC<{x: number; y: number; w: number; h: number; size?: number; at?: number; atA?: number}> = ({x, y, w, h, size = 52, at = -1000, atA = -1000}) => {
	const f = useCurrentFrame();
	const v = vis(f, at);
	if (v <= 0.005) return null;
	const segs: Seg[] = [{t: 'Known to moles, ', c: MOL_C}, {t: 'ratio, ', c: ROSE_T}, {t: 'unknown.', c: CONC_C}];
	const wt = richW(segs, size, true, 700);
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
			<rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx={16} fill="none" stroke={INK} strokeWidth={2} />
			<g opacity={prog(f, atA, 14)}><Rich x={x + w / 2 - wt / 2} y={y + h / 2 + size * 0.36} segs={segs} size={size} hand weight={700} /></g>
		</g>
	);
};
void VOL_C;
