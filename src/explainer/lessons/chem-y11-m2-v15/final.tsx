// Y11 Chem M2 V15 final frame (chem-y11-m2-v16 opens on it; exported read-only), as the design describes: at the top
// three ticked method chips "solid: n = m ÷ MM", "solution: n = c × V", "precipitate: weigh it, then n = m ÷ MM" and
// a fourth amber chip "gas: ?"; three gas jars at one scale labelled H2, O2, CO2, each "1.00 L, 25 °C, 100 kPa", with
// mass chips 0.0813 g, 1.29 g, 1.78 g; the amber chip "same number of particles?" across them; the Next chip.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {JAR, JARS} from './common';
import {AMB_T, Chip, GREEN_T, INK, NAVY_T, PAPER, PB, Rich, Sx, TickMark, chipW, prog, richW} from './parts';
import type {Seg} from './parts';
import {HEAD} from './s1';

export const V15_NEXT = 'Next: Why do equal gas volumes contain equal amounts at the same conditions?';
export const METHODS: Seg[][] = [
	[{t: 'solid: n = m ÷ MM'}],
	[{t: 'solution: n = c × V'}],
	[{t: 'precipitate: weigh it, then n = m ÷ MM'}],
	[{t: 'gas: ?', c: AMB_T}],
];
const MS = 32;
/** x of each method chip (one row from x = 96, 46 px gaps to leave room for the ticks). */
export const METHOD_X: number[] = METHODS.reduce<number[]>((a, s, i) => (i === 0 ? [96] : [...a, a[i - 1] + chipW(METHODS[i - 1], MS, false) + 52]), []);
export const METHOD_Y = 190;
export const JAR15 = {cxs: [560, 960, 1360], bottom: 760, h: 400};
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
export type V15Parts = {m0?: number; m1?: number; m2?: number; gas?: number; jars?: number; cond?: number; mass?: number; ask?: number; next?: number};
export const MethodChips: React.FC<{at?: V15Parts}> = ({at = {}}) => {
	const ats = [at.m0, at.m1, at.m2, at.gas];
	return (
		<g>
			{METHODS.map((s, i) => (
				<g key={i}>
					<Chip x={METHOD_X[i]} y={METHOD_Y} segs={s} at={ats[i] ?? -1000} size={MS} color={i === 3 ? AMB_T : INK} fill={i === 3 ? '#fbefd9' : PAPER} />
					{i < 3 ? <TickMark x={METHOD_X[i] + chipW(s, MS, false) + 22} y={METHOD_Y + 24} at={(ats[i] ?? -1000) + 8} s={0.9} color={GREEN_T} /> : null}
				</g>
			))}
		</g>
	);
};
export const V15Final: React.FC<{at?: V15Parts}> = ({at = {}}) => {
	const f = useCurrentFrame();
	const nw = richW([{t: V15_NEXT}], 36) + 64;
	const jo = v(f, at.jars);
	const slide = (1 - jo) * 120;
	return (
		<g>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<MethodChips at={at} />
			<g opacity={jo} transform={`translate(${slide},0)`}>
				{JAR15.cxs.map((cx, i) => (
					<g key={i}>
						<PB p={JAR} cx={cx} bottom={JAR15.bottom} h={JAR15.h} />
						<Rich x={cx} y={560} segs={[{t: JARS[i].f}]} size={56} anchor="middle" />
					</g>
				))}
			</g>
			{JAR15.cxs.map((cx, i) => (
				<g key={i}>
					<g opacity={v(f, at.cond)}><Sx x={cx} y={812} text="1.00 L, 25 °C, 100 kPa" size={30} color={INK} anchor="middle" weight={700} at={-1000} /></g>
					<Chip x={cx} y={620} segs={[{t: JARS[i].m}]} at={at.mass === undefined ? -1000 : at.mass + i * 8} size={40} color={AMB_T} fill="#fbefd9" anchor="middle" />
				</g>
			))}
			<Chip x={960} y={278} segs={[{t: 'same number of particles?'}]} at={at.ask ?? -1000} size={44} color={AMB_T} fill="#fbefd9" anchor="middle" w={880} />
			<g opacity={v(f, at.next)}>
				<rect x={960 - nw / 2} y={858} width={nw} height={62} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={960 - nw / 2 + 32} y={901} text={V15_NEXT} size={36} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
