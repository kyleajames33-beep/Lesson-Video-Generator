// Y11 Chem M2 V17 scenes 6 to 10: results and the P x V check (table beside the stepping syringe; the PV column
// drifts down), the curve and the straight line (coded graphs: P against V curves; P against 1/V is close to a straight
// line), the clue (the fitted line meets the P axis at about 4 kPa; the tube zoom with hidden gas; the leak check), a
// two-state calculation, and units with the memory line.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {DATA, K, dur} from './common';
import {COND, HEAD, WallViews, vol5} from './s1';
import {
	AMB_T, Axes, Chip, CondStrip, Fade, Fn, Framed, GivensCard, GREY_T, HID, INK, Logger, NAVY_T, P_T, PV_T, PenArrow, PenRing, Pts, RED_T, Rich, Sensor, Sx, SVG, Syringe, TEAL_T, Tag, TaskStrip,
	TickMark, Tube, V_T, Cable, gX, gY, lerp, logSocket, prog, sealAt, sensorGeo, smooth, syrBox, syrGeo, useRun,
} from './parts';
import type {GraphG, Seg, SyrG} from './parts';

const nozzle = (g: SyrG): [number, number] => [g.X(1833), g.Y(505)];
const PTS_V: [number, number][] = DATA.V.map((v, i) => [v, DATA.P[i]]);
const PTS_I: [number, number][] = DATA.V.map((v, i) => [1 / v, DATA.P[i]]);
const fit = (x: number) => 9618 * x + DATA.icpt;

// ---------- 6. results and the P x V check ----------
const K6 = K('results-pv', {here: 'Here are some', as: 'As the volume', climbs: 'pressure climbs from', mult: 'multiply each pair', stays: 'stays close to', drifts: 'drifts down a', two: 'about two percent', hold: 'Hold on to', clue: "it's a clue"});
const G6: SyrG = syrGeo(40, 360, 150);
const B6 = syrBox(G6);
const rowAt = (i: number) => K6.as + i * 36;
const mL6 = (f: number) => { let m = 100; DATA.V.forEach((v, i) => { if (f >= rowAt(i)) m = v; }); return m; };
const CFG6: BoxConfig = {seed: 161, frames: dur('results-pv'), w: B6.w, h: B6.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 12}], speed: 30, volume: Array.from({length: Math.ceil(dur('results-pv') / 5) + 1}, (_, i) => [i * 5, vol5(mL6(i * 5 - 10))] as const)};
const fmtK = (n: number) => (n >= 10000 ? '10 000' : String(n).replace(/(\d)(\d{3})$/, '$1 $2'));
export const SceneResults: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG6);
	const cx = [820, 1150, 1480];
	const last = DATA.V.reduce((a, _, i) => (f >= rowAt(i) ? i : a), 0);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<Syringe g={G6} run={run} k="O2" u={5} id="s6" cap={false} />
			<Logger g={{x: 120, y: 600, h: 220}} text={DATA.P[last].toFixed(1) + ' kPa'} />
			<Sx x={sealAt(G6, vol5(mL6(f)) * B6.w)} y={G6.Y(366) - 30} text={mL6(f).toFixed(1) + ' mL'} size={34} color={V_T} anchor="middle" weight={800} at={-1000} />
			<Sx x={cx[0]} y={260} text="V (mL)" size={38} color={V_T} weight={800} at={-1000} />
			<Sx x={cx[1]} y={260} text="P (kPa)" size={38} color={P_T} weight={800} at={-1000} />
			<Sx x={cx[2]} y={260} text="P × V (kPa mL)" size={38} color={PV_T} weight={800} at={K6.mult} />
			<line x1={800} x2={1824} y1={280} y2={280} stroke={INK} strokeWidth={3} />
			{DATA.V.map((v, i) => (
				<g key={i}>
					<Sx x={cx[0]} y={336 + i * 64} text={v.toFixed(1)} size={40} color={V_T} weight={800} at={rowAt(i)} />
					<Sx x={cx[1]} y={336 + i * 64} text={DATA.P[i].toFixed(1)} size={40} color={P_T} weight={800} at={rowAt(i) + 4} />
					<Sx x={cx[2]} y={336 + i * 64} text={fmtK(DATA.PV[i])} size={40} color={PV_T} weight={800} at={K6.mult + i * 8} />
				</g>
			))}
			<PenArrow a={[1760, 320]} b={[1760, 660]} at={K6.drifts} color={HID} bend={0} width={6} />
			<Tag x={1200} y={740} t="−2%: not quite constant" at={K6.two} color={HID} size={42} />
			<PenRing cx={cx[2] + 70} cy={336 + 5 * 64 - 12} rx={100} ry={36} at={K6.hold} color={HID} />
			<Sx x={800} y={830} text="illustrative data" size={30} color={INK} weight={700} at={-1000} />
			{void K6.here}{void K6.climbs}{void K6.stays}{void K6.clue}
		</SVG>
	);
};

// ---------- 7. the curve and the straight line ----------
const K7 = K('curve-and-line', {first: 'First, the graph', pv: 'Pressure against volume', trouble: 'The trouble is', lots: 'lots of relationships', so: 'So plot pressure', one: 'one over volume', if: 'If pressure is', straight: 'straight line through', our: 'And our points', line: 'to a straight'});
const GA: GraphG = {x: 170, y: 430, w: 640, h: 360, xMin: 40, xMax: 110, yMax: 220};
const GB: GraphG = {x: 1080, y: 430, w: 680, h: 360, xMin: 0, xMax: 0.022, yMax: 220};
export const SceneGraphs: React.FC = () => {
	const xs = [380, 560, 740, 920, 1100, 1280];
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<Sx x={96} y={226} text="V (mL)" size={30} color={V_T} weight={800} at={-1000} />
			<Sx x={96} y={268} text="P (kPa)" size={30} color={P_T} weight={800} at={-1000} />
			<Sx x={96} y={310} text="1/V (mL⁻¹)" size={30} color={INK} weight={800} at={K7.one} />
			{DATA.V.map((v, i) => (
				<g key={i}>
					<Sx x={xs[i]} y={226} text={v.toFixed(1)} size={30} color={V_T} weight={700} at={-1000} />
					<Sx x={xs[i]} y={268} text={DATA.P[i].toFixed(1)} size={30} color={P_T} weight={700} at={-1000} />
					<Sx x={xs[i]} y={310} text={DATA.inv[i]} size={30} color={INK} weight={700} at={K7.one + i * 5} />
				</g>
			))}
			<Axes g={GA} xLabel="V (mL)" yLabel="P (kPa)" xTicks={[50, 70, 90, 110]} yTicks={[0, 100, 200]} at={-1000} />
			<Pts g={GA} pts={PTS_V} at={K7.pv} />
			<Fn g={GA} fn={x => 10200 / (x + 2)} a={48} b={102} at={K7.pv + 50} color={P_T} />
			<Tag x={GA.x + 420} y={GA.y + 70} t="curve" at={K7.pv + 60} color={P_T} size={40} />
			<Fn g={GA} fn={x => 260 - 1.9 * x + 0.004 * x * x} a={48} b={102} at={K7.lots} out={K7.so} color={GREY_T} dash="12 8" width={4} />
			<Fn g={GA} fn={x => 420 * Math.exp(-x / 55)} a={48} b={102} at={K7.lots + 10} out={K7.so} color={GREY_T} dash="12 8" width={4} />
			<Tag x={GA.x + 60} y={GA.y + GA.h + 130} t="a curve: hard to test" at={K7.lots + 10} color={GREY_T} size={36} />
			<Axes g={GB} xLabel="1/V (mL⁻¹)" yLabel="P (kPa)" xTicks={[0, 0.01, 0.02]} yTicks={[0, 100, 200]} xFmt={v => v.toFixed(2)} at={K7.one} />
			<Fn g={GB} fn={x => 10000 * x} a={0} b={0.021} at={K7.straight} color={V_T} dash="14 9" width={4} />
			<Tag x={GB.x + 60} y={GB.y + 60} t="prediction" at={K7.straight + 10} color={V_T} size={36} />
			<Pts g={GB} pts={PTS_I} at={K7.our} />
			<Fn g={GB} fn={fit} a={0} b={0.021} at={K7.line} color={NAVY_T} />
			<Tag x={GB.x + 240} y={GB.y + GB.h + 130} t="very close to straight" at={K7.line + 8} color={NAVY_T} size={38} />
			{void K7.first}{void K7.trouble}{void K7.if}
		</SVG>
	);
};

// ---------- 8. the clue: hidden gas in the tube ----------
const K8 = K('hidden-gas', {now: 'Now the clue', look: 'Look closely', above: 'a little above', one: 'One likely cause', drift: 'the drift in', air: 'air inside the', real: 'the real volume', use: 'Use a short', add: 'add it on', leak: 'a tiny leak', check: 'To check, hold', fall: "reading doesn't fall"});
const GZ: GraphG = {x: 200, y: 260, w: 980, h: 560, xMin: 0, xMax: 0.022, yMax: 220};
const G8: SyrG = syrGeo(40, 380, 200);
const B8 = syrBox(G8);
const CFG8: BoxConfig = {seed: 181, frames: dur('hidden-gas'), w: B8.w, h: B8.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 12}], speed: 30, volume: 1};
export const SceneHidden: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG8);
	const a = 1 - prog(f, K8.air - 10, 16), b = prog(f, K8.air - 4, 16);
	const nz = nozzle(G8);
	const port: [number, number] = [nz[0] + 330, nz[1]];
	const s = sensorGeo(port, 200);
	const esc = prog(f, K8.leak + 6, 30);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<g opacity={a}>
				<Axes g={GZ} xLabel="1/V (mL⁻¹)" yLabel="P (kPa)" xTicks={[0, 0.01, 0.02]} yTicks={[0, 50, 100, 150, 200]} xFmt={v => v.toFixed(2)} />
				<Pts g={GZ} pts={PTS_I} at={-1000} />
				<Fn g={GZ} fn={fit} a={0} b={0.021} at={-1000} color={NAVY_T} />
				<PenRing cx={gX(GZ, 0)} cy={gY(GZ, DATA.icpt)} rx={40} ry={30} at={K8.above} color={HID} />
				<Tag x={gX(GZ, 0) + 90} y={gY(GZ, DATA.icpt) - 110} t="≈ 4 kPa: not zero" at={K8.above + 6} color={HID} size={42} />
				<Rich x={1260} y={360} segs={[{t: 'P × V: ', c: INK}, {t: '10 000 → 9 810', c: PV_T}]} size={40} at={K8.drift - 6} />
				<PenArrow a={[1500, 390]} b={[1500, 480]} at={K8.drift} color={HID} bend={0} width={6} />
				<Tag x={1260} y={540} t="drifts down" at={K8.drift + 6} color={HID} size={40} />
			</g>
			<g opacity={b}>
				<Syringe g={G8} run={run} k="O2" u={6} id="s8" cap={false} />
				<Tube a={nz} b={port} w={56} />
				{/* two particles of gas the syringe scale can't see */}
				{[[0.35, -8], [0.7, 10]].map(([t, dy], i) => <circle key={i} cx={lerp(nz[0], port[0], t)} cy={nz[1] + dy} r={11} fill={HID} stroke={INK} strokeWidth={2.5} />)}
				<circle cx={lerp(port[0] + 10, port[0] + 60, esc)} cy={port[1] - 30 - 80 * esc} r={10} fill="#e8a2a0" stroke={INK} strokeWidth={2} opacity={f >= K8.leak + 6 && esc < 0.98 ? 1 : 0} />
				<Sensor port={port} h={200} />
				<Cable a={s.cable} b={logSocket({x: 1460, y: 650, h: 200})} />
				<Logger g={{x: 1460, y: 650, h: 200}} text="196.2 kPa" />
				<Tag x={nz[0] - 40} y={nz[1] - 80} t="gas the scale can't see" at={K8.air} color={HID} size={40} />
				<Sx x={40} y={340} text="illustrative data: generated with 2 mL hidden in the tube" size={28} color={INK} weight={700} at={K8.air} />
				<Sx x={sealAt(G8, B8.w)} y={G8.Y(663) + 50} text="reading 50.0 mL" size={34} color={V_T} anchor="middle" weight={800} at={K8.real} />
				<Sx x={sealAt(G8, B8.w)} y={G8.Y(663) + 92} text="real ≈ 52 mL" size={34} color={V_T} anchor="middle" weight={800} at={K8.real + 8} />
				<Chip x={40} y={720} segs={[{t: 'fix: a short, narrow tube'}]} at={K8.use} size={34} color={TEAL_T} />
				<Chip x={40} y={790} segs={[{t: 'or V(real) = V(reading) + V(tube)'}]} at={K8.add} size={34} color={TEAL_T} />
				<Tag x={port[0] - 60} y={port[1] - 150} t="or a leak?" at={K8.leak} color={TEAL_T} size={40} />
				<Chip x={40} y={870} segs={[{t: 'leak check: hold still, P must not fall'}]} at={K8.fall - 20} size={34} color={INK} />
				<TickMark x={1800} y={700} at={K8.fall} />
			</g>
			{void K8.now}{void K8.look}{void K8.one}{void K8.check}{void smooth}{void AMB_T}
		</SVG>
	);
};

// ---------- 9. a two-state calculation ----------
const K9 = K('two-state-calc', {now: 'Now a two-state', sealed: 'A sealed syringe', pushed: 'pushed in slowly', what: "What's the new", temp: 'The temperature and', re: 'Rearranged, V two', thats: "That's a hundred times", forty: 'forty point zero', up: 'Pressure went up', checks: 'That checks out'});
const G9: SyrG = syrGeo(96, 760, 150);
const LOG9 = {x: 1500, y: 730, h: 180};
/** Pressure-sensor gas port between the syringe nozzle and the logger. */
const SENS9: [number, number] = [860, 830];
const B9 = syrBox(G9);
const CFG9: BoxConfig = {seed: 191, frames: dur('two-state-calc'), w: B9.w, h: B9.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 10}], speed: 30, volume: [[0, vol5(60)], [K9.pushed, vol5(60)], [K9.pushed + 60, vol5(40)]]};
const GIV9: Seg[][] = [[{t: 'state 1: ', c: INK}, {t: 'P_1 = 100.0 kPa', c: P_T}, {t: ', ', c: INK}, {t: 'V_1 = 60.0 mL', c: V_T}], [{t: 'state 2: ', c: INK}, {t: 'P_2 = 150.0 kPa', c: P_T}, {t: ', ', c: INK}, {t: 'V_2 = ?', c: V_T}]];
export const SceneCalc: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG9);
	const pushed = f >= K9.pushed + 60;
	const vLab: Seg[] = f < K9.pushed ? [{t: '60.0 mL', c: V_T}] : f < K9.forty ? [{t: 'V_2 = ?', c: V_T}] : [{t: '40.0 mL', c: V_T}];
	const state: Seg[] = !pushed ? [{t: 'state 1: ', c: INK}, {t: '100.0 kPa', c: P_T}, {t: ', ', c: INK}, {t: '60.0 mL', c: V_T}] : [{t: 'state 2: ', c: INK}, {t: '150.0 kPa', c: P_T}, {t: ', ', c: INK}, {t: f < K9.forty ? 'V_2 = ?' : '40.0 mL', c: V_T}];
	const nz = nozzle(G9);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<TaskStrip text="Find V₂" y={190} at={K9.sealed} />
			<Rich x={96} y={330} segs={[{t: 'P_1V_1 = P_2V_2', c: PV_T}, {t: '   (constant T, n)'}]} size={48} at={K9.temp - 10} />
			<GivensCard x={96} y={370} w={800} lines={GIV9} size={40} lh={62} />
			<g opacity={prog(f, K9.what, 12) * (1 - prog(f, K9.re, 12))}><Rich x={960} y={430} segs={[{t: 'V_2 = ?', c: V_T}]} size={72} /></g>
			<g opacity={prog(f, K9.pushed, 12) * (1 - prog(f, K9.re - 10, 12))}><Rich x={960} y={520} segs={[{t: 'P: 100.0 → 150.0 kPa', c: P_T}]} size={52} /><Rich x={960} y={590} segs={[{t: 'same gas, same T', c: TEAL_T}]} size={44} /></g>
			<Rich x={960} y={410} segs={[{t: 'V_2 = P_1V_1 ÷ P_2'}]} size={48} at={K9.re} />
			<Rich x={960} y={490} segs={[{t: '= 100.0 × 60.0 ÷ 150.0'}]} size={48} at={K9.thats} />
			<Framed x={950} y={590} segs={[{t: '= '}, {t: '40.0 mL', c: V_T}]} at={K9.forty} size={56} />
			<Chip x={1380} y={545} segs={[{t: 'P ↑ so V ↓'}]} at={K9.up} size={40} color={TEAL_T} />
			<Chip x={960} y={640} segs={[{t: '150.0 × 60.0 ÷ 100.0 = 90.0 mL'}]} at={K9.up + 20} size={36} color={RED_T} strike={K9.checks} />
			<Tag x={960} y={752} t="ratio flipped: V can't grow" at={K9.checks + 8} color={RED_T} size={38} />
			{/* the sealed syringe: gas tube to the pressure sensor, sensor cable to the logger; the reading changes as the plunger is pushed */}
			<Tube a={nz} b={SENS9} />
			<Sensor port={SENS9} h={90} />
			<Cable a={sensorGeo(SENS9, 90).cable} b={logSocket(LOG9)} />
			<Logger g={LOG9} text={pushed ? '150.0 kPa' : '100.0 kPa'} />
			<Syringe g={G9} run={run} k="O2" u={5} id="s9" cap={false} />
			<Rich x={sealAt(G9, run.wallX[Math.min(run.frames - 1, f)])} y={G9.Y(366) - 22} segs={vLab} size={36} anchor="middle" />
			<Rich x={96} y={690} segs={state} size={40} />
			{void K9.now}{void K9.what}
		</SVG>
	);
};

// ---------- 10. units and the memory line ----------
const K10 = K('units-memory', {so: 'So here\'s a way', half: 'half the room', calc: 'For the calculation', any: 'any units work', both: 'both sides use', notice: 'And notice that', yet: 'nothing to convert'});
export const AID17: Seg[] = [{t: 'Half the room, ', c: V_T}, {t: 'twice the hits.', c: P_T}];
export const MemoryCard17: React.FC<{x: number; y: number; w: number; h: number; size?: number; at?: number}> = ({x, y, w, h, size = 60, at = -1000}) => (
	<Fade at={at}>
		<rect x={x} y={y} width={w} height={h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
		<Sx x={x + 26} y={y + 40} text="memory aid" size={30} color={INK} hand at={-1000} />
		<Rich x={x + w / 2} y={y + h / 2 + size * 0.5} segs={AID17} size={size} anchor="middle" hand weight={700} />
	</Fade>
);
const CFG10: BoxConfig[] = [
	{seed: 201, frames: dur('units-memory'), w: 760, h: 300, species: [{id: 'g', r: 5, mass: 32}], initial: [{species: 'g', count: 12}], speed: 30},
	{seed: 203, frames: dur('units-memory'), w: 380, h: 300, species: [{id: 'g', r: 5, mass: 32}], initial: [{species: 'g', count: 12}], speed: 30},
];
export const SceneUnits: React.FC = () => {
	const runs = CFG10.map(c => useRun(c));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<MemoryCard17 x={160} y={190} w={1600} h={190} at={K10.half - 10} />
			<WallViews runs={runs} from={0} y={470} scale={0.6} x0={160} counters={false} id="w10" />
			<Chip x={1100} y={460} segs={[{t: 'mL with mL', c: V_T}]} at={K10.any} size={40} color={V_T} />
			<Chip x={1100} y={540} segs={[{t: 'kPa with kPa', c: P_T}]} at={K10.any + 8} size={40} color={P_T} />
			<Chip x={1100} y={620} segs={[{t: 'L with L', c: V_T}]} at={K10.any + 16} size={40} color={V_T} />
			<Tag x={1100} y={760} t="units must match on both sides" at={K10.both} color={V_T} size={40} />
			<Chip x={160} y={760} segs={[{t: "T: not in Boyle's law (yet)"}]} at={K10.notice} size={38} color={INK} />
			{void K10.so}{void K10.calc}{void K10.yet}{void GREY_T}
		</SVG>
	);
};
