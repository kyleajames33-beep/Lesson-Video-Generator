// Y11 Chem M1 V27 scenes 11 to 16: two HSC-style attempts (whole card with its picture: the paraffin candle; the sugar
// bowl; ring from "Pause here", 10 s countdown), brief feedback (navy givens strip, green framed answers, one red
// crossed slip; a glucose ring with its five O-H groups hydrogen bonding to water), the handoff (the balance: 100.0 g of
// water + 10.0 g of salt = 110.0 g; it ends exactly on chem-y11-m2-v01's opening frame V27Final, imported read-only) and
// the key notes with the memory card, which cross-fade back to that final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {Givens, QTag} from '../chem-y11-m1-v01/s3';
import {G27, ROWS27, V27Final} from '../chem-y11-m2-v01/opening';
import {M} from '../chem-y11-m2-v01/common';
import {BK_EMPTY, CANDLE, K, SALTHEX, SALTSOL, SUGAR, dur, hold, pw} from './common';
import type {PDef} from './common';
import {
	CARD_F, Card, Chain2, Chip, DISP_T, FLine, Fade, Framed, GREEN_T, HB_S, HB_T, Heading, ID_T, INK, Lens, PauseHoldR, Plate, RED_T, Rich, Sx, Water2, Write, prog,
} from './parts';
import type {Seg} from './parts';
import {AID27} from './s2';

const SVG: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; o?: number}> = ({p, cx, bottom, h, at = -1000, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={bottom - h} h={h} at={at} o={o} />;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number}> = ({lines, y0 = 290, lh = 58}) => <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={38} weight={700} />)}</>;
const Row: React.FC<{x?: number; y: number; t: string; at: number; size?: number; tick?: boolean}> = ({x = 96, y, t, at, size = 38, tick = false}) => <Framed x={x} y={y} segs={[{t, c: GREEN_T}]} at={at} size={size} stroke={GREEN_T} tick={tick} />;

// ---------- 11. attempt 1 ----------
const K11 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Heading text="Your turn" at={0} />
		<QTag />
		<Card h={700} />
		<Q lines={['Paraffin wax consists of long-chain molecules', 'containing only carbon and hydrogen. Paraffin wax', 'dissolves in hexane but not in water. Explain this', 'observation in terms of intermolecular forces.', '(3 marks)']} y0={300} lh={64} />
		<PB p={CANDLE} cx={1540} bottom={600} h={330} />
		<Sx x={1540} y={650} text="a paraffin wax candle" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-1')} at={K11.pause} x={140} y={936} cx={1000} cy={740} />
		{void K11.turn}
	</SVG>
);

// ---------- 12. feedback 1 ----------
const K12 = K('feedback-1', {wax: 'Wax molecules are', hexane: 'In hexane, dispersion', water: 'To dissolve in water', saying: 'Saying water repels', slip: 'the classic slip', weakly: 'just too weakly'});
const FB1H = {cx: 1180, cy: 790, r: 115}, FB1W = {cx: 1580, cy: 790, r: 115};
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Heading text="Your turn" at={-1000} />
		<Givens segs={[{t: 'wax: C and H only, long chains   |   hexane: dissolves   |   water: does not'}]} />
		<PB p={CANDLE} cx={1720} bottom={430} h={200} />
		{/* grade fix 1 Dec 2026 (frame was 60% bare before the rows): the two outcomes drawn from the first frame. Hexane
		    lens: wax chains spread among hexane chains (dispersion for dispersion). Water lens: water keeps its hydrogen
		    bonds and the wax chain stays out on top. */}
		<Lens id="v27fb1h" cx={FB1H.cx} cy={FB1H.cy} r={FB1H.r} fill="#f4f1fa">
			{[[-100, -70, 0.1], [-70, 0, -0.1], [-110, 70, 0.15], [10, 40, 0.05], [0, -40, -0.05]].map(([x, y, a], i) => <Chain2 key={i} x={FB1H.cx + x} y={FB1H.cy + y} n={i % 2 ? 8 : 6} ang={a} step={26} r={7} />)}
		</Lens>
		<Sx x={FB1H.cx} y={FB1H.cy + FB1H.r + 38} text="wax in hexane: mixes" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<Lens id="v27fb1w" cx={FB1W.cx} cy={FB1W.cy} r={FB1W.r} fill="#eef5fb">
			<Chain2 x={FB1W.cx - 100} y={FB1W.cy - 70} n={8} step={28} r={7} />
			{[[-80, 0, 0.3], [-10, 10, 2.2], [60, 0, 4.0], [-60, 64, 1.1], [10, 70, 3.4], [80, 60, 5.2]].map(([x, y, a], i) => <Water2 key={i} x={FB1W.cx + x} y={FB1W.cy + y} a={a} s={0.75} />)}
			{[[[-80, 0], [-10, 10]], [[-10, 10], [60, 0]], [[-60, 64], [10, 70]], [[10, 70], [80, 60]], [[-80, 0], [-60, 64]], [[60, 0], [80, 60]]].map(([p, q], i) => <FLine key={'h' + i} a={[FB1W.cx + p[0] + (q[0] - p[0]) * 0.3, FB1W.cy + p[1] + (q[1] - p[1]) * 0.3]} b={[FB1W.cx + p[0] + (q[0] - p[0]) * 0.7, FB1W.cy + p[1] + (q[1] - p[1]) * 0.7]} color={HB_S} width={4} />)}
		</Lens>
		<Sx x={FB1W.cx} y={FB1W.cy + FB1W.r + 38} text="wax in water: stays out" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<Sx x={96} y={360} text="wax: non-polar, dispersion forces only" size={42} color={INK} weight={800} at={K12.wax} />
		<Row y={470} t="in hexane: dispersion for dispersion, a fair trade: dissolves" at={K12.hexane} />
		<Row y={570} t="in water: H-bonds given up for weak dispersion: does not" at={K12.water} tick />
		<Chip x={96} y={650} segs={[{t: 'water repels wax'}]} at={K12.saying} size={38} color={RED_T} strike={K12.weakly} />
		<Write x={140} y={810} text="attract, too weakly" at={K12.weakly + 10} size={46} color={RED_T} />
		{void K12.slip}{void DISP_T}
	</SVG>
);

// ---------- 13. attempt 2 ----------
const K13 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Heading text="Last one" at={0} />
		<QTag />
		<Card h={700} />
		<Q lines={['A glucose molecule (C_6H_12O_6) contains five –OH', 'groups. Glucose is very soluble in water but almost', 'insoluble in hexane. Explain this difference in terms', 'of intermolecular forces.   (3 marks)']} y0={300} lh={70} />
		<PB p={SUGAR} cx={1550} bottom={560} h={250} />
		<Sx x={1550} y={610} text="sugars such as glucose" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<Sx x={1550} y={650} text="are white crystals" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		{/* polish (30 Nov): the two results the question gives, so the lower card is not bare (white crystals shown) */}
		<PB p={SALTSOL} cx={330} bottom={812} h={230} />
		<Sx x={330} y={858} text="in water: dissolves" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<PB p={SALTHEX} cx={680} bottom={812} h={270} />
		<Sx x={680} y={858} text="in hexane: stays solid" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-2')} at={K13.pause} x={140} y={936} cx={1000} cy={740} />
		{void K13.last}
	</SVG>
);

// ---------- 14. feedback 2 ----------
const K14 = K('feedback-2', {each: 'Each O H group', dissolves: 'and it dissolves', hexane: 'Hexane can offer', saying: 'Saying glucose', trap: 'the trap', polar: "It's a polar"});
/** Glucose, C6H12O6: a ring of five C and one O; C1 to C4 carry an O-H, and C5 (next to the ring O) carries CH2OH,
 *  so six carbons and five O-H groups, each O-H ringed violet. */
const Glucose: React.FC<{cx: number; cy: number; ring?: number; hb?: number}> = ({cx, cy, ring = 0, hb = 0}) => {
	const R = 62;
	const V = Array.from({length: 6}, (_, i) => {
		const a = -Math.PI / 2 + (i * Math.PI) / 3 + Math.PI / 6;
		return [cx + Math.cos(a) * R, cy + Math.sin(a) * R, a] as [number, number, number];
	});
	const ringO = 0; // vertex 0 is the ring oxygen
	const C6I = 4; // oh index 4 is on V[5], the ring carbon beside the ring O on the far side from C1: it carries CH2OH
	const ext = (i: number) => (i === C6I ? 40 : 0);
	const oh = V.filter((_, i) => i !== ringO).map(([x, y, a], i) => [x + Math.cos(a) * (54 + ext(i)), y + Math.sin(a) * (54 + ext(i)), a] as [number, number, number]);
	const c6: [number, number] = [V[5][0] + Math.cos(V[5][2]) * 40, V[5][1] + Math.sin(V[5][2]) * 40];
	return (
		<g>
			{V.map(([x, y], i) => <line key={i} x1={x} y1={y} x2={V[(i + 1) % 6][0]} y2={V[(i + 1) % 6][1]} stroke={INK} strokeWidth={5} />)}
			{oh.map(([x, y], i) => <line key={'l' + i} x1={V[i + 1][0]} y1={V[i + 1][1]} x2={x} y2={y} stroke={INK} strokeWidth={4} />)}
			{V.map(([x, y], i) => <circle key={'v' + i} cx={x} cy={y} r={i === ringO ? 13 : 10} fill={i === ringO ? '#b5583c' : '#4a4540'} stroke={INK} strokeWidth={2} />)}
			<circle cx={c6[0]} cy={c6[1]} r={10} fill="#4a4540" stroke={INK} strokeWidth={2} />
			{oh.map(([x, y, a], i) => (
				<g key={'o' + i}>
					<circle cx={x} cy={y} r={12} fill="#b5583c" stroke={INK} strokeWidth={2} />
					<circle cx={x + Math.cos(a + 0.9) * 20} cy={y + Math.sin(a + 0.9) * 20} r={8} fill="#f3ede1" stroke={INK} strokeWidth={2} />
					<circle cx={x + 4} cy={y + 4} r={28} fill="none" stroke={HB_T} strokeWidth={3.5} opacity={ring} />
					<FLine a={[x + Math.cos(a) * 30, y + Math.sin(a) * 30]} b={[x + Math.cos(a) * 64, y + Math.sin(a) * 64]} color={HB_S} o={hb} width={5} />
					<Water2 x={x + Math.cos(a) * 92} y={y + Math.sin(a) * 92} a={a + Math.PI} s={0.75} o={hb} />
				</g>
			))}
		</g>
	);
};
export const SceneFeedback2: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<Heading text="Last one" at={-1000} />
			<Givens segs={[{t: 'glucose: 5 –OH groups   |   water: very soluble   |   hexane: almost insoluble'}]} />
			<Glucose cx={1640} cy={560} ring={prog(f, K14.each, 12)} hb={prog(f, K14.each + 20, 14)} />
			<Row y={400} t="–OH groups hydrogen bond with water: fair trade" at={K14.each} />
			<Sx x={140} y={470} text="so glucose is very soluble in water" size={36} color={GREEN_T} weight={800} at={K14.dissolves} />
			<Row y={580} t="hexane: dispersion only, cannot replace H-bonds" at={K14.hexane} tick />
			<Sx x={140} y={650} text="so glucose is almost insoluble in hexane" size={36} color={GREEN_T} weight={800} at={K14.hexane + 30} />
			<Chip x={96} y={720} segs={[{t: 'glucose is ionic'}]} at={K14.saying} size={38} color={RED_T} strike={K14.trap + 6} />
			<Write x={140} y={870} text="polar molecule; stays whole" at={K14.polar} size={46} color={RED_T} />
			{void ID_T}
		</SVG>
	);
};

// ---------- 15. handoff: nothing lost (ends on chem-y11-m2-v01's opening frame) ----------
const K15 = K('handoff', {one: 'one more thing', weigh: 'Weigh a hundred', ten: 'ten grams of salt', then: 'then dissolve', weighs: 'The solution weighs', lost: 'Nothing is lost', every: 'every ion', physical: 'a physical change', chem: 'In a chemical reaction', next: 'Next time', balanced: 'equation is balanced'});
const BH = 230;
export const SceneHandoff: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('handoff');
	const swap = prog(f, K15.then, 20);
	// the reading changes with the beaker swap (no 0.0 g under a full beaker)
	const disp = swap > 0.5 ? `${(M.water + M.salt).toFixed(1)} g` : `${(0).toFixed(1)} g`;
	const bwE = pw(BK_EMPTY, BH), bwS = pw(SALTSOL, BH);
	const hide = -1000;
	// polish (30 Nov): the last 20 frames draw V27Final alone (the frame chem-y11-m2-v01 opens on); before that the
	// overlays pass an empty display, so the balance reading is drawn once (the grade flagged "110.0 g" over itself)
	if (f >= D - 20) return <SVG><V27Final /></SVG>;
	return (
		<SVG>
			{/* the lens and chip overlays sit under the base layer, so the base balance and its reading stay on top */}
			<g opacity={prog(f, K15.then + 10, 14)}><V27Final display="" outs={{heading: hide, chip: hide, rows: hide, beaker: hide, tared: hide}} /></g>
			<g opacity={prog(f, K15.balanced, 14)}><V27Final display="" outs={{heading: hide, rows: hide, lens: hide, beaker: hide, tared: hide}} /></g>
			<V27Final display={disp} outs={{chip: hide, rows: hide, lens: hide, beaker: hide}} />
			<Plate p={BK_EMPTY} x={G27.pan[0] - bwE / 2} y={G27.pan[1] + 14 - BH} h={BH} o={1 - swap} />
			<Plate p={SALTSOL} x={G27.pan[0] - bwS / 2} y={G27.pan[1] + 14 - BH} h={BH} o={swap} />
			{ROWS27.map((t, i) => <Sx key={i} x={860} y={440 + i * 80} text={t} size={44} color={INK} weight={800} at={i === 0 ? K15.weigh : K15.weighs + 30} />)}
			{void K15.one}{void K15.ten}{void K15.lost}{void K15.physical}{void K15.chem}{void K15.next}
		</SVG>
	);
};

// ---------- 16. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[{t: 'Dissolving trades attractions: old ones given up, new ones formed.'}],
	[{t: 'First prediction: dissolves if the new attractions are about as strong.'}],
	[{t: 'Salt in water: '}, c('ion–dipole attraction', ID_T), {t: '; a hydration shell.'}],
	[{t: 'Non-polar in non-polar: oil, wax, I_2 dissolve in '}, c('hexane', DISP_T), {t: '.'}],
	[{t: '"Like dissolves like" is a guide (hexan-1-ol, AgCl).'}],
];
export const SceneNotes: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('key-notes');
	const outA = D - 46;
	return (
		<SVG>
			<Fade at={-1000} out={outA} d={18}>
				<Write x={96} y={150} text="Key notes: what to write in your book" at={2} size={60} color={INK} cps={40} />
				<Write x={96} y={214} text="Pause the video if you need more time to copy." at={4} size={38} color="#9c5a00" />
				{NOTES.map((n, i) => (
					<Fade key={i} at={i * 3}>
						<circle cx={112} cy={306 + i * 74 - 12} r={8} fill={INK} />
						<Rich x={140} y={306 + i * 74} segs={n} size={NOTE_SIZE} weight={700} />
					</Fade>
				))}
				<Sx x={130} y={712} text="memory aid" size={30} color={INK} hand at={-1000} />
				<Fade at={6}>
					<rect x={100} y={730} width={1720} height={150} rx={22} fill={CARD_F} stroke={INK} strokeWidth={5} />
					<Sx x={140} y={826} text={AID27} size={50} color={INK} hand weight={700} at={-1000} />
				</Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('handoff') - 1}><SceneHandoff /></Freeze></Fade> : null}
		</SVG>
	);
};
