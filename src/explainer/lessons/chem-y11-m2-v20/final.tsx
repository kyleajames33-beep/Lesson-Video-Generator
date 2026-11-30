// Y11 Chem M2 V20 final frame (chem-y11-m3-v01 opens on it; exported read-only), as the design describes: the board in
// two halves; left, the open beaker of marble chips fizzing in acid, label "marble chips + acid", chip "CO₂ bubbles";
// right, the opened bottle of sparkling water (cap beside it), label "sparkling water, just opened", chip "CO₂
// bubbles"; a thin slate divider; centred under both, the amber chip "Both release CO₂. Which one made a new
// substance?"; the Next chip above the bottom 12%. Coded bubbles keep rising in both (loop).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {MARBLE, SPARKLE} from './common';
import {AMB_T, Bubbles, Chip, INK, NAVY_T, PAPER, PB, Sx, prog, richW} from './parts';
import {HEAD} from './s1';

export const V20_NEXT = 'Next: Which observations are evidence that new substances formed?';
/** Marble beaker (bottom centre, height) and its liquid region; the bottle and its liquid region. */
export const MB = {cx: 480, bottom: 760, h: 440};
export const SB = {cx: 1440, bottom: 760, h: 470};
const mk = MB.h / MARBLE.box[3], sk = SB.h / SPARKLE.box[3];
const mX = (u: number) => MB.cx + (u - MARBLE.box[0] - MARBLE.box[2] / 2) * mk, mY = (v: number) => MB.bottom - MB.h + (v - MARBLE.box[1]) * mk;
const sX = (u: number) => SB.cx + (u - SPARKLE.box[0] - SPARKLE.box[2] / 2) * sk, sY = (v: number) => SB.bottom - SB.h + (v - SPARKLE.box[1]) * sk;
export type V20Parts = {left?: number; right?: number; ask?: number; next?: number};
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
export const V20Final: React.FC<{at?: V20Parts}> = ({at = {}}) => {
	const f = useCurrentFrame();
	const nw = richW([{t: V20_NEXT}], 30) + 60;
	return (
		<g>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<g opacity={v(f, at.left)}>
				<Sx x={MB.cx} y={240} text="marble chips + acid" size={44} color={INK} anchor="middle" weight={800} at={-1000} />
				<PB p={MARBLE} cx={MB.cx} bottom={MB.bottom} h={MB.h} />
				<Bubbles x0={mX(820)} x1={mX(1180)} y0={mY(1500)} y1={mY(900)} n={9} seed={3} />
				<Chip x={MB.cx + 210} y={430} segs={[{t: 'CO₂ bubbles'}]} at={-1000} size={34} color="#5f5a55" />
			</g>
			<rect x={958} y={210} width={4} height={600} fill="#3f5f8a" />
			<g opacity={v(f, at.right)}>
				<Sx x={SB.cx} y={240} text="sparkling water, just opened" size={44} color={INK} anchor="middle" weight={800} at={-1000} />
				<PB p={SPARKLE} cx={SB.cx} bottom={SB.bottom} h={SB.h} />
				<Bubbles x0={sX(470)} x1={sX(640)} y0={sY(1450)} y1={sY(700)} n={8} seed={7} speed={2.6} />
				<Chip x={SB.cx + 180} y={430} segs={[{t: 'CO₂ bubbles'}]} at={-1000} size={34} color="#5f5a55" />
			</g>
			<Chip x={960} y={790} segs={[{t: 'Both release CO₂. Which one made a new substance?'}]} at={at.ask ?? -1000} size={40} color={AMB_T} fill="#fbefd9" anchor="middle" />
			<g opacity={v(f, at.next)}>
				<rect x={1824 - nw} y={874} width={nw} height={56} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={1824 - nw + 30} y={912} text={V20_NEXT} size={30} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
