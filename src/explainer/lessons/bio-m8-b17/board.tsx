import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FONT_DISPLAY, FONT_HAND, INK, prog} from '../../kit';
import {cueFrame} from '../../cues';
import {PlateB, type PB} from '../bio-m5-b07/shared';
import {Svg, Title} from '../bio-m8-g01/board';
import lesson from '../../../../work/release-dec17/y12/m8b17/measured/lesson.json';
export {lesson, INK, prog};
export const q = (n: number, ...phrases: string[]) => phrases.map((s) => cueFrame(lesson.scenes[n - 1], s));
export const red = '#aa3843',
	teal = '#08716f',
	green = '#236646',
	gold = '#965300',
	blue = '#236695',
	violet = '#784aa5',
	grey = '#52616a',
	paper = '#fffdf7',
	water = '#419bd2',
	pot = '#df6e15',
	sugar = '#ecc237';
const plate = (name: string, box: PB['box']): PB => ({src: 'assets/biology/m8-' + name + '-v1.png', box, nat: [2000, 2000]});
export const art = {
	kidney: plate('kidney-nephron', [160, 235, 1840, 1765]),
	machine: plate('haemodialysis-machine', [407, 200, 1592, 1800]),
	filter: plate('dialyser-cutaway', [200, 625, 1800, 1375]),
	pd: plate('peritoneal-dialysis-section', [200, 230, 1800, 1769]),
	bags: plate('pd-fluid-bags', [234, 200, 1765, 1800]),
	graft: plate('kidney-transplant-placement', [420, 200, 1579, 1800]),
};
type Kids = {children: React.ReactNode};
export function Board({title, children}: Kids & {title: string}) {
	return (
		<Svg>
			<Title text={title} size={63} />
			<path d="M96 144H1824" stroke="#cdc4b3" strokeWidth={2} />
			{children}
		</Svg>
	);
}
export function Reveal({at = 0, end = 99999, children}: Kids & {at?: number; end?: number}) {
	const f = useCurrentFrame(),
		t = prog(f, at, 12);
	return f < at || f >= end ? null : (
		<g opacity={t * (1 - prog(f, end - 9, 9))} transform={'translate(0 ' + (1 - t) * 10 + ')'}>
			{children}
		</g>
	);
}
export function Pic({name, x, y, w, at = 0, end}: {name: keyof typeof art; x: number; y: number; w: number; at?: number; end?: number}) {
	return (
		<Reveal at={at} end={end}>
			<PlateB p={art[name]} cx={x} cy={y} w={w} />
		</Reveal>
	);
}
export function T({
	x,
	y,
	s = 36,
	c = INK,
	center = false,
	hand = false,
	at = -100,
	end = 99999,
	children,
	b = 600,
}: Kids & {x: number; y: number; s?: number; c?: string; center?: boolean; hand?: boolean; at?: number; end?: number; b?: number}) {
	return (
		<Reveal at={at} end={end}>
			<text
				x={x}
				y={y}
				fontFamily={hand ? FONT_HAND : FONT_DISPLAY}
				fontSize={s}
				fontWeight={b}
				fill={c}
				textAnchor={center ? 'middle' : 'start'}
			>
				{children}
			</text>
		</Reveal>
	);
}
export function Line({
	x = 990,
	y,
	at = 0,
	end,
	label,
	detail,
	c = teal,
}: {
	x?: number;
	y: number;
	at?: number;
	end?: number;
	label: string;
	detail: string;
	c?: string;
}) {
	return (
		<Reveal at={at} end={end}>
			<path d={'M' + x + ' ' + (y - 32) + 'v91'} stroke={c} strokeWidth={7} strokeLinecap="round" />
			<T x={x + 25} y={y} c={c} s={42} b={750}>
				{label}
			</T>
			<T x={x + 25} y={y + 54} s={34} b={500}>
				{detail}
			</T>
		</Reveal>
	);
}
export function Flow({
	d,
	c,
	at = 0,
	end,
	arrow = true,
	width = 8,
}: {
	d: string;
	c: string;
	at?: number;
	end?: number;
	arrow?: boolean;
	width?: number;
}) {
	const f = useCurrentFrame();
	return (
		<Reveal at={at} end={end}>
			<path d={d} fill="none" stroke={paper} strokeWidth={width + 6} strokeLinecap="round" />
			<path
				d={d}
				fill="none"
				stroke={c}
				strokeWidth={width}
				strokeLinecap="round"
				strokeDasharray={arrow ? '18 22' : undefined}
				strokeDashoffset={arrow ? -(f - at) * 1.9 : 0}
			/>
		</Reveal>
	);
}
export function Focus({x, y, r, at, end, c = teal}: {x: number; y: number; r: number; at: number; end?: number; c?: string}) {
	return (
		<Reveal at={at} end={end}>
			<circle cx={x} cy={y} r={r} stroke={paper} fill="none" strokeWidth={11} />
			<circle cx={x} cy={y} r={r} stroke={c} fill="none" strokeWidth={6} />
		</Reveal>
	);
}
export type Mode = 'normal' | 'failure' | 'hd' | 'pd' | 'graft';
export function Jobs({mode, n = 5, at = 0}: {mode: Mode; n?: number; at?: number}) {
	const dialysis = mode === 'hd' || mode === 'pd';
	return (
		<Reveal at={at}>
			<T x={96} y={910} s={29} c={grey}>
				{
					{
						normal: 'KIDNEY JOBS',
						failure: 'LOST FUNCTION',
						hd: 'HAEMODIALYSIS   /   PARTIAL SUPPORT',
						pd: 'PERITONEAL DIALYSIS   /   PARTIAL SUPPORT',
						graft: 'FUNCTIONING TRANSPLANT   /   CONTINUOUS SUPPORT',
					}[mode]
				}
			</T>
			{['Remove urea', 'Remove extra water', 'Balance salts', 'Balance acidity', 'Hormone functions'].map((name, i) => {
				const off = mode === 'failure' || (dialysis && i === 4),
					active = i < n && !off,
					c = off ? red : !active ? grey : mode === 'hd' ? gold : mode === 'pd' ? teal : green;
				return (
					<g key={name} transform={'translate(' + (96 + i * 348) + ' 930)'} opacity={off || active ? 1 : 0.43}>
						<rect
							width={334}
							height={78}
							rx={13}
							fill={off ? '#fbe4df' : active ? (mode === 'hd' ? '#ffedc8' : '#daf0e5') : paper}
							stroke={c}
							strokeWidth={3}
							strokeDasharray={active && dialysis ? '10 6' : undefined}
						/>
						<T x={167} y={49} s={30} c={c} center>
							{name}
						</T>
					</g>
				);
			})}
		</Reveal>
	);
}
export function Wrong({at, x, y, w, label}: {at: number; x: number; y: number; w: number; label: string}) {
	const f = useCurrentFrame();
	return (
		<Reveal at={at}>
			<T x={x} y={y} s={37} c={grey}>
				{label}
			</T>
			<path
				d={'M' + (x - 5) + ' ' + (y - 7) + 'l' + w + ' -15'}
				stroke={red}
				strokeWidth={6}
				strokeLinecap="round"
				pathLength={1}
				strokeDasharray={1}
				strokeDashoffset={1 - prog(f, at + 20, 15)}
			/>
		</Reveal>
	);
}
