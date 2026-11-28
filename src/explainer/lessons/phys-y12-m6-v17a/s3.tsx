// Scenes 13 to 18: two attempts (the balance with the cradle and the wire, display blank; the hobby motor at rest with
// a blank multimeter) and brief feedback (givens strip, one stage at a time, one slate crossed slip), the handoff (the
// bench thumbnails, then v17's stage: the supply, switch and ammeter slide away, the flywheel turned by an outside
// drive, the oscilloscope with a flat trace and "?"; its last frame is exported as `M6V17aFinalFrame` for v18) and the
// key notes.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {prog} from '../../kit';
import {FrameSvg, HandTag, SceneHeading} from '../../math/studio';
import {Accent, KeyNotesScene, MemoryCard, QuestionScene} from '../../shared/scenes';
import {INK, TYPE} from '../../shared/tokens';
import {AnswerBox, Chip, CrossedChip, Row} from '../../physics/projectile/board';
import type {Place} from '../../physics/electromagnetism/bench';
import {Lead} from '../../physics/electromagnetism/plates';
import {HobbyMotor, RingFace, hobbyPts, scopeScreen} from '../../physics/electromagnetism/motor';
import {A1, A2, ACCENT, HEAD, HEAD_SIZE, SAMPLE, cap, cue, dur, hold} from './common';
import {AMBER, B1, Bench, CardRect, DMM, Display, FLUX, Lbl, NAVY, ORANGE, Plate, ROSE, Rig, SCOPE_AT, ScopeFlat, Shrunk, TorqueArc, dmmPts, fx} from './parts';

type Pt = [number, number];

// ---------- attempts ----------
const Q1: React.FC<{u?: boolean}> = ({u = false}) => <>A straight wire carrying a current of 2.5 A passes at right angles through the uniform field of a magnet. A length of {u ? <u>4.0 cm</u> : '4.0 cm'} of the wire is in the field. The magnet rests on an electronic balance, and when the current is switched on the balance reading increases by {u ? <u>0.49 g</u> : '0.49 g'}. Take g = 9.8 m s⁻². Calculate the magnetic field strength between the poles.</>;
const Q2: React.FC<{u?: boolean}> = ({u = false}) => <>A small DC motor is connected to a 6.0 V supply. When the shaft is {u ? <u>held still</u> : 'held still'}, the current is 2.4 A. When the motor is running at a {u ? <u>steady speed</u> : 'steady speed'}, the current is 0.60 A. (a) Calculate the resistance of the motor's coil. (b) Calculate the back emf while the motor is running steadily.</>;
/** Attempt 1's picture: the balance, the cradle on its pan and the wire through the gap; display blank, no arrows. */
const BalancePic: React.FC<{reading?: string}> = ({reading = ''}) => (
	<svg width={678} height={560} style={{overflow: 'visible'}}>
		<rect x={10} y={20} width={650} height={520} rx={16} fill="#fffdf8" stroke="rgba(60,45,20,0.2)" strokeWidth={2.5} />
		<Rig bal={{x: 80, y: 330, w: 520}} cradleW={340} x1={40} x2={630} reading={reading} readO={reading ? 1 : 0} />
	</svg>
);
/** Attempt 2's picture: the hobby motor with its flywheel at rest and a multimeter with a blank display. */
const MotorPic: React.FC<{reading?: string}> = ({reading = ''}) => {
	const dp: Place = {x: 60, y: 120, w: 160};
	const mp: Place = {x: 280, y: 220, w: 340};
	const d = dmmPts(dp), m = hobbyPts(mp);
	return (
		<svg width={678} height={560} style={{overflow: 'visible'}}>
			<rect x={10} y={20} width={650} height={520} rx={16} fill="#fffdf8" stroke="rgba(60,45,20,0.2)" strokeWidth={2.5} />
			<Lead pts={[d.amp, [d.amp[0], 470], [m.tabHi[0] - 30, 470], [m.tabHi[0] - 30, m.tabHi[1]], m.tabHi]} width={4} color="#c0392b" />
			<Lead pts={[d.com, [d.com[0], 450], [m.tabLo[0] - 14, 450], [m.tabLo[0] - 14, m.tabLo[1]], m.tabLo]} width={4} color={INK} />
			<Plate spec={DMM} p={dp} /><Display box={d.display} text={reading} />
			<HobbyMotor p={mp} deg={0} />
		</svg>
	);
};
export const S13: React.FC = () => <Accent color={ACCENT}><QuestionScene heading="Your turn" pauseAt={cue('attempt-1', 'Pause here')} hold={hold('attempt-1')} size={34} marks={3} picture={<BalancePic />}><Q1 /></QuestionScene></Accent>;
export const S15: React.FC = () => <Accent color={ACCENT}><QuestionScene heading="Last one" pauseAt={cue('attempt-2', 'Pause here')} hold={hold('attempt-2')} size={34} marks={3} picture={<MotorPic />}><Q2 /></QuestionScene></Accent>;

/** The attempt's picture beside the working, scaled into the right-hand column. */
const SidePic: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
	const f = useCurrentFrame();
	return <div style={{position: 'absolute', left: 1330, top: 430, transform: 'scale(0.75)', transformOrigin: 'top left', opacity: prog(f, at, 14)}}>{children}</div>;
};
// ---------- 14. feedback 1 ----------
const f4 = (v: number) => fx(v, 4);
export const S14: React.FC = () => {
	const id = 'feedback-1';
	const first = cue(id, 'First, the force'), n48 = cue(id, 'zero point zero zero four eight newtons'), bfil = cue(id, 'Then B equals F over I l'), tesla = cue(id, 'tesla'), grams = cue(id, 'Leaving it in grams'), big = cap(id, cue(id, 'big'));
	return (
		<>
			<SceneHeading text="Check your answer" at={-40} size={56} />
			<Shrunk accent={ACCENT} gy={360} givens={<>I = 2.5 A | l = 4.0 cm = 0.040 m | θ = 90° | Δm = 0.49 g | g = 9.8 m s⁻²</>}><Q1 u /></Shrunk>
			<div style={{position: 'absolute', left: 96, top: 450, display: 'flex', flexDirection: 'column', gap: 14, width: 1500}}>
				<Row at={first} size={52}><span style={{color: AMBER.ink}}>F</span> = Δm g = 0.00049 × 9.8 = <span style={{whiteSpace: 'nowrap', color: AMBER.ink}}>{f4(A1.F)} N</span></Row>
				<Row at={bfil} size={52}>B = F ÷ (Il) = 0.0048 ÷ (2.5 × 0.040)</Row>
				<Row at={tesla - 20} size={52}>B = <AnswerBox at={tesla}><span style={{whiteSpace: 'nowrap'}}>{fx(A1.B, 3)} T</span></AnswerBox></Row>
			</div>
			<CrossedChip x={96} y={800} at={grams} crossAt={big} size={34} caption="g → kg first">F = 0.49 × 9.8 = {fx(A1.slipF, 1)} N, B = {fx(A1.slipB, 0)} T</CrossedChip>
			<SidePic at={-20}><BalancePic reading="+0.49 g" /></SidePic>
			<HandTag x={1340} y={880} text="balance change × g = F" at={n48} size={34} color={NAVY.ink} />
		</>
	);
};
// ---------- 16. feedback 2 ----------
export const S16: React.FC = () => {
	const id = 'feedback-2';
	const f = useCurrentFrame();
	const held = cue(id, 'With the shaft held still'), ohms = cue(id, 'two point five ohms'), running = cue(id, 'Running, the back emf'), volts = cue(id, 'volts'), slip = cue(id, 'finding R from the running current'), all = cap(id, cue(id, 'all'));
	return (
		<>
			<SceneHeading text="Check your answer" at={-40} size={56} />
			<Shrunk accent={ACCENT} gy={340} givens={<>V = 6.0 V | held-still I = 2.4 A (not turning) | running I = 0.60 A</>}><Q2 u /></Shrunk>
			<div style={{position: 'absolute', left: 96, top: 430, display: 'flex', flexDirection: 'column', gap: 14, width: 1600}}>
				<Row at={held} size={52}>(a) held still: ε_back = 0, R = 6.0 ÷ 2.4 = <AnswerBox at={ohms}><span style={{whiteSpace: 'nowrap'}}>{fx(A2.R, 1)} Ω</span></AnswerBox></Row>
				<Row at={running} size={52}>(b) <span style={{color: ROSE.ink}}>ε_back</span> = V − IR = 6.0 − 0.60 × 2.5</Row>
				<Row at={volts - 20} size={52}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <AnswerBox at={volts}><span style={{whiteSpace: 'nowrap'}}>{fx(A2.back, 1)} V</span></AnswerBox></Row>
			</div>
			<CrossedChip x={96} y={800} at={slip} crossAt={all} size={34} caption="held-still current gives R">R = 6.0 ÷ 0.60 = {fx(A2.slipR, 0)} Ω</CrossedChip>
			<SidePic at={-20}><MotorPic reading={f < running ? '2.4 A' : '0.60 A'} /></SidePic>
			<HandTag x={1340} y={880} text={f < running ? 'held still' : 'running steadily'} at={held} size={34} color={INK} />
		</>
	);
};

// ---------- 17. handoff ----------
const H = (() => {
	const id = 'handoff';
	return {id, grows: cue(id, 'the force grows in step with the current'), each: cue(id, 'each motor part'), nowBack: cue(id, 'Now back'), outside: cue(id, 'turned by an outside drive'), osc: cue(id, 'oscilloscope'), now: cue(id, 'Its back emf is now its output'), out: cap(id, cue(id, 'output', 2)), end: dur(id) - 1};
})();
const FIN: Place = {x: 260, y: 440, w: 500};
const lerpP = (a: Place, b: Place, t: number): Place => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w + (b.w - a.w) * t});
/** The handoff board at scene frame f (`final`: every label already written, for the next video's first frame). */
export const HandoffBoard: React.FC<{f: number; final?: boolean; chip?: boolean; heading?: boolean}> = ({f, final = false, chip = true, heading = true}) => {
	const at = (x: number) => (final ? -60 : x);
	const away = final ? 1 : prog(f, H.outside, 24);
	const move = final ? 1 : prog(f, H.outside + 10, 30);
	const mp = lerpP(B1.motor, FIN, move);
	const m = hobbyPts(mp);
	const scopeIn = final ? 1 : prog(f, H.osc, 24);
	const deg = 12 * f;
	const sc = scopeScreen(SCOPE_AT);
	const leadA: Pt[] = [m.tabHi, [m.tabHi[0] - 40, m.tabHi[1]], [m.tabHi[0] - 40, 840], [sc.in1[0], 840], sc.in1];
	const leadB: Pt[] = [m.tabLo, [m.tabLo[0] - 20, m.tabLo[1]], [m.tabLo[0] - 20, 880], [sc.in2[0], 880], sc.in2];
	const thumbs = final ? 0 : prog(f, H.grows, 14) * (1 - prog(f, H.nowBack, 14));
	return (
		<>
			{heading ? <SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} /> : null}
			<FrameSvg>
				{away < 0.999 ? <g opacity={1 - away} transform={`translate(${-500 * away} 0)`}><Bench deg={deg} reading="0.80 A" I={0.8} dots={1} phase={f * 3} parts={[1, 1, 1, 0]} /></g> : null}
				<g opacity={scopeIn}>
					<Lead pts={leadA} width={5} color="#c0392b" />
					<Lead pts={leadB} width={5} color={INK} />
				</g>
				<HobbyMotor p={mp} deg={deg} />
				<TorqueArc c={m.fly} r={m.flyR + 34} len={-150} start={150} color={AMBER.stroke} width={10} dash="22 10" opacity={final ? 1 : prog(f, H.outside, 14)} />
				<g opacity={scopeIn} transform={`translate(${300 * (1 - scopeIn)} 0)`}><ScopeFlat q={final ? 1 : f >= H.out ? 0.6 + 0.4 * Math.abs(Math.sin((f - H.out) / 6)) : 1} /></g>
				{thumbs > 0.001 ? <g opacity={thumbs}>
					<CardRect x={96} y={176} w={330} h={200} />
					<line x1={136} y1={346} x2={396} y2={346} stroke={INK} strokeWidth={3} /><line x1={136} y1={346} x2={136} y2={196} stroke={INK} strokeWidth={3} />
					<line x1={136} y1={346} x2={136 + 250} y2={346 - 250 * (SAMPLE.grad / 0.0025) * 0.55} stroke={NAVY.stroke} strokeWidth={5} />
					{[1, 2, 3, 4, 5].map(i => <circle key={i} cx={136 + i * 46} cy={346 - i * 46 * 0.55} r={7} fill={NAVY.stroke} opacity={prog(f, H.grows + 6, 10)} />)}
					<g opacity={prog(f, H.each, 12)}>
						<CardRect x={450} y={176} w={230} h={200} />
						<RingFace cx={565} cy={276} r={62} alpha={90 - f * 3} width={16} />
					</g>
				</g> : null}
			</FrameSvg>
			<Lbl x={m.fly[0]} y={m.fly[1] - m.flyR - 60} at={at(H.outside + 8)} color={AMBER.ink} size={30} anchor="middle">turned by an outside drive</Lbl>
			<Lbl x={FIN.x + 20} y={FIN.y - 30} at={at(H.now)} color={ROSE.ink} size={34}>ε (output)</Lbl>
			<Chip x={1100} y={200} at={at(H.now)} size={32} w={420} color={ROSE.ink} border={ROSE.stroke}>motor → generator</Chip>
			<Lbl x={1450} y={790} at={at(H.osc + 10)} color={INK} size={30} anchor="middle">oscilloscope</Lbl>
			{!final ? <Lbl x={110} y={410} at={H.grows} out={H.nowBack} color={NAVY.ink} size={28}>F ∝ I</Lbl> : null}
			{!final ? <Lbl x={470} y={410} at={H.each} out={H.nowBack} color={INK} size={28}>each part tested</Lbl> : null}
			{chip ? <Chip x={96} y={940 - 50} at={at(H.out)} size={30} w={1728} color={INK} border={INK}>Next: how do simple AC and DC generators produce different outputs?</Chip> : null}
		</>
	);
};
/** v17a's final frame for the next video (v18). */
export const M6V17aFinalFrame: React.FC = () => <HandoffBoard f={H.end} final />;
/** The handoff's last frame (the next video continues the flywheel from it). */
export const V17A_END = {f: H.end};
export const S17: React.FC = () => <HandoffBoard f={useCurrentFrame()} />;

// ---------- 18. key notes ----------
export const S18: React.FC = () => {
	const notes = [
		{content: <>Balance change × g = <span style={{color: AMBER.ink}}>force on magnet = force on wire</span>.</>, at: 2},
		{content: <>Vary <span style={{color: ORANGE.ink}}>I</span>; fix <span style={{color: NAVY.ink}}>B, l and θ = 90°</span>. Zero first, reverse I.</>, at: 6},
		{content: <>F against I: straight through 0; gradient = <span style={{color: FLUX}}>B</span>l.</>, at: 10},
		{content: <>Motor: reverse I or B, it reverses; no split ring, it rocks.</>, at: 14},
		{content: <>Held still: R = V ÷ I. Running: <span style={{color: ROSE.ink}}>ε_back</span> = V − IR.</>, at: 18},
	];
	return (
		<Accent color={ACCENT}>
			<KeyNotesScene notes={notes} size={34} aid={
				<MemoryCard at={24} main={<><span style={{color: AMBER.ink}}>The magnet pushes the wire,</span> <span style={{color: NAVY.ink}}>and the wire pushes the magnet.</span></>} sub={<>Δm × g = F</>} />
			} />
			<HandTag x={1824} y={116} text="pause to copy" at={cue('key-notes', 'Pause')} size={TYPE.hand} color={ACCENT} anchor="end" />
		</Accent>
	);
};
