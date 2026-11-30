// Y11 Chem M2 V17 scenes 1 to 5: the hook (opens on chem-y11-m2-v16's real final frame, imported read-only; the
// syringe returns to 100 mL and the data logger joins it; the plunger is pushed to 50 mL; prediction), twice the hits
// (two wall-patch windows, 100 mL and 50 mL, each a particle-box run; the hits on each wall are counted from its run),
// P x V stays the same (the volume slider drives the run's piston; ideal readouts and the PV table), why T and n must
// stay fixed (three runs: warmed, leaking, squeezed fast), and the investigation rig (syringe, tube, pressure sensor,
// logger; the plunger steps 10 mL at a time).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {G16, V16Final} from '../chem-y11-m2-v16/final';
import {AID16} from '../chem-y11-m2-v16/s2';
import {K, dur, hold} from './common';
import {
	AMB_T, Chip, CondStrip, Countdown, Fade, Framed, GREEN_T, GREY_T, GasWin, HID, INK, Logger, NAVY_T, P_T, PAPER, PV_T, PenArrow, PenRing, Rich, Sensor, Sx, SVG, Syringe, TEAL_T, Tag, TickMark, Tube,
	V_T, Write, Cable, hitsAt, lerp, logSocket, prog, sealAt, sensorGeo, smooth, syrBox, syrGeo, useRun,
} from './parts';
import type {SyrG} from './parts';

export const HEAD = "Boyle's law";
export const COND = 'T = 25 °C (steady)';
const BOX = syrBox(G16);
const nozzle = (g: SyrG): [number, number] => [g.X(1833), g.Y(505)];
const sealOf = (g: SyrG, vol: number, b = syrBox(g)) => sealAt(g, vol * b.w);

// ---------- 1. hook and prediction ----------
const K1 = K('hook-prediction', {here: "Here's that sealed", hundred: 'a hundred millilitres', last: 'Last time, every', now: 'Now we change', keep: 'Keep the temperature', push: 'push the plunger', fifty: 'fifty millilitres', quick: 'quick prediction', same: 'stay the same', halve: 'halve,', double: 'or double'});
export const G1: SyrG = syrGeo(100, 400, 300);
const CFG1: BoxConfig = {seed: 111, frames: dur('hook-prediction'), w: BOX.w, h: BOX.h, species: [{id: 'g', r: 5, mass: 32}], initial: [{species: 'g', count: 12}], speed: 30, volume: [[0, 1], [10, 1], [44, 2], [K1.push, 2], [K1.push + 60, 1]]};
export const LOG1 = {x: 1440, y: 420, h: 230};
/** Scene 1's pressure-sensor gas port: above the logger, the sensor's cable dropping to the logger socket. */
const SENS1: [number, number] = [1470, 330];
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG1);
	const u = smooth(prog(f, 6, 34));
	const g = syrGeo(lerp(G16.x, G1.x, u), lerp(G16.y, G1.y, u), 300);
	const h = hold('hook-prediction');
	const pushed = prog(f, K1.push + 30, 20);
	// the rig joins once the plunger is back at 100 mL (frame 44), so the logger never shows 100 kPa beside 50 mL
	const logO = prog(f, 44, 20);
	const nz = nozzle(g);
	const sens = sensorGeo(SENS1, 90);
	return (
		<SVG>
			{/* chem-y11-m2-v16's final frame for the first frames, then this scene's layout */}
			{f < 16 ? <g opacity={1 - prog(f, 0, 16)}><V16Final /></g> : null}
			<g opacity={prog(f, 0, 16)}>
				<Write x={96} y={150} text={HEAD} at={K1.here} size={60} color={INK} cps={40} />
				<CondStrip text={COND} />
				<Syringe g={g} run={run} k="O2" u={7} id="s1" cap={false} ghostWall={f > 44 && f < K1.push + 40 ? BOX.w : undefined} />
				{/* gas tube from the nozzle to the pressure sensor's port; the sensor's cable to the logger (as in scene 5) */}
				<Tube a={nz} b={SENS1} o={logO} />
				<g transform={`translate(${(1 - logO) * 200},0)`}>
					<Sensor port={SENS1} h={90} o={logO} />
					<Cable a={sens.cable} b={logSocket(LOG1)} o={logO} />
					<Logger g={LOG1} text={f < 44 ? '? kPa' : pushed > 0.5 ? '? kPa' : '100 kPa'} o={logO} />
				</g>
				<PenRing cx={LOG1.x + 190} cy={LOG1.y + 90} rx={150} ry={60} at={K1.push + 50} color={P_T} />
				<Chip x={sealOf(g, 2)} y={g.Y(366) - 80} segs={[{t: '100 mL'}]} at={K1.hundred} out={K1.push} size={40} color={V_T} anchor="middle" />
				<Chip x={sealOf(g, 1)} y={g.Y(366) - 80} segs={[{t: '50 mL'}]} at={K1.push + 50} size={40} color={V_T} anchor="middle" />
				<Tag x={g.X(1420)} y={g.Y(366) - 24} t="sealed: same particles" at={K1.hundred + 10} color={V_T} size={40} />
				<Fade at={K1.last} out={K1.keep}>
					<rect x={500} y={190} width={880} height={90} rx={18} fill="#fffaf0" stroke={INK} strokeWidth={3} />
					<Rich x={940} y={250} segs={AID16} size={40} anchor="middle" hand weight={700} />
					<Sx x={1400} y={250} text="last time" size={30} color={INK} weight={700} at={-1000} />
				</Fade>
				<Chip x={1440} y={700} segs={[{t: 'same'}]} at={K1.same} size={42} color={INK} />
				<Chip x={1610} y={700} segs={[{t: 'halve'}]} at={K1.halve} size={42} color={INK} />
				<Chip x={1440} y={790} segs={[{t: 'double'}]} at={K1.double} size={42} color={INK} />
				<Rich x={100} y={820} segs={[{t: 'V = ', c: INK}, {t: pushed > 0.5 ? '50 mL' : '100 mL', c: V_T}, {t: '     P = ', c: INK}, {t: pushed > 0.5 ? '? kPa' : '100 kPa', c: P_T}, {t: '     T = 25 °C', c: NAVY_T}]} size={52} at={K1.hundred} />
				<Sx x={100} y={910} text="Pressure at 50 mL: same, halve or double?" size={40} color={INK} weight={700} at={K1.quick} />
				{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1720} y={830} r={56} /> : null}
			</g>
			{void K1.now}{void K1.fifty}
		</SVG>
	);
};

// ---------- 2. twice as many hits ----------
const K2 = K('twice-the-hits', {doubles: 'It doubles,', why: "Here's why", hitting: 'particles hitting the', squeezing: "Squeezing doesn't change", speed: 'same average speed', hard: 'just as hard', half: 'share half the', twice: 'twice as many are', patch: 'That patch gets', doubles2: 'the pressure doubles'});
const WY = 300, WH = 400;
const CFG2: BoxConfig[] = [
	{seed: 121, frames: dur('twice-the-hits'), w: 760, h: WH, species: [{id: 'g', r: 5, mass: 32}], initial: [{species: 'g', count: 12}], speed: 30},
	{seed: 123, frames: dur('twice-the-hits'), w: 380, h: WH, species: [{id: 'g', r: 5, mass: 32}], initial: [{species: 'g', count: 12}], speed: 30},
];
export const WallViews: React.FC<{runs: ReturnType<typeof useRun>[]; from: number; y?: number; scale?: number; x0?: number; counters?: boolean; id: string}> = ({runs, from, y = WY, scale = 1, x0 = 100, counters = true, id}) => {
	const f = useCurrentFrame();
	const xs = [x0, x0 + 900 * scale];
	return (
		<g>
			{runs.map((r, i) => (
				<g key={i}>
					<GasWin run={r} x={xs[i]} y={y} k="O2" u={8 * scale} id={id + i} fill="#dfeaf6" frame scale={scale} />
					<rect x={xs[i] + r.config.w * scale - 7} y={y} width={14} height={WH * scale} fill={P_T} />
					<Sx x={xs[i]} y={y - 18} text={i === 0 ? '100 mL' : '50 mL'} size={Math.max(30, 40 * scale)} color={V_T} weight={800} at={-1000} />
					{counters ? <Sx x={xs[i]} y={y + WH * scale + 60} text={'hits on the red wall: ' + Math.max(0, hitsAt(r, f) - hitsAt(r, from))} size={40} color={P_T} weight={800} at={from} /> : null}
				</g>
			))}
		</g>
	);
};
export const SceneHits: React.FC = () => {
	const f = useCurrentFrame();
	const runs = CFG2.map(c => useRun(c));
	const bars = prog(f, K2.patch, 16);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<Framed x={560} y={252} segs={[{t: 'at 50 mL: '}, {t: '200 kPa', c: P_T}]} at={K2.doubles} size={44} />
			<WallViews runs={runs} from={K2.hitting} id="w2" />
			<Tag x={100} y={850} t="same T: same speed" at={K2.speed} color={V_T} size={40} />
			<Fade at={K2.hard}>
				<Sx x={100} y={920} text="push per hit" size={32} color={INK} weight={700} at={-1000} />
				<rect x={300} y={896} width={240} height={32} rx={6} fill="#f2b4ae" stroke={P_T} strokeWidth={3} />
				<rect x={1000} y={896} width={240} height={32} rx={6} fill="#f2b4ae" stroke={P_T} strokeWidth={3} />
				<Tag x={560} y={922} t="each push the same" at={K2.hard + 4} color={P_T} size={38} />
			</Fade>
			<Tag x={1300} y={850} t="hits per second × 2" at={K2.patch} color={P_T} size={44} />
			<PenRing cx={1240} cy={WY + WH + 46} rx={250} ry={44} at={K2.patch + 6} color={P_T} />
			<g opacity={bars}>
				<rect x={1560} y={WY + WH - 120} width={90} height={120} fill="#f2b4ae" stroke={P_T} strokeWidth={3} />
				<rect x={1690} y={WY + WH - 240} width={90} height={240} fill="#f2b4ae" stroke={P_T} strokeWidth={3} />
				<Sx x={1605} y={WY + WH + 40} text="100" size={34} color={P_T} anchor="middle" weight={800} at={-1000} />
				<Sx x={1735} y={WY + WH + 40} text="200" size={34} color={P_T} anchor="middle" weight={800} at={-1000} />
				<Sx x={1670} y={WY + WH + 80} text="kPa" size={30} color={P_T} anchor="middle" weight={800} at={-1000} />
			</g>
			{void K2.why}{void K2.squeezing}{void K2.half}{void K2.twice}{void K2.doubles2}
		</SVG>
	);
};

// ---------- 3. P x V stays the same ----------
const K3 = K('pv-constant', {keep: 'Keep going', squeeze: 'Squeeze it to', four: 'to four hundred', spread: 'spread out to', fifty: 'to fifty', whenever: 'Whenever the volume', inverse: 'inverse proportion', times: 'pressure times volume', ten: 'here ten thousand', boyle: "That's Boyle's law", p1: 'P one V'});
export const G3: SyrG = syrGeo(80, 250, 250);
const B3 = syrBox(G3);
/** Volume to run volume: 200 mL sits near the barrel's open end (native seal at about 660). */
const VOL = (mL: number) => (mL * (940 / 200)) / (1600 - 1262);
const vAt = (f: number) => {
	const k: [number, number][] = [[0, 50], [K3.squeeze, 50], [K3.squeeze + 70, 25], [K3.spread, 25], [K3.spread + 90, 200]];
	for (let i = 0; i + 1 < k.length; i++) if (f < k[i + 1][0]) return lerp(k[i][1], k[i + 1][1], smooth((f - k[i][0]) / Math.max(1, k[i + 1][0] - k[i][0])));
	return 200;
};
const CFG3: BoxConfig = {seed: 131, frames: dur('pv-constant'), w: B3.w, h: B3.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 12}], speed: 30, volume: Array.from({length: Math.ceil(dur('pv-constant') / 5) + 1}, (_, i) => [i * 5, VOL(vAt(i * 5))] as const)};
const ROWS3: {v: string; p: string; at: number}[] = [{v: '100', p: '100', at: -1000}, {v: '50', p: '200', at: -1000}, {v: '25', p: '400', at: K3.four}, {v: '200', p: '50', at: K3.fifty}];
export const ScenePV: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG3);
	const V = vAt(f), P = 10000 / V;
	const sx = (v: number) => 140 + (v / 200) * 960;
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<Syringe g={G3} run={run} k="O2" u={7} id="s3" />
			{/* the volume slider */}
			<line x1={sx(0)} x2={sx(200)} y1={590} y2={590} stroke={INK} strokeWidth={6} strokeLinecap="round" />
			{[25, 50, 100, 200].map(t => <g key={t}><line x1={sx(t)} x2={sx(t)} y1={574} y2={606} stroke={INK} strokeWidth={4} /><Sx x={sx(t)} y={648} text={t + ' mL'} size={32} color={V_T} anchor="middle" weight={700} at={-1000} /></g>)}
			<circle cx={sx(V)} cy={590} r={20} fill="#bcd3ee" stroke={V_T} strokeWidth={5} />
			{/* live readouts (ideal values) */}
			<Rich x={1220} y={300} segs={[{t: 'V = ', c: INK}, {t: V.toFixed(0) + ' mL', c: V_T}]} size={56} />
			<Rich x={1220} y={375} segs={[{t: 'P = ', c: INK}, {t: P.toFixed(0) + ' kPa', c: P_T}]} size={56} />
			<Rich x={1220} y={450} segs={[{t: 'P × V = ', c: INK}, {t: '10 000 kPa mL', c: PV_T}]} size={52} />
			<Tag x={1520} y={520} t="never changes" at={K3.times} color={PV_T} size={40} />
			<PenRing cx={1520} cy={434} rx={320} ry={46} at={K3.times + 6} color={PV_T} />
			{/* the PV table */}
			<Sx x={1220} y={590} text="V (mL)" size={34} color={V_T} weight={800} at={-1000} />
			<Sx x={1400} y={590} text="P (kPa)" size={34} color={P_T} weight={800} at={-1000} />
			<Sx x={1590} y={590} text="P × V" size={34} color={PV_T} weight={800} at={-1000} />
			<line x1={1210} x2={1820} y1={606} y2={606} stroke={INK} strokeWidth={3} />
			{ROWS3.map((r, i) => (
				<Fade key={i} at={r.at}>
					<Sx x={1220} y={652 + i * 48} text={r.v} size={40} color={V_T} weight={800} at={-1000} />
					<Sx x={1400} y={652 + i * 48} text={r.p} size={40} color={P_T} weight={800} at={-1000} />
					<Sx x={1590} y={652 + i * 48} text="10 000" size={40} color={PV_T} weight={800} at={K3.times + i * 6} />
				</Fade>
			))}
			<Tag x={140} y={730} t="× 2 and ÷ 2" at={K3.whenever} color={V_T} size={40} />
			<Chip x={420} y={690} segs={[{t: 'inversely proportional:'}]} at={K3.inverse} size={34} color={INK} fill="#fffaf0" />
			<Sx x={860} y={730} text="one × 2, the other ÷ 2" size={34} color={INK} weight={700} at={K3.inverse + 6} />
			{/* the law card (left, two lines) and the framed equation under the PV table (right), all above the caption band */}
			<Fade at={K3.boyle}>
				<rect x={96} y={776} width={1060} height={150} rx={18} fill="#eef2fa" stroke={NAVY_T} strokeWidth={4} />
				<Rich x={124} y={834} segs={[{t: "Boyle's law: ", c: NAVY_T}, {t: 'for a fixed amount of gas', w: 700}]} size={38} />
				<Rich x={124} y={896} segs={[{t: 'at constant temperature, P ∝ 1/V', w: 700}]} size={38} />
			</Fade>
			<Framed x={1220} y={884} segs={[{t: 'P_1V_1 = P_2V_2', c: PV_T}]} at={K3.p1} size={48} tick={false} />
			<Sx x={1220} y={938} text="(constant T and n)" size={30} color={INK} weight={700} at={K3.p1} />
			{void K3.keep}{void K3.spread}{void K3.ten}
		</SVG>
	);
};

// ---------- 4. why T and n must stay fixed ----------
const K4 = K('fixed-t-and-n', {matter: 'Those two conditions', warms: 'warms up', leaks: 'leaks out', even: 'Even squeezing quickly', bike: 'a bike pump', so: "So in a Boyle's", seal: 'seal the gas', slowly: 'push slowly', wait: 'wait a few'});
const G4: SyrG[] = [syrGeo(70, 330, 140), syrGeo(660, 330, 140), syrGeo(1250, 330, 140)];
const B4 = syrBox(G4[0]);
const CFG4: BoxConfig[] = [
	{seed: 141, frames: dur('fixed-t-and-n'), w: B4.w, h: B4.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 10}], speed: 30, volume: 1.5, temperature: [[0, 1], [K4.warms, 1], [K4.warms + 40, 1.4]]},
	{seed: 143, frames: dur('fixed-t-and-n'), w: B4.w, h: B4.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 10}], speed: 30, volume: 1.5, remove: [{at: K4.leaks + 10, species: 'g', count: 2}]},
	{seed: 145, frames: dur('fixed-t-and-n'), w: B4.w, h: B4.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 10}], speed: 30, volume: [[0, 1.5], [K4.even, 1.5], [K4.even + 16, 1.0]], temperature: [[0, 1], [K4.even, 1], [K4.even + 16, 1.25], [K4.even + 160, 1]], thermostat: 0.03},
];
/** Relative pressure from each panel's model (the run's own settings): warmed T x 1.4; two of ten particles leak;
 *  squeezed from volume 1.5 to 1.0 quickly with a brief warming that fades. */
const lin = (f: number, a: number, b: number, v0: number, v1: number) => (f <= a ? v0 : f >= b ? v1 : v0 + ((v1 - v0) * (f - a)) / (b - a));
const model4 = (i: number, f: number) => i === 0 ? lin(f, K4.warms, K4.warms + 40, 1, 1.4) : i === 1 ? lin(f, K4.leaks + 10, K4.leaks + 11, 1, 0.8) : lin(f, K4.even, K4.even + 16, 1, 1.5) * lin(f, K4.even, K4.even + 16, 1, 1.25) / lin(f, K4.even + 16, K4.even + 160, 1, 1.25);
/** When the fast-squeezed gas has cooled back (its temperature timeline returns to 1 at K4.even + 160). */
const SET4 = Math.max(K4.even + 170, K4.bike + 60);
const PANEL: {t: string; tag: string; c: string; at: number}[] = [
	{t: 'warmed', tag: 'T changed: not Boyle', c: P_T, at: K4.warms},
	{t: 'leaking', tag: 'n changed: not Boyle', c: TEAL_T, at: K4.leaks},
	{t: 'squeezed fast', tag: 'fast squeeze warms the gas', c: AMB_T, at: K4.even},
];
export const SceneFixed: React.FC = () => {
	const f = useCurrentFrame();
	const runs = CFG4.map(c => useRun(c));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<Rich x={1000} y={226} segs={[{t: "Boyle's law: fixed n, constant T", c: NAVY_T}]} size={34} />
			{G4.map((g, i) => {
				const x = 60 + i * 590;
				const lit = prog(f, PANEL[i].at, 12);
				return (
					<g key={i}>
						<rect x={x} y={260} width={560} height={400} rx={18} fill={lit > 0.5 ? (i === 0 ? '#fdeeea' : i === 1 ? '#e6f3f1' : '#fdf3e3') : PAPER} stroke={PANEL[i].c} strokeWidth={3 + 2 * lit} />
						<Sx x={x + 20} y={306} text={PANEL[i].t} size={38} color={PANEL[i].c} weight={800} at={-1000} />
						<Syringe g={g} run={runs[i]} k="O2" u={5} id={'s4' + i} />
						<Rich x={x + 20} y={560} segs={[{t: 'pressure × ', c: INK, w: 700}, {t: model4(i, f).toFixed(2), c: P_T}]} size={40} />
						<Sx x={x + 20} y={600} text="(relative to the start)" size={28} color={INK} weight={700} at={-1000} />
						<Tag x={x + 20} y={646} t={PANEL[i].tag} at={PANEL[i].at + 10} out={i === 2 ? SET4 : undefined} color={PANEL[i].c} size={34} />
					</g>
				);
			})}
			<Sx x={1270} y={500} text="(like a bike pump warming up)" size={28} color={AMB_T} weight={700} at={K4.bike} />
			{/* once the warmth fades, the settled reading is Boyle's own value for 1.5 → 1.0 (1.5 ÷ 1.0 = × 1.50) */}
			<Tag x={1270} y={646} t="settled: × 1.50, Boyle's value" at={SET4 + 10} color={AMB_T} size={32} />
			{[['seal every joint (n fixed)', K4.seal], ['push slowly, wait a few seconds (T fixed)', K4.slowly]].map(([t, at], i) => (
				<g key={i}>
					<Rich x={150} y={760 + i * 70} segs={[{t: String(t)}]} size={40} at={Number(at)} />
					<TickMark x={110} y={748 + i * 70} at={Number(at) + 8} />
				</g>
			))}
			{void K4.matter}{void K4.so}{void K4.wait}
		</SVG>
	);
};

// ---------- 5. the investigation ----------
const K5 = K('investigation', {here: "Here's how", connect: 'Connect a gas', sensor: 'pressure sensor', probe: 'a probe that', short: 'using a short', seal: 'seal every joint', start: 'Start with the', ten: 'ten millilitres at', recording: 'recording the volume', ind: 'independent variable', dep: 'dependent variable', constant: 'kept constant'});
export const G5: SyrG = syrGeo(60, 330, 220);
const B5 = syrBox(G5);
/** 100 mL = run volume 2 (the same scale as scene 1). */
export const vol5 = (mL: number) => (mL / 100) * 2;
const steps5 = (f: number) => {
	const t0 = K5.ten + 8;
	const n = f < t0 ? 0 : Math.min(2, 1 + Math.floor((f - t0) / 60));
	const into = f < t0 ? 0 : smooth(((f - t0) % 60) / 20);
	return {mL: 100 - 10 * Math.max(0, n - 1) - 10 * (n > 0 ? into : 0), n};
};
const CFG5: BoxConfig = {seed: 151, frames: dur('investigation'), w: B5.w, h: B5.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 12}], speed: 30, volume: Array.from({length: Math.ceil(dur('investigation') / 5) + 1}, (_, i) => [i * 5, vol5(steps5(i * 5).mL)] as const)};
export const RIG = {log: {x: 1440, y: 600, h: 220}, sensH: 120};
export const SceneRig: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG5);
	const st = steps5(f);
	const nz = nozzle(G5);
	const port: [number, number] = [nz[0] + 170, nz[1]];
	const s = sensorGeo(port, RIG.sensH);
	const P = 10200 / (Math.round(st.mL) + 2);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<Syringe g={G5} run={run} k="O2" u={6} id="s5" cap={false} />
			<Tube a={nz} b={port} />
			<Sensor port={port} h={RIG.sensH} />
			<Cable a={s.cable} b={logSocket(RIG.log)} />
			<Logger g={RIG.log} text={P.toFixed(1) + ' kPa'} />
			<Chip x={sealOf(G5, vol5(st.mL), B5)} y={G5.Y(366) - 76} segs={[{t: st.mL.toFixed(0) + ' mL'}]} at={K5.start} size={38} color={V_T} anchor="middle" />
			<PenArrow a={[s.x + 200, 300]} b={[s.x + 120, s.y + 20]} at={K5.sensor} color={INK} bend={0.2} />
			<Sx x={s.x + 130} y={290} text="pressure sensor" size={38} color={INK} weight={800} at={K5.sensor} />
			<Sx x={s.x - 40} y={s.y + RIG.sensH + 50} text="absolute-pressure channel:" size={28} color={INK} weight={700} at={K5.probe} />
			<Sx x={s.x - 40} y={s.y + RIG.sensH + 84} text="reads ~100 kPa open to the room" size={28} color={INK} weight={700} at={K5.probe} />
			<PenRing cx={nz[0]} cy={nz[1]} rx={34} ry={34} at={K5.seal} color={TEAL_T} />
			<PenRing cx={port[0]} cy={port[1]} rx={34} ry={34} at={K5.seal + 6} color={TEAL_T} />
			<Tag x={nz[0] - 80} y={nz[1] - 70} t="no leaks: n fixed" at={K5.seal + 10} color={TEAL_T} size={36} />
			<Tag x={300} y={680} t="−10 mL each step" at={K5.ten + 10} color={V_T} size={40} />
			<Chip x={96} y={740} segs={[{t: 'independent: V', c: V_T}]} at={K5.ind} size={40} color={V_T} />
			<Chip x={520} y={740} segs={[{t: 'dependent: P', c: P_T}]} at={K5.dep} size={40} color={P_T} />
			<Chip x={96} y={830} segs={[{t: 'controlled: T, n', c: NAVY_T}]} at={K5.constant - 20} size={40} color={NAVY_T} />
			<Sx x={1440} y={880} text="illustrative data" size={30} color={INK} weight={700} at={K5.ten} />
			<Sx x={1440} y={916} text="check your sensor's range" size={28} color={INK} weight={700} at={K5.ten} />
			{void K5.here}{void K5.connect}{void K5.short}{void K5.recording}{void GREY_T}{void GREEN_T}{void HID}{void PAPER}
		</SVG>
	);
};
