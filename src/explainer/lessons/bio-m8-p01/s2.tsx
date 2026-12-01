// P8-01 Biology scenes 7 to 12: graphing (axes labelled on cue, points flying from the table, smooth curves, key), reading
// the graph (tangents, drop brackets, rates one at a time, the room line and a shrinking difference bracket), repeats and
// means (drops table, spread against gap, bar pair, the still-air reason), what the model can't show (claim card, loop
// thumbnails, raised and wet fur), validity, reliability and accuracy (one card at a time, a probe-tip close-up) and the
// risk table showing only the spoken row.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {EvapDots, LoopRing, ringPt} from '../m8-shared/parts';
import type {RG} from '../m8-shared/parts';
import {
	AMBER, AMBER_INK, BLUE, Bench, CARD, Chip, DrawPath, EDGE, Flask, Framed, GREENC, GREYT, GTag, INK, INK_SOFT, Mistake, ON, PicH, Readout, SideHeat, StepRail, StillAir, Svg, Sx, T, TEAL, TERRA, Title, VBracket,
	VIOLET, WARM, WATER, connectorAt, flaskPt, lerp, mw, prog, pulse, readoutAt, scribbleEllipse, smooth, vis,
} from './parts';
import type {P2} from './parts';
import {BKR, FL, PL} from './assets';
import {BARE, K, KB, KW, REP, ROOM, TIMES, WRAP, t1, temp} from './common';
import {PairBench} from './s1';

type G = {x: number; y: number; w: number; h: number};
const gx = (g: G, t: number) => g.x + (t / 20) * g.w;
const gy = (g: G, T: number) => g.y + g.h - ((T - 20) / 30) * g.h;
const curveD = (g: G, k: number) => 'M' + Array.from({length: 41}, (_, i) => { const t = i / 2; return `${gx(g, t)},${gy(g, temp(k, t))}`; }).join(' L');

/** The cooling graph: axes solid from the first frame; tick labels and axis labels on cue; points; curves; key. */
const Graph: React.FC<{g: G; xLab?: number; yLab?: number; units?: number; pts?: number; curves?: number; keyAt?: number; size?: number; o?: number}> = ({g, xLab = ON, yLab = ON, units, pts = ON, curves = ON, keyAt = ON, size = 32, o = 1}) => {
	const f = useCurrentFrame();
	const xl = prog(f, xLab, 12), yl = prog(f, yLab, 12);
	const pu = units === undefined ? 0 : pulse(f, units, 36);
	const kv = prog(f, keyAt, 12);
	return (
		<g opacity={o}>
			<rect x={g.x} y={g.y} width={g.w} height={g.h} fill={CARD} opacity={0.85} />
			{[25, 30, 35, 40, 45].map(v => <line key={v} x1={g.x} x2={g.x + g.w} y1={gy(g, v)} y2={gy(g, v)} stroke="rgba(60,45,20,0.1)" strokeWidth={2} />)}
			{TIMES.map(t => <line key={t} x1={gx(g, t)} x2={gx(g, t)} y1={g.y} y2={g.y + g.h} stroke="rgba(60,45,20,0.1)" strokeWidth={2} />)}
			<line x1={g.x} y1={g.y + g.h} x2={g.x + g.w} y2={g.y + g.h} stroke={INK} strokeWidth={4 + 3 * pulse(f, xLab, 30)} />
			<line x1={g.x} y1={g.y + g.h} x2={g.x} y2={g.y} stroke={INK} strokeWidth={4 + 3 * pulse(f, yLab, 30)} />
			<g opacity={xl}>
				{TIMES.map(t => <g key={t}><line x1={gx(g, t)} x2={gx(g, t)} y1={g.y + g.h} y2={g.y + g.h + 10} stroke={INK} strokeWidth={3} /><Sx x={gx(g, t)} y={g.y + g.h + size + 8} text={`${t}`} size={size} color={INK} anchor="middle" weight={700} at={ON} /></g>)}
				<Sx x={g.x + g.w / 2} y={g.y + g.h + size * 2 + 22} text="Time (min)" size={size + 8} color={INK} anchor="middle" weight={800} at={ON} />
				{pu > 0.01 ? <rect x={g.x + g.w / 2 + mw('Time ', size + 8, false, 800) / 2 - 18} y={g.y + g.h + size * 2 - 22} width={mw('(min)', size + 8, false, 800) + 16} height={size + 22} rx={10} fill="none" stroke={AMBER} strokeWidth={5} opacity={pu} /> : null}
			</g>
			<g opacity={yl}>
				{[20, 25, 30, 35, 40, 45, 50].map(v => <g key={v}><line x1={g.x - 10} x2={g.x} y1={gy(g, v)} y2={gy(g, v)} stroke={INK} strokeWidth={3} /><Sx x={g.x - 16} y={gy(g, v) + size * 0.35} text={`${v}`} size={size} color={INK} anchor="end" weight={700} at={ON} /></g>)}
				<g transform={`translate(${g.x - size * 2.6},${g.y + g.h / 2}) rotate(-90)`}>
					<Sx x={0} y={0} text="Temperature (°C)" size={size + 8} color={INK} anchor="middle" weight={800} at={ON} />
					{pu > 0.01 ? <rect x={mw('Temperature (°C)', size + 8, false, 800) / 2 - mw('(°C)', size + 8, false, 800) - 8} y={-size - 6} width={mw('(°C)', size + 8, false, 800) + 16} height={size + 20} rx={10} fill="none" stroke={AMBER} strokeWidth={5} opacity={pu} /> : null}
				</g>
			</g>
			{f >= curves ? <><DrawPath d={curveD(g, KB)} at={curves} dur={40} color={AMBER_INK} width={6} /><DrawPath d={curveD(g, KW)} at={curves + 16} dur={40} color={AMBER_INK} width={6} dash="16 9" /></> : null}
			{TIMES.map((t, i) => <Dot key={'b' + i} from={pts === ON ? undefined : [1584, 285 + i * 70]} at={pts === ON ? ON : pts + i * 8} to={[gx(g, t), gy(g, BARE[i])]} filled />)}
			{TIMES.map((t, i) => <Dot key={'w' + i} from={pts === ON ? undefined : [1739, 285 + i * 70]} at={pts === ON ? ON : pts + 4 + i * 8} to={[gx(g, t), gy(g, WRAP[i])]} />)}
			{kv > 0.01 ? <g opacity={kv}>
				<rect x={g.x + 24} y={g.y + g.h - 136} width={414} height={110} rx={12} fill={CARD} stroke={EDGE} strokeWidth={2.5} />
				<circle cx={g.x + 54} cy={g.y + g.h - 102} r={11} fill={AMBER_INK} /><line x1={g.x + 74} x2={g.x + 114} y1={g.y + g.h - 102} y2={g.y + g.h - 102} stroke={AMBER_INK} strokeWidth={6} />
				<Sx x={g.x + 128} y={g.y + g.h - 90} text="bare" size={34} color={INK} weight={700} at={ON} />
				<circle cx={g.x + 54} cy={g.y + g.h - 54} r={11} fill={CARD} stroke={AMBER_INK} strokeWidth={4} /><line x1={g.x + 74} x2={g.x + 114} y1={g.y + g.h - 54} y2={g.y + g.h - 54} stroke={AMBER_INK} strokeWidth={6} strokeDasharray="10 6" />
				<Sx x={g.x + 128} y={g.y + g.h - 42} text="wrapped (cotton wool)" size={34} color={INK} weight={700} at={ON} />
			</g> : null}
		</g>
	);
};
/** A data point: lands at `to` from `from` (a flight of 18 frames) or sits there from the first frame. */
const Dot: React.FC<{to: P2; from?: P2; at: number; filled?: boolean}> = ({to, from, at, filled}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const u = from ? smooth(prog(f, at, 18)) : 1;
	const x = from ? lerp(from[0], to[0], u) : to[0], y = from ? lerp(from[1], to[1], u) - Math.sin(u * Math.PI) * 60 : to[1];
	return <circle cx={x} cy={y} r={12} fill={filled ? AMBER_INK : CARD} stroke={AMBER_INK} strokeWidth={4.5} />;
};
/** The table, small (source of the points). */
const MiniTable: React.FC<{x: number; y: number; o?: number; hiRow?: (r: number) => number}> = ({x, y, o = 1, hiRow}) => {
	const cols = [110, 140, 170], rh = 70;
	const cx = (c: number) => x + cols.slice(0, c).reduce((a, b) => a + b, 0) + cols[c] / 2;
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={420} height={60 + 6 * rh} rx={12} fill={CARD} stroke="rgba(60,45,20,0.4)" strokeWidth={2.5} />
			<rect x={x} y={y} width={420} height={60} rx={12} fill="#f1ebdf" />
			{['min', 'bare °C', 'wrapped °C'].map((h, c) => <Sx key={c} x={cx(c)} y={y + 42} text={h} size={30} color={INK} anchor="middle" weight={800} at={ON} />)}
			{TIMES.map((t, r) => (
				<g key={r} opacity={hiRow ? 0.55 + 0.45 * hiRow(r) : 1}>
					<Sx x={cx(0)} y={y + 60 + r * rh + 47} text={`${t}`} size={36} color={INK} anchor="middle" weight={700} at={ON} />
					<Sx x={cx(1)} y={y + 60 + r * rh + 47} text={t1(BARE[r])} size={36} color={INK} anchor="middle" weight={700} at={ON} />
					<Sx x={cx(2)} y={y + 60 + r * rh + 47} text={t1(WRAP[r])} size={36} color={INK} anchor="middle" weight={700} at={ON} />
				</g>
			))}
		</g>
	);
};

// ---------- 7. graphing the data ----------
const K7 = K('graphing', {graph: 'Graph temperature', bottom: 'along the bottom', side: 'up the side', units: 'with units', plot: 'plot each', curve: 'smooth curve', key: 'Add a key'});
const G7: G = {x: 330, y: 190, w: 960, h: 560};
export const SceneGraphing: React.FC = () => (
	<Svg>
		<Title text="Graphing the data" />
		<GTag x={1824} y={68} text="example data" size={30} anchor="end" />
		<Graph g={G7} xLab={K7.bottom} yLab={K7.side} units={K7.units} pts={K7.plot} curves={K7.curve} keyAt={K7.key} />
		<MiniTable x={1404} y={190} />
		<T x={1404} y={714} w={420} text="a data logger can plot this; you still check the labels" size={30} color={GREYT} />
		<GTag x={G7.x - 60} y={878} text="cooling data: a smooth curve, not a ruled straight line" size={30} at={K7.curve + 20} />
		<StepRail cur={4} />
	</Svg>
);

// ---------- 8. reading the graph ----------
const K8 = K('reading-graph', {steeper: 'A steeper', b121: 'dropped twelve point one', avg: 'average rate', div: 'divided by twenty', six: 'point six', w62: 'dropped six point two', three: 'point three', flatten: 'curves flatten', nears: 'nears room', shrinks: 'difference shrinks', slowly: 'leaves more slowly'});
const G8: G = {x: 230, y: 180, w: 960, h: 600};
const Tangent: React.FC<{g: G; k: number; t0: number; span: number; at: number; out?: number; color?: string}> = ({g, k, t0, span, at, out, color = GREYT}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 10);
	if (v <= 0.01) return null;
	const T0 = temp(k, t0), s = -k * (T0 - ROOM);
	const a: P2 = [gx(g, t0 - span / 2), gy(g, T0 - (s * span) / 2)], b: P2 = [gx(g, t0 + span / 2), gy(g, T0 + (s * span) / 2)];
	return <g opacity={v}><DrawPath d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} at={at} dur={12} color={color} width={6} /></g>;
};
export const SceneReadGraph: React.FC = () => {
	const f = useCurrentFrame();
	const tm = 20 * smooth(prog(f, K8.nears, Math.max(40, K8.slowly + 20 - K8.nears)));
	const mv = vis(f, K8.nears, undefined, 10);
	const Tm = temp(KB, tm);
	const X20 = gx(G8, 20);
	return (
		<Svg>
			<Title text="Reading the graph" />
			<Graph g={G8} />
			<Tangent g={G8} k={KB} t0={1.5} span={6} at={K8.steeper + 6} out={K8.b121} color={INK} />
			<Tangent g={G8} k={KW} t0={1.5} span={6} at={K8.steeper + 30} out={K8.b121} color={INK} />
						<g opacity={vis(f, K8.b121, K8.flatten, 12)}>
				<line x1={gx(G8, 0)} x2={X20 + 24} y1={gy(G8, 45)} y2={gy(G8, 45)} stroke={AMBER_INK} strokeWidth={3} strokeDasharray="10 8" />
			</g>
			<VBracket x={X20 + 22} y1={gy(G8, 45)} y2={gy(G8, 32.9)} at={K8.b121} out={K8.w62} />
			<Sx x={X20 + 30} y={gy(G8, 45) - 20} text="drop 12.1 °C" size={40} color={AMBER_INK} anchor="end" hand weight={700} at={K8.b121} out={K8.w62} />
			<VBracket x={X20 + 22} y1={gy(G8, 45)} y2={gy(G8, 38.8)} at={K8.w62} out={K8.flatten} />
			<Sx x={X20 + 30} y={gy(G8, 45) - 20} text="drop 6.2 °C" size={40} color={AMBER_INK} anchor="end" hand weight={700} at={K8.w62} out={K8.flatten} />
			<rect x={1290} y={170} width={534} height={600} rx={18} fill={CARD} stroke={EDGE} strokeWidth={3} />
			<Sx x={1310} y={222} text="reading a cooling curve" size={34} color={INK_SOFT} hand at={ON} />
			<Sx x={1310} y={276} text="steeper line = faster cooling" size={38} color={INK} hand at={K8.steeper + 6} />
			<Sx x={1310} y={344} text="rate = drop ÷ time" size={44} color={INK} weight={700} at={K8.b121} />
			<Sx x={1310} y={410} text="bare: 12.1 ÷ 20" size={44} color={INK} weight={700} at={K8.div} />
			<Framed x={1310} y={478} text="≈ 0.6 °C per minute" at={K8.six} size={44} color={AMBER_INK} />
			<T x={1310} y={540} w={500} text="rate of cooling: degrees fallen each minute" size={32} color={INK} at={K8.six + 20} />
			<Sx x={1310} y={654} text="wrapped: 6.2 ÷ 20" size={44} color={INK} weight={700} at={K8.w62} />
			<Framed x={1310} y={740} text="≈ 0.3 °C per minute" at={K8.three} size={44} color={AMBER_INK} />
			{/* the curves flatten: room line, slopes early and late, a difference bracket that shrinks */}
			<g opacity={prog(f, K8.flatten, 12)}>
				<DrawPath d={`M${G8.x},${gy(G8, ROOM)} L${G8.x + G8.w},${gy(G8, ROOM)}`} at={K8.flatten} dur={20} color={INK_SOFT} width={4} dash="14 10" />
				<Sx x={G8.x + G8.w - 10} y={gy(G8, ROOM) - 14} text="room 21 °C" size={34} color={INK} anchor="end" weight={700} at={K8.flatten + 10} />
			</g>
			<Tangent g={G8} k={KB} t0={1.5} span={6} at={K8.flatten + 14} color={TEAL} />
			<Tangent g={G8} k={KB} t0={16} span={6} at={K8.flatten + 30} color={TEAL} />
			{mv > 0.01 ? <g opacity={mv}>
				<line x1={gx(G8, tm)} x2={gx(G8, tm)} y1={gy(G8, Tm)} y2={gy(G8, ROOM)} stroke={AMBER} strokeWidth={6} />
				<circle cx={gx(G8, tm)} cy={gy(G8, Tm)} r={14} fill={AMBER} stroke={CARD} strokeWidth={3} />
				<Sx x={gx(G8, tm) + (tm > 9 ? -18 : 18)} y={(gy(G8, Tm) + gy(G8, ROOM)) / 2 + 12} text={`${t1(Tm - ROOM)} °C above room`} size={34} color={AMBER_INK} weight={800} anchor={tm > 9 ? 'end' : 'start'} at={ON} />
			</g> : null}
			<T x={1310} y={826} w={510} text="smaller difference, slower heat loss" size={40} color={AMBER_INK} at={K8.shrinks} />
			<GTag x={1310} y={890} text="same idea as the 60 and 45 °C prediction" size={30} at={K8.shrinks + 20} />
			<StepRail cur={5} />
			{void BLUE}{void WARM}
		</Svg>
	);
};

// ---------- 9. repeats, means and the conclusion ----------
const K9 = K('repeats-means', {three: 'three trials', each: 'forty five each', twelve: 'average twelve', six2: 'six point two', agrees: 'agrees within', gap: 'the gap', halved: 'roughly halved', trapped: 'trapped still air'});
const DT = {x: 690, y: 170, cols: [230, 140, 140, 140, 300], head: 78, rh: 96};
export const DropsTable: React.FC<{x?: number; y?: number; rowAt?: [number, number]; meanAt?: [number, number]; s?: number}> = ({x = DT.x, y = DT.y, rowAt = [ON, ON], meanAt = [ON, ON], s = 1}) => {
	const f = useCurrentFrame();
	const cols = DT.cols.map(c => c * s), head = DT.head * s, rh = DT.rh * s;
	const W = cols.reduce((a, b) => a + b, 0);
	const cx = (c: number) => x + cols.slice(0, c).reduce((a, b) => a + b, 0) + cols[c] / 2;
	const rows: [string, number[], number][] = [['bare', REP.bare, REP.meanB], ['wrapped', REP.wrap, REP.meanW]];
	return (
		<g>
			<rect x={x} y={y} width={W} height={head + 2 * rh} rx={14} fill={CARD} stroke="rgba(60,45,20,0.45)" strokeWidth={3} />
			<rect x={x} y={y} width={W} height={head} rx={14} fill="#f1ebdf" />
			{['condition', '1', '2', '3', 'mean drop (°C)'].map((h, c) => <Sx key={c} x={cx(c)} y={y + head * 0.66} text={h} size={34 * s} color={INK} anchor="middle" weight={800} at={ON} />)}
			{rows.map(([name, v, m], r) => (
				<g key={r} opacity={0.4 + 0.6 * prog(f, rowAt[r], 12)}>
					<line x1={x} x2={x + W} y1={y + head + r * rh} y2={y + head + r * rh} stroke="rgba(60,45,20,0.25)" strokeWidth={2} />
					<Sx x={cx(0)} y={y + head + r * rh + rh * 0.62} text={name} size={44 * s} color={r ? VIOLET : INK} anchor="middle" hand weight={700} at={ON} />
					{v.map((d, i) => <Sx key={i} x={cx(i + 1)} y={y + head + r * rh + rh * 0.62} text={t1(d)} size={44 * s} color={INK} anchor="middle" weight={700} at={rowAt[r]} />)}
					<Sx x={cx(4)} y={y + head + r * rh + rh * 0.62} text={t1(m)} size={52 * s} color={AMBER_INK} anchor="middle" weight={800} at={meanAt[r]} />
				</g>
			))}
		</g>
	);
};
export const SceneRepeats: React.FC = () => {
	const f = useCurrentFrame();
	const geo = {k: 0.27, base: 900, xb: 200, xw: 480};
	const by = 880, sc = 22;
	const bh = (v: number) => v * sc;
	const b1 = smooth(prog(f, K9.twelve + 20, 16)), b2 = smooth(prog(f, K9.six2 + 20, 16));
	const W = DT.cols.reduce((a, b) => a + b, 0);
	const rowY = (r: number) => DT.y + DT.head + r * DT.rh + DT.rh / 2;
	return (
		<Svg>
			<Title text="Repeats, means and the conclusion" />
			<GTag x={1824} y={68} text="example data" size={30} anchor="end" />
			<PairBench id="p01-s9" geo={geo} />
			<g opacity={prog(f, K9.three, 12)}>
				{[0, 1, 2].map(i => <g key={i} opacity={prog(f, K9.three + i * 10, 10)}><circle cx={150 + i * 90} cy={220} r={34} fill={CARD} stroke={BLUE} strokeWidth={4} /><Sx x={150 + i * 90} y={234} text={`${i + 1}`} size={40} color={BLUE} anchor="middle" weight={800} at={ON} /></g>)}
				<Sx x={420} y={234} text="trials each" size={40} color={INK} hand at={ON} />
			</g>
			<Chip x={96} y={290} text="start at 45.0 °C each time" size={36} color={GREENC} ink={INK} at={K9.each} />
			<DropsTable rowAt={[K9.twelve - 30, K9.six2 - 30]} meanAt={[K9.twelve, K9.six2]} />
			<Sx x={DT.x} y={500} text="(12.1 + 11.7 + 12.2) ÷ 3 = 12.0" size={44} color={INK} weight={700} at={K9.twelve} out={K9.six2} />
			<Sx x={DT.x} y={500} text="(6.2 + 6.5 + 5.9) ÷ 3 = 6.2" size={44} color={INK} weight={700} at={K9.six2} out={K9.agrees} />
			<Chip x={DT.x + W + 8} y={rowY(0) - 24} text="spread 0.5" size={30} color={AMBER_INK} ink={INK} at={K9.agrees} />
			<Chip x={DT.x + W + 8} y={rowY(1) - 24} text="spread 0.6" size={30} color={AMBER_INK} ink={INK} at={K9.agrees + 10} />
			<Sx x={DT.x} y={500} text="each set agrees within about 0.5 °C" size={44} color={INK} hand at={K9.agrees + 4} />
			{/* bar pair: mean drops */}
			<line x1={760} x2={1200} y1={by} y2={by} stroke={INK} strokeWidth={4} />
			{[[REP.meanB, b1, 'bare', 800], [REP.meanW, b2, 'wrapped', 1000]].map(([v, k, lab, x], i) => (
				<g key={i}>
					<rect x={x as number} y={by - bh(v as number)} width={140} height={bh(v as number)} fill="none" stroke={AMBER_INK} strokeWidth={3} strokeDasharray="10 7" />
					<rect x={x as number} y={by - bh(v as number) * (k as number)} width={140} height={bh(v as number) * (k as number)} fill={AMBER} opacity={0.8} />
					<Sx x={(x as number) + 70} y={by - bh(v as number) - 14} text={t1(v as number)} size={44} color={INK} anchor="middle" weight={800} at={i ? K9.six2 + 20 : K9.twelve + 20} />
					<Sx x={(x as number) + 70} y={by + 38} text={lab as string} size={34} color={i ? VIOLET : INK} anchor="middle" hand at={ON} />
				</g>
			))}
			<VBracket x={1180} y1={by - bh(REP.meanB)} y2={by - bh(REP.meanW)} at={K9.gap} label="gap 5.8" size={44} />
			<Chip x={1380} y={590} text="gap far bigger than spread" size={36} color={AMBER_INK} ink={INK} at={K9.gap + 16} />
			<T x={1380} y={740} w={440} text="cotton wool: about half the heat loss" size={44} color={BLUE} at={K9.halved} />
			<StillAir cx={geo.xw + 110} cy={700} r={86} id="p01-s9-wool" mode="wool" o={prog(f, K9.trapped, 14)} crop={{p: PL.wrap, u: FL.woolPt[0], v: FL.woolPt[1], k: 1}} dots={K9.trapped} arrows={K9.trapped} slow={K9.trapped + 10} />
			<StepRail cur={5} />
		</Svg>
	);
};

// ---------- 10. what the model can't show ----------
const K10 = K('model-limits', {careful: 'be careful', animal: 'not an animal', noheat: 'makes no heat', respond: "can't respond", keeps: 'keeps making', loop: 'feedback loop', raised: 'be raised', wet: 'get wet', narrow: 'conclusion narrow', layer: 'insulating layer slowed'});
const RK: RG = {cx: 640, cy: 300, R: 78, r: 16};
const RF: RG = {cx: 230, cy: 268, R: 60, r: 14};
export const SceneLimits: React.FC = () => {
	const f = useCurrentFrame();
	const geo = {k: 0.3, base: 880, x: 230};
	const T0 = 41.0 - 2.2 * prog(f, 0, 860);
	const [rx, ry] = readoutAt(geo.x, geo.base, geo.k);
	const narrow = prog(f, K10.narrow, 14);
	const line = (y: number, t: string, at: number) => <T x={1104} y={y} w={700} text={t} size={40} color={INK} at={at} />;
	return (
		<Svg>
			<Title text="What the model can't show" />
			<Bench x={96} w={300} y={geo.base} />
			<Flask x={geo.x} base={geo.base} k={geo.k} id="p01-s10" />
			<Readout x={rx} y={ry} text={`${t1(T0)} °C`} lead={connectorAt(geo.x, geo.base, geo.k)} />
			<SideHeat x={geo.x} base={geo.base} k={geo.k} at={K10.animal} n={2} len={60} />
			<GTag x={geo.x} y={896} text="warm water, not an animal" size={30} anchor="middle" at={K10.animal} />
			<PicH p={PL.koala} cx={640} cy={680} h={380} />
			<LoopRing g={RK} at={K10.loop} lit={[K10.loop + 6, K10.loop + 10, K10.loop + 14, K10.loop + 18, K10.loop + 22]} />
			<GTag x={RK.cx + RK.R + 30} y={RK.cy - 22} text="feedback loop" size={30} at={K10.loop + 10} />
			<g opacity={prog(f, K10.loop + 20, 12)}>
				<circle cx={RF.cx} cy={RF.cy} r={RF.R} fill="none" stroke={GREYT} strokeWidth={3} strokeDasharray="8 8" />
				{[0, 1, 2, 3, 4].map(i => { const [x, y] = ringPt(RF, i); return <circle key={i} cx={x} cy={y} r={RF.r} fill={CARD} stroke={EDGE} strokeWidth={3} />; })}
				<DrawPath d={`M${RF.cx - 52},${RF.cy - 52} L${RF.cx + 52},${RF.cy + 52} M${RF.cx + 52},${RF.cy - 52} L${RF.cx - 52},${RF.cy + 52}`} at={K10.loop + 28} dur={12} color="#8d857a" width={7} />
			</g>
			<StillAir cx={930} cy={600} r={120} id="p01-s10-fur" o={prog(f, K10.raised - 20, 14)} crop={{p: PL.koala, u: FL.fur[0], v: FL.fur[1], k: 1.3}} dots={ON} raise={smooth(prog(f, K10.raised, 30))} wet={prog(f, K10.wet, 50)} />
			<GTag x={930} y={760} text="hairs raised: thicker still air" size={30} anchor="middle" at={K10.raised + 10} out={K10.wet} />
			<GTag x={930} y={760} text="wet fur traps less still air" size={30} anchor="middle" at={K10.wet + 10} />
			<rect x={1080} y={170} width={744} height={196} rx={18} fill={narrow > 0.5 ? '#eef7f7' : CARD} stroke={TEAL} strokeWidth={4} />
			<Sx x={1104} y={216} text={narrow > 0.5 ? 'conclusion (narrow)' : 'what the model shows'} size={34} color={TEAL} hand at={ON} />
			<g opacity={prog(f, K10.careful, 12) * (1 - narrow)}><T x={1104} y={270} w={700} text="heat loss through a covering (same flask, volume, start)" size={40} color={INK} /></g>
			<T x={1104} y={270} w={700} text="An insulating layer slowed heat loss from this model." size={42} color={INK} at={K10.layer} />
			<rect x={1080} y={386} width={744} height={f >= K10.raised ? 400 : f >= K10.loop + 20 ? 290 : f >= K10.noheat ? 140 : 80} rx={18} fill={CARD} stroke={TERRA} strokeWidth={4} />
			<Sx x={1104} y={434} text="what it can't show" size={34} color={TERRA} hand at={ON} />
			{line(494, 'making heat (no metabolism)', K10.noheat)}
			{line(584, 'regulation (no receptor, control centre or effector)', K10.loop + 20)}
			{line(714, 'real fur: raised, flattened, wet', K10.raised)}
			<T x={1080} y={850} w={744} text="The flask can lose heat, but it can't fight back." size={44} color={BLUE} at={K10.layer + 30} />
			<StepRail cur={5} />
			{void TERRA}{void WATER}{void AMBER_INK}
		</Svg>
	);
};

// ---------- 11. validity, reliability, accuracy ----------
const K11 = K('validity-reliability', {three: 'three questions', validity: 'Validity', controls: 'controls support', regulates: 'regulates its', reliability: 'Reliability', yes: 'Yes, within', accuracy: 'Accuracy', truev: 'true value', touching: 'touching the glass', cooler: 'reads cooler', middle: 'keep it in', more: 'More repeats', fix: "can't fix"});
/** A coded close-up of the probe tip in the water beside the glass wall (abstract): the tip moves to the wall and back. */
const ProbeInset: React.FC<{cx: number; cy: number; r: number; touch: number; back: number}> = ({cx, cy, r, touch, back}) => {
	const f = useCurrentFrame();
	const u = smooth(prog(f, touch, 24)) - smooth(prog(f, back, 24));
	const wallX = cx + r * 0.55;
	const tipX = lerp(cx - r * 0.15, wallX - 22, u);
	return (
		<g>
			<defs><clipPath id="p01-inset"><circle cx={cx} cy={cy} r={r} /></clipPath></defs>
			<circle cx={cx} cy={cy} r={r + 8} fill={CARD} stroke={INK_SOFT} strokeWidth={4} />
			<g clipPath="url(#p01-inset)">
				<rect x={cx - r} y={cy - r} width={2 * r} height={2 * r} fill="#e4f0f7" />
				<rect x={wallX} y={cy - r} width={34} height={2 * r} fill="#c9dbe5" stroke="#7fa7bd" strokeWidth={3} />
				<rect x={wallX + 34} y={cy - r} width={r} height={2 * r} fill="#f3efe6" />
				<rect x={tipX - 16} y={cy - r} width={32} height={r + 40} rx={14} fill="#a9b1b7" stroke="#5f676d" strokeWidth={3} />
				<circle cx={tipX} cy={cy + 40} r={16} fill="#a9b1b7" stroke="#5f676d" strokeWidth={3} />
				<Sx x={cx - r * 0.75} y={cy + r * 0.7} text="water" size={34} color={WATER} hand at={ON} />
				<Sx x={wallX + 46} y={cy - r * 0.35} text="glass" size={30} color={INK_SOFT} hand at={ON} />
			</g>
			<circle cx={cx} cy={cy} r={r} fill="none" stroke={INK_SOFT} strokeWidth={4} />
		</g>
	);
};
export const SceneVRA: React.FC = () => {
	const f = useCurrentFrame();
	const cards = [K11.validity, K11.reliability, K11.accuracy];
	const cur = f >= K11.accuracy ? 2 : f >= K11.reliability ? 1 : 0;
	const pv = (i: number) => vis(f, i === 0 ? ON : cards[i], i < 2 ? cards[i + 1] - 14 : undefined, 12);
	const reading = f < K11.touching ? 40.2 : lerp(40.2, 39.7, smooth(prog(f, K11.cooler, 20))) + 0.5 * smooth(prog(f, K11.middle + 10, 20));
	const big = {k: 0.38, base: 900, x: 330};
	const [rx, ry] = readoutAt(big.x, big.base, big.k);
	const tip = flaskPt(big.x, big.base, big.k)(FL.tip[0], FL.tip[1]);
	const Card: React.FC<{i: number; q: string; a: {t: string; at: number; color?: string}[]}> = ({i, q, a}) => {
		if (i !== cur) return null;
		const v = prog(f, cards[i], 12);
		let y = 330;
		return (
			<g opacity={v}>
				<rect x={1080} y={240} width={744} height={170 + 150 * a.filter(ln => f >= ln.at).length} rx={20} fill="#fffaf0" stroke={BLUE} strokeWidth={4} />
				<T x={1104} y={304} w={700} text={q} size={44} color={BLUE} />
				{a.map((ln, j) => { y += 150; return <T key={j} x={1104} y={y} w={700} text={ln.t} size={40} color={ln.color ?? INK} at={ln.at} />; })}
			</g>
		);
	};
	const loopG: RG = {cx: 860, cy: 330, R: 70, r: 15};
	return (
		<Svg>
			<Title text="Judge it: three questions" />
			{['Validity', 'Reliability', 'Accuracy'].map((t, i) => <Chip key={t} x={1080 + i * 250} y={170} text={t} size={34} color={i === cur ? BLUE : '#8d857a'} fill={i === cur ? '#e9f1f8' : '#f1eee7'} ink={i === cur ? BLUE : GREYT} at={i === 0 ? K11.three : cards[i] - 4} />)}
			<Card i={0} q="Validity: does it measure what it was meant to?" a={[{t: 'Heat loss through a covering: supported (same flask, volume, start, place).', at: K11.controls, color: TEAL}, {t: 'Temperature regulation in an animal: not tested.', at: K11.regulates, color: TERRA}]} />
			<Card i={1} q="Reliability: do repeats agree?" a={[{t: 'Spread 0.5 and 0.6 °C; gap 5.8 °C.', at: K11.yes}, {t: 'Use the means.', at: K11.yes + 30}]} />
			<Card i={2} q="Accuracy: how close to the true value?" a={[{t: 'A probe touching the glass reads cooler.', at: K11.touching}, {t: 'Keep the tip in the middle of the water.', at: K11.middle, color: TEAL}]} />
			<g opacity={pv(0)}>
				<PairBench id="p01-s11v" geo={{k: 0.32, base: 880, xb: 250, xw: 620}} />
				<g opacity={prog(f, K11.regulates, 12)}>
					<circle cx={loopG.cx} cy={loopG.cy} r={loopG.R} fill="none" stroke={GREYT} strokeWidth={3} strokeDasharray="8 8" />
					{[0, 1, 2, 3, 4].map(i => { const [x, y] = ringPt(loopG, i); return <circle key={i} cx={x} cy={y} r={loopG.r} fill={CARD} stroke={EDGE} strokeWidth={3} />; })}
					<DrawPath d={`M${loopG.cx - 60},${loopG.cy - 60} L${loopG.cx + 60},${loopG.cy + 60} M${loopG.cx + 60},${loopG.cy - 60} L${loopG.cx - 60},${loopG.cy + 60}`} at={K11.regulates + 10} dur={12} color={TERRA} width={7} />
					<Sx x={loopG.cx} y={loopG.cy + loopG.R + 50} text="no feedback loop" size={32} color={TERRA} anchor="middle" hand at={ON} />
				</g>
			</g>
			<g opacity={pv(1)}>
				<g transform="translate(-590,130)"><DropsTable rowAt={[ON, ON]} meanAt={[ON, ON]} /></g>
				<Chip x={110} y={610} text="spread 0.5" size={40} color={AMBER_INK} ink={INK} at={K11.yes} />
				<Chip x={400} y={610} text="spread 0.6" size={40} color={AMBER_INK} ink={INK} at={K11.yes + 8} />
				<Chip x={110} y={710} text="gap 5.8: far bigger than spread" size={40} color={AMBER_INK} ink={INK} at={K11.yes + 24} />
			</g>
			<g opacity={pv(2)}>
				<Bench x={130} w={420} y={big.base} />
				<Flask x={big.x} base={big.base} k={big.k} id="p01-s11a" />
				<Readout x={rx} y={ry} text={`${t1(reading)} °C`} lead={connectorAt(big.x, big.base, big.k)} glow={pulse(f, K11.cooler, 30)} />
				<line x1={tip[0] + 20} y1={tip[1]} x2={720} y2={560} stroke={INK_SOFT} strokeWidth={3} strokeDasharray="8 6" />
				<circle cx={tip[0]} cy={tip[1]} r={26} fill="none" stroke={INK_SOFT} strokeWidth={4} />
				<ProbeInset cx={860} cy={560} r={190} touch={K11.touching} back={K11.middle} />
				<Sx x={860} y={810} text="probe tip, close up" size={30} color={INK_SOFT} anchor="middle" hand at={ON} />
			</g>
			<Mistake x={1080} y={790} text="more repeats" size={40} at={K11.more} cross={K11.fix} note="repeats don't move the probe" noteW={740} />
			<GTag x={96} y={170} text="Coming up in the Biology playlist: these three words in exam questions" size={30} at={K11.three} />
			<StepRail cur={5} />
			{void AMBER}{void scribbleEllipse}{void mw}{void PL}
		</Svg>
	);
};

// ---------- 12. risk assessment ----------
const K12 = K('risk-assessment', {risk: 'risk assessment', scald: 'can scald', teacher: 'teacher prepares', fifty: 'about fifty', bench: 'stay on the bench', cut: 'break and cut', check: 'check flasks', report: 'report breakages', mop: 'Mop up', slips: 'no one slips', dry: 'connections stay'});
const RC = [96, 640, 960, 1260], RY = 330, RH = 520;
const BK = (() => { const h = 400, k = h / (PL.beaker.box[3] - PL.beaker.box[1]), cy = 620; return {h, k, cy, X: (u: number) => 360 + (u - (PL.beaker.box[0] + PL.beaker.box[2]) / 2) * k, Y: (v: number) => cy + (v - (PL.beaker.box[1] + PL.beaker.box[3]) / 2) * k}; })();
export const SceneRisk: React.FC = () => {
	const f = useCurrentFrame();
	const starts = [ON, K12.cut, K12.mop];
	const ends = [K12.cut, K12.mop, 1e9];
	const geo = {k: 0.3, base: 800, x: 300};
	const rows = [
		{hazard: 'warm water', harm: 'scalds', harmAt: K12.scald, control: 'teacher prepares it, no hotter than about 50 °C; flasks stay on the bench', ctlAt: K12.teacher, pic: <g>
			<PicH p={PL.beaker} cx={360} cy={BK.cy} h={BK.h} />
			<rect x={BK.X(BKR.x0) + 6} y={BK.Y(1060)} width={(BKR.x1 - BKR.x0) * BK.k - 12} height={(BKR.floor - 1060) * BK.k} rx={10} fill="#f2b58f" opacity={0.5} />
			<EvapDots pts={[[BK.X(800), BK.Y(1040)], [BK.X(1050), BK.Y(1030)], [BK.X(1300), BK.Y(1045)]]} at={0} r={10} o={0.7} />
			<Chip x={110} y={344} text="≤ 50 °C" size={44} color={WARM} ink={INK} at={K12.fifty} />
		</g>},
		{hazard: 'glassware', harm: 'cuts', harmAt: K12.cut + 10, control: "check for chips; report breaks; don't pick up broken glass", ctlAt: K12.check, pic: <g>
			<PicH p={PL.conical} cx={360} cy={600} h={470} />
			<DrawPath d={scribbleEllipse(360, 600 + (200 - 1023.5) * (470 / 1719), 90, 30, 4, 1.15)} at={K12.check + 10} dur={16} color={AMBER} width={5} />
		</g>},
		{hazard: 'spilt water', harm: 'slips; wet electrical leads', harmAt: K12.slips, control: 'mop up at once; keep the connections and the logger dry', ctlAt: K12.mop + 20, pic: <g>
			<Bench x={110} w={500} y={geo.base} />
			<Flask x={geo.x} base={geo.base} k={geo.k} id="p01-s12" />
			<ellipse cx={180} cy={geo.base + 4} rx={80 * (1 - 0.8 * smooth(prog(f, K12.mop + 30, 40)))} ry={14} fill="#9fcbe6" stroke={WATER} strokeWidth={3} />
			{(() => { const c = connectorAt(geo.x, geo.base, geo.k); return <g><Readout x={520} y={380} text="40.2 °C" size={40} lead={c} /><g opacity={prog(f, K12.dry, 12)}><path d={`M${262},${geo.base + 18} L${262},${geo.base + 30} L${c[0]},${geo.base + 30} L${c[0]},${geo.base + 18}`} fill="none" stroke={GREENC} strokeWidth={5} /><Sx x={(262 + c[0]) / 2} y={geo.base + 48} text="kept apart" size={30} color={GREENC} anchor="middle" hand at={ON} /></g></g>; })()}
		</g>},
	];
	const chips = ['warm water', 'glass'];
	return (
		<Svg>
			<Title text="Risk assessment" />
			{chips.map((c, i) => <GTag key={c} x={96 + i * 240} y={170} text={c} size={30} at={ends[i]} />)}
			<rect x={96} y={250} width={1728} height={72} rx={12} fill="#f1ebdf" stroke="rgba(60,45,20,0.45)" strokeWidth={2.5} />
			{['', 'Hazard', 'Harm', 'Control'].map((h, c) => <Sx key={c} x={RC[c] + 22} y={300} text={h} size={36} color={INK} weight={800} at={ON} />)}
			<rect x={96} y={RY} width={1728} height={RH} rx={12} fill={CARD} stroke="rgba(60,45,20,0.35)" strokeWidth={2} />
			{RC.slice(1).map((x, i) => <line key={i} x1={x} x2={x} y1={250} y2={RY + RH} stroke="rgba(60,45,20,0.25)" strokeWidth={2} />)}
			{rows.map((r, i) => {
				const v = vis(f, starts[i], ends[i], 14);
				if (v <= 0.01) return null;
				return (
					<g key={i} opacity={v}>
						{r.pic}
						<T x={RC[1] + 22} y={RY + 100} w={RC[2] - RC[1] - 40} text={r.hazard} size={52} color={TERRA} />
						<T x={RC[2] + 22} y={RY + 100} w={RC[3] - RC[2] - 40} text={r.harm} size={50} color={INK} at={r.harmAt} />
						<T x={RC[3] + 22} y={RY + 100} w={1824 - RC[3] - 44} text={r.control} size={48} color={INK} at={r.ctlAt} />
					</g>
				);
			})}
			<Chip x={96} y={870} text="follow your school's risk assessment" size={40} color={TERRA} ink={INK} />
			<StepRail cur={6} />
			{void SideHeat}{void PicH}{void VIOLET}{void Readout}
		</Svg>
	);
};
