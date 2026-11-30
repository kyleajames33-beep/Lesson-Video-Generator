// Y11 Chem M2 V13 final frame (chem-y11-m2-v14 opens on it; exported read-only), as the design describes: at the left
// the stoppered standard flask labelled "Na2CO3 0.1003 mol L^-1 (standard)" with the bulb pipette beside it; at the
// right the beaker with a colourless coded fill labelled "HCl(aq), about 0.2 mol L^-1?" and the amber chip "exact c = ?";
// above, the equation strip "Na2CO3 + 2HCl -> 2NaCl + H2O + CO2"; the c = n / V gauge at the top right; the Next chip.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {LABEL12} from '../chem-y11-m2-v12/final';
import {AMB_T, Beaker, Chip, Flask, GaugeTR, HEAD13, INK, LabelCard, NAVY_T, PAPER, Pip, Rich, Sx, bkm, prog, richW, vfLevel, vfm} from './parts';
import type {Seg} from './parts';

export const V13_NEXT = 'Next: How do solution mole ratios determine an unknown concentration?';
export const STD13 = vfm(300, 880, 540);
export const LAB13 = {x: 110, y: 640, w: 300, size: 34};
export const PIP13 = {tx: 620, ty: 860, len: 500};
export const HCL13 = bkm(1220, 880, 420);
export const HCL_LV = 1100;
export const HCL_LABEL: Seg[][] = [[{t: 'HCl(aq)'}], [{t: 'about 0.2 mol L^{−1}?'}]];
export const HCL_CARD = {x: 1440, y: 470, w: 380, size: 34};
export const EXACT13 = {x: 1440, y: 650};
export const EQ13: Seg[] = [{t: 'Na_2CO_3 + 2HCl → 2NaCl + H_2O + CO_2'}];
export const EQ13_Y = 330;
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
export type V13Parts = {std?: number; label?: number; pip?: number; hcl?: number; hclLabel?: number; exact?: number; eq?: number; next?: number};
/** The equation strip, centred at x 900. */
export const EqBox: React.FC<{o?: number}> = ({o = 1}) => {
	const w = richW(EQ13, 48) + 70;
	return o <= 0.005 ? null : (
		<g opacity={o}>
			<rect x={900 - w / 2} y={EQ13_Y - 56} width={w} height={78} rx={16} fill={PAPER} stroke={INK} strokeWidth={4} />
			<Rich x={900} y={EQ13_Y} segs={EQ13} size={48} anchor="middle" />
		</g>
	);
};
export const V13Final: React.FC<{at?: V13Parts}> = ({at = {}}) => {
	const f = useCurrentFrame();
	const nw = richW([{t: V13_NEXT}], 34) + 64;
	return (
		<g>
			<Sx x={96} y={150} text={HEAD13} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<g opacity={v(f, at.std)}><Flask m={STD13} lv={vfLevel(1)} /></g>
			<LabelCard x={LAB13.x} y={LAB13.y} w={LAB13.w} lines={LABEL12} size={LAB13.size} at={at.label ?? -1000} />
			<g opacity={v(f, at.pip)}><Pip tx={PIP13.tx} ty={PIP13.ty} len={PIP13.len} /></g>
			<g opacity={v(f, at.hcl)}><Beaker m={HCL13} lv={HCL_LV} /></g>
			<LabelCard x={HCL_CARD.x} y={HCL_CARD.y} w={HCL_CARD.w} lines={HCL_LABEL} size={HCL_CARD.size} at={at.hclLabel ?? -1000} />
			<Chip x={EXACT13.x} y={EXACT13.y} segs={[{t: 'exact c = ?'}]} at={at.exact ?? -1000} size={40} color={AMB_T} fill="#fbefd9" />
			<EqBox o={v(f, at.eq)} />
			<g opacity={v(f, at.next)}>
				<rect x={440} y={884} width={nw} height={58} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={472} y={925} text={V13_NEXT} size={34} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
