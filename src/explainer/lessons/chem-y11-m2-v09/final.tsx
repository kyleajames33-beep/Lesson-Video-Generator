// Y11 Chem M2 V09 final frame (chem-y11-ws-v07 opens on it; exported read-only for that lesson): the heading; the Next
// chip; at the left the balance with the spent plugged flask (no chips, no bubbles) and the display "149.80 g"; at the
// right the results summary table (run | mass lost (g): 1 | 0.82, 2 | 0.83, 3 | 0.81, mean | 0.82), the gold dashed
// "predicted CO2: 0.88 g" chip and the small mass-time graph levelling at 149.80 g; below them an empty "Conclusion:"
// card with a blinking amber cursor.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {M, g2} from './common';
import {AMB_T, Chip, Cursor, GOLD_T, INK, MiniGraph, NAVY_T, PAPER, RigView, Sx, TEAL_T, graphG, prog, richW, rigGeo} from './parts';

export const V09_NEXT = 'Next: How do we communicate a chemistry conclusion that evidence supports?';
export const V09_HEAD = 'Keeping track of escaping gas';
export const R09 = rigGeo(60, 560, 350);
export const G09 = graphG(1250, 420, 520, 160);
export const TAB09 = {x: 700, y: 320, c: [150, 270] as [number, number], rh: 58};
export const ROWS09: [string, string][] = [['1', M.runs[0].toFixed(2)], ['2', M.runs[1].toFixed(2)], ['3', M.runs[2].toFixed(2)], ['mean', M.mean.toFixed(2)]];
export const CONC09 = {x: 700, y: 700, w: 1124, h: 200};
export const NEXT09_SIZE = Math.min(40, Math.floor(1700 / (richW([{t: V09_NEXT}], 40) / 40)));

export type V09Parts = {head?: number; next?: number; rig?: number; table?: number; pred?: number; graph?: number; conc?: number};
const v = (f: number, at?: number) => (at === undefined ? 1 : prog(f, at, 14));
/** The summary table: run | mass lost (g), the mean row in teal. Rows appear from `at` (one every 8 frames). */
export const SummaryTable: React.FC<{at?: number}> = ({at}) => {
	const f = useCurrentFrame();
	const {x, y, c, rh} = TAB09;
	const W = c[0] + c[1];
	return (
		<g opacity={v(f, at)}>
			<rect x={x} y={y} width={W} height={rh * 5 + 10} rx={14} fill={PAPER} stroke={INK} strokeWidth={3.5} />
			<rect x={x} y={y} width={W} height={rh} rx={14} fill="#eef2fa" />
			<line x1={x} x2={x + W} y1={y + rh} y2={y + rh} stroke={INK} strokeWidth={3} />
			<line x1={x + c[0]} x2={x + c[0]} y1={y + 6} y2={y + rh * 5} stroke={INK} strokeWidth={2} />
			<Sx x={x + c[0] / 2} y={y + rh * 0.7} text="run" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={x + c[0] + c[1] / 2} y={y + rh * 0.7} text="mass lost (g)" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			{ROWS09.map(([r, m], i) => (
				<g key={r} opacity={at === undefined ? 1 : prog(f, at + 8 * (i + 1), 10)}>
					{i === 3 ? <line x1={x + 8} x2={x + W - 8} y1={y + rh * (i + 1) + 2} y2={y + rh * (i + 1) + 2} stroke={INK} strokeWidth={2} /> : null}
					<Sx x={x + c[0] / 2} y={y + rh * (i + 1.7)} text={r} size={36} color={i === 3 ? TEAL_T : INK} anchor="middle" weight={800} at={-1000} />
					<Sx x={x + c[0] + c[1] / 2} y={y + rh * (i + 1.7)} text={m} size={36} color={TEAL_T} anchor="middle" weight={800} at={-1000} />
				</g>
			))}
		</g>
	);
};
export const ConclusionCard: React.FC<{at?: number}> = ({at}) => {
	const f = useCurrentFrame();
	const {x, y, w, h} = CONC09;
	const lw = richW([{t: 'Conclusion:'}], 44);
	return (
		<g opacity={v(f, at)} transform={`translate(0,${(1 - v(f, at)) * 40})`}>
			<rect x={x} y={y} width={w} height={h} rx={18} fill={PAPER} stroke={INK} strokeWidth={4} />
			<Sx x={x + 30} y={y + 66} text="Conclusion:" size={44} color={INK} weight={800} at={-1000} />
			<Cursor x={x + 44 + lw} y={y + 70} h={52} at={at} />
			<line x1={x + 30} x2={x + w - 30} y1={y + 126} y2={y + 126} stroke="#cfc6b5" strokeWidth={3} />
			<line x1={x + 30} x2={x + w - 30} y1={y + 176} y2={y + 176} stroke="#cfc6b5" strokeWidth={3} />
		</g>
	);
};
export const NextChip09: React.FC<{at?: number}> = ({at}) => {
	const f = useCurrentFrame();
	const cw = richW([{t: V09_NEXT}], NEXT09_SIZE) + 64;
	return (
		<g opacity={v(f, at)}>
			<rect x={96} y={190} width={cw} height={84} rx={22} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
			<Sx x={128} y={246} text={V09_NEXT} size={NEXT09_SIZE} color={NAVY_T} weight={800} at={-1000} />
		</g>
	);
};
/** The whole final frame; `at` gives each part's start (default: on from the first frame). */
export const V09Final: React.FC<{at?: V09Parts}> = ({at = {}}) => {
	const f = useCurrentFrame();
	return (
		<g>
			<g opacity={v(f, at.head)}><Sx x={96} y={150} text={V09_HEAD} size={60} color={INK} hand weight={700} at={-1000} /></g>
			<NextChip09 at={at.next} />
			<RigView r={R09} text={g2(M.end)} s={{spent: 1}} o={v(f, at.rig)} />
			<SummaryTable at={at.table} />
			<Chip x={1250} y={318} segs={[{t: 'predicted CO_2: 0.88 g'}]} at={at.pred ?? -1000} size={38} color={GOLD_T} fill="#fbf3d9" dashed />
			<MiniGraph g={G09} at={at.graph ?? -1000} size={26} />
			<ConclusionCard at={at.conc} />
			{void AMB_T}
		</g>
	);
};
