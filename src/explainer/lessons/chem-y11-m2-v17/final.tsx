// Y11 Chem M2 V17 final frame (chem-y11-m2-v18 opens on it; exported read-only), as the design describes: the beaker
// of clear water on a hotplate at the left with the syringe upright in it (painted barrel and plunger rotated by code,
// nozzle down and capped, held by a coded clamp, the barrel's lower part under a coded water tint) and the thermometer
// standing in the water; the tag "plunger free: P steady"; at the right the table "T (°C) | V (mL)": "10 | 50.0",
// "20 | 51.8"; the amber chip "20 °C is double 10 °C. Why isn't V doubled?"; the conditions strip "P steady"; the
// Next chip.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {HOTB, THERMO} from './common';
import {AMB_T, Chip, CondStrip, INK, NAVY_T, P_T, PAPER, PB, Plate, Sx, Syringe, V_T, prog, richW, syrBox, syrGeo, useRun} from './parts';
import type {BoxRun} from './parts';
import {HEAD} from './s1';

export const V17_NEXT = 'Next: Why do gas volume and pressure laws require kelvin?';
export const HB17 = {cx: 430, bottom: 920, h: 600};
const NZ: [number, number] = [430, 700];
const SK = 0.269;
/** Upright syringe: drawn horizontally with its nozzle at NZ, then turned 90 degrees so the nozzle points down. */
export const G17 = syrGeo(NZ[0] - (1833 - 562) * SK, NZ[1] - (505 - 366) * SK, 297 * SK);
const B17 = syrBox(G17);
export const finalCfg17 = (frames: number, warm: number, seed = 171): BoxConfig => ({seed, frames, w: B17.w, h: B17.h, species: [{id: 'g', r: 3, mass: 32}], initial: [{species: 'g', count: 12}], speed: 6, volume: [[0, 1], [warm, 1], [warm + 60, 51.8 / 50.0]]});
const SETTLED17 = finalCfg17(120, 0);
export type V17Parts = {head?: number; rig?: number; cond?: number; tag?: number; row1?: number; warm?: number; row2?: number; ask?: number; next?: number};
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
export const V17Final: React.FC<{at?: V17Parts; run?: BoxRun}> = ({at = {}, run}) => {
	const f = useCurrentFrame();
	const settled = useRun(SETTLED17);
	const r = run ?? settled;
	const nw = richW([{t: V17_NEXT}], 32) + 64;
	const warm = v(f, at.warm);
	const water = 489;
	return (
		<g>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text="P steady" at={at.cond ?? -1000} />
			<g opacity={v(f, at.rig)}>
				<rect x={712} y={230} width={16} height={690} rx={6} fill="#8a8478" stroke={INK} strokeWidth={2} />
				<rect x={440} y={392} width={286} height={18} rx={6} fill="#8a8478" stroke={INK} strokeWidth={2} />
				<PB p={HOTB} cx={HB17.cx} bottom={HB17.bottom} h={HB17.h} />
				{warm > 0.01 ? <ellipse cx={430} cy={742} rx={190} ry={26} fill="none" stroke="#e0662f" strokeWidth={6} opacity={warm} /> : null}
				<g transform={`rotate(90,${NZ[0]},${NZ[1]})`}>
					<Syringe g={G17} run={r} k="O2" u={4} id="s17f" f0={run ? 0 : 1000} />
				</g>
				<rect x={NZ[0] - 26} y={water} width={52} height={NZ[1] - water + 10} rx={6} fill="#9cc6e6" opacity={0.35} />
				<Plate p={THERMO} x={560} y={330} h={400} />
				<Sx x={600} y={316} text={warm > 0.5 ? '20 °C' : '10 °C'} size={40} color={P_T} weight={800} at={at.row1 ?? -1000} />
			</g>
			<Sx x={760} y={300} text="plunger free: P steady" size={36} color={NAVY_T} weight={800} at={at.tag ?? -1000} />
			<g>
				<Sx x={960} y={420} text="T (°C)" size={44} color={P_T} weight={800} at={at.head ?? at.row1 ?? -1000} />
				<Sx x={1220} y={420} text="V (mL)" size={44} color={V_T} weight={800} at={at.head ?? at.row1 ?? -1000} />
				<line x1={940} x2={1480} y1={440} y2={440} stroke={INK} strokeWidth={3} opacity={v(f, at.head ?? at.row1)} />
				<Sx x={960} y={500} text="10" size={48} color={P_T} weight={800} at={at.row1 ?? -1000} />
				<Sx x={1220} y={500} text="50.0" size={48} color={V_T} weight={800} at={at.row1 ?? -1000} />
				<Sx x={960} y={570} text="20" size={48} color={P_T} weight={800} at={at.row2 ?? -1000} />
				<Sx x={1220} y={570} text="51.8" size={48} color={V_T} weight={800} at={at.row2 ?? -1000} />
			</g>
			<Chip x={900} y={660} segs={[{t: "20 °C is double 10 °C. Why isn't V doubled?"}]} at={at.ask ?? -1000} size={40} color={AMB_T} fill="#fbefd9" />
			<g opacity={v(f, at.next)}>
				<rect x={1824 - nw} y={866} width={nw} height={58} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={1824 - nw + 32} y={906} text={V17_NEXT} size={32} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
