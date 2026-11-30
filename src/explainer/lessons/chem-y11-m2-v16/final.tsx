// Y11 Chem M2 V16 final frame (chem-y11-m2-v17 opens on it; exported read-only), as the design describes: the sealed
// gas syringe at the centre (painted barrel and plunger, nozzle capped) pushed in from "100 mL" to "50 mL", the old
// plunger position as a dashed outline; inside, the same twelve particles now closer together (a particle-box run
// whose piston moves from volume 2 to volume 1); the strip "same gas, same n, same T"; the amber chip
// "V halves → P = ?"; the conditions strip "T = 25 °C (steady)"; the Next chip.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {AMB_T, Chip, CondStrip, INK, NAVY_T, PAPER, Rich, SLATE_T2, Sx, Syringe, TEAL_T, prog, richW, sealAt, syrBox, syrGeo, useRun} from './parts';
import type {BoxRun, SyrG} from './parts';
import {HEAD} from './s1';

export const V16_NEXT = 'Next: How does changing gas volume change pressure at constant temperature?';
export const G16: SyrG = syrGeo(300, 400, 300);
const B16 = syrBox(G16);
/** The final-frame run: twelve O2 particles; the piston moves from volume 2 (100 mL) to volume 1 (50 mL) at `push`. */
export const finalCfg = (frames: number, push: number, seed = 101): BoxConfig => ({seed, frames, w: B16.w, h: B16.h, species: [{id: 'g', r: 5, mass: 32}], initial: [{species: 'g', count: 12}], speed: 8, volume: [[0, 2], [push, 2], [push + 50, 1]]});
const SETTLED_CFG = finalCfg(120, 0, 101);
export type V16Parts = {syr?: number; cond?: number; push?: number; strip?: number; ask?: number; next?: number};
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
/** run: the scene's run (defaults to a settled run at volume 1). f0 shifts the run clock (a large value holds the end). */
export const V16Final: React.FC<{at?: V16Parts; run?: BoxRun; f0?: number}> = ({at = {}, run, f0}) => {
	const f = useCurrentFrame();
	const settled = useRun(SETTLED_CFG);
	const r = run ?? settled;
	const nw = richW([{t: V16_NEXT}], 36) + 64;
	const push = v(f, at.push);
	const s100 = sealAt(G16, 2 * B16.w), s50 = sealAt(G16, B16.w);
	return (
		<g>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text="T = 25 °C (steady)" at={at.cond ?? -1000} />
			<g opacity={v(f, at.syr)}>
				<Syringe g={G16} run={r} k="O2" u={7} id="s16f" f0={run ? f0 ?? 0 : 1000} ghostWall={push > 0.02 ? 2 * B16.w : undefined} />
				<Sx x={s100} y={G16.Y(366) - 22} text="100 mL" size={36} color={SLATE_T2} anchor="middle" weight={800} at={-1000} />
				<g opacity={push}><Sx x={s50} y={G16.Y(663) + 52} text="50 mL" size={44} color={SLATE_T2} anchor="middle" weight={800} at={-1000} /></g>
			</g>
			<g opacity={v(f, at.strip)}>
				<Rich x={300} y={830} segs={[{t: 'same gas, same n', c: TEAL_T}, {t: ', ', c: INK}, {t: 'same T', c: NAVY_T}]} size={46} />
			</g>
			<Chip x={1200} y={784} segs={[{t: 'V halves → P = ?'}]} at={at.ask ?? -1000} size={46} color={AMB_T} fill="#fbefd9" />
			<g opacity={v(f, at.next)}>
				<rect x={960 - nw / 2} y={878} width={nw} height={62} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={960 - nw / 2 + 32} y={921} text={V16_NEXT} size={36} color={NAVY_T} weight={800} at={-1000} />
			</g>
		</g>
	);
};
