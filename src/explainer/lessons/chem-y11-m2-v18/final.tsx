// Y11 Chem M2 V18 final frame (chem-y11-m2-v19 opens on it; exported read-only), as the design describes: four law
// cards in a two-by-two grid, each with its fixed quantities as a slate chip at the top (Boyle top left, Charles top
// right, Gay-Lussac bottom left, Avogadro bottom right), a deep-orange "T in K" tag on the Charles and Gay-Lussac
// cards only (root ruling 1 Dec 2026, review 5 V18-1: Boyle's law has no T in it, T is only held fixed), the amber chip "one equation for all four?" where the cards meet, and the Next chip.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {AMB_T, Chip, INK, K_T, NAVY_T, P_T, PAPER, Rich, Sx, V_T, prog, richW} from './parts';
import type {Seg} from './parts';
import {HEAD} from './s1';

export const V18_NEXT = 'Next: How does PV=nRT combine the simple gas laws?';
export const V18_CARDS: {x: number; y: number; chip: string; rel: Seg[]; eq: Seg[]; tk: boolean}[] = [
	{x: 96, y: 190, chip: 'Boyle: fixed T, n', rel: [{t: 'PV = constant', c: P_T}], eq: [{t: 'P_1V_1 = P_2V_2', c: P_T}], tk: false},
	{x: 980, y: 190, chip: 'Charles: fixed P, n', rel: [{t: 'V/T = constant', c: V_T}], eq: [{t: 'V_1/T_1 = V_2/T_2', c: V_T}], tk: true},
	{x: 96, y: 520, chip: 'Gay-Lussac: fixed V, n', rel: [{t: 'P/T = constant', c: P_T}], eq: [{t: 'P_1/T_1 = P_2/T_2', c: P_T}], tk: true},
	{x: 980, y: 520, chip: 'Avogadro: fixed T, P', rel: [{t: 'V/n = constant', c: V_T}], eq: [{t: 'V_1/n_1 = V_2/n_2', c: V_T}], tk: false},
];
export type V18Parts = {base?: number; cards?: number[]; glow?: number; ask?: number; next?: number};
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
export const V18Final: React.FC<{at?: V18Parts; final?: boolean}> = ({at = {}}) => {
	const f = useCurrentFrame();
	const nw = richW([{t: V18_NEXT}], 32) + 64;
	return (
		<g>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			{V18_CARDS.map((c, i) => {
				const o = at.base === undefined ? 1 : prog(f, at.base, 14);
				const oc = v(f, at.cards?.[i]);
				if (o <= 0.005) return null;
				const g = at.glow === undefined ? 0 : Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (f - at.glow - i * 14) / 24))));
				const cw = richW([{t: c.chip}], 36, false, 700) + 40;
				return (
					<g key={i} opacity={o}>
						<rect x={c.x} y={c.y} width={844} height={300} rx={20} fill={PAPER} stroke={INK} strokeWidth={3} />
						<rect x={c.x + 24} y={c.y + 22} width={cw} height={58} rx={16} fill={g > 0.05 ? '#fff0cf' : '#eef2fa'} stroke={NAVY_T} strokeWidth={3 + 3 * g} />
						<Sx x={c.x + 44} y={c.y + 62} text={c.chip} size={36} color={NAVY_T} weight={800} at={-1000} />
						<g opacity={oc}>
							<Rich x={c.x + 44} y={c.y + 170} segs={c.rel} size={48} />
							<Rich x={c.x + 44} y={c.y + 250} segs={c.eq} size={52} />
							{c.tk ? <Sx x={c.x + 820} y={c.y + 62} text="T in K" size={36} color={K_T} anchor="end" hand weight={700} at={-1000} /> : null}
						</g>
					</g>
				);
			})}
			<Chip x={960} y={479} segs={[{t: 'one equation for all four?'}]} at={at.ask ?? -1000} size={40} color={AMB_T} fill="#fbefd9" anchor="middle" />
			<g opacity={v(f, at.next)}>
				<rect x={1824 - nw} y={866} width={nw} height={58} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={1824 - nw + 32} y={906} text={V18_NEXT} size={32} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
