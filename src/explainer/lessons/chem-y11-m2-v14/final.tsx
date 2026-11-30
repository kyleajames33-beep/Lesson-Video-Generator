// Y11 Chem M2 V14 final frame (chem-y11-m2-v15 opens on it; exported read-only), as the design describes and with the
// same geometry as v15's stand-in (`chem-y11-m2-v15/v14standin.tsx`), so v15 can import this instead: the clear sample
// bottle with "bore water, 500.0 mL" and a violet chip "Cl-: ? mg L^-1"; the beaker with a coded white cloud forming as
// coded drops fall from a dropper held over it (the silver nitrate dropper bottle beside it, labelled); the strip
// "Ag+ + Cl- -> AgCl(s), white solid"; the balance with a "?" readout; the bridge strip small at the top; the Next chip.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BEAKER_N, BOTTLE, DROPB, WGBAL} from './common';
import {BalanceLCD, Beaker, Bridge, Chip, DropFall, Dropper, HEAD14, INK, LabelCard, NAVY_T, PAPER, PB, Rich, Sx, Tag, VIO_T, balMap, bkm, prog, richW} from './parts';

export const V14_NEXT = 'Next: How does precipitate mass reveal an ion concentration?';
export const BOT14 = {cx: 300, bottom: 830, h: 440};
export const BK14 = bkm(820, 850, 380);
export const DB14 = {cx: 1110, bottom: 850, h: 320};
export const BAL14 = balMap(WGBAL, 1560, 830, 360);
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
export type V14Parts = {bottle?: number; beaker?: number; drops?: number; strip?: number; bal?: number; next?: number; bridge?: number};
/** The white AgCl cloud in the beaker (0..1). */
export const Cloud: React.FC<{c: number}> = ({c}) => (c <= 0.01 ? null : (
	<g opacity={c}>
		{[[0, 0, 70, 26], [-50, 30, 50, 22], [52, 26, 56, 22], [-14, 54, 80, 26]].map(([dx, dy, rx, ry], i) => <ellipse key={i} cx={BK14.X(1024) + dx} cy={BK14.Y(BEAKER_N.cloudY) + dy} rx={rx} ry={ry} fill="#ffffff" stroke="#9aa0a8" strokeWidth={2} opacity={0.9} />)}
	</g>
));
export const V14Final: React.FC<{at?: V14Parts}> = ({at = {}}) => {
	const f = useCurrentFrame();
	const nw = richW([{t: V14_NEXT}], 38) + 64;
	const tip: [number, number] = [BK14.X(1024), BK14.y - 30];
	return (
		<g>
			<Sx x={96} y={150} text={HEAD14} size={56} color={INK} hand weight={700} at={-1000} />
			<g opacity={v(f, at.bridge)}><Bridge x={96} y={190} w={900} size={28} lit={4} /></g>
			<g opacity={v(f, at.bottle)}>
				<PB p={BOTTLE} cx={BOT14.cx} bottom={BOT14.bottom} h={BOT14.h} />
				<Chip x={BOT14.cx} y={300} segs={[{t: 'Cl^{−}: ? mg L^{−1}'}]} at={-1000} size={40} color={VIO_T} anchor="middle" />
				<LabelCard x={150} y={840} w={300} lines={[[{t: 'bore water,'}], [{t: '500.0 mL'}]]} size={30} />
			</g>
			<g opacity={v(f, at.beaker)}>
				<Beaker m={BK14} lv={1300} />
				<Cloud c={at.drops === undefined ? 1 : prog(f, at.drops + 20, 60)} />
				<PB p={DROPB} cx={DB14.cx} bottom={DB14.bottom} h={DB14.h} />
				<Tag x={1060} y={500} t="silver nitrate solution" at={-1000} color={INK} size={34} />
				<Dropper tip={tip} k={0.14} col={0.5} />
				{f >= (at.drops ?? -1000) ? <DropFall x={tip[0]} y0={tip[1] + 4} y1={BK14.Y(1300)} at={f - (f % 22)} n={1} every={22} /> : null}
			</g>
			<g opacity={v(f, at.strip)}><Rich x={1000} y={330} segs={[{t: 'Ag^{+} + Cl^{−} → AgCl(s)'}, {t: ', white solid', w: 700}]} size={40} /></g>
			<g opacity={v(f, at.bal)}><BalanceLCD p={WGBAL} m={BAL14} text="?" /></g>
			<g opacity={v(f, at.next)}>
				<rect x={560} y={872} width={nw} height={62} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={592} y={916} text={V14_NEXT} size={38} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
