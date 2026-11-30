// Y11 Chem M1 V22 opening: V21's final frame itself (its exported handoff scene frozen on its last frame, imported
// read-only), over V22's own redraw of the same 6 x 4 ion layer (identical geometry: v21's GRID, Na+ r 30 with a red
// edge, Cl- r 46 with a blue edge). The frozen frame fades on cue and the redrawn layer stays, so the layer slides
// on without a jump.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {GRID, SceneHandoff as V21Handoff} from '../chem-y11-m1-v21/s3';
import {dur as v21dur} from '../chem-y11-m1-v21/common';
import {AMB_DOT, BOND, Ion, prog} from './parts';

/** The layer, placed by a transform: (dx, dy) shift and scale s about GRID's first ion. */
export const Layer: React.FC<{dx?: number; dy?: number; s?: number; pulse?: number; o?: number}> = ({dx = 0, dy = 0, s = 1, pulse = 0, o = 1}) => {
	if (o <= 0.005) return null;
	const xy = (i: number, j: number): [number, number] => [GRID.x0 + dx + i * GRID.sp * s, GRID.y0 + dy + j * GRID.sp * s];
	const lines: React.ReactNode[] = [];
	const C: [number, number] = [2, 1];
	[[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([di, dj], k) => {
		const [x1, y1] = xy(C[0], C[1]), [x2, y2] = xy(C[0] + di, C[1] + dj);
		lines.push(<line key={k} x1={x1 + di * 32 * s} y1={y1 + dj * 32 * s} x2={x2 - di * 48 * s} y2={y2 - dj * 48 * s} stroke={BOND} strokeWidth={4} />);
		if (pulse > 0.005) lines.push(<line key={'p' + k} x1={x1 + di * 32 * s} y1={y1 + dj * 32 * s} x2={x2 - di * 48 * s} y2={y2 - dj * 48 * s} stroke={AMB_DOT} strokeWidth={10} strokeLinecap="round" opacity={pulse} />);
	});
	const ions: React.ReactNode[] = [];
	for (let j = 0; j < GRID.rows; j++) for (let i = 0; i < GRID.cols; i++) {
		const [x, y] = xy(i, j);
		ions.push(<Ion key={`${i}-${j}`} x={x} y={y} cat={(i + j) % 2 === 0} s={s} />);
	}
	return <g opacity={o}>{lines}{ions}</g>;
};
/** V21's frozen final frame, fading from `out` over 16 frames. */
export const V21Frame: React.FC<{out: number}> = ({out}) => {
	const f = useCurrentFrame();
	const o = 1 - prog(f, out, 16);
	if (o <= 0.005) return null;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<Freeze frame={v21dur('handoff') - 1}><V21Handoff /></Freeze>
		</div>
	);
};
export {GRID};
