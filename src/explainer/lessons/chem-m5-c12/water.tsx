import React from 'react';
import { useCurrentFrame } from 'remotion';
import { prog } from '../../kit';
import { Arrow, B, D, Flow, G, I, R, Ring, T, V, Show, range } from './board';

type Mode = 'still' | 'flow' | 'pool';
const fraction = (mode: Mode, t: number) =>
	mode === 'flow' ? Math.exp(-2.65 * t) : 1 - (mode === 'pool' ? 0.8 : 0.47) * (1 - Math.pow(1 - t, 3));
const clamp = (x: number) => Math.max(0, Math.min(1, x));

// Each diagram uses the same starting kernel and the same vertical scale.
// Normalised, illustrative profiles only. Water leaving the frame carries dissolved dots.
export function Tank({
	x = 0,
	y = 0,
	k = 1,
	mode,
	start,
	duration = 180,
	graph,
	arrows,
	quiet = false,
	title,
	level = false,
}: {
	x?: number;
	y?: number;
	k?: number;
	mode: Mode;
	start: number;
	duration?: number;
	graph?: number;
	arrows?: number;
	quiet?: boolean;
	title: string;
	level?: boolean;
}) {
	const f = useCurrentFrame(),
		elapsed = Math.max(0, f - start),
		p = clamp(elapsed / duration),
		flow = mode === 'flow',
		pool = mode === 'pool',
		left = fraction(mode, p);
	const half = pool ? 240 + 130 * prog(f, start, 52) : 350;
	const dots = Math.round(34 * left),
		back = flow ? 0 : Math.round((5 * (1 - left)) / (pool ? 0.8 : 0.47));
	const trace = range(101).map((i) => [65 + (636 * i) / 100, 562 - 151 * fraction(mode, i / 100)]);
	const g = graph === undefined ? 0 : Math.min(p, clamp((f - graph) / Math.min(duration, 85)));
	return (
		<g transform={'translate(' + x + ' ' + y + ') scale(' + k + ')'}>
			<T x={383} y={0} mid s={39}>
				{title}
			</T>
			<path
				d={'M' + (383 - half) + ' 44v249q0 24 24 24h' + (2 * half - 48) + 'q24 0 24 -24V44'}
				fill="#d9edf5"
				stroke={B}
				strokeWidth={4}
			/>
			<path d={'M' + (383 - half) + ' 44h' + half * 2} stroke="#79adc5" strokeWidth={4} />
			{flow && !quiet && <Flow x={54} y={77} w={655} />}
			{range(6).map((j) => (
				<path
					key={j}
					transform={'translate(' + (255 + 126 * (j % 3)) + ' ' + (206 + 59 * Math.floor(j / 3)) + ') rotate(' + (j % 2 ? 3 : -4) + ')'}
					d="M-55 -9l18 -16 70 3 19 10 -7 33 -87 3Z"
					fill="#ffe9b3"
					stroke="#99733d"
					strokeWidth={3}
				/>
			))}
			{flow && (
				<g stroke="#99733d" fill="none" strokeWidth={4}>
					<path d="M178 152Q172 300 215 302H546Q595 297 582 152" strokeDasharray="12 4" />
					<path d="M178 152Q380 175 582 152" strokeWidth={6} />
				</g>
			)}
			{range(dots).map((j) => (
				<circle
					key={j}
					cx={255 + 126 * (j % 3) + 31 * Math.sin(11 * j)}
					cy={206 + Math.floor((j % 6) / 3) * 59 + 12 * Math.cos(5 * j)}
					r={6}
					fill={R}
				/>
			))}
			{!quiet &&
				!flow &&
				range(34 - dots).map((i) => (
					<circle
						key={i}
						cx={383 + (half - 23) * Math.sin(i * 7.12 + 0.13 * Math.sin(f / 30 + i))}
						cy={106 + 44 * Math.cos(i * 5.2 + f / 59)}
						r={6}
						fill={R}
					/>
				))}
			{!quiet &&
				elapsed > 0 &&
				range(5 + back).map((i) => {
					const u = (elapsed * (flow ? 0.009 : 0.006) + i * 0.237) % 1,
						returning = i >= 5,
						t = returning ? 1 - u : u;
					const startX = 255 + 126 * (i % 3),
						endX = flow ? 730 : 383 + (half - 50) * Math.sin(i * 4.3);
					return (
						<circle
							key={i}
							cx={startX + (endX - startX) * Math.pow(t, flow ? 2 : 1)}
							cy={211 - 112 * Math.sin(t * 1.7) + 15 * Math.sin(i * 4 + t)}
							r={7}
							fill={R}
							opacity={Math.min(1, elapsed / 16) * Math.min(1, 7 * u, 7 * (1 - u)) * (flow ? Math.max(0.26, left) : 1)}
						/>
					);
				})}
			{arrows !== undefined && (
				<Show t={arrows}>
					<Arrow x={165} y={249} angle={-90} len={121} c={G} />
					<T x={70} y={187} s={Math.max(35, 28 / k)} c={G}>
						out
					</T>
					{!flow && (
						<>
							<Arrow x={596} y={128} angle={90} len={121} c={V} />
							<T x={617} y={189} s={Math.max(35, 28 / k)} c={V}>
								back
							</T>
						</>
					)}
				</Show>
			)}
			{graph !== undefined && (
				<Show t={graph}>
					<T x={66} y={379} s={Math.max(33, 28 / k)} c={D}>
						Toxin left in seed
					</T>
					<path d="M65 399V562H709" fill="none" stroke={I} strokeWidth={3} />
					<T x={613} y={610} c={D} s={Math.max(30, 28 / k)}>
						time
					</T>
					{pool && (
						<>
							<path d="M235 482H696" stroke={D} strokeDasharray="9 8" strokeWidth={3} />
							<T x={359} y={465} s={30} c={D}>
								small volume
							</T>
						</>
					)}
					<polyline
						points={trace
							.slice(0, 1 + Math.floor(100 * g))
							.map((a) => a.join(','))
							.join(' ')}
						stroke={flow ? G : pool ? B : V}
						strokeWidth={7}
						strokeLinecap="round"
						fill="none"
					/>
					<circle cx={65 + 636 * g} cy={562 - 151 * fraction(mode, g)} r={9} fill={flow ? G : pool ? B : V} />
					{level && <Ring x={624} y={481} rx={95} ry={24} t={graph + 80} />}
				</Show>
			)}
		</g>
	);
}

export function Kernels({ split, surface, short, move }: { split: number; surface: number; short: number; move: number }) {
	const f = useCurrentFrame(),
		spread = prog(f, split, 30),
		leave = prog(f, move - 12, 58);
	return (
		<g>
			{[0, 1].map((side) => (
				<g key={side} transform={'translate(' + (side ? 1370 : 512) + ' 505)'} opacity={side ? prog(f, split, 14) : 1}>
					<rect x={-395} y={-231} width={790} height={470} rx={32} fill="#dceff6" />
					<T x={0} y={-274} mid>
						{side ? 'Crushed pieces' : 'Whole kernel'}
					</T>
					{range(side ? 8 : 1).map((i) => {
						const x = side ? ((i % 4) - 1.5) * 173 * spread : 0,
							y = side ? (Math.floor(i / 4) - 0.5) * 196 * spread : 0;
						const rx = side ? 65 : 234,
							ry = side ? 75 : 162;
						return (
							<g key={i} transform={'translate(' + x + ' ' + y + ')'}>
								<ellipse
									rx={rx}
									ry={ry}
									fill="#ffedc6"
									stroke={side && f >= surface ? G : '#997740'}
									strokeWidth={side ? 4 + 5 * prog(f, surface, 16) : 5}
								/>
								{range(side ? 6 : 48).map((j) => {
									const a = j * 2.4 + i,
										dist = 0.24 + (0.56 * ((j * 7) % 17)) / 17 + (side ? leave * 1.12 : leave * 0.33);
									return <circle key={j} cx={Math.cos(a) * rx * dist} cy={Math.sin(a) * ry * dist} r={7} fill={R} />;
								})}
								<Show t={side ? short : split - 69}>
									<Arrow x={0} y={0} len={rx} c={B} />
								</Show>
							</g>
						);
					})}
				</g>
			))}
		</g>
	);
}
