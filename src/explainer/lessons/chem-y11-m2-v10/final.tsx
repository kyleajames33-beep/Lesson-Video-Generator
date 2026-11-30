// Y11 Chem M2 V10 final frame (chem-y11-m2-v11 opens on it; exported read-only): the heading; the Next chip; at the
// left the clear beaker of solution; beside it a label card "saline: sodium chloride 0.9% (w/v)"; at the right a second
// card "sodium chloride solution: 0.154 mol L^-1"; between them the amber chip "more, less or the same?".
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BK_CLEAR} from './common';
import {AMB_T, CONC_T, Chip, INK, LabelCard, NAVY_T, PAPER, PB, Sx, prog, richW} from './parts';
import type {Seg} from './parts';

export const V10_NEXT = 'Next: How do we compare molarity with mass concentration and percentage units?';
export const V10_HEAD = 'Concentration: c = n ÷ V';
export const BEAK10 = {cx: 300, bottom: 880, h: 420};
export const CARD1: {x: number; y: number; w: number; lines: Seg[][]} = {x: 560, y: 420, w: 580, lines: [[{t: 'saline:'}], [{t: 'sodium chloride '}, {t: '0.9% (w/v)', c: AMB_T}]]};
export const CARD2: {x: number; y: number; w: number; lines: Seg[][]} = {x: 1220, y: 420, w: 600, lines: [[{t: 'sodium chloride solution:'}], [{t: '0.154 mol L^{−1}', c: CONC_T}]]};
export const ASK10: Seg[] = [{t: 'more, less or the same?'}];
const NEXT_SIZE = Math.min(40, Math.floor(1700 / (richW([{t: V10_NEXT}], 40) / 40)));
export type V10Parts = {head?: number; next?: number; beaker?: number; card1?: number; card2?: number; ask?: number};
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
export const NextChip10: React.FC<{at?: number}> = ({at}) => {
	const f = useCurrentFrame();
	const cw = richW([{t: V10_NEXT}], NEXT_SIZE) + 64;
	return (
		<g opacity={v(f, at)}>
			<rect x={96} y={190} width={cw} height={84} rx={22} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
			<Sx x={128} y={246} text={V10_NEXT} size={NEXT_SIZE} color={NAVY_T} weight={800} at={-1000} />
		</g>
	);
};
export const V10Final: React.FC<{at?: V10Parts}> = ({at = {}}) => {
	const f = useCurrentFrame();
	return (
		<g>
			<g opacity={v(f, at.head)}><Sx x={96} y={150} text={V10_HEAD} size={60} color={INK} hand weight={700} at={-1000} /></g>
			<NextChip10 at={at.next} />
			<PB p={BK_CLEAR} cx={BEAK10.cx} bottom={BEAK10.bottom} h={BEAK10.h} o={v(f, at.beaker)} />
			<LabelCard x={CARD1.x} y={CARD1.y} w={CARD1.w} lines={CARD1.lines} at={at.card1} size={40} />
			<LabelCard x={CARD2.x} y={CARD2.y} w={CARD2.w} lines={CARD2.lines} at={at.card2} size={40} />
			<Chip x={1190} y={660} segs={ASK10} at={at.ask ?? -1000} size={44} color={AMB_T} fill="#fbefd9" anchor="middle" />
		</g>
	);
};
