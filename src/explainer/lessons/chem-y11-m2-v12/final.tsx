// Y11 Chem M2 V12 final frame (chem-y11-m2-v13 opens on it; exported read-only), as the design describes: the
// stoppered standard flask at the left, filled to the mark, labelled "Na2CO3 0.1003 mol L^-1 (standard)"; the bulb
// pipette with its filler at the centre, unlabelled; a second, empty volumetric flask at the right with "250.0 mL" at
// its mark and a violet chip "need 0.01003 mol L^-1"; two option chips, "weigh 0.2657 g again?" (dashed, with its
// 0.4% tag) and "take some, add water?" (amber); the small c = n / V gauge (both padlocks shut) at the top right; the
// Next chip at the bottom of the content area.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {VF_N} from './common';
import {AMB_T, CONC_C, Chip, Flask, GaugeTR, HEAD12, INK, LabelCard, NAVY_T, PAPER, Pipette, Sx, Tag, VOL_C, prog, richW, vfLevel, vfm} from './parts';
import type {Seg} from './parts';

export const V12_NEXT = 'Next: Why does dilution preserve the moles in the transferred sample?';
export const STD12 = vfm(300, 880, 520);
export const EMPTY12 = vfm(1400, 640, 360);
export const PIP12 = {tx: 800, ty: 860, len: 560};
export const LABEL12: Seg[][] = [[{t: 'Na_2CO_3(aq)'}], [{t: '0.1003 mol L^{−1}', c: CONC_C}], [{t: '(standard)'}]];
export const LAB12 = {x: 150, y: 600, w: 300, size: 34};
export const NEED12 = {x: 1400, y: 660};
export const OPT12 = {weigh: {x: 1000, y: 730}, take: {x: 1430, y: 730}};
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
export type V12Parts = {std?: number; label?: number; pip?: number; empty?: number; need?: number; weigh?: number; take?: number; next?: number; gauge?: number};
export const V12Final: React.FC<{at?: V12Parts; head?: boolean}> = ({at = {}, head = true}) => {
	const f = useCurrentFrame();
	const nw = richW([{t: V12_NEXT}], 34) + 64;
	return (
		<g>
			{head ? <Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} /> : null}
			<g opacity={v(f, at.gauge)}><GaugeTR nLock={1} vLock={1} /></g>
			<g opacity={v(f, at.std)}><Flask m={STD12} lv={vfLevel(1)} /></g>
			<LabelCard x={LAB12.x} y={LAB12.y} w={LAB12.w} lines={LABEL12} size={LAB12.size} at={at.label ?? -1000} />
			<g opacity={v(f, at.pip)}><Pipette tx={PIP12.tx} ty={PIP12.ty} len={PIP12.len} /></g>
			<g opacity={v(f, at.empty)}>
				<Flask m={EMPTY12} />
				<Sx x={EMPTY12.X(VF_N.neckR) + 24} y={EMPTY12.Y(VF_N.mark) + 12} text="250.0 mL" size={36} color={VOL_C} weight={800} at={-1000} />
			</g>
			<Chip x={NEED12.x} y={NEED12.y} segs={[{t: 'need 0.01003 mol L^{−1}', c: CONC_C}]} at={at.need ?? -1000} size={34} color={CONC_C} anchor="middle" />
			<Chip x={OPT12.weigh.x} y={OPT12.weigh.y} segs={[{t: 'weigh 0.2657 g again?'}]} at={at.weigh ?? -1000} size={32} color={INK} dashed />
			<Tag x={OPT12.weigh.x + 6} y={OPT12.weigh.y + 102} t="0.001 g is about 0.4% of it" at={at.weigh === undefined ? -1000 : at.weigh + 10} color={INK} size={34} />
			<Chip x={OPT12.take.x} y={OPT12.take.y} segs={[{t: 'take some, add water?'}]} at={at.take ?? -1000} size={32} color={AMB_T} fill="#fbefd9" />
			<g opacity={v(f, at.next)}>
				<rect x={500} y={884} width={nw} height={58} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={532} y={925} text={V12_NEXT} size={34} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
