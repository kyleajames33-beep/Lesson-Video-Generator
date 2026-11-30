// Y11 Chem M2 V19 final frame (chem-y11-m2-v20 opens on it; exported read-only), as the design describes: at the left
// the conical flask with marble chips fizzing in acid, closed by a bung with a bent delivery tube; a coded clear tube
// from the delivery tube's open end to the nozzle of the horizontal gas syringe at the right (nozzle facing left,
// coded ticks every 10 mL to 100 mL), its plunger just starting to move out from 0 mL; grey CO2 wisps travelling along
// the tube; the conditions strip "room: 21.0 °C, 101.3 kPa"; a navy card "PV = nRT" at the top left; the amber chip
// "gas volume → moles → how far? how much?" under the syringe; the Next chip.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FIZZ, FIZZ_END, ROOM} from './common';
import {AMB_T, Chip, CondStrip, GasSyr, INK, NAVY_T, PAPER, Plate, Rich, Sx, V_T, Wisps, eq, gsGeo, gsSeal, prog, richW} from './parts';
import type {GS} from './parts';
import {HEAD} from './s1';

export const V19_NEXT = 'Next: How can a gas volume measure the progress or quantity of a reaction?';
/** Flask plate placed by its alpha box: top-left (x, y), height h. */
export const FZ = {x: 150, y: 330, h: 560};
const fk = FZ.h / FIZZ.box[3];
/** Screen point of the delivery tube's open end. */
export const FZ_END: [number, number] = [FZ.x + (FIZZ_END[0] - FIZZ.box[0]) * fk, FZ.y + (FIZZ_END[1] - FIZZ.box[1]) * fk];
/** The gas syringe: nozzle tip at (980, FZ_END y + 120), barrel height 120. */
export const GS19: GS = gsGeo(900, 560, 130);
export const TUBE19: [number, number][] = [FZ_END, [FZ_END[0] + 40, FZ_END[1]], [FZ_END[0] + 90, GS19.y], [GS19.x, GS19.y]];
export type V19Parts = {flask?: number; syr?: number; cond?: number; eq?: number; wisps?: number; ask?: number; next?: number};
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
/** mL on the syringe: 0 until the wisps start, then creeping out (about 3 mL at the final frame). */
export const V19Final: React.FC<{at?: V19Parts; mL?: number}> = ({at = {}, mL = 3}) => {
	const f = useCurrentFrame();
	const nw = richW([{t: V19_NEXT}], 30) + 60;
	const tube = TUBE19.map(p => p.join(',')).join(' L');
	return (
		<g>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={`room: ${ROOM.T} °C, ${ROOM.P} kPa`} at={at.cond ?? -1000} />
			<g opacity={v(f, at.eq)}>
				<rect x={96} y={186} width={324} height={74} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={4} />
				<Rich x={258} y={240} segs={eq('PV = nRT')} size={44} anchor="middle" />
			</g>
			<g opacity={v(f, at.flask)}>
				<path d={`M${tube}`} fill="none" stroke="#7d8a96" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
				<path d={`M${tube}`} fill="none" stroke="#e6eef5" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
				<Plate p={FIZZ} x={FZ.x} y={FZ.y} h={FZ.h} />
			</g>
			<g opacity={v(f, at.syr)}>
				<GasSyr g={GS19} mL={mL} />
				<Sx x={gsSeal(GS19, mL)} y={GS19.y + 120} text={mL.toFixed(0) + ' mL'} size={36} color={V_T} anchor="middle" weight={800} at={-1000} />
			</g>
			<Wisps pts={TUBE19} at={at.wisps ?? -1000} n={6} />
			<Sx x={FZ_END[0] + 30} y={FZ_END[1] - 30} text="CO₂(g)" size={34} color={INK} weight={800} at={at.wisps ?? -1000} />
			<Chip x={1400} y={720} segs={[{t: 'gas volume → moles → how far? how much?'}]} at={at.ask ?? -1000} size={36} color={AMB_T} fill="#fbefd9" anchor="middle" />
			<g opacity={v(f, at.next)}>
				<rect x={1824 - nw} y={866} width={nw} height={56} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={1824 - nw + 30} y={904} text={V19_NEXT} size={30} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
export {gsSeal};
