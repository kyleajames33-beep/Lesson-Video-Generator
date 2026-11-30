// Drawing parts for Y11 Chem M2 V17 (Boyle's law). Reuses the M2 V16 parts (and through them V15's to V02's text,
// chips, framed answers, pen marks, plates, the syringe whose plunger follows a particle-box run, hit counts read from
// the run, the conditions strip), read-only. New here:
// - Logger: the painted data logger with a coded readout in its screen; Sensor: the painted gas pressure sensor placed
//   by its gas port; a coded clear connecting tube and cable;
// - Graph: a coded line graph (axes with ticks and labels, points written in turn, a fitted line or curve);
// - PVTable: rows writing in turn, with optional P x V and 1/V columns.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {LOGGER, LOG_N, SENSOR, SENS_N} from './common';
import {INK, PAPER, Plate, Sx, prog} from '../chem-y11-m2-v16/parts';

export * from '../chem-y11-m2-v16/parts';

export const P_T = '#b8322a', V_T = '#3f5f8a', PV_T = '#24407a', HID = '#c47f12';

// ---------- logger and sensor ----------
export type LogG = {x: number; y: number; h: number};
export const Logger: React.FC<{g: LogG; text: string; color?: string; o?: number}> = ({g, text, color = '#ff8a7a', o = 1}) => {
	if (o <= 0.005) return null;
	const k = g.h / LOGGER.box[3];
	const X = (u: number) => g.x + (u - LOGGER.box[0]) * k, Y = (v: number) => g.y + (v - LOGGER.box[1]) * k;
	const [x0, y0, x1, y1] = LOG_N.screen;
	const sh = (y1 - y0) * k;
	return (
		<g opacity={o}>
			<Plate p={LOGGER} x={g.x} y={g.y} h={g.h} />
			<Sx x={(X(x0) + X(x1)) / 2} y={Y(y0) + sh * 0.68} text={text} size={Math.max(30, sh * 0.6)} color={color} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};
export const logSocket = (g: LogG): [number, number] => {
	const k = g.h / LOGGER.box[3];
	return [g.x + (LOG_N.socket[0] - LOGGER.box[0]) * k, g.y + (LOG_N.socket[1] - LOGGER.box[1]) * k];
};
/** Sensor placed so its gas port sits at `port`, height h (alpha box). Returns the cable end too. */
export const sensorGeo = (port: [number, number], h: number) => {
	const k = h / SENSOR.box[3];
	const x = port[0] - (SENS_N.port[0] - SENSOR.box[0]) * k, y = port[1] - (SENS_N.port[1] - SENSOR.box[1]) * k;
	return {x, y, h, k, cable: [x + (1660 - SENSOR.box[0]) * k, y + (800 - SENSOR.box[1]) * k] as [number, number]};
};
export const Sensor: React.FC<{port: [number, number]; h: number; o?: number}> = ({port, h, o = 1}) => {
	const s = sensorGeo(port, h);
	return o <= 0.005 ? null : <Plate p={SENSOR} x={s.x} y={s.y} h={h} o={o} />;
};
/** Clear connecting tube (coded) between two points. */
export const Tube: React.FC<{a: [number, number]; b: [number, number]; w?: number; o?: number}> = ({a, b, w = 14, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<path d={`M${a[0]},${a[1]} C${a[0] + 60},${a[1]} ${b[0] - 60},${b[1]} ${b[0]},${b[1]}`} fill="none" stroke="#7d8a96" strokeWidth={w + 6} strokeLinecap="round" />
		<path d={`M${a[0]},${a[1]} C${a[0] + 60},${a[1]} ${b[0] - 60},${b[1]} ${b[0]},${b[1]}`} fill="none" stroke="#e6eef5" strokeWidth={w} strokeLinecap="round" />
	</g>
));
export const Cable: React.FC<{a: [number, number]; b: [number, number]; o?: number}> = ({a, b, o = 1}) => (o <= 0.005 ? null : (
	<path opacity={o} d={`M${a[0]},${a[1]} C${a[0] + 40},${a[1] + 120} ${b[0]},${b[1] + 140} ${b[0]},${b[1]}`} fill="none" stroke="#2b2b2b" strokeWidth={10} strokeLinecap="round" />
));

// ---------- a coded line graph ----------
export type GraphG = {x: number; y: number; w: number; h: number; xMax: number; yMax: number; xMin?: number};
export const gX = (g: GraphG, v: number) => g.x + ((v - (g.xMin ?? 0)) / (g.xMax - (g.xMin ?? 0))) * g.w;
export const gY = (g: GraphG, v: number) => g.y + g.h - (v / g.yMax) * g.h;
export const Axes: React.FC<{g: GraphG; xLabel: string; yLabel: string; xTicks: number[]; yTicks: number[]; xFmt?: (v: number) => string; at?: number}> = ({g, xLabel, yLabel, xTicks, yTicks, xFmt = v => String(v), at = -1000}) => {
	const f = useCurrentFrame();
	const o = prog(f, at, 12);
	if (o <= 0.005) return null;
	return (
		<g opacity={o}>
			<rect x={g.x} y={g.y} width={g.w} height={g.h} fill={PAPER} />
			<line x1={g.x} x2={g.x} y1={g.y - 10} y2={g.y + g.h} stroke={INK} strokeWidth={4} />
			<line x1={g.x} x2={g.x + g.w + 10} y1={g.y + g.h} y2={g.y + g.h} stroke={INK} strokeWidth={4} />
			{xTicks.map(t => <g key={'x' + t}><line x1={gX(g, t)} x2={gX(g, t)} y1={g.y + g.h} y2={g.y + g.h + 10} stroke={INK} strokeWidth={3} /><Sx x={gX(g, t)} y={g.y + g.h + 40} text={xFmt(t)} size={28} color={INK} anchor="middle" weight={700} at={-1000} /></g>)}
			{yTicks.map(t => <g key={'y' + t}><line x1={g.x - 10} x2={g.x} y1={gY(g, t)} y2={gY(g, t)} stroke={INK} strokeWidth={3} /><Sx x={g.x - 16} y={gY(g, t) + 10} text={String(t)} size={28} color={INK} anchor="end" weight={700} at={-1000} /></g>)}
			<Sx x={g.x + g.w / 2} y={g.y + g.h + 84} text={xLabel} size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={g.x} y={g.y - 24} text={yLabel} size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};
export const Pts: React.FC<{g: GraphG; pts: [number, number][]; at: number; every?: number; color?: string; r?: number}> = ({g, pts, at, every = 8, color = P_T, r = 9}) => {
	const f = useCurrentFrame();
	return <g>{pts.map((p, i) => { const o = prog(f, at + i * every, 8); return o > 0.01 ? <circle key={i} cx={gX(g, p[0])} cy={gY(g, p[1])} r={r} fill={color} stroke={INK} strokeWidth={2} opacity={o} /> : null; })}</g>;
};
/** A function drawn left to right over [a, b] from frame `at`. */
export const Fn: React.FC<{g: GraphG; fn: (x: number) => number; a: number; b: number; at: number; color?: string; dash?: string; width?: number; out?: number}> = ({g, fn, a, b, at, color = INK, dash, width = 5, out}) => {
	const f = useCurrentFrame();
	const p = prog(f, at, 24) * (out === undefined ? 1 : 1);
	const o = out === undefined ? 1 : 1 - prog(f, out, 12);
	if (p <= 0.01 || o <= 0.01) return null;
	const n = 60, e = a + (b - a) * p;
	const d = Array.from({length: n + 1}, (_, i) => { const x = a + ((e - a) * i) / n; return `${i ? 'L' : 'M'}${gX(g, x)},${gY(g, fn(x))}`; }).join(' ');
	return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" opacity={o} />;
};
