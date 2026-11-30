// Drawing parts for Y11 Chem M2 V07 (mass-to-mass stoichiometry). Reuses the M2 V05 parts (and through them the V04,
// V03, V02, M1 V06, M1 V01 and M2 V06 chains: text, chips, framed answers, pen marks, plates, element tiles, the
// balance display, share bars, the task strip, givens, the question tag, the pause ring) read-only.
// New here, all coded (abstract diagrams): the mole bridge (two mass banks, two mole piers, the three spans and the
// step-1 banner; either direction), its small icon for the top right, the conservation bars and the value boxes.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {AMB_S, AMB_T, DrawPath, INK, NAVY_T, PAPER, Rich, Sx, TEAL_S, TEAL_T, prog} from '../chem-y11-m2-v05/parts';
import type {Seg} from '../chem-y11-m2-v05/parts';

export * from '../chem-y11-m2-v05/parts';

/** masses amber (text AMB_T), moles teal, givens navy */
export const MASS_F = '#f6d9a3', MOLE_F = '#d6eeee';

// ---------- the mole bridge ----------
export type BridgeG = {x: number; y: number; w: number; s: number};
/** Node centres along the bridge (bank, pier, pier, bank), y the node centre line. */
export const bridgeNodes = (g: BridgeG) => [0, 0.32, 0.68, 1].map(t => g.x + t * g.w);
const SPANS: Seg[][] = [[{t: '2. ÷ MM'}, {t: ' (given)', w: 700}], [{t: '3. × ratio'}], [{t: '4. × MM'}, {t: ' (wanted)', w: 700}]];
/**
 * The bridge: four labelled nodes and three arched spans. spans[i] is the frame each span draws on (or -1000 shown).
 * lit: index of the span being used now (outlined amber). rev: draw arrows right to left (the bridge read backwards).
 */
export const Bridge: React.FC<{g: BridgeG; banks: [Seg[], Seg[]]; piers?: [string, string]; spans?: number[]; lit?: number; banner?: number; rev?: boolean; children?: React.ReactNode}> = ({g, banks, piers = ['moles of given', 'moles of wanted'], spans = [-1000, -1000, -1000], lit = -1, banner, rev = false, children}) => {
	const f = useCurrentFrame();
	const X = bridgeNodes(g);
	const W = 360 * g.s, H = 130 * g.s;
	const node = (i: number) => {
		const bank = i === 0 || i === 3;
		return (
			<g key={i}>
				<rect x={X[i] - W / 2} y={g.y - H / 2} width={W} height={H} rx={18 * g.s} fill={bank ? MASS_F : MOLE_F} stroke={bank ? AMB_S : TEAL_S} strokeWidth={4} />
				{bank ? (
					<Rich x={X[i]} y={g.y + 14 * g.s} segs={banks[i === 0 ? 0 : 1].map(s => ({...s, c: s.c ?? AMB_T}))} size={38 * g.s} anchor="middle" weight={800} />
				) : (
					<Sx x={X[i]} y={g.y + 14 * g.s} text={piers[i === 1 ? 0 : 1]} size={36 * g.s} color={TEAL_T} anchor="middle" weight={800} at={-1000} />
				)}
			</g>
		);
	};
	return (
		<g>
			{[0, 1, 2].map(i => {
				const a = X[i] + W / 2 - 6, b = X[i + 1] - W / 2 + 6, top = g.y - H / 2 - 70 * g.s, y0 = g.y - H / 2;
				const p0: [number, number] = rev ? [b, y0] : [a, y0], p2: [number, number] = rev ? [a, y0] : [b, y0], c: [number, number] = [(a + b) / 2, top - 40 * g.s];
				const d = `M${p0[0]},${p0[1]} Q${c[0]},${c[1]} ${p2[0]},${p2[1]}`;
				const ang = Math.atan2(p2[1] - c[1], p2[0] - c[0]);
				const at = spans[i];
				const on = lit === i;
				const col = on ? AMB_S : INK;
				const hp = prog(f, at + 14, 6);
				const hd = 20;
				return (
					<g key={i}>
						{f >= at ? <DrawPath d={d} at={at} dur={16} color={col} width={on ? 7 : 5} /> : null}
						{f >= at ? <path d={`M${p2[0] - hd * Math.cos(ang - 0.5)},${p2[1] - hd * Math.sin(ang - 0.5)} L${p2[0]},${p2[1]} L${p2[0] - hd * Math.cos(ang + 0.5)},${p2[1] - hd * Math.sin(ang + 0.5)}`} fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={hp} /> : null}
						<Rich x={(a + b) / 2} y={top - 30 * g.s} segs={SPANS[rev ? 2 - i : i].map(s => ({...s, c: on ? AMB_T : INK}))} size={40 * g.s} anchor="middle" weight={800} at={at} />
					</g>
				);
			})}
			{[0, 1, 2, 3].map(node)}
			{banner !== undefined ? (
				<g opacity={prog(f, banner, 12)}>
					<rect x={g.x - W / 2} y={g.y - H / 2 - 250 * g.s} width={g.w + W} height={64 * g.s} rx={16 * g.s} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
					<Rich x={g.x + g.w / 2} y={g.y - H / 2 - 205 * g.s} segs={[{t: '1. balanced equation → mole ratio of the two substances', c: NAVY_T}]} size={36 * g.s} anchor="middle" weight={800} />
				</g>
			) : null}
			{children}
		</g>
	);
};
/** The small bridge icon (no words below 26 px): g / mol / mol / g with the step in use lit. */
export const BridgeIcon: React.FC<{x?: number; y?: number; lit?: number[]; cur?: number; rev?: boolean; o?: number}> = ({x = 1360, y = 92, lit = [], cur = -1, rev = false, o = 1}) => {
	if (o <= 0.005) return null;
	const xs = [0, 140, 280, 420].map(d => x + d);
	const labs = rev ? ['g', 'mol', 'mol', 'g'] : ['g', 'mol', 'mol', 'g'];
	return (
		<g opacity={o}>
			{[0, 1, 2].map(i => {
				const on = lit.includes(i) || cur === i;
				return <path key={i} d={`M${xs[i] + 34},${y - 18} Q${xs[i] + 70},${y - 58} ${xs[i + 1] - 34},${y - 18}`} fill="none" stroke={cur === i ? AMB_S : on ? TEAL_S : 'rgba(60,45,20,0.45)'} strokeWidth={cur === i ? 7 : 5} strokeLinecap="round" />;
			})}
			{xs.map((cx, i) => (
				<g key={i}>
					<rect x={cx - 40} y={y - 20} width={80} height={46} rx={12} fill={i === 0 || i === 3 ? MASS_F : MOLE_F} stroke={i === 0 || i === 3 ? AMB_S : TEAL_S} strokeWidth={3} />
					<Sx x={cx} y={y + 13} text={labs[i]} size={28} color={i === 0 || i === 3 ? AMB_T : TEAL_T} anchor="middle" weight={800} at={-1000} />
				</g>
			))}
		</g>
	);
};

/** A value box: small title line, large value (52 px). */
export const ValBox: React.FC<{x: number; y: number; w: number; title: Seg[]; value: string; color: string; stroke: string; fill?: string; size?: number}> = ({x, y, w, title, value, color, stroke, fill = PAPER, size = 52}) => (
	<g>
		<rect x={x} y={y} width={w} height={size + 76} rx={16} fill={fill} stroke={stroke} strokeWidth={4} />
		<Rich x={x + 20} y={y + 40} segs={title} size={30} weight={800} />
		<Sx x={x + w - 20} y={y + size + 54} text={value} size={size} color={color} anchor="end" weight={800} at={-1000} />
	</g>
);
/** A horizontal mass bar (fill, label inside or right). */
export const MBar: React.FC<{x: number; y: number; w: number; h: number; fill: string; label: string; tc?: string; inside?: boolean}> = ({x, y, w, h, fill, label, tc = INK, inside = true}) => (
	<g>
		<rect x={x} y={y} width={Math.max(2, w)} height={h} rx={8} fill={fill} stroke="rgba(35,28,20,0.6)" strokeWidth={3} />
		{inside && w > 150 ? <Sx x={x + w / 2} y={y + h / 2 + 13} text={label} size={36} color={tc} anchor="middle" weight={800} at={-1000} /> : null}
	</g>
);
