// Y11 Chem M2 V09 opening: chem-y11-m2-v08's real final frame, imported read-only (FinalBoard8 and its geometry HF8
// from chem-y11-m2-v08/s3; v08's key notes cross-fade back to this board at the end, so it is v08's last frame).
// Scene 1 draws the board whole on its first frame, then fades the bridge icon, the Next chip and the two info lines,
// and swaps v08's balance and flask for this lesson's rig at exactly the same geometry before the rig moves.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FinalBoard8, HF8, flaskBox} from '../chem-y11-m2-v08/s3';
import {BridgeIcon} from '../chem-y11-m2-v08/parts';
import {prog} from './parts';

/** v08's final-frame rig geometry as [balance x, balance top, balance height, flask height / balance height]. */
export const V08R: [number, number, number, number] = [HF8.bal.x, HF8.bal.y, HF8.bal.h, HF8.flaskH / HF8.bal.h];
/** v08's equation, chips and gas chip positions (kept on screen through scene 1). */
export const EQ8 = {x: HF8.eq.x, y: HF8.eq.y, chipsY: 400, excX: 1330, gasY: 680};
export {flaskBox};
export type V08Fade = {bal?: number; info?: number; next?: number; bridge?: number};
/** The v08 board: everything except the bridge icon is drawn by FinalBoard8 (clipped round the bridge icon's box only); the
 *  bridge icon is drawn separately so it can fade. Each value is a start frame for a 12-frame fade out. */
export const V08Board: React.FC<{fade?: V08Fade}> = ({fade = {}}) => {
	const f = useCurrentFrame();
	const o = (at?: number) => (at === undefined ? 1 : 1 - prog(f, at, 12));
	return (
		<g>
			<defs><clipPath id="v09open8"><path d="M0,0 H1920 V1080 H0 Z M1300,20 H1840 V128 H1300 Z" clipRule="evenodd" /></clipPath></defs>
			<g clipPath="url(#v09open8)"><FinalBoard8 bal={o(fade.bal)} info={o(fade.info)} next={o(fade.next)} /></g>
			<BridgeIcon lit={[0, 1, 2]} o={o(fade.bridge)} />
		</g>
	);
};
