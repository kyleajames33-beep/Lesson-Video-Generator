import React from 'react';
import { staticFile, useCurrentFrame } from 'remotion';
import input from '../../../../work/release-dec17/y12/c12/measured/lesson.json';
import { FONT_DISPLAY, FONT_HAND, INK, DrawPath, prog } from '../../kit';
import { cueFrame } from '../../cues';

export const lesson = input;
export const scenes = lesson.scenes;
export const at = (n: number, phrase: string, occ = 1) => cueFrame(scenes[n - 1], phrase, occ);
export const G = '#086952',
	R = '#ad3829',
	V = '#734394',
	B = '#265e85',
	D = '#524e48',
	A = '#995713',
	I = INK;
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const plates = [
	['chemistry/m5x-cycad-plant-v1', 2000, 2000, 201, 263, 1599, 1474],
	['chemistry/m5x-cycad-leaching-v1', 2000, 2000, 200, 481, 1600, 1038],
	['biology/y11-lowland-pool-v1', 1619, 972, 116, 218, 1386, 641],
	['chemistry/m5x-ppt-agcl-white-v1', 2000, 2000, 569, 200, 863, 1600],
] as const;
export const assets = plates.map((p) => 'assets/' + p[0] + '.png');
export function Plate({ p, x, y, w }: { p: number; x: number; y: number; w: number }) {
	const [, nw, nh, bx, by, bw] = plates[p],
		k = w / bw;
	return <image href={staticFile(assets[p])} x={x - k * bx} y={y - k * by} width={nw * k} height={nh * k} />;
}
type Kids = { children?: React.ReactNode };
export function Show({ t = -100, end, children }: { t?: number; end?: number } & Kids) {
	const f = useCurrentFrame(),
		o = prog(f, t, 12) * (end === undefined ? 1 : 1 - prog(f, end, 12));
	return o > 0 ? (
		<g opacity={o} transform={'translate(0 ' + (1 - o) * 9 + ')'}>
			{children}
		</g>
	) : null;
}
export function T({
	x,
	y,
	t = -100,
	s = 39,
	c = I,
	mid = false,
	hand = false,
	children,
	end,
}: { x: number; y: number; t?: number; s?: number; c?: string; mid?: boolean; hand?: boolean; end?: number } & Kids) {
	return (
		<Show t={t} end={end}>
			<text
				x={x}
				y={y}
				textAnchor={mid ? 'middle' : 'start'}
				fill={c}
				style={{ fontFamily: hand ? FONT_HAND : FONT_DISPLAY, fontWeight: hand ? 700 : 650, fontSize: s }}
			>
				{children}
			</text>
		</Show>
	);
}
export function Board({ title, children }: { title: string } & Kids) {
	return (
		<svg style={{ position: 'absolute', inset: 0 }} width={1920} height={1080} viewBox="0 0 1920 1080">
			<T x={96} y={152} hand s={70}>
				{title}
			</T>
			{children}
		</svg>
	);
}
export function Ring({ x, y, rx, ry, t, c = A }: { x: number; y: number; rx: number; ry: number; t: number; c?: string }) {
	return (
		<DrawPath
			at={t}
			dur={21}
			width={5}
			color={c}
			d={
				'M' + (x + rx) + ' ' + y + ' a' + rx + ' ' + ry + ' -4 1 1 -' + 2 * rx + ' 0 a' + rx + ' ' + ry + ' -4 1 1 ' + 2 * rx + ' 1 l-2 12'
			}
		/>
	);
}
export function Arrow({ x, y, len, angle = 0, c = G }: { x: number; y: number; len: number; angle?: number; c?: string }) {
	return (
		<g transform={'translate(' + x + ' ' + y + ') rotate(' + angle + ')'} fill={c}>
			<path d={'M0 0H' + (len - 10)} stroke={c} strokeWidth={6} strokeLinecap="round" />
			<path d={'M' + len + ' 0l-21 -11v22Z'} />
		</g>
	);
}
export function Flow({ x, y, w }: { x: number; y: number; w: number }) {
	const f = useCurrentFrame();
	return (
		<g stroke="#367ba2" fill="none" strokeWidth={5} strokeLinecap="round" strokeDasharray="40 48" strokeDashoffset={-(f * 2.4) % 88}>
			{range(3).map((i) => (
				<path key={i} d={'M' + x + ' ' + (y + i * 24) + 'q' + w / 4 + ' -14 ' + w / 2 + ' 0t' + w / 2 + ' 0'} />
			))}
		</g>
	);
}
export function Grain({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
	return (
		<g transform={'translate(' + x + ' ' + y + ') scale(' + size + ') rotate(-30)'} stroke="#b59251" fill="#fff3cd">
			<ellipse rx={29} ry={19} strokeWidth={3} />
			<ellipse cx={-5} rx={16} ry={10} fill="none" strokeWidth={1.5} />
		</g>
	);
}
export function Starch({ bond, oh }: { bond: number; oh: number }) {
	const f = useCurrentFrame();
	return (
		<g>
			{range(6).map((i) => (
				<Grain key={i} x={55 + (i % 2) * 65} y={84 + Math.floor(i / 2) * 63} size={1.25} />
			))}
			<path d="M138 110L233 26M138 189L233 281" stroke={D} strokeDasharray="7 7" strokeWidth={2} />
			<rect x={202} y={17} width={483} height={275} rx={36} stroke="#a88444" strokeWidth={3} fill="#fff8df" />
			{range(3).map((j) => (
				<g key={j}>
					<path d={'M235 ' + (72 + 83 * j) + 'h412'} stroke="#876930" strokeWidth={5} />
					{range(8).map((i) => (
						<g key={i}>
							<circle cx={250 + i * 54} cy={72 + 83 * j} r={21} fill="#f9da93" stroke="#947039" strokeWidth={2} />
							{j < 2 && (
								<path
									d={'M' + (250 + i * 54) + ' ' + (93 + 83 * j) + 'v41'}
									stroke={B}
									strokeWidth={4}
									strokeDasharray="5 5"
									opacity={prog(f, bond + i * 2, 12)}
								/>
							)}
						</g>
					))}
				</g>
			))}
			<Show t={oh}>
				{[0, 3, 6].map((i) => (
					<T key={i} x={250 + i * 54} y={82} mid s={31} c={B}>
						OH
					</T>
				))}
			</Show>
		</g>
	);
}
// A simplified sugar-ring model. The short red group represents the common toxic part.
export function Molecule({ sugar, second, oh, dock, upperWaterOnly = false }: { sugar: number; second?: number; oh: number; dock: number; upperWaterOnly?: boolean }) {
	const f = useCurrentFrame(),
		z = prog(f, dock, 38),
		pulse = 1 + 0.15 * Math.sin(Math.PI * prog(f, oh, 32));
	return (
		<g transform={'translate(' + z * 22 + ' 0)'}>
			<Show t={sugar}>
				<path d="M96 191H244" stroke={I} strokeWidth={6} />
				<path d="M23 193l37 -28 36 26 38 -25" stroke={R} strokeWidth={20} strokeLinejoin="round" strokeLinecap="round" fill="none" />
				<T x={74} y={253} mid s={30} c={R}>
					toxic part
				</T>
				<path d="M230 191l46 -79h92l46 79 -46 79h-92Z" fill="#ffebb7" stroke="#986e2a" strokeWidth={5} />
				<T x={321} y={201} mid s={33} c={A}>
					sugar
				</T>
				{second !== undefined && (
					<Show t={second}>
						<path d="M414 191h58l46 -79h92l46 79 -46 79h-92l-46 -79" fill="#ffebb7" stroke="#986e2a" strokeWidth={5} />
						<T x={562} y={201} s={33} mid c={A}>
							sugar
						</T>
					</Show>
				)}
				{[
					[276, 112, -1],
					[368, 112, -1],
					[276, 270, 1],
					[368, 270, 1],
				].map(([x, y, d], i) => (
					<g key={i}>
						<path d={'M' + x + ' ' + y + 'v' + 30 * d} stroke={B} strokeWidth={4} />
						<g transform={'translate(' + x + ' ' + (y + 43 * d) + ') scale(' + pulse + ')'}>
							<rect x={-34} y={-21} width={68} height={42} rx={17} fill="#bfe2f7" />
							<T x={0} y={11} mid c={B} s={29}>
								OH
							</T>
						</g>
						{i !== 2 && (!upperWaterOnly || d < 0) && (
							<g opacity={z}>
								<path d={'M' + x + ' ' + (y + 66 * d) + 'v' + 43 * d} stroke={B} strokeWidth={4} strokeDasharray="5 6" />
								<g transform={'translate(' + x + ' ' + (y + (142 + 58 * (1 - z)) * d) + ')'}>
									<circle r={upperWaterOnly ? 33 : 25} fill="#c1e6fb" stroke={B} strokeWidth={2} />
									<T x={0} y={upperWaterOnly ? 10 : 8} s={upperWaterOnly ? 29 : 24} c={B} mid>
										H₂O
									</T>
								</g>
							</g>
						)}
					</g>
				))}
			</Show>
		</g>
	);
}
