// Scenes 7 to 12: the graph and its gradient (the sample-data table, F = Δm g filled in, the dots, the free fit
// through the origin, the gradient triangle, B from the gradient, a second magnet pair and a second line), what this
// rig can't tell you (the coded top view of the slab field: the magnet turns 20 then 30 degrees, the inside length
// grows as sin θ falls and F stays put; the tested range; the v07 card), the motor bench (the painted DC motor model
// with its magnet layers trading places, the supply, switch, multimeter and rheostat; the three-quarter schematic
// reversing with the leads and again with the magnets), torque and the split ring (two starts from rest with a
// spin-up sketch, the commutator close-up with slip rings, rocking, the dead point), back emf on the ammeter (the
// circuits engine's motor) and the memory aid.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {prog} from '../../kit';
import {FrameSvg, HandTag, SceneHeading, kf} from '../../math/studio';
import {INK} from '../../shared/tokens';
import {MemoryCard} from '../../shared/scenes';
import {AnswerBox, Chip, Row} from '../../physics/projectile/board';
import {KnifeSwitch, dmmPts, lvsPts, switchPts} from '../../physics/electromagnetism/bench';
import type {Place} from '../../physics/electromagnetism/bench';
import {FlowDots} from '../../physics/electromagnetism/induction';
import {Arrow2} from '../../physics/electromagnetism/magnetic';
import {Lead} from '../../physics/electromagnetism/plates';
import {EndOnCoil, FnGraph, ModelSpin, RingCloseUp, coilRun, hobbyPts, modelGeom, runAt} from '../../physics/electromagnetism/motor';
import type {MCam} from '../../physics/electromagnetism/motor';
import {flyGlow} from '../phys-y12-m6-v17/parts';
import {BACK, HEAD, HEAD_SIZE, HELD, MV, SAMPLE, SLOW_I, ampText, backEmfRun, cap, cue, dur, runI, runSpeed, slant} from './common';
import {AMBER, B1, BalReadout, Bench, CardRect, DMM, Display, EndOnSection, FIAxes, FLUX, GREY, HEAT, JamBlock, LVS, Lbl, MotorPlate, NAVY, ORANGE, Plate, ROSE, Rheostat, Ring, SLATE, Schem, Strip, dcAt, degPerFrame, fx, gMap, rheoPts, svgText, turned} from './parts';

type Pt = [number, number];
const mod = (a: number, m: number) => ((a % m) + m) % m;
const CARD_INK = '#fffdf8';
const easeOut = (u: number) => 1 - (1 - Math.min(1, Math.max(0, u))) ** 2;

// ---------- 7. the graph and its gradient ----------
const GB = {x: 860, y: 330, w: 880, h: 440, xmax: 5.5, ymax: 0.014};
const TB = {x: 96, y: 250, col: [0, 150, 320], row: 56};
export const S07: React.FC = () => {
	const id = 'graph-gradient';
	const f = useCurrentFrame();
	const sample = cue(id, 'Here are sample values'), convert = cue(id, 'Convert each change to a force'), plot = cue(id, 'plot force against current'), origin = cue(id, 'origin'), fbl = cue(id, 'F equals B l times I'), npa = cue(id, 'newtons per amp'), five = cue(id, 'five centimetres'), tesla = cue(id, 'tesla'), add = cue(id, 'Add a second pair'), doubles = cap(id, cue(id, 'doubles'));
	const m = gMap(GB);
	const fit = (I: number) => SAMPLE.grad * I + SAMPLE.icpt;
	const line = prog(f, origin, 24);
	const tri = prog(f, npa, 14);
	const second = prog(f, doubles, 24);
	const pairIn = prog(f, add, 24);
	const dmFade = prog(f, convert + 60, 20);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<Chip x={96} y={150} at={sample} size={28} w={860} color={NAVY.ink} border={NAVY.stroke}>sample data for processing practice, not primary data</Chip>
			<FrameSvg>
				<g opacity={prog(f, sample, 12)}>
					<text x={TB.x + TB.col[0]} y={TB.y} style={svgText(32, ORANGE.ink)}>I (A)</text>
					<text x={TB.x + TB.col[1]} y={TB.y} opacity={1 - 0.6 * dmFade} style={svgText(32, NAVY.ink)}>Δm (g)</text>
					<line x1={TB.x} y1={TB.y + 16} x2={TB.x + 640} y2={TB.y + 16} stroke={INK} strokeWidth={3} />
					{SAMPLE.I.map((I, i) => <g key={I}>
						<text x={TB.x + TB.col[0] + 20} y={TB.y + 60 + i * TB.row} style={svgText(34, INK)}>{I.toFixed(1)}</text>
						<text x={TB.x + TB.col[1] + 10} y={TB.y + 60 + i * TB.row} opacity={1 - 0.6 * dmFade} style={svgText(34, NAVY.ink)}>{SAMPLE.dm[i].toFixed(2)}</text>
						<text x={TB.x + TB.col[2] + 10} y={TB.y + 60 + i * TB.row} opacity={prog(f, convert + 10 + i * 8, 10)} style={svgText(34, AMBER.ink)}>{fx(SAMPLE.F[i], 4)}</text>
					</g>)}
				</g>
				<text x={TB.x + TB.col[2]} y={TB.y} opacity={prog(f, convert, 10)} style={svgText(32, AMBER.ink)}>F = Δm g (N)</text>
				{f >= sample ? <g opacity={prog(f, sample, 14)}>
					<FIAxes b={GB} />
					{SAMPLE.I.map((I, i) => <circle key={I} cx={m.X(I)} cy={m.Y(SAMPLE.F[i])} r={11} fill={NAVY.stroke} opacity={prog(f, plot + 16 + i * 8, 8)} />)}
				</g> : null}
				{line > 0.001 ? <line x1={m.X(0)} y1={m.Y(fit(0))} x2={m.X(5.3 * line)} y2={m.Y(fit(5.3 * line))} stroke={NAVY.stroke} strokeWidth={5} /> : null}
				{tri > 0.001 ? <g opacity={tri}>
					<path d={`M${m.X(1)},${m.Y(fit(1))} L${m.X(5)},${m.Y(fit(1))} L${m.X(5)},${m.Y(fit(5))}`} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="12 8" />
				</g> : null}
				{second > 0.001 ? <line x1={m.X(0)} y1={m.Y(0)} x2={m.X(2.8 * second)} y2={m.Y(SAMPLE.grad2 * 2.8 * second)} stroke={GREY.stroke} strokeWidth={5} strokeDasharray="16 8" /> : null}
				{/* the second magnet pair, coded top view */}
				{pairIn > 0.001 || f >= add ? <g opacity={prog(f, add, 12)}>
					<CardRect x={1380} y={170} w={460} h={150} />
					<rect x={1410} y={200} width={190} height={22} rx={4} fill="#9d978d" stroke={INK} strokeWidth={2.5} />
					<rect x={1410} y={262} width={190} height={22} rx={4} fill="#9d978d" stroke={INK} strokeWidth={2.5} />
					<g transform={`translate(${160 * (1 - pairIn)} 0)`} opacity={pairIn}>
						<rect x={1606} y={200} width={190} height={22} rx={4} fill="#9d978d" stroke={INK} strokeWidth={2.5} />
						<rect x={1606} y={262} width={190} height={22} rx={4} fill="#9d978d" stroke={INK} strokeWidth={2.5} />
					</g>
					<line x1={1390} y1={242} x2={1830} y2={242} stroke={ORANGE.stroke} strokeWidth={6} />
					<path d={`M1410,298 l0,10 L${1600 + 196 * pairIn},308 l0,-10`} fill="none" stroke={NAVY.stroke} strokeWidth={4} />
				</g> : null}
			</FrameSvg>
			{f < plot ? <div style={{position: 'absolute', left: 96, top: 620}}>
    <Row at={convert} size={38}>0.26 g = 0.00026 kg</Row>
    <Row at={convert + 8} size={38}>F = 0.00026 × 9.8 ≈ 0.0025 N</Row>
   </div> : null}
   <HandTag x={GB.x + 30} y={GB.y + GB.h - 40} text="intercept ≈ 0" at={origin + 20} size={30} color={NAVY.ink} />
			<HandTag x={m.X(3.6)} y={m.Y(fit(3.6)) - 60} text="F ∝ I" at={origin + 24} size={40} color={ORANGE.ink} />
			<Strip x={96} y={590} at={fbl} size={40} w={720}>F = <span style={{border: `4px solid ${INK}`, borderRadius: 8, padding: '0 8px'}}>Bl</span> × I</Strip>
			<HandTag x={190} y={680} text="gradient" at={fbl + 10} size={32} color={INK} />
			<Lbl x={m.X(3)} y={m.Y(fit(1)) + 46} at={npa} color={INK} size={32} anchor="middle">gradient = {fx(SAMPLE.grad, 4)} N A⁻¹</Lbl>
			<Lbl x={96} y={740} at={five} color={NAVY.ink} size={30}>l = 0.050 m (along the pole faces)</Lbl>
			<div style={{position: 'absolute', left: 96, top: 780, width: 760}}>
				<Row at={tesla - 30} size={36}>B = gradient ÷ l = 0.0025 ÷ 0.050</Row>
				<Row at={tesla - 10} size={40}>&nbsp;&nbsp;= <AnswerBox at={tesla}><span style={{whiteSpace: 'nowrap'}}>{fx(SAMPLE.B, 3)} T</span></AnswerBox></Row>
			</div>
			<Lbl x={1410} y={352} at={add + 6} color={NAVY.ink} size={28}>{f >= add + 24 ? 'l = 0.10 m' : 'l = 0.050 m'}</Lbl>
			<Lbl x={m.X(1.0)} y={m.Y(0.0135)} at={doubles + 10} color={GREY.ink} size={28}>illustrative: {fx(SAMPLE.grad2, 4)} N A⁻¹</Lbl>
			<HandTag x={m.X(1.2)} y={m.Y(0.0115)} text="2 × l, 2 × gradient" at={doubles + 20} size={32} color={INK} />
		</>
	);
};

// ---------- 8. what this rig can't tell you ----------
const TV = {cx: 600, cy: 590, k: 70, L: 5.0, gap: 3.0, t: 0.7};
const G8 = {x: 1330, y: 200, w: 440, h: 160, xmax: 5.5, ymax: 0.014};
export const S08: React.FC = () => {
	const id = 'rig-limits';
	const f = useCurrentFrame();
	const two = cue(id, 'Two limits'), tested = cue(id, 'for the currents and the magnet you tested'), cant = cue(id, "this rig can't test sine theta"), turn = cue(id, 'Turn the magnet'), more = cue(id, 'more of it sits in the field'), changes = cue(id, 'changes'), wide = cap(id, cue(id, 'one wide, uniform field'));
	const phi = kf(f, [[0, 0], [turn, 0], [turn + 30, 20], [turn + 60, 20], [turn + 90, 30]]);
	const s = slant(phi);
	const {cx, cy, k} = TV;
	const r = (phi * Math.PI) / 180;
	const u: Pt = [Math.cos(r), -Math.sin(r)], v: Pt = [Math.sin(r), Math.cos(r)]; // screen: along the bars, across (towards the front bar)
	const P = (a: number, b: number): Pt => [cx + k * (a * u[0] + b * v[0]), cy + k * (a * u[1] + b * v[1])];
	const half = TV.L / 2, hg = TV.gap / 2, t = TV.t;
	const bar = (side: number) => [P(-half, side * hg), P(half, side * hg), P(half, side * (hg + t)), P(-half, side * (hg + t))].map(p => p.join(',')).join(' ');
	const lIn = (k * s.l * 100) / 2;
	const gm = gMap(G8);
	const thArc = (() => { const a0 = Math.PI, a1 = Math.PI / 2 + r, R = 80; const p0: Pt = [cx + R * Math.cos(a0), cy - R * Math.sin(a0)], p1: Pt = [cx + R * Math.cos(a1), cy - R * Math.sin(a1)]; return `M${p0[0]},${p0[1]} A${R},${R} 0 0 1 ${p1[0]},${p1[1]}`; })();
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<Chip x={96} y={172} at={two} size={30} w={740}>1. only the currents and magnet tested</Chip>
			<Chip x={96} y={236} at={cant} size={30} w={560}>2. this rig can't test sin θ</Chip>
			<FrameSvg>
				<polygon points={[P(-half, -hg), P(half, -hg), P(half, hg), P(-half, hg)].map(p => p.join(',')).join(' ')} fill={FLUX} opacity={0.08} />
				<polygon points={bar(1)} fill="#9d978d" stroke={INK} strokeWidth={3} />
				<polygon points={bar(-1)} fill="#9d978d" stroke={INK} strokeWidth={3} />
				{[-2, -1, 0, 1, 2].map(a => <Arrow2 key={a} from={P(a, hg - 0.12)} to={P(a, -hg + 0.12)} color={FLUX} width={4} head={16} />)}
				<line x1={150} y1={cy} x2={1060} y2={cy} stroke={ORANGE.stroke} strokeWidth={9} strokeLinecap="round" />
				<path d={`M${cx - lIn},${cy + 34} l0,14 L${cx + lIn},${cy + 48} l0,-14`} fill="none" stroke={NAVY.stroke} strokeWidth={5} />
				{phi > 1 ? <g><path d={thArc} fill="none" stroke={INK} strokeWidth={4} /></g> : null}
				{f >= tested ? <g opacity={prog(f, tested, 12)}>
					<CardRect x={G8.x - 40} y={G8.y - 40} w={G8.w + 120} h={G8.h + 90} />
					<rect x={gm.X(0)} y={G8.y} width={gm.X(1) - gm.X(0)} height={G8.h} fill={GREY.stroke} opacity={0.25} />
					<rect x={gm.X(5)} y={G8.y} width={gm.X(5.5) - gm.X(5)} height={G8.h} fill={GREY.stroke} opacity={0.25} />
					<FIAxes b={G8} labels={false} />
					<line x1={gm.X(0)} y1={gm.Y(0)} x2={gm.X(5.3)} y2={gm.Y(SAMPLE.grad * 5.3)} stroke={NAVY.stroke} strokeWidth={4} />
				</g> : null}
				{f >= wide ? <g opacity={prog(f, wide, 12)}>
					<rect x={1620} y={760} width={210} height={130} rx={10} fill={FLUX} opacity={0.15} stroke={FLUX} strokeWidth={3} />
					<line x1={1660} y1={825} x2={1790} y2={825} stroke={ORANGE.stroke} strokeWidth={7} />
				</g> : null}
				<Ring cx={1500} cy={690} rx={330} ry={46} at={changes} color={AMBER.stroke} />
			</FrameSvg>
			<Lbl x={G8.x + G8.w / 2} y={G8.y + G8.h + 36} at={tested + 10} color={GREY.ink} size={28} anchor="middle">tested range: 1.0 to 5.0 A</Lbl>
			{f < turn ? <div style={{position: 'absolute', left: 1180, top: 480, width: 690}}>
    <Row at={two} size={44}>F = BIl at 90°</Row>
    <Row at={tested} size={36}>The gradient applies to this magnet</Row>
    <Row at={tested} size={36}>and this length of wire in the field.</Row>
   </div> : null}
   <Lbl x={cx - lIn} y={cy + 90} at={-30} color={NAVY.ink} size={34}>l = {fx(s.l * 100, 1)} cm</Lbl>
			<Lbl x={cx - 150} y={cy - 40} at={turn + 10} color={INK} size={34}>θ</Lbl>
			<Lbl x={cx + 4} y={cy - TV.k * 2.2} at={-30} color={FLUX} size={32}>B</Lbl>
			<div style={{position: 'absolute', left: 1180, top: 470, display: 'flex', flexDirection: 'column', gap: 4, width: 700, opacity: prog(f, turn, 12)}}>
				<Row at={turn} size={52}>θ: {fx(s.theta, 0)}°</Row>
				<Row at={turn} size={52}><span style={{color: NAVY.ink}}>l inside: {fx(s.l * 100, 1)} cm</span></Row>
				<Row at={turn} size={52}>sin θ: {fx(s.sin, 2)}</Row>
				<Row at={turn} size={52}><span style={{color: AMBER.ink}}>F at 3.0 A: {fx(s.F, 4)} N</span></Row>
			</div>
			<HandTag x={cx + 120} y={cy + 140} text="longer inside" at={more} size={36} color={NAVY.ink} />
			<HandTag x={1500} y={430} text="F stays put" at={changes + 6} size={38} color={AMBER.ink} />
			<div style={{position: 'absolute', left: 1180, top: 760, width: 420, opacity: prog(f, wide, 12), fontFamily: 'Inter Tight', fontWeight: 800, fontSize: 30, color: INK, lineHeight: 1.2}}>
				<div style={{fontSize: 26, color: GREY.ink}}>earlier</div>
				<div>Across the field, full force.</div>
				<div>Along the field, no force.</div>
			</div>
			<HandTag x={1180} y={912} text="angle test: whole wire inside the field" at={wide + 12} size={28} color={INK} />
		</>
	);
};

// ---------- 9 and 10: the motor model bench ----------
const PL9: Place = {x: 80, y: 340, w: 740};
const LV9: Place = {x: 90, y: 180, w: 200}, SW9: Place = {x: 330, y: 200, w: 160}, DM9: Place = {x: 870, y: 420, w: 150}, RH9: Place = {x: 870, y: 720, w: 220};
const C9: MCam = {cx: 1400, cy: 470, k: 100};
const M9 = (() => {
	const l = lvsPts(LV9), s = switchPts(SW9), d = dmmPts(DM9), r = rheoPts(RH9);
	const tL = dcAt(PL9, 483, 750), tR = dcAt(PL9, 1053, 750);
	return {l, s, d, r, tL, tR,
		mid: [[s.left[0], s.left[1]], [s.right[0], s.right[1]]] as Pt[],
		b: [s.right, [s.right[0], 300], [845, 300], [845, d.amp[1]], d.amp] as Pt[],
		c: [d.com, [d.com[0], 700], [1110, 700], [1110, r.tR[1]], r.tR] as Pt[],
		e: [r.tL, [850, r.tL[1]], [850, 880], [tR[0], 880], tR] as Pt[]};
})();
/** Supply leads crossed over by x (0 as wired, 1 swapped). */
const leads9 = (x: number) => {
	const {l, s, tL} = M9;
	const pa: Pt = [l.pos[0] + (l.neg[0] - l.pos[0]) * x, l.pos[1]], pb: Pt = [l.neg[0] + (l.pos[0] - l.neg[0]) * x, l.neg[1]];
	return {a: [pa, [pa[0], 290], [s.left[0], 290], s.left] as Pt[], z: [tL, [tL[0], 900], [60, 900], [60, 170], [pb[0], 170], pb] as Pt[]};
};
/** The motor bench: plate (with its magnets at `swap`), supply, switch, multimeter, rheostat, coded leads. */
const MotorBench: React.FC<{swapLeads: number; swapMag: number; open: number; reading: string; dir: number; dots: number; phase: number; slide: number; plateO?: number}> = ({swapLeads, swapMag, open, reading, dir, dots, phase, slide, plateO = 1}) => {
	const L = leads9(swapLeads);
	const loop = [...L.a, ...M9.b, ...M9.c, ...M9.e];
	return (
		<g>
			<Lead pts={L.a} width={5} color="#c0392b" />
			<Lead pts={L.z} width={5} color={INK} />
			<Lead pts={M9.b} width={5} color={INK} /><Lead pts={M9.c} width={5} color={INK} /><Lead pts={M9.e} width={5} color={INK} />
			{dots > 0.001 ? <><FlowDots pts={dir > 0 ? loop : [...loop].reverse()} phase={phase} gap={56} r={7} color={ORANGE.stroke} opacity={dots} /><FlowDots pts={dir > 0 ? L.z : [...L.z].reverse()} phase={phase} gap={56} r={7} color={ORANGE.stroke} opacity={dots} /></> : null}
			<MotorPlate p={PL9} swap={swapMag} opacity={plateO} />
			<Plate spec={LVS} p={LV9} />
			<KnifeSwitch p={SW9} open={open} />
			<Plate spec={DMM} p={DM9} /><Display box={M9.d.display} text={reading} />
			<Rheostat p={RH9} slide={slide} />
		</g>
	);
};
/** Stub leads from the schematic's brushes, with dots in the direction of the current. */
const SchemLeads: React.FC<{alpha: number; ring: 'split' | 'slip'; dir: number; dots: number; phase: number}> = ({alpha, ring, dir, dots, phase}) => {
	const g = modelGeom(C9, alpha, ring);
	const a: Pt[] = [[g.leadL[0], 720], g.leadL, g.br.L], b: Pt[] = [g.br.R, g.leadR, [g.leadR[0], 720]];
	return (
		<g>
			<Lead pts={a} width={5} color="#c0392b" /><Lead pts={b} width={5} color={INK} />
			{dots > 0.001 ? <><FlowDots pts={dir > 0 ? a : [...a].reverse()} phase={phase} gap={40} r={7} color={ORANGE.stroke} opacity={dots} /><FlowDots pts={dir > 0 ? b : [...b].reverse()} phase={phase} gap={40} r={7} color={ORANGE.stroke} opacity={dots} /></> : null}
		</g>
	);
};
const S9 = (() => {
	const id = 'motor-parts';
	const c = {now: cue(id, 'Now the motor'), coil: cue(id, 'a coil on an axle'), swapL: cue(id, 'Swap the supply leads'), way: cue(id, 'way'), swapM: cue(id, 'Swap the magnets'), again: cue(id, 'again'), rev: cue(id, 'Reversing the current, or the field'), says: cap(id, cue(id, 'says'))};
	const pts = (lst: [number, number][]) => { const out: [number, number][] = []; for (const [t, v] of lst) out.push([out.length ? Math.max(t, out[out.length - 1][0] + 6) : t, v]); return out; };
	const swapAt = c.swapM + 16, swapEnd = swapAt + 40;
	const K = pts([[0, -6], [c.swapL + 8, -6], [Math.max(c.swapL + 30, c.way - 40), 0], [c.way, 6], [c.swapM, 6], [swapAt, 0], [swapEnd, 0], [Math.max(swapEnd + 10, c.again), -6]]);
	const rate = (g: number) => kf(g, K);
	// After the last cue the coil coasts to rest edge on (alpha 90 + 360 n), finishing before the scene's last 2 s, so
	// scene 10 can start it from rest. The latest start that still fits is used.
	const coastFor = (t: number) => { const a = 90 + turned(t, rate); let d = mod(a - 90, 360); if (d < 60) d += 360; return {a, d, len: Math.round((2 * d) / 6)}; };
	let coastAt = c.again + 30, co = coastFor(coastAt);
	for (let t = Math.min(c.says + 20, dur(id) - 64 - 20); t > c.again + 30; t -= 2) { const k = coastFor(t); if (t + k.len <= dur(id) - 64) { coastAt = t; co = k; break; } }
	const alphaC = co.a, dist = co.d, coastLen = co.len;
	const alpha = (f: number) => (f < coastAt ? 90 + turned(f, rate) : alphaC - dist * easeOut((f - coastAt) / coastLen));
	return {id, ...c, swapAt, swapEnd, rate, coastAt, coastLen, alpha};
})();
export const S09: React.FC = () => {
	const f = useCurrentFrame();
	const c = S9;
	const alpha = S9.alpha(f);
	const rate = f < c.coastAt ? S9.rate(f) : -6 * (1 - Math.min(1, (f - c.coastAt) / c.coastLen));
	const swapLeads = prog(f, c.swapL, 24);
	const swapMag = prog(f, c.swapAt, 40, (u: number) => u * u * (3 - 2 * u));
	const dir = f >= c.swapL + 12 ? -1 : 1;
	const off = (f >= c.swapM && f < c.swapEnd) || f >= c.coastAt;
	const dots = off ? 0 : 1;
	const nLeft = swapMag < 0.5;
	const redC = dcAt(PL9, 438.5, 443), blueC = dcAt(PL9, 1094, 440.5);
	const shift = (blueC[0] - redC[0]) * swapMag, lift = Math.sin(Math.PI * swapMag);
	const flip = f >= c.rev ? (Math.floor((f - c.rev) / 40) % 2 === 0 ? 1 : -1) : 1;
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<MotorBench swapLeads={swapLeads} swapMag={swapMag} open={off ? 1 : 0} reading="" dir={dir} dots={dots} phase={f * 3} slide={0.5} />
				<g opacity={prog(f, c.coil, 10)}>
					<text x={redC[0] + shift} y={redC[1] - 70 * lift} textAnchor="middle" style={{...svgText(44, CARD_INK), stroke: INK, strokeWidth: 2}}>N</text>
					<text x={blueC[0] - shift} y={blueC[1] + 44 * lift} textAnchor="middle" style={{...svgText(44, CARD_INK), stroke: INK, strokeWidth: 2}}>S</text>
				</g>
				<SchemLeads alpha={alpha} ring="split" dir={dir} dots={dots} phase={f * 3} />
				<Schem c={C9} alpha={alpha} nLeft={nLeft} letterO={Math.abs(1 - 2 * swapMag)} />
				<ModelSpin c={C9} t={f} sense={rate >= 0 ? 1 : -1} color={AMBER.stroke} opacity={Math.min(1, Math.abs(rate) / 6)} />
				<g opacity={prog(f, c.now + 10, 14)}><Arrow2 from={[840, 360]} to={[1130, 360]} color={NAVY.stroke} width={5} head={20} /></g>
				{/* pen labels on the plate */}
				<g opacity={prog(f, c.coil, 12)} stroke={INK}>
					<Arrow2 from={[150, 345]} to={[redC[0] - 10, redC[1] - 120]} color={INK} width={4} head={16} />
					<Arrow2 from={[200, 610]} to={dcAt(PL9, 600, 520)} color={INK} width={4} head={16} />
					<Arrow2 from={[600, 345]} to={dcAt(PL9, 790, 300)} color={INK} width={4} head={16} />
					<Arrow2 from={[260, 800]} to={dcAt(PL9, 720, 735)} color={INK} width={4} head={16} />
					<Arrow2 from={[530, 900]} to={dcAt(PL9, 883, 715)} color={INK} width={4} head={16} />
				</g>
				{f >= c.rev ? <g opacity={prog(f, c.rev, 12)}>
					<CardRect x={1540} y={680} w={320} h={230} />
					<EndOnCoil cx={1700} cy={800} R={70} alpha={90} plusI={flip > 0 ? 1 : -1} fieldColor={FLUX} coilColor={ORANGE.stroke} forceColor={AMBER.stroke} normalColor={NAVY.stroke} forces={1} forceLen={46} fieldW={130} rows={[-70, 0, 70]} wireR={18} />
				</g> : null}
			</FrameSvg>
			<Lbl x={96} y={322} at={c.coil} color={INK} size={34}>magnets</Lbl>
			<Lbl x={96} y={625} at={c.coil + 6} color={INK} size={34}>coil</Lbl>
			<Lbl x={560} y={330} at={c.coil + 12} color={INK} size={34}>axle</Lbl>
			<Lbl x={96} y={812} at={c.coil + 18} color={INK} size={34}>split ring</Lbl>
			<Lbl x={540} y={918} at={c.coil + 24} color={INK} size={34}>brushes</Lbl>
			<Lbl x={850} y={326} at={c.now + 10} color={NAVY.ink} size={28}>same motor, drawn simply</Lbl>
			<Chip x={1100} y={172} at={c.swapL - 20} size={28} w={460} color={NAVY.ink} border={NAVY.stroke}>change one thing, watch one thing</Chip>
			<Chip x={1100} y={230} at={c.way} size={28} w={360}>leads swapped: reverses</Chip>
			<Chip x={1470} y={230} at={c.again} size={28} w={420}>magnets swapped: reverses again</Chip>
			<Chip x={1100} y={840} at={c.says} size={28} w={420}>palm rule: <span style={{color: ORANGE.ink}}>I</span>, <span style={{color: FLUX}}>B</span>, <span style={{color: AMBER.ink}}>F</span></Chip>
			<HandTag x={1100} y={790} text="flip I or B: flip F" at={c.says} size={36} color={ORANGE.ink} />
		</>
	);
};

// ---------- 10. torque and the split ring ----------
const R10 = {k1: 0.004, k2: 0.008, c: 0.02};
const S10c = (() => {
	const id = 'torque-split-ring';
	const c = {start: cue(id, 'Start the coil from rest at one amp'), again: cue(id, 'then again at two amps'), rheo: cue(id, 'using the rheostat'), quick: cue(id, 'picks up speed more quickly'), tau: cue(id, 'torque equals n I A B sine theta'), swap: cue(id, 'swap the split ring'), rocks: cue(id, 'rocks back and forth'), back: cue(id, 'Put the split ring back'), wont: cue(id, "won't start by itself"), zero: cap(id, cue(id, 'zero'))};
	const run1 = coilRun('spin', 900, {alpha0: 90, k: R10.k1, c: R10.c});
	const t1 = Math.max(1, c.again - c.start);
	const a1 = runAt(run1, t1), s1 = Math.max(1, runAt(run1, t1 - 1) - a1);
	let d1 = mod(a1 - 90, 180);
	if (d1 < 40) d1 += 180;
	const coast1 = Math.round((2 * d1) / s1);
	const start2 = Math.max(c.rheo + 10, c.again + coast1 + 6);
	const a2stop = a1 - d1;
	const run2 = coilRun('spin', 900, {alpha0: mod(a2stop, 360), k: R10.k2, c: R10.c});
	const off2 = mod(a2stop, 360);
	const t2 = Math.max(1, c.swap - start2);
	const a2 = runAt(run2, t2) - off2 + a2stop, s2 = Math.max(1, runAt(run2, t2 - 1) - runAt(run2, t2));
	let d2 = mod(a2 - 100, 180);
	if (d2 < 40) d2 += 180;
	const coast2 = Math.round((2 * d2) / s2);
	const rockAt = Math.max(c.rocks, c.swap + coast2 + 6);
	const a3stop = a2 - d2;
	const n3 = mod(a3stop + 180, 360) - 180;
	const run3 = coilRun('rock', 900, {alpha0: n3, k: 0.004, c: 0.04});
	const alpha = (f: number) => {
		if (f < c.start) return 90;
		if (f < c.again) return runAt(run1, f - c.start);
		if (f < start2) return a1 - d1 * easeOut((f - c.again) / coast1);
		if (f < c.swap) return runAt(run2, f - start2) - off2 + a2stop;
		if (f < rockAt) return a2 - d2 * easeOut((f - c.swap) / coast2);
		const rock = runAt(run3, f - rockAt) - n3 + a3stop;
		if (f < c.back) return rock;
		const settled = Math.round((runAt(run3, c.back - rockAt) - n3 + a3stop) / 180) * 180;
		const atBack = runAt(run3, c.back - rockAt) - n3 + a3stop;
		return atBack + (settled - atBack) * easeOut((f - c.back) / 20);
	};
	/** Angular speed (degrees per frame) on the spin-up sketch. */
	const w = (run: readonly number[], t: number) => Math.max(0, runAt(run, t) - runAt(run, t + 1));
	return {id, ...c, run1, run2, start2, rockAt, alpha, w};
})();
const SK = {x: 1600, y: 720, w: 220, h: 150, x1: 150, ymax: 16};
export const S10: React.FC = () => {
	const f = useCurrentFrame();
	const c = S10c;
	const alpha = c.alpha(f);
	const on1 = f >= c.start && f < c.again, on2 = f >= c.start2 && f < c.swap, rockOn = f >= c.rockAt && f < c.back, parked = f >= c.back;
	const reading = on1 ? '1.0 A' : on2 ? '2.0 A' : parked && f >= c.back + 20 ? '0.0 A' : '';
	const ringSwap = prog(f, c.swap, 20) * (1 - prog(f, c.back, 20));
	const ring: 'split' | 'slip' = ringSwap > 0.5 ? 'slip' : 'split';
	const push = prog(f, c.swap, 22);
	const dots = on1 || on2 || rockOn ? 1 : 0;
	const slide = kf(f, [[0, 0.6], [c.rheo, 0.6], [c.rheo + 20, 0.2]]);
	const sk1 = Math.min(1, Math.max(0, (f - c.start) / SK.x1)), sk2 = Math.min(1, Math.max(0, (f - c.start2) / SK.x1));
	const spinO = on1 || on2 ? 1 : 0;
	const g = modelGeom(C9, alpha, ring);
	const ringFaceO = 1 - push;
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<MotorBench swapLeads={1} swapMag={1} open={dots || parked ? 0 : 1} reading={reading} dir={-1} dots={dots} phase={f * 3} slide={slide} plateO={0.25 + 0.75 * ringFaceO} />
				<SchemLeads alpha={alpha} ring={ring} dir={-1} dots={dots || parked ? 1 : 0} phase={parked ? 0 : f * 3} />
				<Schem c={C9} alpha={alpha} ring={ring} nLeft={false} />
				<ModelSpin c={C9} t={f} sense={-1} color={AMBER.stroke} opacity={spinO} r={on2 ? 1.45 : 1.3} />
				{f >= c.start ? <g opacity={prog(f, c.start, 12)}>
					<CardRect x={SK.x - 50} y={SK.y - 40} w={SK.w + 90} h={SK.h + 90} />
					<FnGraph b={{x: SK.x, y: SK.y, w: SK.w, h: SK.h, x1: SK.x1, ymin: 0, ymax: SK.ymax}} fn={u => c.w(c.run1, u)} grow={sk1} color={GREY.stroke} width={4} size={26} xLabel="t" yLabel="speed" />
					{f >= c.start2 ? <FnGraph b={{x: SK.x, y: SK.y, w: SK.w, h: SK.h, x1: SK.x1, ymin: 0, ymax: SK.ymax}} fn={u => c.w(c.run2, u)} grow={sk2} color={GREY.ink} width={6} axes={false} /> : null}
				</g> : null}
				{/* the commutator close-up */}
				{push > 0.001 ? <g opacity={push}>
					<CardRect x={100} y={330} w={700} h={540} />
					<g opacity={1 - ringSwap} transform={`translate(0 ${-120 * ringSwap})`}><RingCloseUp cx={450} cy={600} r={150} alpha={alpha} currentColor={ORANGE.stroke} /></g>
					<g opacity={ringSwap} transform={`translate(0 ${120 * (1 - ringSwap)})`}><RingCloseUp cx={450} cy={600} r={150} alpha={alpha} slip currentColor={ORANGE.stroke} /></g>
				</g> : null}
				<Ring cx={450} cy={600} rx={260} ry={60} at={c.zero} color={INK} />
				{f >= c.wont ? <circle cx={g.rc[0]} cy={g.rc[1]} r={C9.k * 0.5} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="8 6" opacity={prog(f, c.wont, 10)} /> : null}
			</FrameSvg>
			<Lbl x={870} y={900} at={c.start} color={GREY.ink} size={28}>starting current, illustrative</Lbl>
			<Lbl x={SK.x - 40} y={SK.y + SK.h + 40} at={c.start} color={GREY.ink} size={26}>illustrative</Lbl>
			<HandTag x={SK.x + 60} y={SK.y + 10} text="more I" at={c.quick} size={30} color={ORANGE.ink} />
			<Chip x={1100} y={172} at={c.tau} size={32} w={380} color={GREY.ink} border={GREY.stroke}>τ = n<span style={{color: ORANGE.ink, border: `3px solid ${ORANGE.stroke}`, borderRadius: 20, padding: '0 6px'}}>I</span>AB sin θ</Chip>
			<Chip x={120} y={346} at={c.swap + 10} size={30} w={560} color={GREY.ink} border={GREY.stroke}>earlier: Every half turn, flip the current.</Chip>
			<HandTag x={110} y={905} text="no split: current in coil never flips" at={c.swap + 24} out={c.back} size={32} color={INK} />
			<HandTag x={1100} y={250} text="rocks, stops face on" at={c.rocks} out={c.back} size={36} color={SLATE} />
			<HandTag x={1100} y={250} text="face on: τ = 0" at={c.wont} size={36} color={INK} />
			<HandTag x={560} y={440} text="dead point" at={c.zero} size={40} color={INK} />
		</>
	);
};

// ---------- 11. back emf on the ammeter ----------
const S11c = (() => {
	const id = 'back-emf';
	const c = {hold: cue(id, 'Hold the flywheel still with the wooden block'), on: cue(id, 'switch on for a moment'), reads: cue(id, 'The ammeter reads three amps'), res: cue(id, 'resistance is six over three'), go: cue(id, 'Now let it go'), speeds: cue(id, 'speeds up'), p80: cue(id, 'zero point eight zero amps'), vir: cue(id, 'back emf is V minus I R'), volts: cue(id, 'volts', 2), press: cue(id, 'Press the block on again'), climbs: cue(id, 'climbs back towards three'), amps: cap(id, cue(id, 'amps', 3))};
	const run = backEmfRun({on: c.on, go: c.go, press: c.press, slowBy: Math.max(c.press + 20, Math.min(c.climbs - 15, c.press + 30)), stallFrom: c.climbs + 4, end: c.amps, frames: dur(id)});
	return {id, ...c, run};
})();
export const S11: React.FC = () => {
	const f = useCurrentFrame();
	const c = S11c;
	const I = runI(c.run, f);
	const deg = turned(f, g => degPerFrame(runSpeed(c.run, g)));
	const bg = hobbyPts(B1.motor);
	const block = f < c.hold ? 0 : f < c.go ? prog(f, c.hold, 16) : f < c.press ? 1 - prog(f, c.go, 14) : f < c.amps ? prog(f, c.press, 16) : 1 - prog(f, c.amps, 14);
	const glow = flyGlow(B1.motor);
	const arrowTo: Pt = [bg.fly[0] + bg.flyR * 0.72 + 30, bg.fly[1] + bg.flyR * 0.72 + 30];
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<Bench deg={deg} open={f >= c.on ? 0 : 1} reading={ampText(I, [HELD.I, BACK.I, SLOW_I])} I={I} dots={I > 0.01 ? 1 : 0} phase={f * 3} />
				<JamBlock c={bg.fly} r={bg.flyR} slide={block} />
				{block > 0.01 ? <g opacity={block}><Arrow2 from={[arrowTo[0] + 150, arrowTo[1] + 150]} to={arrowTo} color={INK} width={5} head={20} dash="12 8" /></g> : null}
				{f >= c.amps ? <ellipse cx={glow.cx} cy={glow.cy} rx={glow.rx} ry={glow.ry} fill={HEAT} opacity={0.3 * prog(f, c.amps, 14)} /> : null}
			</FrameSvg>
			<HandTag x={B1.lvs.x + 40} y={B1.lvs.y - 40} text={`${fx(MV, 1)} V`} at={-30} size={40} color={NAVY.ink} />
			<Chip x={1130} y={372} at={c.on} size={28} w={260} color={GREY.ink} border={GREY.stroke}>illustrative values</Chip>
			<HandTag x={96} y={470} text="only for a moment: the coil heats" at={c.on + 10} out={c.go} size={30} color={SLATE} />
			<HandTag x={880} y={395} text="held still" at={c.reads} out={c.go} size={34} color={INK} />
			<div style={{position: 'absolute', left: 96, top: 176, display: 'flex', flexDirection: 'column', gap: 10, width: 1300}}>
				<Row at={c.res} size={44}>held still: ε_back = 0, so R = V ÷ I = 6.0 ÷ 3.0 = <AnswerBox at={c.res + 30}><span style={{whiteSpace: 'nowrap'}}>{fx(HELD.R, 1)} Ω</span></AnswerBox></Row>
				<Row at={c.volts - 30} size={44}><span style={{color: ROSE.ink}}>ε_back</span>&nbsp;= 6.0 − 0.80 × 2.0 = <AnswerBox at={c.volts}><span style={{whiteSpace: 'nowrap'}}>{fx(BACK.back, 1)} V</span></AnswerBox></Row>
			</div>
			<Chip x={1100} y={300} at={c.vir} size={32} w={300} color={ROSE.ink} border={ROSE.stroke}>ε_back = V − IR</Chip>
			<Lbl x={1420} y={320} at={c.vir + 10} color={GREY.ink} size={28}>earlier: “No spin, no push back.”</Lbl>
			<Lbl x={B1.motor.x + 20} y={B1.motor.y - 30} at={c.volts} color={ROSE.ink} size={36}>ε_back</Lbl>
			<HandTag x={glow.cx - 120} y={glow.cy + glow.ry + 60} text="hot windings" at={c.amps} size={32} color={HEAT} />
		</>
	);
};

// ---------- 12. memory aid ----------
export const S12: React.FC = () => {
	const id = 'memory-aid';
	const f = useCurrentFrame();
	const mpw = cue(id, 'The magnet pushes the wire'), mag = cap(id, cue(id, 'magnet', 2));
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<EndOnSection cx={640} cy={600} s={1.2} dir="out" fWire={prog(f, mpw, 14)} fMag={prog(f, mag, 14)} />
				<BalReadout box={[[1060, 760], [1300, 830]]} text="0.77 g" />
			</FrameSvg>
			<Lbl x={700} y={440} at={mpw} color={AMBER.ink} size={34}>F on wire</Lbl>
			<Lbl x={700} y={900} at={mag} color={AMBER.ink} size={34}>F on magnet</Lbl>
			<Lbl x={1060} y={730} at={-30} color={NAVY.ink} size={30}>balance reading</Lbl>
			<div style={{position: 'absolute', left: 1000, top: 250, width: 820}}>
				<MemoryCard at={mag} main={<><span style={{color: AMBER.ink}}>The magnet pushes the wire,</span> <span style={{color: NAVY.ink}}>and the wire pushes the magnet.</span></>} sub={<>Δm × g = F</>} />
			</div>
		</>
	);
};
