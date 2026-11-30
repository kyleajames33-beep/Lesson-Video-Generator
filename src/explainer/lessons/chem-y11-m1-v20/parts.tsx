// Drawing parts for Y11 Chem M1 V20 (naming inorganic compounds). Reuses the V19 parts read-only (formula markup, the ion
// counter, ion cards, polyatomic tiles, the mini periodic outline) and through them the V18 to V01 chain. New here:
// - Dial: the charge dial (a needle over +1, +2, +3 that turns on cue);
// - MiniStrip: the four opening formula cards as a small strip that ticks as each is named;
// - Lane: a sorting-gate lane (ionic teal, covalent amber);
// - Mol: a small molecule sketch (a centre atom with partners, or a chain).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, PAPER, POS, Rich, Sx, TickMark, clamp01, fseg, lerp, prog, smooth, vis} from '../chem-y11-m1-v19/parts';
import {OPEN_FS} from './common';

export * from '../chem-y11-m1-v19/parts';

export const ION_C = '#12827b', ION_F = '#e2f3f1', COV_C = '#9c5a00', COV_F = '#fdf0d8', BLUE_E = '#1f4f9e', GREY_T = '#4f5862';

// ---------- the charge dial ----------
export const Dial: React.FC<{cx: number; cy: number; r?: number; keys: [number, number][]; label?: string; o?: number}> = ({cx, cy, r = 80, keys, label = 'metal charge', o = 1}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const angOf = (q: number) => Math.PI + (q / 4) * Math.PI; // +1 left-up ... +3 right-up
	let a = angOf(keys[0][1]);
	keys.forEach(([t, q], i) => { if (i > 0 && f >= t) a = lerp(angOf(keys[i - 1][1]), angOf(q), smooth(clamp01((f - t) / 16))); });
	return (
		<g opacity={o}>
			<path d={`M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy} Z`} fill={PAPER} stroke={INK} strokeWidth={4} />
			{[1, 2, 3].map(q => {
				const aa = angOf(q);
				return <Sx key={q} x={cx + (r + 30) * Math.cos(aa)} y={cy + (r + 30) * Math.sin(aa) + 12} text={`+${q}`} size={34} color={POS} anchor="middle" weight={800} at={-1000} />;
			})}
			<line x1={cx} y1={cy} x2={cx + (r - 10) * Math.cos(a)} y2={cy + (r - 10) * Math.sin(a)} stroke={POS} strokeWidth={8} strokeLinecap="round" />
			<circle cx={cx} cy={cy} r={10} fill={POS} />
			<Sx x={cx} y={cy + 44} text={label} size={32} color={POS} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};

// ---------- the opening strip ----------
export const STRIP = {x: 1064, y: 196, w: 176, h: 70, gap: 14};
export const MiniStrip: React.FC<{ticks?: Partial<Record<number, number>>; o?: number}> = ({ticks = {}, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		{OPEN_FS.map((fm, i) => {
			const x = STRIP.x + i * (STRIP.w + STRIP.gap);
			return (
				<g key={fm}>
					<rect x={x} y={STRIP.y} width={STRIP.w} height={STRIP.h} rx={12} fill={PAPER} stroke={INK} strokeWidth={3} />
					<Rich x={x + STRIP.w / 2 - (ticks[i] !== undefined ? 14 : 0)} y={STRIP.y + 50} segs={fseg(fm)} size={38} anchor="middle" />
					{ticks[i] !== undefined ? <TickMark x={x + STRIP.w - 24} y={STRIP.y + 30} at={ticks[i] as number} s={0.9} color="#2f8a5b" /> : null}
				</g>
			);
		})}
	</g>
));

// ---------- sorting-gate lane ----------
export const Lane: React.FC<{x: number; y: number; w: number; h: number; kind: 'ionic' | 'covalent'; label?: string; at?: number; o?: number; glow?: number}> = ({x, y, w, h, kind, label, at = -1000, o = 1, glow = 0}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, undefined, 12) * o;
	if (v <= 0.005) return null;
	const c = kind === 'ionic' ? ION_C : COV_C, fl = kind === 'ionic' ? ION_F : COV_F;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={h} rx={20} fill={fl} stroke={c} strokeWidth={5 + 4 * glow} />
			<Sx x={x + 26} y={y + 52} text={label ?? kind} size={40} color={c} weight={800} at={-1000} />
		</g>
	);
};

// ---------- molecule sketch ----------
const AC: Record<string, string> = {O: '#d6402e', N: '#3a63c4', C: '#3b3a38', S: '#e8c547', P: '#e07b12', F: '#8fd06a', Cl: '#6cb55a', H: '#ffffff'};
/** A centre atom with k partners (k <= 6), or, for pair, two centres side by side each with half the partners. */
export const Mol: React.FC<{cx: number; cy: number; centre: string; partner: string; k: number; r?: number; pair?: boolean; at?: number}> = ({cx, cy, centre, partner, k, r = 26, pair = false, at = -1000}) => {
	const f = useCurrentFrame();
	const v = prog(f, at, 12);
	if (v <= 0.005) return null;
	const one = (x: number, angs: number[], key: string) => (
		<g key={key}>
			{angs.map((a, j) => {
				const px = x + r * 2.1 * Math.cos(a), py = cy + r * 2.1 * Math.sin(a);
				return (
					<g key={j}>
						<line x1={x} y1={cy} x2={px} y2={py} stroke={INK} strokeWidth={4} />
						<circle cx={px} cy={py} r={r * 0.85} fill={AC[partner]} stroke={INK} strokeWidth={2.5} />
					</g>
				);
			})}
			<circle cx={x} cy={cy} r={r} fill={AC[centre]} stroke={INK} strokeWidth={2.5} />
		</g>
	);
	const even = Array.from({length: k}, (_, j) => (k <= 2 ? 0 : -Math.PI / 2) + (j * 2 * Math.PI) / k);
	return (
		<g opacity={v}>
			{pair ? <>
				<line x1={cx - r * 1.4} y1={cy} x2={cx + r * 1.4} y2={cy} stroke={INK} strokeWidth={4} />
				{one(cx - r * 1.4, [(5 * Math.PI) / 6, (7 * Math.PI) / 6], 'a')}
				{one(cx + r * 1.4, [-Math.PI / 6, Math.PI / 6], 'b')}
			</> : one(cx, even, 'c')}
		</g>
	);
};
