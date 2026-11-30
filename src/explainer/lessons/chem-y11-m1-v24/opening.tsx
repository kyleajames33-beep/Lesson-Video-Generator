// Y11 Chem M1 V24 opening: V23's final frame itself (its exported handoff scene frozen on its last frame, imported
// read-only), over V24's redraw of the same bent-wire plate at V23's place (HF23), so the wire stays when the frozen
// frame fades and can move to the left into the lamp circuit.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {HF23, SceneHandoff as V23Handoff} from '../chem-y11-m1-v23/s3';
import {dur as v23dur} from '../chem-y11-m1-v23/common';
import {prog} from './parts';

/** V23's frozen final frame, fading from `out` over 16 frames. */
export const V23Frame: React.FC<{out: number}> = ({out}) => {
	const f = useCurrentFrame();
	const o = 1 - prog(f, out, 16);
	if (o <= 0.005) return null;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<Freeze frame={v23dur('handoff') - 1}><V23Handoff /></Freeze>
		</div>
	);
};
export {HF23};
