// Drawing parts for Y11 Chem M2 V08 (limiting and excess reagents). Reuses the M2 V07 parts (and through them the V05
// to V02 chains: text, chips, framed answers, pen marks, plates, element tiles, the bridge and its icon, value boxes,
// the task strip, givens, the question tag, the pause ring) and M2 V06's ball molecules, all read-only.
// New here, all coded: the runs meter (one violet bar per reactant, length = amount ÷ coefficient, the shorter tagged
// teal "limiting", the longer amber "excess") and the violet run box.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {AMB_T, INK, PAPER, Rich, Sx, TEAL_T, prog} from '../chem-y11-m2-v07/parts';
import type {Seg} from '../chem-y11-m2-v07/parts';
import {Di as Di6, Water as Water6, H_FILL, O_FILL} from '../chem-y11-m2-v06/parts';

export * from '../chem-y11-m2-v07/parts';
export {Di6, Water6, H_FILL, O_FILL};

/** runs (n ÷ coefficient) */
export const VIO = '#6a3fb0', VIO_F = '#e4d9f5';

export type RunRow = {label: Seg[]; runs: number; value: string; tag?: 'limiting' | 'excess'};
/** The runs meter: rows of violet bars, length runs × k. Tags arrive at `tagAt`. */
export const RunsMeter: React.FC<{x: number; y: number; k: number; rows: RunRow[]; lw?: number; size?: number; gap?: number; at?: number; tagAt?: number; grow?: number}> = ({x, y, k, rows, lw = 260, size = 40, gap = 70, at = -1000, tagAt = -1000, grow = 1}) => {
	const f = useCurrentFrame();
	const o = prog(f, at, 12);
	if (o <= 0.005) return null;
	const t = prog(f, tagAt, 12);
	return (
		<g opacity={o}>
			{rows.map((r, i) => {
				const yy = y + i * gap;
				const w = Math.max(4, r.runs * k * grow);
				const tc = r.tag === 'limiting' ? TEAL_T : AMB_T;
				return (
					<g key={i}>
						<Rich x={x} y={yy + size * 0.35} segs={r.label} size={size} weight={800} />
						<rect x={x + lw} y={yy - size * 0.5} width={w} height={size} rx={8} fill={VIO_F} stroke={VIO} strokeWidth={4} />
						<Sx x={x + lw + w + 14} y={yy + size * 0.35} text={r.value} size={size} color={VIO} weight={800} at={-1000} />
						{r.tag ? (
							<g opacity={t}>
								<rect x={x + lw + w + 14 + r.value.length * size * 0.56 + 10} y={yy - size * 0.55} width={size * 4.4} height={size * 1.1} rx={size * 0.55} fill={PAPER} stroke={tc} strokeWidth={4} />
								<Sx x={x + lw + w + 24 + r.value.length * size * 0.56 + size * 2.2} y={yy + size * 0.33} text={r.tag} size={size * 0.8} color={tc} anchor="middle" weight={800} at={-1000} />
							</g>
						) : null}
					</g>
				);
			})}
		</g>
	);
};
/** A dashed violet run box with a label. */
export const RunBox: React.FC<{x: number; y: number; w: number; h: number; label?: string; o?: number}> = ({x, y, w, h, label, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<rect x={x} y={y} width={w} height={h} rx={16} fill="none" stroke={VIO} strokeWidth={4} strokeDasharray="12 8" />
		{label ? <Sx x={x + 10} y={y - 10} text={label} size={30} color={VIO} weight={800} at={-1000} /> : null}
	</g>
));
void INK;
