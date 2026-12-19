// Scenes 1 to 6: the hook (v17's handoff board slides away; the current balance bench builds: the magnet cradle on the
// top-pan balance, the stiff copper wire held by the boss through the gap, the circuit along the right; switch on
// 3.00 A and the reading jumps to 0.77 g with nothing touching the magnet; three prediction chips), why the balance
// reads the force (the end-on section pushed in from the gap, the hand-rule axes, the paired forces on wire and magnet,
// F = Δm g, θ = 90° so F = BIl), a fair test (variable cards; the rheostat steps the current), measuring carefully
// (the displays side by side; tare, a short switch-on, heating drift, the reversed leads, the reading pair and the
// drift that cancels), the risk check and the repeats strip with the resolution bars.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Countdown, Mark, prog} from '../../kit';
import {FrameSvg, HandTag, SceneHeading, kf} from '../../math/studio';
import {INK} from '../../shared/tokens';
import {AnswerBox, Chip, Row} from '../../physics/projectile/board';
import {Display, KnifeSwitch, Plate, dmmPts, lvsPts, switchPts} from '../../physics/electromagnetism/bench';
import type {Place} from '../../physics/electromagnetism/bench';
import {FlowDots} from '../../physics/electromagnetism/induction';
import {Arrow2} from '../../physics/electromagnetism/magnetic';
import {Lead} from '../../physics/electromagnetism/plates';
import {scopeScreen} from '../../physics/electromagnetism/motor';
import {HandoffBoard as V17Board, M6V17FinalFrame, V17_END} from '../phys-y12-m6-v17/s3';
import {DRIFT_A, HEAD, HEAD_SIZE, HOOK, PAIR, REPEATS, SHARE, cap, cue, dmShown, holdIf} from './common';
import {AMBER, BALANCE, BG, BalReadout, BalanceBench, CR_W, CardRect, CopperWire, DMM, DRIFT, EndOnSection, FLUX, GREY, HandAxes, LV, LVS, Lbl, NAVY, ORANGE, RH, RIG, Ring, Rig, SCOPE_AT, SLATE, STAND, SpareMagnet, Strip, WIRE, fx, rigGeom, svgText} from './parts';

type Pt = [number, number];
const amps = (I: number) => `${I < 0 ? '−' : ''}${Math.abs(I).toFixed(2)} A`;
const grams = (m: number) => `${m < -0.004 ? '−' : ''}${Math.abs(m).toFixed(2)} g`;
const CHIPS = ['the wire pushes it', 'heat from the current', 'the balance drifting'];

// ---------- 1. hook ----------
export const S01: React.FC = () => {
	const id = 'hook';
	const f = useCurrentFrame();
	const later = cue(id, "We'll look at its output next time"), bench = cue(id, 'at the bench'), here = cue(id, "Here's a magnet on an electronic balance"), on = cue(id, 'Switch on three amps'), jumps = cue(id, 'the reading jumps'), gr = cue(id, 'grams'), nothing = cue(id, 'Nothing is touching the magnet'), down = cue(id, 'down'), think = cap(id, cue(id, 'think'));
	const h = holdIf(id);
	if (f < 1) return <M6V17FinalFrame />;
	const out = prog(f, bench, 24);
	const benchO = prog(f, bench + 10, 24);
	const I = f >= on ? HOOK.I : 0;
	const sc = scopeScreen(SCOPE_AT);
	const pulse = f >= nothing && f < nothing + 40 ? Math.sin((Math.PI * (f - nothing)) / 20) ** 2 : 0;
	const [g1, g2] = [RIG.gapL, RIG.gapR];
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			{out < 0.999 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateX(${-700 * out}px)`}}><V17Board f={V17_END.f + f} final chip={false} heading={false} /></div> : null}
			<Chip x={96} y={890} at={-60} out={1} size={30} w={1728} color={INK} border={INK}>Next: how can we test the motor effect and a DC motor at the bench?</Chip>
			<HandTag x={sc.x + sc.w - 10} y={sc.y - 24} text="next time" at={later} out={bench} size={34} color={INK} />
			<FrameSvg>
				{benchO > 0.001 ? <g opacity={benchO} transform={`translate(${160 * (1 - benchO)} 0)`}>
					<BalanceBench reading={f >= jumps ? grams(HOOK.dm) : '0.00 g'} amps={amps(I)} I={I} open={1 - prog(f, on, 10)} phase={f * 3} slide={0.8} />
					{[-15, 15].map(dy => <line key={dy} x1={g1[0] + 8} y1={RIG.wy + dy} x2={g2[0] - 8} y2={RIG.wy + dy} stroke={NAVY.stroke} strokeWidth={3 + 4 * pulse} strokeDasharray="10 8" />)}
				</g> : null}
				<Ring cx={(BG.d.display[0][0] + BG.d.display[1][0]) / 2} cy={(BG.d.display[0][1] + BG.d.display[1][1]) / 2} rx={90} ry={50} at={on + 10} color={ORANGE.stroke} />
				<Ring cx={(RIG.display[0][0] + RIG.display[1][0]) / 2} cy={(RIG.display[0][1] + RIG.display[1][1]) / 2} rx={175} ry={52} at={gr} color={INK} />
				{f >= down ? <g opacity={prog(f, down, 12)}><Arrow2 from={[RIG.cx + 120, RIG.wy + 34]} to={[RIG.cx + 120, RIG.wy + 150]} color={AMBER.stroke} width={8} head={26} dash="14 9" /></g> : null}
				{h ? <Countdown start={h.startFrame} end={h.endFrame} x={1700} y={270} r={56} ringFrom={h.startFrame - 30} /> : null}
			</FrameSvg>
			<Lbl x={RIG.cx + 150} y={RIG.wy + 100} at={down} color={AMBER.ink} size={44}>?</Lbl>
			<HandTag x={RIG.gapR[0] + 12} y={RIG.wy - 30} text="not touching" at={here + 30} out={think} size={30} color={NAVY.ink} />
			<HandTag x={1040} y={520} text="a current balance" at={here + 50} size={30} color={INK} />
			<HandTag x={RIG.display[1][0] + 30} y={RIG.display[0][1] - 10} text="heavier?" at={gr + 8} size={36} color={NAVY.ink} />
			{CHIPS.map((c, i) => <Chip key={c} x={1100} y={190 + i * 72} at={think + i * 6} size={36} w={520}>{c}</Chip>)}
		</>
	);
};

// ---------- 2. why the balance reads the force ----------
const INS = {x: 1090, y: 170, w: 760, h: 390, cx: 1330, cy: 340, s: 0.8};
export const S02: React.FC = () => {
	const id = 'balance-reads-force';
	const f = useCurrentFrame();
	const wire = cue(id, "It's the wire"), palm = cue(id, 'palm rule'), upw = cue(id, 'upwards'), hard = cue(id, 'hard'), weighs = cue(id, 'So the balance weighs the motor effect'), change = cue(id, 'Change grams to kilograms'), newtons = cue(id, 'newtons'), flib = cue(id, 'F equals l I B sine theta'), becomes = cue(id, 'becomes F equals B I l'), cur = cap(id, cue(id, 'current', 2));
	const push = prog(f, palm, 22) * (1 - prog(f, weighs, 16));
	// the inset grows out of the wire in the gap (a push in along the wire)
	const k = 0.15 + 0.85 * prog(f, palm, 22);
	const ox = RIG.cx + (INS.x + INS.w / 2 - RIG.cx) * prog(f, palm, 22), oy = RIG.wy + (INS.y + INS.h / 2 - RIG.wy) * prog(f, palm, 22);
	const pairO = prog(f, hard, 14);
	const axesO = prog(f, upw, 14) * (1 - prog(f, hard + 30, 16));
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<BalanceBench reading={grams(HOOK.dm)} amps={amps(HOOK.I)} I={HOOK.I} phase={f * 3} slide={0.8} dim={1 - 0.6 * push} />
				<g opacity={prog(f, palm + 10, 12)}><Arrow2 from={[RIG.cx + 60, RIG.wy - 16]} to={[RIG.cx + 60, RIG.wy - 120]} color={AMBER.stroke} width={8} head={24} /></g>
				<g opacity={pairO}><Arrow2 from={[RIG.cx + 60, RIG.wy + 24]} to={[RIG.cx + 60, RIG.wy + 128]} color={AMBER.stroke} width={8} head={24} /></g>
				<HandAxes x={600} y={420} L={110} opacity={axesO} />
				{push > 0.001 ? <g opacity={push} transform={`translate(${ox} ${oy}) scale(${k}) translate(${-(INS.x + INS.w / 2)} ${-(INS.y + INS.h / 2)})`}>
					<CardRect x={INS.x} y={INS.y} w={INS.w} h={INS.h} />
					<EndOnSection cx={INS.cx} cy={INS.cy} s={INS.s} dir="out" fWire={prog(f, palm + 16, 14)} fMag={pairO} />
					<path d={`M${INS.cx + 200},${INS.cy - 120} l14,0 l0,${280} l-14,0`} fill="none" stroke={NAVY.stroke} strokeWidth={5} opacity={pairO} />
					<text x={INS.x + 20} y={INS.y + 44} style={svgText(26, ORANGE.ink)}>I: towards you</text>
					<text x={INS.cx + 230} y={INS.cy - 105} style={svgText(30, AMBER.ink)}>F on wire</text>
					<text x={INS.cx + 230} y={INS.cy + 175} opacity={pairO} style={svgText(30, AMBER.ink)}>F on magnet</text>
					<text x={INS.cx + 230} y={INS.cy + 25} opacity={pairO} style={svgText(30, NAVY.ink)}>equal and opposite</text>
					<text x={INS.cx + 230} y={INS.cy + 62} opacity={pairO} style={svgText(28, NAVY.ink)}>(Newton's third law)</text>
				</g> : null}
				{f >= cur ? <g opacity={prog(f, cur, 12)}><Arrow2 from={[1110, 545]} to={[RIG.display[1][0] + 10, RIG.display[0][1] - 4]} color={NAVY.stroke} width={5} head={20} /></g> : null}
			</FrameSvg>
			{CHIPS.map((c, i) => <Chip key={c} x={1100} y={190 + i * 72} at={-60} out={i === 0 ? palm : wire + 10} size={36} w={520}>{c}</Chip>)}
			{f >= wire && f < palm + 10 ? <div style={{position: 'absolute', left: 1560, top: 196}}><svg width={60} height={60} style={{overflow: 'visible'}}><Mark x={30} y={30} at={wire} kind="tick" color={INK} size={40} /></svg></div> : null}
			<Lbl x={RIG.cx + 80} y={RIG.wy - 100} at={palm + 10} out={weighs} color={AMBER.ink} size={28}>F on wire</Lbl>
			<Lbl x={RIG.cx + 80} y={RIG.wy + 80} at={hard} out={weighs} color={AMBER.ink} size={28}>F on magnet</Lbl>
			<div style={{position: 'absolute', left: 1100, top: 186, display: 'flex', flexDirection: 'column', gap: 8, width: 760}}>
				<Row at={change} size={44}>F = Δm × g</Row>
				<Row at={change + 12} size={44}>&nbsp;&nbsp;= 0.00077 kg × 9.8 m s⁻²</Row>
				<Row at={newtons - 24} size={44}>&nbsp;&nbsp;= <AnswerBox at={newtons}><span style={{whiteSpace: 'nowrap'}}>{fx(HOOK.F, 4)} N</span></AnswerBox></Row>
			</div>
			<Chip x={1100} y={420} at={flib} size={30} w={420} color={GREY.ink} border={GREY.stroke}>earlier: F = lIB sin θ</Chip>
			<Chip x={1100} y={484} at={becomes} size={36} w={420}>θ = 90°: F = <span style={{color: FLUX}}>B</span><span style={{color: ORANGE.ink}}>I</span>l</Chip>
			<HandTag x={1560} y={500} text="F ∝ I?" at={cur} size={44} color={NAVY.ink} />
		</>
	);
};

// ---------- 3. a fair test ----------
const CARD_Y = [176, 246, 316, 386, 456];
export const S03: React.FC = () => {
	const id = 'fair-test';
	const f = useCurrentFrame();
	const indep = cue(id, 'independent variable'), rheo = cue(id, 'rheostat'), dep = cue(id, 'dependent variable'), sameMag = cue(id, 'the same magnet in the same spot'), sameWire = cue(id, 'the same wire through the same stretch'), clamped = cue(id, 'clamped square to the magnet'), sag = cue(id, "can't sag or twist"), deg = cue(id, 'degrees'), valid = cap(id, cue(id, 'valid'));
	const I = f < rheo ? 3 : f < rheo + 30 ? 1 : f < rheo + 60 ? 2 : 3;
	const slide = kf(f, [[0, 0.8], [rheo, 0.8], [rheo + 8, 0.25], [rheo + 30, 0.25], [rheo + 38, 0.52], [rheo + 60, 0.52], [rheo + 68, 0.8]]);
	const sagT = f < sag ? 0 : f < sag + 40 ? Math.sin((Math.PI * (f - sag)) / 40) : 0;
	const ghostO = f >= sag && f < sag + 70 ? 0.6 : 0;
	const r = RIG;
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<BalanceBench reading={grams(dmShown(I))} amps={amps(I)} I={I} phase={f * 3} slide={slide} />
				<rect x={r.cp.x - 10} y={r.b.panY - 22} width={CR_W + 20} height={30} rx={10} fill="none" stroke={NAVY.stroke} strokeWidth={4} strokeDasharray="12 8" opacity={prog(f, sameMag + 10, 12)} />
				{f >= sameWire ? <g opacity={prog(f, sameWire, 12)}>
					<line x1={r.gapL[0]} y1={r.wy + 26} x2={r.gapR[0]} y2={r.wy + 26} stroke={NAVY.stroke} strokeWidth={5} strokeDasharray="14 8" />
					<line x1={r.gapL[0]} y1={r.wy + 12} x2={r.gapL[0]} y2={r.wy + 40} stroke={NAVY.stroke} strokeWidth={5} />
					<line x1={r.gapR[0]} y1={r.wy + 12} x2={r.gapR[0]} y2={r.wy + 40} stroke={NAVY.stroke} strokeWidth={5} />
				</g> : null}
				<Ring cx={STAND.x + 20} cy={WIRE.y} rx={60} ry={50} at={clamped} color={INK} />
				{ghostO > 0 ? <g opacity={ghostO}><CopperWire x1={WIRE.x1} x2={WIRE.x2} y={WIRE.y - 2} sag={40 * sagT} twist={-30 * sagT} color={GREY.stroke} /></g> : null}
				{f >= sag + 40 && f < sag + 70 ? <Mark x={RIG.cx} y={WIRE.y + 50} at={sag + 40} kind="cross" color={SLATE} size={44} /> : null}
				{f >= deg ? <path d={`M${r.gapL[0] - 4},${r.wy - 46} L${r.gapL[0] - 4},${r.wy - 12} L${r.gapL[0] + 30},${r.wy - 12}`} fill="none" stroke={INK} strokeWidth={4} opacity={prog(f, deg, 10)} /> : null}
				<Ring cx={1330} cy={CARD_Y[0] + 30} rx={250} ry={42} at={valid + 6} color={NAVY.stroke} />
			</FrameSvg>
			<Chip x={1090} y={CARD_Y[0]} at={indep} size={34} w={760} color={ORANGE.ink} border={ORANGE.stroke}>independent: I (changed)</Chip>
			<Chip x={1090} y={CARD_Y[1]} at={dep} size={34} w={760} color={NAVY.ink} border={NAVY.stroke}>dependent: change in reading Δm (measured)</Chip>
			<Chip x={1090} y={CARD_Y[2]} at={sameMag} size={34} w={760} color={NAVY.ink} border={NAVY.stroke}>controlled: B (same magnet, same spot)</Chip>
			<Chip x={1090} y={CARD_Y[3]} at={sameWire} size={34} w={760} color={NAVY.ink} border={NAVY.stroke}>controlled: l (same wire, same stretch of gap)</Chip>
			<Chip x={1090} y={CARD_Y[4]} at={deg} size={30} w={760} color={NAVY.ink} border={NAVY.stroke}>controlled: θ = 90° (wire clamped square, no sag or twist)</Chip>
			<HandTag x={500} y={470} text="l: only the part between the magnets" at={sameWire + 10} size={30} color={NAVY.ink} />
			<HandTag x={1100} y={540} text="valid: only I changes" at={valid} size={36} color={NAVY.ink} />
		</>
	);
};

// ---------- 4. measuring carefully (the displays side by side) ----------
const BAL4: Place = {x: 90, y: 640, w: 760};
const R4 = rigGeom(BAL4, 500);
const W4 = {x1: 120, x2: 840};
const LV4: Place = {x: 90, y: 200, w: 260}, DM4: Place = {x: 930, y: 440, w: 240}, SW4: Place = {x: 760, y: 395 - 258 * (170 / 1301), w: 170};
const G4 = (() => {
	const l = lvsPts(LV4), d = dmmPts(DM4), s = switchPts(SW4), y = R4.wy;
	return {l, d, s,
		wire: [[W4.x1 + 10, y], [W4.x2 - 10, y]] as Pt[],
		amp: [[W4.x2 - 10, y], [870, y], [870, 880], [d.amp[0], 880], d.amp] as Pt[],
		com: [d.com, [d.com[0], 905], [1200, 905], [1200, 395], [s.right[0], 395]] as Pt[]};
})();
/** The supply leads, crossed over by `x` (0 normal, 1 swapped). */
const supplyLeads = (x: number) => {
	const {l, s} = G4, y = R4.wy;
	const pa: Pt = [l.pos[0] + (l.neg[0] - l.pos[0]) * x, l.pos[1]], pb: Pt = [l.neg[0] + (l.pos[0] - l.neg[0]) * x, l.neg[1]];
	return {red: [pa, [pa[0], 340], [105, 340], [105, y], [W4.x1 + 10, y]] as Pt[], black: [s.left, [pb[0], 395], pb] as Pt[]};
};
const PS = {x: 1440, y0: 440, k: 260};
export const S04: React.FC = () => {
	const id = 'measuring';
	const f = useCurrentFrame();
	const zero = cue(id, 'zero the balance'), on1 = cue(id, 'Then switch on'), read = cue(id, 'read the ammeter and the balance together'), off1 = cue(id, 'switch off again'), warms = cue(id, 'Current warms the wire'), rev = cue(id, 'reverse the current'), below = cue(id, 'drop below zero'), p79 = cue(id, 'plus zero point seven nine'), m75 = cue(id, 'minus zero point seven five'), drift = cue(id, 'A zero drift lifts both readings'), same2 = cue(id, 'by the same amount', 2), avg = cue(id, 'averaging their sizes'), gr = cap(id, cue(id, 'grams'));
	const swapX = prog(f, rev + 6, 24);
	const closed = (f >= on1 && f < off1) || (f >= warms && f < rev) || f >= below - 6;
	const dir = f >= rev ? -1 : 1;
	const creep = f < warms ? 3 : kf(f, [[warms + 10, DRIFT_A[0]], [warms + 40, DRIFT_A[1]], [warms + 70, DRIFT_A[2]]], false);
	const I = !closed ? 0 : dir > 0 ? (f >= warms ? Math.round(creep * 100) / 100 : 3) : -3;
	const reading = f < zero ? '0.01 g' : !closed ? '0.00 g' : dir > 0 ? grams(dmShown(Math.abs(I))) : grams(PAIR.rev);
	const heat = f >= warms && f < rev ? prog(f, warms, 40) : f >= rev ? 1 - prog(f, rev, 30) : 0;
	const leads = supplyLeads(swapX);
	const loop = [...leads.red, ...G4.wire, ...G4.amp.slice(1), ...G4.com.slice(1), ...leads.black.slice(1)];
	const pulse = f >= read && f < read + 40 ? 1 : 0;
	const tick = (v: number) => PS.y0 - v * PS.k;
	const driftO = prog(f, drift, 14) * (1 - prog(f, gr, 14));
	const dmid = (a: readonly [number, number], b: readonly [number, number]): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<Lead pts={leads.red} width={5} color="#c0392b" />
				<Lead pts={leads.black} width={5} color={INK} />
				<Lead pts={G4.amp} width={5} color={INK} /><Lead pts={G4.com} width={5} color={INK} />
				{closed ? <FlowDots pts={dir > 0 ? loop : [...loop].reverse()} phase={f * 3} gap={50} r={7} color={ORANGE.stroke} /> : null}
				<Plate spec={LVS} p={LV4} />
				<KnifeSwitch p={SW4} open={closed ? 0 : 1} />
				<Rig bal={BAL4} cradleW={500} x1={W4.x1} x2={W4.x2} reading={reading} heat={heat} />
				<Plate spec={DMM} p={DM4} /><Display box={G4.d.display} text={amps(I)} />
				<Ring cx={BAL4.x + (958 - 126) * (BAL4.w / 1148)} cy={BAL4.y + (478 - 286) * (BAL4.w / 1148)} rx={50} ry={40} at={zero} color={NAVY.stroke} />
				{pulse ? <>
					<rect x={R4.display[0][0] - 12} y={R4.display[0][1] - 12} width={R4.display[1][0] - R4.display[0][0] + 24} height={R4.display[1][1] - R4.display[0][1] + 24} rx={10} fill="none" stroke={INK} strokeWidth={5} />
					<rect x={G4.d.display[0][0] - 10} y={G4.d.display[0][1] - 10} width={G4.d.display[1][0] - G4.d.display[0][0] + 20} height={G4.d.display[1][1] - G4.d.display[0][1] + 20} rx={10} fill="none" stroke={INK} strokeWidth={5} />
				</> : null}
				{f >= read ? <path d={`M${R4.display[1][0] + 16},${dmid(...R4.display)[1]} C${R4.display[1][0] + 60},${dmid(...R4.display)[1] - 90} ${G4.d.display[0][0] - 60},${dmid(...G4.d.display)[1] - 40} ${G4.d.display[0][0] - 14},${dmid(...G4.d.display)[1]}`} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="12 8" opacity={prog(f, read, 12) * (1 - prog(f, warms, 12))} /> : null}
				{f >= rev ? <g opacity={prog(f, rev, 12)}><CardRect x={420} y={170} w={330} h={215} /><EndOnSection cx={585} cy={270} s={0.42} dir={swapX > 0.5 ? 'in' : 'out'} fWire={closed ? 1 : 0} labels={false} /></g> : null}
				{/* the reading pair */}
				{f >= p79 ? <g opacity={prog(f, p79, 12)}>
					<line x1={PS.x} y1={tick(0.85)} x2={PS.x} y2={tick(-0.85)} stroke={INK} strokeWidth={3} />
					<line x1={PS.x - 90} y1={PS.y0} x2={PS.x + 110} y2={PS.y0} stroke={INK} strokeWidth={4} />
					<text x={PS.x - 100} y={PS.y0 + 10} textAnchor="end" style={svgText(30, INK)}>0</text>
					<line x1={PS.x - 30} y1={tick(PAIR.fwd)} x2={PS.x + 30} y2={tick(PAIR.fwd)} stroke={NAVY.stroke} strokeWidth={7} />
					<text x={PS.x + 44} y={tick(PAIR.fwd) + 12} style={svgText(36, NAVY.ink)}>+0.79 g</text>
				</g> : null}
				{f >= m75 ? <g opacity={prog(f, m75, 12)}>
					<line x1={PS.x - 30} y1={tick(PAIR.rev)} x2={PS.x + 30} y2={tick(PAIR.rev)} stroke={NAVY.stroke} strokeWidth={7} />
					<text x={PS.x + 44} y={tick(PAIR.rev) + 12} style={svgText(36, NAVY.ink)}>−0.75 g</text>
				</g> : null}
				{driftO > 0.001 ? <g opacity={driftO}>
					<line x1={PS.x - 90} y1={PS.y0 - 24} x2={PS.x + 110} y2={PS.y0 - 24} stroke={DRIFT} strokeWidth={4} strokeDasharray="12 8" />
					<Arrow2 from={[PS.x + 20, tick(PAIR.fwd) + 30]} to={[PS.x + 20, tick(PAIR.fwd) + 4]} color={DRIFT} width={5} head={14} />
					<Arrow2 from={[PS.x + 20, tick(PAIR.rev) + 30]} to={[PS.x + 20, tick(PAIR.rev) + 4]} color={DRIFT} width={5} head={14} />
				</g> : null}
				{f >= same2 ? <g opacity={prog(f, same2, 12)} stroke={NAVY.stroke} strokeWidth={4} fill="none">
					<path d={`M${PS.x - 50},${PS.y0 - 4} l-14,0 L${PS.x - 64},${tick(PAIR.fwd) + 4} l14,0`} />
					<path d={`M${PS.x - 50},${PS.y0 + 4} l-14,0 L${PS.x - 64},${tick(PAIR.rev) - 4} l14,0`} />
				</g> : null}
				{f >= gr ? <g opacity={prog(f, gr, 12)}><Arrow2 from={[PS.x + 170, tick(PAIR.fwd) + 10]} to={[PS.x + 170, tick(PAIR.rev) - 10]} color={NAVY.stroke} width={5} head={18} /></g> : null}
			</FrameSvg>
			<HandTag x={BAL4.x + 380} y={BAL4.y + 250} text="tare: set to zero, switched off" at={zero} out={warms} size={30} color={NAVY.ink} />
			<HandTag x={380} y={330} text="heats, drifts" at={warms + 10} out={rev} size={34} color={DRIFT} />
			<HandTag x={760} y={300} text="leads swapped" at={rev + 10} out={avg} size={30} color={INK} />
			<Lbl x={PS.x - 70} y={(PS.y0 + tick(PAIR.fwd)) / 2 + 10} at={same2} color={NAVY.ink} size={30} anchor="end">0.77 + 0.02</Lbl>
			<Lbl x={PS.x - 70} y={(PS.y0 + tick(PAIR.rev)) / 2 + 10} at={same2} color={NAVY.ink} size={30} anchor="end">0.77 − 0.02</Lbl>
			<HandTag x={1520} y={480} text="zero drift: +0.02 g" at={drift + 6} out={gr} size={28} color={DRIFT} />
			<HandTag x={1520} y={516} text="(drawn larger)" at={drift + 6} out={gr} size={26} color={DRIFT} />
			<Chip x={1560} y={176} at={m75} size={28} w={280} color={GREY.ink} border={GREY.stroke}>illustrative values</Chip>
			<div style={{position: 'absolute', left: 1230, top: 700, width: 640}}>
				<Row at={avg} size={40}><AnswerBox at={avg + 16}><span style={{whiteSpace: 'nowrap'}}>(0.79 + 0.75) ÷ 2 = {fx(PAIR.mean, 2)} g</span></AnswerBox></Row>
			</div>
			<HandTag x={1630} y={300} text="drift cancels" at={gr} size={36} color={NAVY.ink} />
		</>
	);
};

// ---------- 5. a quick risk check ----------
export const S05: React.FC = () => {
	const id = 'risk-check';
	const f = useCurrentFrame();
	const low = cue(id, 'low voltage supply'), keep = cue(id, 'keep the rheostat in the circuit'), five = cue(id, 'At five amps'), hot = cue(id, 'get hot'), offC = cue(id, 'switch off between readings'), touch = cap(id, cue(id, "don't touch them") + 20);
	const I = f >= five && f < offC + 10 ? 5 : 0;
	const heat = prog(f, hot, 20);
	const mag = prog(f, touch, 20);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<BalanceBench reading={grams(dmShown(I))} amps={amps(I)} I={I} open={I > 0 ? 0 : 1} phase={f * 3} slide={0.15} heat={heat} rheoHeat={heat} />
				<Ring cx={LV.x + LV.w / 2} cy={LV.y + 50} rx={150} ry={70} at={low} color={NAVY.stroke} />
				<Ring cx={RH.x + RH.w / 2} cy={RH.y + 88} rx={175} ry={105} at={keep} color={INK} />
				{mag > 0.001 ? <g opacity={prog(f, touch - 6, 10)}>
					<SpareMagnet cx={560 + 90 * mag} cy={420} w={90} />
					<SpareMagnet cx={900 - 90 * mag} cy={420} w={90} />
				</g> : null}
			</FrameSvg>
			<Strip x={1100} y={170} at={low - 10} size={36} w={740}>Risk check</Strip>
			<Chip x={1100} y={250} at={low} size={30} w={740} color={NAVY.ink} border={NAVY.stroke}>low voltage supply</Chip>
			<Chip x={1100} y={314} at={keep} size={30} w={740}>rheostat limits the current</Chip>
			<Chip x={1100} y={378} at={offC} size={30} w={740}>switch off between readings</Chip>
			<Chip x={1100} y={442} at={touch} size={30} w={740}>keep spare magnets apart</Chip>
			<HandTag x={WIRE.x1 + 40} y={WIRE.y - 60} text="hot at high current" at={hot + 6} size={34} color={SLATE} />
		</>
	);
};

// ---------- 6. repeats and resolution ----------
const SC6 = {x0: 160, y: 430, perG: 15000, v0: 0.74};
const X6 = (v: number) => SC6.x0 + (v - SC6.v0) * SC6.perG;
const ZOOM = {x: 1180, y: 176, w: 660, h: 250};
const ZB: Place = {x: 1240 - (387 - 126) * (480 / 484), y: 228 - (427 - 286) * (480 / 484), w: 1148 * (480 / 484)};
const BARS = {base: 900, k: 300};
export const S06: React.FC = () => {
	const id = 'repeats';
	const f = useCurrentFrame();
	const three = cue(id, 'three readings'), c76 = cue(id, 'zero point seven six'), c77 = cue(id, 'zero point seven seven and'), c78 = cue(id, 'zero point seven eight'), pm = cue(id, 'plus or minus zero point zero one'), reads = cue(id, 'reads to zero point zero one grams'), one = cue(id, 'one amp'), reliable = cue(id, 'reliable'), bigger = cue(id, 'Bigger readings shrink'), pct = cap(id, cue(id, 'percentage'));
	const drops = [c76, c77, c78];
	const zr = ZOOM;
	const zd = rigGeom(ZB, 100).display;
	const pulse = f >= reliable && f < reliable + 30 ? 1 : 0;
	const sliver = 8;
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<line x1={SC6.x0 - 30} y1={SC6.y} x2={X6(0.8) + 30} y2={SC6.y} stroke={NAVY.stroke} strokeWidth={5} opacity={prog(f, three, 12)} />
				{[0.74, 0.75, 0.76, 0.77, 0.78, 0.79, 0.8].map(v => <g key={v} opacity={prog(f, three, 12)}><line x1={X6(v)} y1={SC6.y - 10} x2={X6(v)} y2={SC6.y + 10} stroke={NAVY.stroke} strokeWidth={3} /><text x={X6(v)} y={SC6.y + 44} textAnchor="middle" style={svgText(28, NAVY.ink, 700)}>{v.toFixed(2)}</text></g>)}
				{f >= pm - 20 ? <rect x={X6(0.76)} y={SC6.y - 20} width={X6(0.78) - X6(0.76)} height={40} fill={GREY.stroke} opacity={0.3 * prog(f, pm - 20, 14)} /> : null}
				{REPEATS.r.map((v, i) => { const p = prog(f, drops[i], 14); if (p <= 0.001) return null; const y = SC6.y - 96 - 90 * (1 - p); return <g key={i} opacity={p}><rect x={X6(v) - 68} y={y} width={136} height={60} rx={10} fill="#fffdf8" stroke={pulse ? NAVY.stroke : GREY.stroke} strokeWidth={pulse ? 6 : 3} /><text x={X6(v)} y={y + 42} textAnchor="middle" style={svgText(34, GREY.ink)}>{v.toFixed(2)} g</text><line x1={X6(v)} y1={y + 60} x2={X6(v)} y2={SC6.y - 12} stroke={GREY.stroke} strokeWidth={3} /></g>; })}
				{/* the zoom on the balance display */}
				{f >= three ? <g opacity={prog(f, three, 14)}>
					<defs><clipPath id="v17a-zoom"><rect x={zr.x} y={zr.y} width={zr.w} height={zr.h} rx={16} /></clipPath></defs>
					<rect x={zr.x} y={zr.y} width={zr.w} height={zr.h} rx={16} fill="#fffdf8" />
					<g clipPath="url(#v17a-zoom)"><Plate spec={BALANCE} p={ZB} /><BalReadout box={zd} text={f < c76 ? '0.00 g' : f < c77 ? '0.76 g' : f < c78 || f >= pm ? '0.77 g' : '0.78 g'} size={80} /></g>
					<rect x={zr.x} y={zr.y} width={zr.w} height={zr.h} rx={16} fill="none" stroke="rgba(60,45,20,0.25)" strokeWidth={3} />
				</g> : null}
				<Ring cx={(zd[0][0] + zd[1][0]) / 2 + 22} cy={(zd[0][1] + zd[1][1]) / 2} rx={38} ry={56} at={reads + 20} color={NAVY.stroke} />
				{/* resolution bars */}
				{f >= one ? <g opacity={prog(f, one, 12)}>
					<line x1={1200} y1={BARS.base} x2={1820} y2={BARS.base} stroke={INK} strokeWidth={4} />
					<rect x={1250} y={BARS.base - 0.26 * BARS.k * prog(f, one, 18)} width={130} height={0.26 * BARS.k * prog(f, one, 18)} fill={NAVY.soft} stroke={NAVY.stroke} strokeWidth={4} />
					<rect x={1250} y={BARS.base - 0.26 * BARS.k} width={130} height={sliver} fill={NAVY.stroke} opacity={prog(f, one + 18, 10)} />
				</g> : null}
				{f >= bigger ? <g opacity={prog(f, bigger, 12)}>
					<rect x={1560} y={BARS.base - 1.28 * BARS.k * prog(f, bigger, 24)} width={130} height={1.28 * BARS.k * prog(f, bigger, 24)} fill={NAVY.soft} stroke={NAVY.stroke} strokeWidth={4} />
					<rect x={1560} y={BARS.base - 1.28 * BARS.k} width={130} height={sliver} fill={NAVY.stroke} opacity={prog(f, bigger + 24, 10)} />
				</g> : null}
				<Ring cx={1625} cy={BARS.base - 0.64 * BARS.k} rx={110} ry={230} at={pct} color={INK} />
			</FrameSvg>
			<Chip x={160} y={176} at={three} size={28} w={300} color={GREY.ink} border={GREY.stroke}>illustrative values</Chip>
			<HandTag x={X6(0.76)} y={SC6.y + 110} text="reliable: repeats agree" at={reliable} size={34} color={NAVY.ink} />
			<div style={{position: 'absolute', left: 160, top: 610, display: 'flex', flexDirection: 'column', gap: 12, width: 960}}>
				{f < pm ? <>
     <Row at={three} size={44}>Keep the current at 3.0 A.</Row>
     <Row at={three} size={40}>Compare the three balance readings.</Row>
    </> : null}
    <Row at={pm} size={52}><AnswerBox at={pm + 12}><span style={{whiteSpace: 'nowrap', color: NAVY.ink}}>Δm = {fx(REPEATS.mean, 2)} ± {fx(REPEATS.half, 2)} g</span></AnswerBox></Row>
				<Row at={pm + 24} size={40}>± = (0.78 − 0.76) ÷ 2</Row>
			</div>
			<HandTag x={640} y={760} text="half the spread" at={pm + 30} size={32} color={INK} />
			<HandTag x={ZOOM.x + 20} y={ZOOM.y + ZOOM.h + 40} text="resolution: 0.01 g" at={reads + 20} size={34} color={NAVY.ink} />
			<Lbl x={1315} y={BARS.base - 0.26 * BARS.k - 36} at={one + 6} color={NAVY.ink} size={30} anchor="middle">0.26 g (1.0 A)</Lbl>
			<Lbl x={1180} y={BARS.base - 0.26 * BARS.k - 90} at={one + 20} color={NAVY.ink} size={32}>0.01 ÷ 0.26 = {fx(SHARE.small, 1)}%</Lbl>
			<Lbl x={1625} y={BARS.base - 1.28 * BARS.k - 36} at={bigger + 6} color={NAVY.ink} size={30} anchor="middle">1.28 g (5.0 A)</Lbl>
			<Lbl x={1200} y={600} at={bigger + 24} color={NAVY.ink} size={32}>0.01 ÷ 1.28 = {fx(SHARE.big, 1)}%</Lbl>
			<HandTag x={1200} y={912} text="0.01 g sliver drawn larger" at={one + 30} size={26} color={GREY.ink} />
			<HandTag x={1200} y={BARS.base - 0.26 * BARS.k - 150} text="same 0.01 g, smaller share" at={pct} size={32} color={INK} />
		</>
	);
};
