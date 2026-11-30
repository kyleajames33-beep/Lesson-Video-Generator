// Y11 Chem M2 V09 opening: chem-y11-m2-v08's final frame. STAND-IN: chem-y11-m2-v08 is being built in parallel and had
// no exported final frame when this lesson was built (1 Dec 2026), so the frame is drawn here from v08's design
// ("Final frame (m2-v09 opens on it)", repeated in this lesson's Decisions). When v08 is built, re-match this frame to
// its exported final scene, or replace this component with v08's frozen handoff.
// The frame: heading "Limiting and excess reagents"; the small N-to-n bridge at the top right; the navy "Next" chip;
// the balance with the plugged flask of marble chips fizzing in acid on its pan, display "150.62 g", a slate wisp
// "CO2(g)" rising from the plug; the equation strip; teal "2.00 g CaCO3: limiting" and amber "HCl: excess" chips; the
// amber "the gas escapes: how much?" chip.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FL_N, M, g2} from './common';
import {AMB_S, AMB_T, Chip, chipW, GAS, GAS_T, INK, NAVY_T, PAPER, Rich, RigView, SmallBridge, Sx, TEAL_S, TEAL_T, Wisps, prog, richW, rigGeo} from './parts';
import type {Seg} from './parts';

export const V08_NEXT = 'Next: How can we measure mass changes while keeping track of escaping gas?';
export const EQ08: Seg[] = [{t: 'CaCO_3(s) + 2HCl(aq) → CaCl_2(aq) + H_2O(l) + CO_2(g)'}];
/** Geometry of the v08 final frame, reused by scene 1. */
export const R08 = rigGeo(96, 550, 360);
export const EQ08_Y = 420, EQ08_X = 760;
export const EQ08_SIZE = Math.min(46, Math.floor((1824 - EQ08_X) / (richW(EQ08, 46) / 46)));
export const CHIP08 = {y: 470, lim: [{t: '2.00 g CaCO_3: limiting'}] as Seg[], exc: [{t: 'HCl: excess'}] as Seg[], ask: [{t: 'the gas escapes: how much?'}] as Seg[], askY: 640};
export type V08Out = {heading?: number; bridge?: number; next?: number};
const out = (f: number, at?: number) => (at === undefined ? 1 : 1 - prog(f, at, 14));
const NEXT_SIZE = Math.min(40, Math.floor(1700 / (richW([{t: V08_NEXT}], 40) / 40)));

/** Only the parts of the frame that leave as v09 scene 1 starts: heading, bridge and Next chip. */
export const V08Top: React.FC<{outs?: V08Out}> = ({outs = {}}) => {
	const f = useCurrentFrame();
	const cw = richW([{t: V08_NEXT}], NEXT_SIZE) + 64;
	return (
		<g>
			<g opacity={out(f, outs.heading)}><Sx x={96} y={150} text="Limiting and excess reagents" size={60} color={INK} hand weight={700} at={-1000} /></g>
			<SmallBridge o={out(f, outs.bridge)} />
			<g opacity={out(f, outs.next)}>
				<rect x={96} y={190} width={cw} height={84} rx={22} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={128} y={246} text={V08_NEXT} size={NEXT_SIZE} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
export const V08Final: React.FC<{outs?: V08Out}> = ({outs = {}}) => {
	const f = useCurrentFrame();
	const [px, py] = R08.F(FL_N.cx, FL_N.plugTop);
	const limW = chipW(CHIP08.lim, 40, false);
	const cw = richW([{t: V08_NEXT}], NEXT_SIZE) + 64;
	return (
		<g>
			<g opacity={out(f, outs.heading)}><Sx x={96} y={150} text="Limiting and excess reagents" size={60} color={INK} hand weight={700} at={-1000} /></g>
			<SmallBridge o={out(f, outs.bridge)} />
			<g opacity={out(f, outs.next)}>
				<rect x={96} y={190} width={cw} height={84} rx={22} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={128} y={246} text={V08_NEXT} size={NEXT_SIZE} color={NAVY_T} weight={800} at={-1000} />
			</g>
			<RigView r={R08} text={g2(M.start)} s={{fizz: 1}} />
			<Wisps a={[px, py + 10]} b={[px + 40, py - 150]} at={-1000} n={3} spread={30} color={GAS} />
			<Sx x={px + 66} y={py + 30} text="CO_2(g)" size={40} color={GAS_T} weight={800} at={-1000} />
			<Rich x={EQ08_X} y={EQ08_Y} segs={EQ08} size={EQ08_SIZE} />
			<Chip x={EQ08_X} y={CHIP08.y} segs={CHIP08.lim} at={-1000} size={40} color={TEAL_T} fill="#d6eeee" />
			<Chip x={EQ08_X + limW + 30} y={CHIP08.y} segs={CHIP08.exc} at={-1000} size={40} color={AMB_T} fill="#fbefd9" />
			<Chip x={EQ08_X} y={CHIP08.askY} segs={CHIP08.ask} at={-1000} size={44} color={AMB_T} fill="#fbefd9" />
			{void TEAL_S}{void AMB_S}
		</g>
	);
};
