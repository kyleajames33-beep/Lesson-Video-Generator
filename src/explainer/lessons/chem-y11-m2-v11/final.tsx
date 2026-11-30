// Y11 Chem M2 V11 final frame (chem-y11-m2-v12 opens on it; exported read-only), as the design's exact description:
// the empty stoppered volumetric flask at the left (about 55% of the frame height, base near 80%) with a navy "250.0 mL"
// tag at its etched mark and a white label card "Na2CO3(aq), 0.100 mol L^-1" at its foot; the top-pan balance at the
// centre right with an empty pan and an amber "?.??? g" readout; the amber chip "exactly?" above them; the small
// conversion ladder at the top right; the Next chip at the bottom of the content area. No solid, no mass, no water.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {VFLASK} from './common';
import {VF_N} from '../chem-y11-m2-v10/common';
import {AMB_T, Balance, Chip, INK, LadderCard, LabelCard, NAVY_T, PAPER, PB, PenArrow, Sx, balGeo, prog, richW, vfMap} from './parts';
import type {Seg} from './parts';
import {HEAD11} from './s1';

export const V11_NEXT = 'Next: How do we prepare a standard solution accurately?';
export const VF11 = {cx: 330, bottom: 864, h: 594};
export const G11 = balGeo(1000, 500, 380);
export const LABEL11: Seg[][] = [[{t: 'Na_2CO_3(aq), 0.100 mol L^{−1}'}]];
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
export type V11Parts = {flask?: number; tag?: number; label?: number; balance?: number; ask?: number; next?: number; ladder?: number};
export const V11Final: React.FC<{at?: V11Parts}> = ({at = {}}) => {
	const f = useCurrentFrame();
	const w = (VF11.h / VFLASK.box[3]) * VFLASK.box[2];
	const m = vfMap(VF11.cx - w / 2, VF11.bottom - VF11.h, VF11.h);
	const markY = m.Y(VF_N.mark);
	const nw = richW([{t: V11_NEXT}], 38) + 64;
	return (
		<g>
			<Sx x={96} y={150} text={HEAD11} size={60} color={INK} hand weight={700} at={-1000} />
			<LadderCard at={at.ladder ?? -1000} />
			<PB p={VFLASK} cx={VF11.cx} bottom={VF11.bottom} h={VF11.h} o={v(f, at.flask)} />
			<g opacity={v(f, at.tag)}>
				<PenArrow a={[m.X(VF_N.neckR) + 120, markY - 50]} b={[m.X(VF_N.neckR) + 12, markY]} at={at.tag ?? -1000} color={NAVY_T} bend={0.2} />
				<Sx x={m.X(VF_N.neckR) + 128} y={markY - 46} text="250.0 mL" size={44} color={NAVY_T} weight={800} at={-1000} />
			</g>
			<LabelCard x={120} y={VF11.bottom - 4} w={500} lines={LABEL11} at={at.label} size={32} />
			<g opacity={v(f, at.balance)}>
				<Balance g={G11} text="" />
				<Sx x={G11.disp[0]} y={G11.disp[1] + 34 * G11.k * 1.05} text="?.??? g" size={Math.round(98 * G11.k)} color="#ffc24a" anchor="middle" weight={800} at={-1000} />
			</g>
			<Chip x={1000 + G11.w / 2} y={330} segs={[{t: 'exactly?'}]} at={at.ask ?? -1000} size={48} color={AMB_T} fill="#fbefd9" anchor="middle" />
			<g opacity={v(f, at.next)}>
				<rect x={700} y={884} width={nw} height={62} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={732} y={928} text={V11_NEXT} size={38} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
