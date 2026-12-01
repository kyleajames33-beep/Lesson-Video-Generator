// P8-01 Biology scenes 13a to 15: question 1 (two beakers, surface area to volume) as the full worded card with both
// beakers and the countdown; its brief feedback (givens underlined, working, heat arrows, crossed slip); question 2 (a
// flawed method) with the two flasks; its feedback (problem and fix table, crossed slip); the decision rule with the Next
// chip; the key notes. This lesson's own final frame is the key-notes board (exported for bio-m8-b03 to open on).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {NotesBoard} from '../bio-m5-g01/board';
import {HeatArrows, LoopRing} from '../m8-shared/parts';
import {
	AMBER, AMBER_INK, AnsBox, BLUE, Bench, Box, CARD, Chip, Countdown, EDGE, Flask, GREENC, GREYT, HscTag, Tag, INK, ItemCard, Mistake, ON, PicH, QPart, Svg, Sx, T, TERRA, Title, WARM,
	marksCheck, prog, pulse,
} from './parts';
import type {QMark} from './parts';
import {BKR, PL} from './assets';
import {K, Q1_DEM, Q1_STEM, Q2_DEM, Q2_STEM, hold} from './common';

/** A beaker plate (uniform scale) with a coded water tint to a natural level; returns nothing else. */
const Beaker: React.FC<{cx: number; base: number; h: number; level?: number; tint?: string}> = ({cx, base, h, level = 1000, tint = '#9fcbe6'}) => {
	const k = h / (PL.beaker.box[3] - PL.beaker.box[1]);
	const cy = base - h / 2;
	const X = (u: number) => cx + (u - (PL.beaker.box[0] + PL.beaker.box[2]) / 2) * k, Y = (v: number) => cy + (v - (PL.beaker.box[1] + PL.beaker.box[3]) / 2) * k;
	return (
		<g>
			<PicH p={PL.beaker} cx={cx} cy={cy} h={h} />
			<rect x={X(BKR.x0) + 4} y={Y(level)} width={(BKR.x1 - BKR.x0) * k - 8} height={(BKR.floor - level) * k} rx={6} fill={tint} opacity={0.5} />
		</g>
	);
};
const bkTop = (cx: number, base: number, h: number, level = 1000): [number, number, number] => {
	const k = h / (PL.beaker.box[3] - PL.beaker.box[1]);
	const cy = base - h / 2;
	return [cx + (BKR.x0 - (PL.beaker.box[0] + PL.beaker.box[2]) / 2) * k, cy + (level - (PL.beaker.box[1] + PL.beaker.box[3]) / 2) * k, (BKR.x1 - BKR.x0) * k];
};

/** "Pause here to answer." with the countdown ring shown full from the cue until the timed count starts. */
const PauseRing: React.FC<{id: string; at: number; tx: number; ty: number; cx: number; cy: number}> = ({id, at, tx, ty, cx, cy}) => {
	const h = hold(id);
	return (
		<g>
			<Sx x={tx} y={ty} text="Pause here to answer." size={54} color={AMBER_INK} hand at={at} />
			<Countdown start={h.startFrame} end={h.endFrame} x={cx} y={cy} r={50} ringFrom={at} />
		</g>
	);
};

// ---------- 13a. question 1 ----------
const KA = K('attempt-1', {pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<Svg>
		<Title text="Question 1: two beakers" />
		<HscTag />
		<Box x={96} y={150} w={1210} h={780} />
		<QPart blocks={Q1_STEM} x={126} y={226} w={1150} size={40} />
		<QPart blocks={Q1_DEM} x={126} y={560} w={1150} size={40} />
		<Bench x={1340} w={484} y={540} />
		<Beaker cx={1430} base={540} h={150} />
		<Beaker cx={1680} base={540} h={300} />
		<Sx x={1430} y={600} text="50 mL" size={44} color={INK} anchor="middle" weight={800} at={ON} />
		<Sx x={1680} y={600} text="400 mL" size={44} color={INK} anchor="middle" weight={800} at={ON} />
		<PauseRing id="attempt-1" at={KA.pause} tx={1336} ty={700} cx={1580} cy={800} />
	</Svg>
);

// ---------- 13b. feedback 1 ----------
const KB1 = K('feedback-1', {nine: 'Nine divided', p9: 'is point nine', three: 'three divided', p3: 'is point three', more: 'more surface', ratio: 'volume ratio', faster: 'loses heat faster', classic: 'classic mistake', has: 'It has more'});
const M_B: QMark[] = marksCheck([Q1_STEM, Q1_DEM], [
	{phrase: 'cooled by 9.0 °C', at: KB1.nine},
	{phrase: 'After 10 minutes', at: KB1.nine + 8},
	{phrase: 'by 3.0 °C', at: KB1.three},
	{phrase: '50 mL', at: KB1.ratio},
	{phrase: '400 mL', at: KB1.ratio + 6},
]);
export const SceneFeedback1: React.FC = () => {
	const f = useCurrentFrame();
	const sm = bkTop(1520, 740, 120), lg = bkTop(1710, 740, 240);
	const arr = prog(f, KB1.ratio, 12);
	return (
		<Svg>
			<Title text="Feedback: why the small beaker cools faster" />
			<HscTag />
			<Box x={40} y={150} w={700} h={780} />
			<QPart blocks={Q1_STEM} marks={M_B} x={62} y={204} w={656} size={30} />
			<QPart blocks={Q1_DEM} marks={M_B} x={62} y={500} w={656} size={30} />
			<AnsBox x={780} y={160} w={1044} h={230} label="(a) rates" size={44} sizeOld={36} lines={[
				{t: 'small: 9.0 °C ÷ 10 min = 0.90 °C per minute', at: KB1.p9},
				{t: 'large: 3.0 ÷ 10 = 0.30 °C per minute', at: KB1.p3},
			]} />
			<AnsBox x={780} y={410} w={640} h={350} label="(b) explain" size={40} sizeOld={34} lines={[
				{t: 'small beaker: more surface for each mL (larger SA:V)', at: KB1.more},
				{t: 'more heat lost for the heat stored, so its temperature falls faster', at: KB1.faster},
			]} />
			<Tag x={1440} y={414} w={384} text="HSCScience marking guide (illustrative)" size={26} color="#8d857a" ink={GREYT} fill="#f1eee7" />
			<Bench x={1440} w={384} y={740} />
			<Beaker cx={1520} base={740} h={120} />
			<Beaker cx={1710} base={740} h={240} />
			<HeatArrows x={sm[0] - 6} y={sm[1]} w={sm[2] + 12} at={KB1.ratio} n={4} len={80} o={arr} period={36} />
			<HeatArrows x={lg[0]} y={lg[1]} w={lg[2]} at={KB1.ratio} n={4} len={80} o={arr} period={60} />
			<Sx x={1520} y={790} text="50 mL" size={36} color={INK} anchor="middle" weight={800} at={ON} />
			<Sx x={1710} y={790} text="400 mL" size={36} color={INK} anchor="middle" weight={800} at={ON} />
			<Mistake x={780} y={800} text="the large beaker has less surface area" size={40} at={KB1.classic} cross={KB1.has} note="more surface in total; less for each mL" noteW={1000} />
			{void WARM}{void pulse}
		</Svg>
	);
};

// ---------- 13c. question 2 ----------
const KC = K('attempt-2', {pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<Svg>
		<Title text="Question 2: what went wrong?" />
		<HscTag />
		<Box x={96} y={150} w={1210} h={780} />
		<QPart blocks={Q2_STEM} x={126} y={232} w={1150} size={42} />
		<QPart blocks={Q2_DEM} x={126} y={680} w={1150} size={42} />
		<Bench x={1340} w={484} y={580} />
		<Flask x={1460} base={580} k={0.22} id="p01-q2-b" />
		<Flask x={1700} base={580} k={0.22} id="p01-q2-w" wrap={1} />
		<Sx x={1460} y={630} text="bare" size={36} color={INK} anchor="middle" hand at={ON} />
		<Sx x={1700} y={630} text="wrapped in wool" size={36} color={INK} anchor="middle" hand at={ON} />
		<PauseRing id="attempt-2" at={KC.pause} tx={1336} ty={720} cx={1580} cy={820} />
	</Svg>
);

// ---------- 13d. feedback 2 ----------
const KD = K('feedback-2', {one: 'starting temperatures differed', hotter: 'Hotter water', start: 'higher start', both: 'Start both', two: 'volumes differed', measure: 'Measure the same', classic: 'classic mistake', thermo: 'accurate thermometer', unc: 'uncontrolled variable'});
const M_D: QMark[] = marksCheck([Q2_STEM, Q2_DEM], [
	{phrase: 'at 50 °C', at: KD.one + 10},
	{phrase: 'at 40 °C', at: KD.one + 18},
	{phrase: '200 mL', at: KD.two},
	{phrase: '100 mL', at: KD.two + 8},
]);
export const SceneFeedback2: React.FC = () => {
	const f = useCurrentFrame();
	const rowO = (at: number) => 0.45 + 0.55 * prog(f, at, 12);
	const cell = (x: number, y: number, w: number, t: string, at: number, color = INK) => <T x={x} y={y} w={w} text={t} size={36} color={color} at={at} />;
	return (
		<Svg>
			<Title text="Feedback: two problems, two fixes" />
			<HscTag />
			<Box x={40} y={150} w={700} h={780} />
			<QPart blocks={Q2_STEM} marks={M_D} x={62} y={210} w={656} size={32} />
			<QPart blocks={Q2_DEM} marks={M_D} x={62} y={560} w={656} size={32} />
			<rect x={780} y={160} width={1044} height={64} rx={12} fill="#f1ebdf" stroke="rgba(60,45,20,0.45)" strokeWidth={2.5} />
			<Sx x={800} y={204} text="problem" size={34} color={INK} weight={800} at={ON} />
			<Sx x={1320} y={204} text="change that fixes it" size={34} color={INK} weight={800} at={ON} />
			{[0, 1].map(i => { const at = i ? KD.two : KD.one; const lit = prog(f, at, 12) > 0.5; return <g key={i} opacity={rowO(at)}><rect x={780} y={232 + i * 270} width={1044} height={258} rx={12} fill={CARD} stroke={lit ? BLUE : EDGE} strokeWidth={3} strokeDasharray={lit ? undefined : '10 8'} /><line x1={1300} x2={1300} y1={240 + i * 270} y2={482 + i * 270} stroke={EDGE} strokeWidth={2} /><Sx x={800} y={282 + i * 270} text={`${i + 1}`} size={34} color={BLUE} weight={800} at={ON} /></g>; })}
			{cell(836, 284, 440, 'different starting temperatures → hotter water loses heat faster, so the drop may come from the start', KD.start, TERRA)}
			{cell(1320, 284, 484, 'prepare equal volumes at the same starting temperature, then begin both trials', KD.both, GREENC)}
			{cell(836, 554, 440, 'different volumes → changes how fast each cools', KD.two, TERRA)}
			{cell(1320, 554, 484, 'measure the same volume into each with a measuring cylinder', KD.measure, GREENC)}
			<Chip x={1320} y={430} text="callback: bigger difference, faster heat loss" size={28} color={AMBER_INK} ink={INK} at={KD.hotter} out={KD.both + 20} glow={pulse(f, KD.hotter + 4, 30)} />
			<Mistake x={780} y={790} text="use a more accurate thermometer" size={40} at={KD.classic} cross={KD.unc} note="better readings; still an unfair comparison" noteW={1040} />
			{void AMBER}{void KD.thermo}
		</Svg>
	);
};

// ---------- 14. decision rule ----------
const KR = K('decision-rule', {wrap: 'change only the wrap', keep: 'keep the volume', repeat: 'repeat each', graph: 'graph it', claim: 'claim only', next: 'Next'});
export const NEXT_P01 = 'Next: How do insulin and glucagon regulate glucose?';
export const SceneDecision: React.FC = () => {
	const f = useCurrentFrame();
	const nv = prog(f, KR.next, 14);
	return (
		<Svg>
			<Title text="For this insulation test" />
			<Bench x={96} w={520} y={760} />
			<Flask x={220} base={760} k={0.26} id="p01-s14-b" />
			<Flask x={480} base={760} k={0.26} id="p01-s14-w" wrap={1} />
			<ItemCard x={660} y={160} w={1164} title="your plan" size={42} gap={22} faint={0.35} h={630} items={[
				{t: '1 Change one factor (insulation); the bare flask is the control.', at: KR.wrap},
				{t: '2 Same flask, volume, starting temperature, lid, place.', at: KR.keep},
				{t: '3 Read every 4 min; three trials each; use the means.', at: KR.repeat},
				{t: '4 Graph: time (min) across, temperature (°C) up, smooth curves, key.', at: KR.graph},
				{t: '5 Claim: heat loss from this model, not regulation in an animal.', at: KR.claim},
			]} />
			<g opacity={nv}>
				<rect x={96} y={812} width={1728} height={110} rx={55} fill={CARD} stroke={AMBER} strokeWidth={4} />
				<LoopRing g={{cx: 170, cy: 867, R: 36, r: 9}} at={KR.next} />
				<Sx x={240} y={882} text={NEXT_P01} size={44} color={INK} hand at={ON} />
			</g>
			{void TERRA}
		</Svg>
	);
};

// ---------- 15. key notes (this lesson's final frame) ----------
export const NOTES_P01 = [
	'Model: flask of warm water = body; cotton wool = fur; bare flask = control.',
	'Change only the wrap; same flask, volume, 45.0 °C start, lid and place.',
	'Same start matters: a bigger difference from the room means faster heat loss.',
	'Graph time (min) across, temperature (°C) up, smooth curves; rate = drop ÷ time.',
	"Claim only heat loss from this model: a flask makes no heat and can't regulate.",
	'Risk: water at most about 50 °C, flasks on the bench, check glass, mop spills.',
];
export const AID_P01 = "The flask can lose heat, but it can't fight back.";
export const AID_TAG_P01 = 'Same start, same volume, change only the wrap.';
export const SceneNotes: React.FC = () => <NotesBoard notes={NOTES_P01} aid={AID_P01} tag={AID_TAG_P01} size={40} aidTop={680} />;
/** This lesson's final frame, for the next playlist lesson (bio-m8-b03) to open on: the key-notes board. */
export const FinalFrameP01 = SceneNotes;
