// STAND-IN for chem-y11-m2-v14's final frame (v14 is being built in parallel and has no exported final frame yet).
// Reproduces the v14 design's end state ("Opening frame and final frame"): the clear sample bottle "bore water,
// 500.0 mL" with a violet chip "Cl-: ? mg L^-1"; the empty beaker with a coded white cloud forming as coded drops fall
// from the silver nitrate dropper bottle (its dropper held over the beaker); the strip "Ag+ + Cl- -> AgCl(s), white
// solid"; the analytical balance with a "?" readout; the bridge strip small at the top; the Next chip.
// ROOT: when chem-y11-m2-v14/final.tsx exists, import its final frame in s1.tsx instead and align the geometry below.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ABAL, BOTTLE} from './common';
import {BalDisp, BeakerLC, BridgeStrip, Chip, DBottle, INK, LabelCard, NAVY_T, PAPER, PB, Rich, Sx, VIO_T, beakerPt, richW} from './parts';

export const V14_HEAD = 'Titration: finding an unknown concentration';
export const V14_NEXT = 'Next: How does precipitate mass reveal an ion concentration?';
export const BOT14 = {cx: 300, bottom: 830, h: 440};
export const BK14 = {cx: 820, bottom: 850, h: 380};
export const DB14 = {x: 1040, y: 530, h: 320};
export const BAL14 = {cx: 1560, bottom: 830, h: 360};
export const AGNO3_DROP = '#cfe3f2';
/** The dropper held over the beaker (a point above the rim). */
export const overBeaker = (b: {cx: number; bottom: number; h: number}): [number, number] => {
	const p = beakerPt(b.cx, b.bottom, b.h, 1000, 300);
	return [p[0], p[1]];
};
export const NextChip14: React.FC = () => {
	const nw = richW([{t: V14_NEXT}], 38) + 64;
	return (
		<g>
			<rect x={560} y={872} width={nw} height={62} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
			<Sx x={592} y={916} text={V14_NEXT} size={38} color={NAVY_T} weight={800} at={-1000} />
		</g>
	);
};
export const V14Final: React.FC<{next?: boolean}> = ({next = true}) => {
	const f = useCurrentFrame();
	const tip = overBeaker(BK14);
	const surf = beakerPt(BK14.cx, BK14.bottom, BK14.h, 1000, 760)[1];
	return (
		<g>
			<Sx x={96} y={150} text={V14_HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<BridgeStrip x={96} y={190} w={900} h={50} size={28} labels={['known', 'moles', 'ratio', 'unknown']} />
			<PB p={BOTTLE} cx={BOT14.cx} bottom={BOT14.bottom} h={BOT14.h} />
			<Chip x={BOT14.cx} y={300} segs={[{t: 'Cl^{−}: ? mg L^{−1}'}]} at={-1000} size={40} color={VIO_T} anchor="middle" />
			<LabelCard x={150} y={840} w={300} lines={[[{t: 'bore water,'}], [{t: '500.0 mL'}]]} size={30} />
			<BeakerLC cx={BK14.cx} bottom={BK14.bottom} h={BK14.h} cloud={0.5} />
			<DBottle x={DB14.x} y={DB14.y} h={DB14.h} lines={['AgNO₃']} tab="#9aa0a8" at={-1000} size={26} tip={() => tip} drops={[{x: tip[0], y0: tip[1] + 8, y1: surf, at: f - (f % 22), color: AGNO3_DROP}]} />
			<Rich x={1000} y={330} segs={[{t: 'Ag^{+} + Cl^{−} → AgCl(s)', c: INK}, {t: ', white solid', c: INK, w: 700}]} size={40} />
			<PB p={ABAL} cx={BAL14.cx} bottom={BAL14.bottom} h={BAL14.h} />
			<BalDisp cx={BAL14.cx} bottom={BAL14.bottom} h={BAL14.h} text="?" />
			{next ? <NextChip14 /> : null}
		</g>
	);
};
