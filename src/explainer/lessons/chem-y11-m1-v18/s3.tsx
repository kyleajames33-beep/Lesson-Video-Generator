// Y11 Chem M1 V18 scenes 13 to 18: two HSC-style attempts (whole card with a picture and a periodic table extract; ring
// from "Pause here", 10 s countdown), brief feedback (navy givens strip, balance rows, the extract's box lighting, the
// framed equation with a green tick, one red crossed slip), the handoff (the nucleus changes in nuclear reactions;
// sodium loses an electron and chlorine gains one; "Na+ + Cl- -> ?"; chem-y11-m1-v19 opens on its final frame) and
// the key notes with the memory card, which cross-fade back to the handoff's final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {Givens, QTag} from '../chem-y11-m1-v01/s3';
import {ALARM, AM241, CO60, HEAD, MODEL, NEXT17, NI60, NP237, PART, POT, U238, cuesOf, dur, hold} from './common';
import type {NT} from './common';
import {
	ARROW, AMB_T, BRow, Card, Chip, ElStrip, EqStrip, Fade, Heading, INK, N, NAVY, Nuc, NucT, PAPER, PLUS, PauseHoldR, PenArrow, PenRing, RED_T, ShellAtom, StrikeLine, Sx,
	TEAL_T2, Write, clamp01, lerp, nucW, prog, rFor, shellR, smooth, tw,
} from './parts';
import type {Term} from './parts';
import {PB} from './s1';

const GREEN = '#2f8a5b';
/** One card line: text pieces and inline nuclides (38 px text; nuclides at 46 px with 28 px numbers). */
const QLine: React.FC<{x: number; y: number; parts: (string | NT)[]; size?: number}> = ({x, y, parts, size = 38}) => {
	let xx = x;
	return (
		<>
			{parts.map((p, i) => {
				const x0 = xx;
				if (typeof p === 'string') { xx += tw(p, size, false, 700); return <Sx key={i} x={x0} y={y} text={p} size={size} color={INK} weight={700} at={-1000} />; }
				xx += nucW(p, 46, 28) + 4;
				return <NucT key={i} x={x0} y={y} n={p} size={46} ns={28} />;
			})}
		</>
	);
};
/** A crossed slip: a red-edged chip with a nuclide and a reason, struck in red from `strike`. */
const Slip: React.FC<{x: number; y: number; n: NT; why: string; at: number; strike: number}> = ({x, y, n, why, at, strike}) => {
	const f = useCurrentFrame();
	const v = prog(f, at, 12);
	if (v <= 0.005) return null;
	const w = 40 + nucW(n, 56, 32) + 24 + tw(why, 38, false, 800) + 40;
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={86} rx={43} fill={PAPER} stroke={RED_T} strokeWidth={4} />
			<NucT x={x + 40} y={y + 64} n={n} size={56} ns={32} />
			<Sx x={x + 64 + nucW(n, 56, 32)} y={y + 58} text={why} size={38} color={RED_T} weight={800} at={-1000} />
			<StrikeLine x1={x + 16} y1={y + 52} x2={x + w - 16} y2={y + 36} at={strike} width={7} />
		</g>
	);
};
const EXTRACT1: [number, string][] = [[90, 'Th'], [91, 'Pa'], [92, 'U'], [93, 'Np'], [94, 'Pu'], [95, 'Am']];
const EXTRACT2: [number, string][] = [[26, 'Fe'], [27, 'Co'], [28, 'Ni'], [29, 'Cu']];

// ---------- 13. attempt 1 ----------
const K13 = cuesOf('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Your turn" at={0} />
		<QTag />
		<Card h={610} />
		<QLine x={140} y={290} parts={['Americium-241 (', AM241, '), the radioisotope used in']} />
		<QLine x={140} y={362} parts={['smoke alarms, decays by alpha emission.']} />
		<QLine x={140} y={434} parts={['Write a balanced nuclear equation for this decay and']} />
		<QLine x={140} y={506} parts={['identify the nuclide formed.   (3 marks)']} />
		<Sx x={140} y={580} text="Periodic table extract" size={32} color={INK} weight={800} at={-1000} />
		<ElStrip x={140} y={606} items={EXTRACT1} bw={120} bh={104} />
		<PB p={ALARM} cx={1560} bottom={740} h={300} />
		<Sx x={1560} y={420} text="smoke alarm" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-1')} at={K13.pause} x={140} y={880} cx={1180} cy={780} />
		{void K13.turn}
	</svg>
);

// ---------- 14. feedback 1 ----------
const K14 = cuesOf('feedback-1', {take: 'Take four off', a237: 'is two thirtyseven', n93: 'minus two is', el: 'Element ninetythree', np: 'neptuniumtwothirtyseven', check: 'Check', taking: 'Taking four off', slip: 'the slip'});
const T14: Term[] = [N(AM241), ARROW, N(NP237), PLUS, N(PART.alpha)];
export const SceneFeedback1: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Your turn" at={-1000} />
		<Givens segs={[{t: 'Am-241: top 241, bottom 95   |   alpha emission: alpha particle top 4, bottom 2'}]} />
		<PB p={ALARM} cx={220} bottom={560} h={220} />
		<Sx x={220} y={600} text="americium-241" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<BRow x={420} y={290} w={1404} kind="top" tick={K14.check + 10} steps={[{at: K14.take, segs: [{t: 'top:  −4'}]}, {at: K14.a237, segs: [{t: '241  −  4  =  237'}]}, {at: K14.check, segs: [{t: '241  =  237  +  4'}]}]} />
		<BRow x={420} y={388} w={1404} kind="bot" tick={K14.check + 40} steps={[{at: K14.take + 20, segs: [{t: 'bottom:  −2'}]}, {at: K14.n93, segs: [{t: '95  −  2  =  93'}]}, {at: K14.check + 30, segs: [{t: '95  =  93  +  2'}]}]} />
		<ElStrip x={440} y={520} items={EXTRACT1} bw={120} bh={104} lit={[[K14.el, 93]]} />
		<Write x={1240} y={590} text="93: neptunium" at={K14.el + 10} size={42} color={TEAL_T2} />
		<EqStrip x={460} y={770} terms={T14} size={64} at={K14.np} frameAt={K14.np + 10} />
		<Write x={1260} y={760} text="neptunium-237" at={K14.np + 16} size={44} color={GREEN} />
		<Slip x={96} y={830} n={{sym: 'Pa', A: 237, Z: 91}} why="(four off both numbers)" at={K14.taking} strike={K14.slip} />
		<Write x={1040} y={890} text="alpha: −4 top, −2 bottom" at={K14.slip + 8} size={40} color={RED_T} />
	</svg>
);

// ---------- 15. attempt 2 ----------
const K15 = cuesOf('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Last one" at={0} />
		<QTag />
		<Card h={610} />
		<QLine x={140} y={290} parts={['Cobalt-60 (', CO60, ') is made in a nuclear reactor and']} />
		<QLine x={140} y={362} parts={['decays by beta emission. Write a balanced nuclear']} />
		<QLine x={140} y={434} parts={['equation for this decay and name the element']} />
		<QLine x={140} y={506} parts={['formed.   (3 marks)']} />
		<Sx x={140} y={580} text="Periodic table extract" size={32} color={INK} weight={800} at={-1000} />
		<ElStrip x={140} y={606} items={EXTRACT2} bw={120} bh={104} />
		<PB p={POT} cx={1540} bottom={740} h={300} />
		<Sx x={1540} y={420} text="cobalt-60 source" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-2')} at={K15.pause} x={140} y={880} cx={1180} cy={780} />
		{void K15.last}
	</svg>
);

// ---------- 16. feedback 2 ----------
const K16 = cuesOf('feedback-2', {stays: 'top stays at sixty', e28: 'to twentyeight', el: 'Element twentyeight', ni: 'nickelsixty', check: 'Check', taking: 'Taking one off', trap: 'is the trap', came: 'That electron came'});
const T16: Term[] = [N(CO60), ARROW, N(NI60), PLUS, N(PART.beta)];
export const SceneFeedback2: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Last one" at={-1000} />
		<Givens segs={[{t: 'Co-60: top 60, bottom 27   |   beta emission: beta particle top 0, bottom −1'}]} />
		<PB p={POT} cx={220} bottom={560} h={220} />
		<Sx x={220} y={600} text="cobalt-60" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<BRow x={420} y={290} w={1404} kind="top" tick={K16.check + 10} steps={[{at: K16.stays, segs: [{t: '60  =  ?  +  0,   so  ?  =  60'}]}, {at: K16.check, segs: [{t: '60  =  60  +  0'}]}]} />
		<BRow x={420} y={388} w={1404} kind="bot" tick={K16.check + 40} steps={[{at: K16.e28 - 30, segs: [{t: '27  =  ?  +  (−1),   so  ?  =  28'}]}, {at: K16.check + 30, segs: [{t: '27  =  28  +  (−1)'}]}]} />
		<ElStrip x={440} y={520} items={EXTRACT2} bw={120} bh={104} lit={[[K16.el, 28]]} />
		<Write x={1000} y={590} text="28: nickel" at={K16.el + 10} size={42} color={TEAL_T2} />
		<EqStrip x={460} y={770} terms={T16} size={64} at={K16.ni} frameAt={K16.ni + 10} />
		<Write x={1220} y={760} text="nickel-60" at={K16.ni + 16} size={44} color={GREEN} />
		<Slip x={96} y={830} n={{sym: 'Fe', A: 60, Z: 26}} why="(one off the bottom)" at={K16.taking} strike={K16.trap} />
		<Write x={900} y={890} text="a neutron became a proton: bottom +1" at={K16.came} size={40} color={RED_T} />
	</svg>
);

// ---------- 17. handoff: chemistry moves only electrons (final frame; chem-y11-m1-v19 opens on it) ----------
const K17 = cuesOf('handoff', {notice: 'Notice that', ordinary: 'Ordinary chemical', move: 'only move electrons', loses: 'loses one electron', keeps: 'keeps its eleven', plus: 'plus one', gains: 'gains one electron', minus: 'minus one', next: 'Next time', compound: 'a compound'});
/** Final-frame geometry (exported for chem-y11-m1-v19's opening). */
export const HO = {nuc: {cx: 230, cy: 520, R: 100}, na: {cx: 800, cy: 540, R: 175}, cl: {cx: 1390, cy: 540, R: 175}, eq: {x: 1095, y: 900}};
export const NA_E_TO: [number, number] = [HO.na.cx + 120, HO.na.cy - HO.na.R - 60];
export const SceneHandoff: React.FC = () => {
	const f = useCurrentFrame();
	const lift = smooth(prog(f, K17.loses, 26));
	const gain = smooth(prog(f, K17.gains, 30));
	const clIn: [number, number] = [lerp(HO.cl.cx - 60, HO.cl.cx + shellR(HO.cl.R, 3, 2) * Math.cos(-Math.PI / 2 + (7 * 2 * Math.PI) / 8 + 0.6), gain), lerp(HO.cl.cy - HO.cl.R - 150, HO.cl.cy + shellR(HO.cl.R, 3, 2) * Math.sin(-Math.PI / 2 + (7 * 2 * Math.PI) / 8 + 0.6), gain)];
	const got = gain >= 1;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Fade at={K17.next}>
				<Chip x={96} y={188} segs={[{t: NEXT17}]} at={-1000} size={40} color={NAVY} />
			</Fade>
			{/* nuclear: the nucleus changes */}
			<Nuc cx={HO.nuc.cx} cy={HO.nuc.cy} p={MODEL.U.p - 2} n={MODEL.U.n - 2} r={rFor(MODEL.U.p + MODEL.U.n - 4, HO.nuc.R)} />
			<Sx x={HO.nuc.cx} y={HO.nuc.cy + HO.nuc.R + 56} text="nuclear:" size={36} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={HO.nuc.cx} y={HO.nuc.cy + HO.nuc.R + 100} text="the nucleus changes" size={36} color={INK} anchor="middle" weight={800} at={-1000} />
			<Write x={HO.nuc.cx - 70} y={HO.nuc.cy - HO.nuc.R - 40} text="changes" at={K17.notice} size={42} color={RED_T} />
			{/* chemical: only electrons move */}
			<ShellAtom cx={HO.na.cx} cy={HO.na.cy} R={HO.na.R} shells={[2, 8, 1]} label="11+" move={{k: 0, to: NA_E_TO, p: lift}} />
			<ShellAtom cx={HO.cl.cx} cy={HO.cl.cy} R={HO.cl.R} shells={got ? [2, 8, 8] : [2, 8, 7]} label="17+" />
			{f >= K17.gains && !got ? <circle cx={clIn[0]} cy={clIn[1]} r={11} fill="#2f6fd0" stroke="#1f4f9e" strokeWidth={2.5} /> : null}
			<Sx x={HO.na.cx} y={HO.na.cy - HO.na.R - 30} text="sodium atom" size={38} color={INK} anchor="middle" weight={800} at={-1000} out={K17.plus} />
			<Sx x={HO.na.cx - 60} y={HO.na.cy - HO.na.R - 24} text="Na^{+}" size={64} color={TEAL_T2} anchor="middle" weight={800} at={K17.plus} />
			<Sx x={HO.cl.cx} y={HO.cl.cy - HO.cl.R - 30} text="chlorine atom" size={38} color={INK} anchor="middle" weight={800} at={-1000} out={K17.minus} />
			<Sx x={HO.cl.cx} y={HO.cl.cy - HO.cl.R - 24} text="Cl^{−}" size={64} color={TEAL_T2} anchor="middle" weight={800} at={K17.minus} />
			<Sx x={HO.na.cx} y={HO.na.cy + HO.na.R + 50} text="11 protons, 10 electrons" size={34} color={TEAL_T2} anchor="middle" weight={800} at={K17.plus} />
			<Sx x={HO.na.cx} y={HO.na.cy + HO.na.R + 92} text="charge +1" size={38} color={TEAL_T2} anchor="middle" weight={800} at={K17.plus + 6} />
			<Sx x={HO.cl.cx} y={HO.cl.cy + HO.cl.R + 50} text="17 protons, 18 electrons" size={34} color={TEAL_T2} anchor="middle" weight={800} at={K17.minus} />
			<Sx x={HO.cl.cx} y={HO.cl.cy + HO.cl.R + 92} text="charge −1" size={38} color={TEAL_T2} anchor="middle" weight={800} at={K17.minus + 6} />
			<Sx x={HO.na.cx} y={HO.na.cy + HO.na.R + 50} text="chemical: the nucleus" size={34} color={INK} anchor="middle" weight={800} at={-1000} out={K17.plus - 10} />
			<Sx x={HO.na.cx} y={HO.na.cy + HO.na.R + 92} text="stays the same" size={34} color={INK} anchor="middle" weight={800} at={-1000} out={K17.plus - 10} />
			<PenRing cx={HO.na.cx} cy={HO.na.cy} rx={60} ry={56} at={K17.keeps} color={RED_T} seed={4} />
			<Write x={HO.na.cx - 330} y={HO.na.cy - 40} text="nucleus" at={K17.keeps + 6} size={38} color={RED_T} />
			<Write x={HO.na.cx - 330} y={HO.na.cy + 4} text="untouched" at={K17.keeps + 10} size={38} color={RED_T} />
			<Write x={HO.na.cx + 170} y={NA_E_TO[1] - 26} text="only electrons move" at={K17.loses + 20} size={40} color="#1f4f9e" />
			<PenRing cx={clIn[0]} cy={clIn[1]} rx={26} ry={26} at={K17.minus} color={TEAL_T2} seed={2} />
			{/* the next question */}
			<Sx x={HO.eq.x} y={HO.eq.y} text="Na^{+} + Cl^{−} → ?" size={56} color={INK} anchor="middle" weight={800} at={K17.compound} />
			<Write x={HO.eq.x + 260} y={HO.eq.y} text="total charge?" at={K17.compound + 10} size={42} color={TEAL_T2} />
			{void K17.ordinary}{void K17.move}{void clamp01}{void PenArrow}{void U238}
		</svg>
	);
};

// ---------- 18. key notes ----------
const NOTE = 34;
const AMB = (t: string) => ({t, c: AMB_T}), TEA = (t: string) => ({t, c: TEAL_T2});
type NP = {t: string; c?: string} | NT;
export const NOTES: NP[][][] = [
	[[{t: 'Balance both rows: '}, AMB('top = nucleons'), {t: ', '}, TEA('bottom = charge'), {t: '.'}]],
	[[{t: 'α = '}, PART.alpha, {t: ',  β = '}, PART.beta, {t: ',  γ,  n = '}, PART.neutron, {t: ',  p = '}, PART.proton]],
	[[{t: 'Alpha: '}, AMB('top −4'), {t: ', '}, TEA('bottom −2'), {t: '.'}]],
	[[{t: 'Beta: a neutron becomes a proton;'}], [AMB('top same'), {t: ', '}, TEA('bottom +1'), {t: '.'}]],
	[[{t: 'New bottom number = new element'}], [{t: '(transmutation). Gamma: no change.'}]],
];
const NoteLine: React.FC<{x: number; y: number; parts: NP[]}> = ({x, y, parts}) => {
	let xx = x;
	return (
		<>
			{parts.map((p, i) => {
				const x0 = xx;
				if ('t' in p) { xx += tw(p.t, NOTE, false, 700); return <Sx key={i} x={x0} y={y} text={p.t} size={NOTE} color={p.c ?? INK} weight={700} at={-1000} />; }
				xx += nucW(p, 44, 26) + 4;
				return <NucT key={i} x={x0} y={y + 4} n={p} size={44} ns={26} />;
			})}
		</>
	);
};
export const SceneNotes: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('key-notes');
	const outA = D - 46;
	let y = 310;
	const rows = NOTES.map((lines, i) => {
		const y0 = y;
		y += lines.length * 52 + 30;
		return (
			<Fade key={i} at={i * 3}>
				<circle cx={112} cy={y0 - 12} r={8} fill={INK} />
				{lines.map((l, k) => <NoteLine key={k} x={140} y={y0 + k * 52} parts={l} />)}
			</Fade>
		);
	});
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Fade at={-1000} out={outA} d={18}>
				<Write x={96} y={150} text="Key notes: what to write in your book" at={2} size={60} color={INK} cps={40} />
				<Write x={96} y={214} text="Pause the video if you need more time to copy." at={4} size={38} color={AMB_T} />
				{rows}
				<Fade at={6}>
					<rect x={1180} y={262} width={644} height={560} rx={22} fill={PAPER} stroke={NAVY} strokeWidth={5} />
					<Sx x={1210} y={310} text="memory aid" size={30} color={INK} hand at={-1000} />
					<Sx x={1220} y={396} text="Top counts nucleons," size={50} color={AMB_T} hand at={-1000} />
					<Sx x={1220} y={462} text="bottom counts charge." size={50} color={TEAL_T2} hand at={-1000} />
					<NucT x={1260} y={680} n={U238} size={130} ns={70} />
					<PenArrow a={[1560, 560]} b={[1440, 590]} at={-1000} color={AMB_T} bend={0.2} />
					<Sx x={1570} y={566} text="nucleons" size={36} color={AMB_T} weight={800} at={-1000} />
					<PenArrow a={[1560, 760]} b={[1430, 700]} at={-1000} color={TEAL_T2} bend={-0.2} />
					<Sx x={1570} y={770} text="charge" size={36} color={TEAL_T2} weight={800} at={-1000} />
				</Fade>
			</Fade>
			{/* cross-fade back to the handoff's final frame */}
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('handoff') - 1}><SceneHandoff /></Freeze></Fade> : null}
		</svg>
	);
};
