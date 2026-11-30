// Y11 Chem M2 V10 opening: chem-y11-ws-v07's final frame. STAND-IN: chem-y11-ws-v07 (between chem-y11-m2-v09 and
// this lesson in the playlist) is not built yet, so the frame is drawn here from its design ("Final frame (m2-v10 opens
// on it)"). It reuses chem-y11-m2-v09's final-frame rig (the balance with the spent plugged flask, 149.80 g) read-only.
// When ws-v07 is built, re-match this frame to its exported final scene, or replace this component with its frozen
// handoff. The frame: heading "Communicating a conclusion"; the navy Next chip; the balance and spent flask; a teal chip
// "CaCl2(aq): about 0.0200 mol" and a navy chip "volume: about 50 mL"; the finished conclusion card small at the top
// right (claim, evidence, reasoning, limits, all filled); an amber chip "how concentrated?".
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {R09} from '../chem-y11-m2-v09/final';
import {AMB_T, Chip, INK, NAVY_T, PAPER, Rich, RigView, Sx, TEAL_T, VIO_T, prog, richW} from './parts';
import type {Seg} from './parts';

export const WS7_NEXT = 'Next: How does concentration link solution volume with moles?';
export const CHIPS10 = {x: 480, mol: [{t: 'CaCl_2(aq): about 0.0200 mol'}] as Seg[], vol: [{t: 'volume: about 50 mL'}] as Seg[], molY: 330, volY: 400, ask: [{t: 'how concentrated?'}] as Seg[], askY: 480};
export const CARD10 = {x: 1240, y: 300, w: 584};
const ROWS: [string, string, string][] = [['claim: ', 'mass lost matched the CO_2 predicted', TEAL_T], ['evidence: ', 'mean 0.82 g; 0.88 g predicted', NAVY_T], ['reasoning: ', 'gas crossed the boundary', VIO_T], ['limits: ', 'some CO_2 likely stayed inside', AMB_T]];
export const ConclusionDone: React.FC<{o?: number}> = ({o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<rect x={CARD10.x} y={CARD10.y} width={CARD10.w} height={280} rx={18} fill={PAPER} stroke={INK} strokeWidth={4} />
		<Sx x={CARD10.x + 24} y={CARD10.y + 48} text="Conclusion:" size={34} color={INK} weight={800} at={-1000} />
		{ROWS.map(([h, t, c], i) => <Rich key={h} x={CARD10.x + 24} y={CARD10.y + 104 + i * 50} segs={[{t: h, c}, {t}]} size={Math.min(28, Math.floor((CARD10.w - 40) / (richW([{t: h}, {t}], 28) / 28)))} weight={700} />)}
	</g>
));
const NEXT_SIZE = Math.min(40, Math.floor(1700 / (richW([{t: WS7_NEXT}], 40) / 40)));
export type WS7Out = {heading?: number; next?: number; card?: number; balance?: number};
const out = (f: number, at?: number) => (at === undefined ? 1 : 1 - prog(f, at, 16));
/** ws-v07's frame without the flask and its two chips (scene 1 moves those itself). */
export const WS7Rest: React.FC<{outs?: WS7Out}> = ({outs = {}}) => {
	const f = useCurrentFrame();
	const cw = richW([{t: WS7_NEXT}], NEXT_SIZE) + 64;
	return (
		<g>
			<g opacity={out(f, outs.heading)}><Sx x={96} y={150} text="Communicating a conclusion" size={60} color={INK} hand weight={700} at={-1000} /></g>
			<g opacity={out(f, outs.next)}>
				<rect x={96} y={190} width={cw} height={84} rx={22} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={128} y={246} text={WS7_NEXT} size={NEXT_SIZE} color={NAVY_T} weight={800} at={-1000} />
			</g>
			<ConclusionDone o={out(f, outs.card)} />
		</g>
	);
};
export const WS7Final: React.FC = () => (
	<g>
		<WS7Rest />
		<RigView r={R09} text="149.80 g" s={{spent: 1}} />
		<Chip x={CHIPS10.x} y={CHIPS10.molY} segs={CHIPS10.mol} at={-1000} size={36} color={TEAL_T} fill="#d6eeee" />
		<Chip x={CHIPS10.x} y={CHIPS10.volY} segs={CHIPS10.vol} at={-1000} size={36} color={NAVY_T} fill="#e7ecf6" />
		<Chip x={CHIPS10.x} y={CHIPS10.askY} segs={CHIPS10.ask} at={-1000} size={44} color={AMB_T} fill="#fbefd9" />
	</g>
);
