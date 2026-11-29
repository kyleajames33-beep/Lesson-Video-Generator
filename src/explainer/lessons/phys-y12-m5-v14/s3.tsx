// Scenes 12 to 17: two attempts with brief feedback, the handoff (a top view of the banked bend at the design
// speed with the car lapping at a steady speed; its last frame is exported as `V14FinalFrame` for the next
// lesson, drawn with next time's own bend parts so both sides of the join match), the key notes.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {prog} from '../../kit';
import {FrameSvg, HandTag, MarkSpan, SceneHeading} from '../../math/studio';
import {Accent, KeyNotesScene, MemoryCard, QuestionScene} from '../../shared/scenes';
import {CARD, CARD_SHADOW, INK, TYPE} from '../../shared/tokens';
import {AnswerBox, Chip, CrossedChip, DISPLAY, MS, MS2, Readouts, Row, Sup, VecArrow} from '../../physics/projectile/board';
import {CAR} from '../phys-y12-m5-v15/common';
import {BEND, BendCar, BendRing, FLabel, LAP0, VEL} from '../phys-y12-m5-v15/parts';
import {A1, A2, ACCENT, BANK, HEAD, HEAD_SIZE, cue, hold} from './common';
import {AMBER, BankRoad, ExamBank, IN, Lbl, NAVY, SLIP, UP, bankGeo, fx} from './parts';
import type {Stage} from './parts';
import {Boxed, VD} from './s1';

const KMH: React.FC = () => <span style={{fontWeight: 600}}> km h<Sup>−1</Sup></span>;
const M: React.FC<{at?: number; children: React.ReactNode}> = ({at, children}) => (at === undefined ? <>{children}</> : <MarkSpan kind="underline" at={at} color={INK}>{children}</MarkSpan>);
const Q1: React.FC<{mark?: number}> = ({mark}) => <>A highway curve of radius <M at={mark}>150 m</M> is banked at <M at={mark === undefined ? undefined : mark + 6}>5°</M> to the horizontal. Calculate the design speed of the curve (the speed at which no friction is needed), <M at={mark === undefined ? undefined : mark + 12}>in km h<Sup>−1</Sup></M>.</>;
const Q2: React.FC<{mark?: number}> = ({mark}) => <>A banked curve has a <M at={mark}>design speed of {A2.design} km h<Sup>−1</Sup></M>. A car travels around the curve at a <M at={mark === undefined ? undefined : mark + 8}>constant {A2.actual} km h<Sup>−1</Sup></M>. State the direction of the friction force on the car's tyres, and explain why friction acts in this direction.</>;

// ---------- 12 and 14. attempts ----------
export const S12: React.FC = () => <Accent color={ACCENT}><QuestionScene heading="Your turn" pauseAt={cue('attempt-1', 'Pause here')} hold={hold('attempt-1')} size={36} marks={2} picture={<ExamBank deg={A1.th} label="5°" />}><Q1 /></QuestionScene></Accent>;
export const S14: React.FC = () => <Accent color={ACCENT}><QuestionScene heading="Last one" pauseAt={cue('attempt-2', 'Pause here')} hold={hold('attempt-2')} size={36} marks={3} picture={<ExamBank deg={BANK} label="θ" />}><Q2 /></QuestionScene></Accent>;

const Shrunk: React.FC<{children: React.ReactNode; givens: React.ReactNode; gy: number; w?: number}> = ({children, givens, gy, w = 1110}) => (
	<>
		<div style={{position: 'absolute', left: 96, top: 166, width: w, background: CARD, borderRadius: 16, boxShadow: CARD_SHADOW, borderLeft: `8px solid ${ACCENT}`, padding: '10px 24px', ...DISPLAY(30, INK, 600), whiteSpace: 'normal', lineHeight: 1.26}}>{children}</div>
		<div style={{position: 'absolute', left: 96, top: gy, width: w, background: NAVY.soft, borderRadius: 12, border: `3px solid ${NAVY.stroke}`, padding: '6px 20px', ...DISPLAY(30, NAVY.ink, 700), whiteSpace: 'normal'}}>{givens}</div>
	</>
);

// ---------- 13. feedback 1 ----------
export const S13: React.FC = () => {
	const id = 'feedback-1';
	const start = cue(id, 'At the design speed'), five = cue(id, 'tangent of five degrees'), sec = cue(id, 'eleven point three four'), hour = cue(id, 'forty point eight'), radians = cue(id, 'calculator in radians'), root = cue(id, 'square root of a negative');
	return (
		<>
			<SceneHeading text="Check your answer" at={-40} size={56} />
			<Shrunk gy={300} givens={<>r = 150 m | banked at 5° | design speed in km h<Sup>−1</Sup></>}><Q1 mark={8} /></Shrunk>
			<div style={{position: 'absolute', left: 96, top: 380}}><Boxed size={40}>tan θ = v²/(rg), so <VD /> = √(rg tan θ)</Boxed></div>
			<div style={{position: 'absolute', left: 96, top: 480, display: 'flex', flexDirection: 'column', gap: 12}}>
				<Row at={start} ageAt={sec} size={TYPE.current} oldSize={38}>g = 9.8<MS2 />, θ in degrees</Row>
				<Row at={five} ageAt={hour} size={TYPE.working} oldSize={40}>v = √(150 × 9.8 × tan 5°) = √{fx(A1.rgt, 1)}</Row>
				<Row at={sec - 10} size={TYPE.working}>&nbsp;&nbsp;= {fx(A1.v, 2)}<MS /></Row>
				<Row at={hour - 10} size={TYPE.working}>{fx(A1.v, 2)} × 3.6 = <AnswerBox at={hour}><span>{fx(A1.kmh, 1)}<KMH /></span></AnswerBox></Row>
			</div>
			<CrossedChip x={96} y={830} at={radians} crossAt={root} size={32} caption="calculator in degrees">tan 5 (radians) = {fx(A1.tanRad, 2)}</CrossedChip>
			<div style={{position: 'absolute', left: 1250, top: 400, transform: 'scale(0.85)', transformOrigin: 'top left'}}><ExamBank deg={A1.th} label="5°" /></div>
		</>
	);
};

// ---------- 15. feedback 2 ----------
const FB: Stage = {cx: 1500, cy: 840, half: 300, w: 240};
export const S15: React.FC = () => {
	const id = 'feedback-2';
	const f = useCurrentFrame();
	const sixty = cue(id, 'Sixty is slower'), less = cue(id, 'less inward force'), inside = cue(id, 'towards the inside'), up = cue(id, 'acts up the slope'), saying = cue(id, 'The slip is saying'), only = cue(id, 'only true');
	const g = bankGeo(FB, BANK);
	const [x, y] = g.com;
	const s0: [number, number] = [x + g.down[0] * 30, y + g.down[1] * 30 - 40];
	const slipO = prog(f, inside, 12) * (1 - prog(f, up + 30, 14));
	return (
		<>
			<SceneHeading text="Check your answer" at={-40} size={56} />
			<Shrunk gy={330} givens={<>design speed {A2.design} km h<Sup>−1</Sup> | the car travels at a constant {A2.actual} km h<Sup>−1</Sup></>}><Q2 mark={8} /></Shrunk>
			<FrameSvg>
				<BankRoad s={FB} tilt={BANK} into={false} pointerY={FB.cy - 280} />
				{slipO > 0.001 ? <g opacity={slipO}><VecArrow x={s0[0]} y={s0[1]} dx={g.down[0] * 130} dy={g.down[1] * 130} color={SLIP.stroke} width={6} head={22} dash="12 8" at={inside} /></g> : null}
				<VecArrow x={x} y={y} dx={g.up[0] * 120} dy={g.up[1] * 120} color={AMBER.stroke} width={8} head={24} at={up} />
			</FrameSvg>
			<Lbl x={FB.cx - FB.half + 10} y={FB.cy - 306} color={NAVY.ink} size={26}>centre</Lbl>
			<Lbl x={FB.cx} y={FB.cy + 120} color={INK} anchor="middle" size={30}>slower than the design speed</Lbl>
			<Lbl x={s0[0] + g.down[0] * 130 - 10} y={s0[1] + g.down[1] * 130 - 40} at={inside} out={up + 30} color={SLIP.ink} anchor="middle" size={28}>would slip down</Lbl>
			<Lbl x={x + g.up[0] * 120 + 16} y={y + g.up[1] * 120 - 20} at={up} color={AMBER.ink} size={34}>f</Lbl>
			<div style={{position: 'absolute', left: 96, top: 430, display: 'flex', flexDirection: 'column', gap: 12, width: 1110}}>
				<Row at={sixty} size={36}><span style={{color: IN.ink}}>60 &lt; 90: needs less inward force than the bank gives</span></Row>
				<Row at={inside - 20} size={36}><span style={{color: SLIP.ink}}>without friction: it would slide down, towards the inside</span></Row>
				<Row at={up} size={TYPE.working}><AnswerBox at={up + 6}><span>friction acts up the slope (outwards)</span></AnswerBox></Row>
			</div>
			<HandTag x={1100} y={420} text="mv²/r needed is smaller" at={less + 10} size={30} color={IN.ink} />
			<CrossedChip x={96} y={760} at={saying} crossAt={only} size={32} caption="f = 0 only at 90 km h⁻¹">no friction: the road is banked</CrossedChip>
		</>
	);
};

// ---------- 16. handoff: does the inward force do work? ----------
/**
 * The top view of the banked bend at the design speed, drawn with next time's bend parts. `k` display frames
 * since the car set off from 3 o'clock (`lapFrames` per lap); every `at` defaults to "already shown", so the
 * default props give the final frame.
 */
export const HandoffBoard: React.FC<{k?: number; lapFrames?: number; laps?: number; vAt?: number; fAt?: number; labelAt?: number; speedAt?: number; right?: number; askAt?: number; nextAt?: number; pulseF?: number}> = ({k = 0, lapFrames, laps = LAP0, vAt = -60, fAt = -60, labelAt = -30, speedAt = -30, right = 1, askAt = -60, nextAt = -60, pulseF}) => (
	<>
		<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
		<FrameSvg>
			<BendRing />
			<BendCar k={k} lapFrames={lapFrames} vAt={vAt} fAt={fAt} right={right} pulseF={pulseF} />
		</FrameSvg>
		<FLabel k={k} lapFrames={lapFrames} at={labelAt} pulse={pulseF} />
		<Readouts x={1290} y={186} w={534} size={44} at={-30} title="the car, top view" rows={[
			{label: 'laps', value: String(laps), color: INK},
			{label: 'speed', value: fx(CAR.v, 1), unit: <>m s<Sup>−1</Sup> (constant)</>, color: VEL.ink, at: speedAt},
		]} />
		<Chip x={950} y={420} at={askAt} size={36} border={INK}>W = ?</Chip>
		<Chip x={1290} y={470} at={nextAt} size={36} w={534} color={INK} border={INK}>Next: does the inward force do work in uniform circular motion?</Chip>
	</>
);
/** v14's final frame, for the next lesson's opening (matches phys-y12-m5-v15 parts `V14FinalFrame`). */
export const V14FinalFrame: React.FC = () => <HandoffBoard />;
export const S16: React.FC = () => {
	const id = 'handoff';
	const f = useCurrentFrame();
	const round = cue(id, 'all the way'), thousand = cue(id, 'two and a half thousand'), lap = cue(id, 'lap after lap'), never = cue(id, 'speed never changes'), work = cue(id, 'do any work'), not = cue(id, 'why not');
	// three steady laps that finish at 3 o'clock on "why not" (then the car pauses there)
	const lapFrames = Math.max(60, Math.round((not + 4) / LAP0));
	const k = Math.min(f, LAP0 * lapFrames);
	const laps = Math.floor(k / lapFrames);
	return (
		<>
			<HandoffBoard k={k} lapFrames={lapFrames} laps={laps} vAt={round} fAt={round + 8} labelAt={thousand} speedAt={never} right={prog(f, not + 6, 14)} askAt={work} nextAt={not + 10} pulseF={lap} />
			<HandTag x={BEND.cx + BEND.R + 90} y={BEND.cy + 140} text="pushing inwards, lap after lap" at={lap} out={not} size={30} color={AMBER.ink} />
			<Lbl x={BEND.cx} y={205} at={round} out={not} color={NAVY.ink} anchor="middle" size={28}>the banked bend from above (darker: lower, inner edge)</Lbl>
		</>
	);
};

// ---------- 17. key notes ----------
export const S17: React.FC = () => {
	const notes = [
		{content: <>N tilts with the road; resolve horizontally and vertically.</>, at: 2},
		{content: <>Design speed: <span style={{color: UP.ink}}>N cos θ = mg</span>, <span style={{color: IN.ink}}>N sin θ = mv²/r</span>.</>, at: 6},
		{content: <><VD /> = √(rg tan θ), any mass; there N = mg/cos θ.</>, at: 10},
		{content: <><span style={{color: AMBER.ink}}>Slower: f up the slope. Faster: f down the slope.</span></>, at: 14},
		{content: <>No friction at the design speed, little near it.</>, at: 18},
	];
	return (
		<Accent color={ACCENT}>
			<KeyNotesScene notes={notes} size={34} aid={
				<MemoryCard at={24} main={<span><span style={{color: AMBER.ink}}>Friction fights </span><span style={{color: SLIP.ink}}>the slip.</span></span>} sub="Ask which way it would slide without friction."
					picture={<svg width={584} height={200}>
						<line x1={60} y1={170} x2={520} y2={72} stroke={INK} strokeWidth={5} />
						<VecArrow x={330} y={92} dx={-150} dy={32} color={SLIP.stroke} width={6} head={20} dash="12 8" />
						<VecArrow x={330} y={70} dx={150} dy={-32} color={AMBER.stroke} width={7} head={20} />
						<text x={110} y={100} style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 800, fontSize: 28}} fill={SLIP.ink}>would slip</text>
						<text x={470} y={30} style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 800, fontSize: 28}} fill={AMBER.ink}>f</text>
					</svg>} />
			} />
			<HandTag x={1824} y={116} text="pause to copy" at={cue('key-notes', 'Pause')} size={TYPE.hand} color={ACCENT} anchor="end" />
		</Accent>
	);
};
