// Y11 Chem M1 V23 opening: V22's final frame itself (its exported handoff scene frozen on its last frame, imported
// read-only), over V23's redraw of the same flat water and carbon dioxide drawings (identical geometry: V22's HF), so
// the two molecules carry on when the frozen frame fades and can then move to the centre.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {HF, SceneHandoff as V22Handoff} from '../chem-y11-m1-v22/s3';
import {dur as v22dur} from '../chem-y11-m1-v22/common';
import {AN_S, BallAtom, CAT_S, DIP, DipoleArrow, INK, Sx, prog} from './parts';

type P = [number, number];
const shorten = (a: P, b: P, k: number): [P, P] => {
	const dx = b[0] - a[0], dy = b[1] - a[1];
	return [[a[0] + dx * k, a[1] + dy * k], [b[0] - dx * k, b[1] - dy * k]];
};
const offset = (a: P, b: P, d: number): [P, P] => {
	const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
	return [[a[0] + nx * d, a[1] + ny * d], [b[0] + nx * d, b[1] + ny * d]];
};
const add = (p: P, d: P): P => [p[0] + d[0], p[1] + d[1]];
/** Flat water (left) and CO2 (right) as V22 drew them, shifted by dW and dC. */
export const Pair2D: React.FC<{dW?: P; dC?: P; glow?: number; delta?: number; arrows?: number; names?: number; q?: number; bondGlow?: number; o?: number}> = ({dW = [0, 0], dC = [0, 0], glow = 1, delta = 1, arrows = 1, names = 1, q = 1, bondGlow = 0, o = 1}) => {
	if (o <= 0.005) return null;
	const W = {O: add(HF.water.O, dW), H1: add(HF.water.H1, dW), H2: add(HF.water.H2, dW)};
	const C2 = {C: add(HF.co2.C, dC), O1: add(HF.co2.O1, dC), O2: add(HF.co2.O2, dC)};
	const wA = [offset(...shorten(W.H1, W.O, 0.2), -44), offset(...shorten(W.H2, W.O, 0.2), 44)];
	const cy = C2.C[1] + 84;
	const cA = [shorten([C2.C[0], cy], [C2.O1[0], cy], 0.12), shorten([C2.C[0], cy], [C2.O2[0], cy], 0.12)];
	const qs: P[] = [add(HF.q.water, dW), add(HF.q.co2, dC)];
	return (
		<g opacity={o}>
			{bondGlow > 0.005 ? (
				<g opacity={bondGlow} stroke={DIP} strokeLinecap="round">
					<line x1={W.O[0]} y1={W.O[1]} x2={W.H1[0]} y2={W.H1[1]} strokeWidth={22} />
					<line x1={W.O[0]} y1={W.O[1]} x2={W.H2[0]} y2={W.H2[1]} strokeWidth={22} />
					<line x1={C2.O1[0]} y1={C2.O1[1]} x2={C2.O2[0]} y2={C2.O2[1]} strokeWidth={36} />
				</g>
			) : null}
			<line x1={W.O[0]} y1={W.O[1]} x2={W.H1[0]} y2={W.H1[1]} stroke={INK} strokeWidth={7} />
			<line x1={W.O[0]} y1={W.O[1]} x2={W.H2[0]} y2={W.H2[1]} stroke={INK} strokeWidth={7} />
			<BallAtom x={W.H1[0]} y={W.H1[1]} r={HF.water.rH} sym="H" glow={glow} />
			<BallAtom x={W.H2[0]} y={W.H2[1]} r={HF.water.rH} sym="H" glow={glow} />
			<BallAtom x={W.O[0]} y={W.O[1]} r={HF.water.rO} sym="O" glow={glow} />
			{[-9, 9].map(d => <line key={d} x1={C2.O1[0]} y1={C2.O1[1] + d} x2={C2.O2[0]} y2={C2.O2[1] + d} stroke={INK} strokeWidth={6} />)}
			<BallAtom x={C2.O1[0]} y={C2.O1[1]} r={HF.co2.rO} sym="O" glow={glow} />
			<BallAtom x={C2.C[0]} y={C2.C[1]} r={HF.co2.rC} sym="C" glow={glow} />
			<BallAtom x={C2.O2[0]} y={C2.O2[1]} r={HF.co2.rO} sym="O" glow={glow} />
			<g opacity={names}>
				<Sx x={W.O[0]} y={W.O[1] + 150} text="water" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={C2.C[0]} y={C2.C[1] + 150} text="carbon dioxide" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			</g>
			<g opacity={delta}>
				<Sx x={W.O[0]} y={W.O[1] - 72} text="δ−" size={44} color={AN_S} anchor="middle" weight={800} at={-1000} />
				<Sx x={W.H1[0] - 10} y={W.H1[1] + 82} text="δ+" size={44} color={CAT_S} anchor="middle" weight={800} at={-1000} />
				<Sx x={W.H2[0] + 10} y={W.H2[1] + 82} text="δ+" size={44} color={CAT_S} anchor="middle" weight={800} at={-1000} />
				<Sx x={C2.O1[0]} y={C2.O1[1] - 72} text="δ−" size={44} color={AN_S} anchor="middle" weight={800} at={-1000} />
				<Sx x={C2.C[0]} y={C2.C[1] - 66} text="δ+" size={44} color={CAT_S} anchor="middle" weight={800} at={-1000} />
				<Sx x={C2.O2[0]} y={C2.O2[1] - 72} text="δ−" size={44} color={AN_S} anchor="middle" weight={800} at={-1000} />
			</g>
			{wA.map(([a, b], i) => <DipoleArrow key={'w' + i} a={a} b={b} o={arrows} />)}
			{cA.map(([a, b], i) => <DipoleArrow key={'c' + i} a={a} b={b} o={arrows} />)}
			<g opacity={q}>
				{qs.map(([x, y], i) => (
					<g key={i}>
						<Sx x={x - 20} y={y} text="?" size={72} color={INK} anchor="middle" weight={800} at={-1000} />
						<Sx x={x + 20} y={y - 6} text="net?" size={36} color={INK} weight={800} at={-1000} />
					</g>
				))}
			</g>
		</g>
	);
};
/** V22's frozen final frame, fading from `out` over 16 frames. */
export const V22Frame: React.FC<{out: number}> = ({out}) => {
	const f = useCurrentFrame();
	const o = 1 - prog(f, out, 16);
	if (o <= 0.005) return null;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<Freeze frame={v22dur('handoff') - 1}><V22Handoff /></Freeze>
		</div>
	);
};
export {HF};
