// Y11 Chem M1 V25 opening: chem-y11-m1-v24's final frame itself (its exported handoff scene frozen on its last frame,
// imported read-only), over V25's own redraw of the three plates at v24's exact places (HF24: same plates, same alpha
// boxes, same scale). The frozen frame fades on cue (taking v24's heading, "Next" chip, tags, electron drift and the
// "no current" chip with it) and the plates stay, so the hook builds on the frame without a jump.
// Note (30 Nov 2026): v24 was built by another agent while this lesson was being built; if v24's final frame changes,
// this file follows it automatically through the import.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {HF24, SceneHandoff as V24Handoff} from '../chem-y11-m1-v24/s3';
import {dur as v24dur} from '../chem-y11-m1-v24/common';
import {DIAMOND, PENCIL, QUARTZ, pw} from './common';
import {Plate, prog} from './parts';

/** Plate places shared by the opening frame and scene 1 (v24's final-frame geometry). */
export const OPEN = {
	pencil: {x: HF24.pencil.x, y: HF24.pencil.y, w: HF24.pencil.w},
	diamond: {cx: HF24.diamond.cx, bottom: HF24.diamond.top + HF24.diamond.h, h: HF24.diamond.h},
	quartz: {cx: HF24.quartz.cx, bottom: HF24.quartz.top + HF24.quartz.h, h: HF24.quartz.h},
};
export const pencilH = () => (OPEN.pencil.w / PENCIL.box[2]) * PENCIL.box[3];
/** The pencil's graphite tip (right end of the plate's alpha box). */
export const pencilTip = (): [number, number] => [OPEN.pencil.x + OPEN.pencil.w - 6, OPEN.pencil.y + pencilH() * 0.5];
/** v24's frozen final frame fading from `out`, over the three plates (which stay). */
export const V24Final: React.FC<{out: number}> = ({out}) => {
	const f = useCurrentFrame();
	const P = OPEN.pencil, D = OPEN.diamond, Q = OPEN.quartz;
	return (
		<g>
			<Plate p={PENCIL} x={P.x} y={P.y} h={pencilH()} />
			<Plate p={DIAMOND} x={D.cx - pw(DIAMOND, D.h) / 2} y={D.bottom - D.h} h={D.h} />
			<Plate p={QUARTZ} x={Q.cx - pw(QUARTZ, Q.h) / 2} y={Q.bottom - Q.h} h={Q.h} />
			{f < out + 18 ? <g opacity={1 - prog(f, out, 16)}><Freeze frame={v24dur('handoff') - 1}><V24Handoff /></Freeze></g> : null}
		</g>
	);
};
