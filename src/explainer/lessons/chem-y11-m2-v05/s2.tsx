// Y11 Chem M2 V05 scenes 6 to 10: worked example 1 in the g01 layout (task strip, navy givens, the 100 g balance,
// one row per element, then the ratio row, the framed CH2O and the mass-share against atom-share bars), the 3 s
// prediction (phosphorus oxide, 1 : 2.50), multiply through (the half oxygen tile cracks, PO3 crossed, the x 2 chip
// slides along the row, framed P2O5, the rounding rule card) and empirical to molecular (glucose and acetic acid cards,
// the painted vinegar bottle, the molar-mass rows, six CH2O stacks snap into C6H12O6).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {K, VINEGAR, hold, pw} from './common';
import {
	AMB_S, AMB_T, BalanceRead, BoxCard, Chip, Countdown, ETile, ELC, Fade, Framed, GOLD, INK, NAVY_T, PAPER, PenArrow, PenRing, Plate, RED, RED_T, Rich, SVG, ShareBar,
	StrikeLine, Sx, TEAL_S, TEAL_T, TaskStrip, ThinStrip, TickMark, Write, clamp01, kf, lerp, prog, richW, smooth,
} from './parts';
import type {Seg} from './parts';

/** Navy givens box. */
const GivensBox: React.FC<{x?: number; y?: number; w?: number; lines: Seg[][]; size?: number; lh?: number; note?: string}> = ({x = 96, y = 270, w = 700, lines, size = 40, lh = 60, note}) => (
	<g>
		<rect x={x} y={y} width={w} height={70 + lines.length * lh + (note ? 34 : 0)} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
		<Sx x={x + 24} y={y + 40} text="givens" size={30} color={NAVY_T} weight={800} at={-1000} />
		{lines.map((l, i) => <Rich key={i} x={x + 24} y={y + 96 + i * lh} segs={l.map(s => ({...s, c: s.c ?? NAVY_T}))} size={size} weight={800} />)}
		{note ? <Sx x={x + 24} y={y + 96 + lines.length * lh - 14} text={note} size={30} color={NAVY_T} weight={700} at={-1000} /> : null}
	</g>
);
const WE1_TASK = 'Find the empirical formula of a compound that is 40.00% C, 6.72% H and 53.28% O.';
const WE1_GIVENS: Seg[][] = [[{t: 'C 40.00%,  H 6.72%,  O 53.28%'}], [{t: 'C 12.01,  H 1.008,  O 16.00 g mol^{−1}'}]];
const RX = 820;
const nRow = (el: string, m: string, mm: string, n: string, nc = TEAL_T): Seg[] => [{t: `n(${el}) = `}, {t: m, c: NAVY_T}, {t: ' ÷ '}, {t: mm, c: NAVY_T}, {t: ' = '}, {t: n, c: nc}];
const ROWS = [['C', '40.00', '12.01', '3.331 mol'], ['H', '6.72', '1.008', '6.667 mol'], ['O', '53.28', '16.00', '3.330 mol']];
const ROW_Y = [420, 510, 600];

// ---------- 6. worked example 1: grams and moles ----------
const K6 = K('we1-moles', {try: "Let's try one", ox1: ['oxygen', 1], hundred: 'In one hundred grams', each: 'each element gets', molar: 'its own molar mass', because: 'because each kind', three: 'three point three three moles', six: 'six point six seven', ox2: ['oxygen', 2]});
export const SceneWe1Moles: React.FC = () => {
	const f = useCurrentFrame();
	const rowAt = [K6.three, K6.six, K6.ox2];
	const cur = f >= K6.molar ? 1 : f >= K6.ox1 ? 0 : -1;
	const divX = RX + richW([{t: 'n(C) = 40.00 ÷ '}], 48);
	return (
		<SVG>
			<ThinStrip lit={cur >= 1 ? [0] : []} cur={cur} />
			<TaskStrip text={WE1_TASK} />
			<GivensBox lines={WE1_GIVENS} note="(data sheet)" />
			<BalanceRead x={96} y={560} h={330} reading={f >= K6.hundred ? '100.00 g' : '0.00 g'} size={46} />
			<Rich x={RX} y={330} segs={[{t: '100 g:  '}, {t: 'C 40.00 g,  H 6.72 g,  O 53.28 g', c: NAVY_T}]} size={44} at={K6.ox1 + 6} />
			{ROWS.map(([el, m, mm, n], i) => <Rich key={el} x={RX} y={ROW_Y[i]} segs={nRow(el, m, mm, n)} size={48} at={rowAt[i] - 40} />)}
			<Write x={1300} y={760} text="own molar mass each" at={K6.because} size={48} color={TEAL_T} />
			<ShareBar x={RX} y={850} w={1000} h={64} title="the compound by mass" parts={[
				{lab: 'C 40.00%', v: 40.0, fill: ELC.C.f, tc: '#ffffff'}, {lab: 'H', v: 6.72, fill: '#ffffff'}, {lab: 'O 53.28%', v: 53.28, fill: ELC.O.f, tc: '#ffffff'},
			]} />
			<PenArrow a={[1290, 740]} b={[divX + 60, 625]} at={K6.because + 8} color={TEAL_S} bend={-0.2} />
			{void K6.try}{void K6.each}
		</SVG>
	);
};

// ---------- 7. worked example 1: the ratio ----------
const K7 = K('we1-ratio', {divide: 'Divide each', carbon: 'Carbon is one', so: 'So the empirical', o: 'C H two O', same: 'same as glucose', notice: 'And notice', seven: 'seven percent', atoms: 'all the atoms', light: 'Light atoms hide'});
const H_ = '#ffffff';
export const SceneWe1Ratio: React.FC = () => {
	const f = useCurrentFrame();
	const gold = prog(f, K7.divide, 12);
	const bars = prog(f, K7.seven - 10, 14);
	const shrink0 = smooth(prog(f, 0, 20));
	return (
		<SVG>
			<ThinStrip lit={[0, 1]} cur={2} />
			<TaskStrip text={WE1_TASK} />
			<GivensBox lines={WE1_GIVENS} note="(data sheet)" />
			<BalanceRead x={96} y={560} h={330} reading="100.00 g" size={46} o={1 - bars} />
			<Fade at={-1000} out={4} d={14}>
				<ShareBar x={RX} y={850} w={1000} h={64} title="the compound by mass" parts={[
					{lab: 'C 40.00%', v: 40.0, fill: ELC.C.f, tc: '#ffffff'}, {lab: 'H', v: 6.72, fill: '#ffffff'}, {lab: 'O 53.28%', v: 53.28, fill: ELC.O.f, tc: '#ffffff'},
				]} />
			</Fade>
			<Rich x={RX} y={330} segs={[{t: '100 g:  '}, {t: 'C 40.00 g,  H 6.72 g,  O 53.28 g', c: NAVY_T}]} size={lerp(44, 34, shrink0)} opacity={1 - 0.5 * gold} />
			{ROWS.map(([el, m, mm, n], i) => <Rich key={el} x={RX} y={ROW_Y[i]} segs={nRow(el, m, mm, n, i === 2 && gold > 0.5 ? GOLD : TEAL_T)} size={48} />)}
			<PenRing cx={RX + richW(nRow('O', '53.28', '16.00', ''), 48) + 110} cy={ROW_Y[2] - 16} rx={130} ry={40} at={K7.divide + 4} color={GOLD} seed={6} />
			<Sx x={1720} y={ROW_Y[2] - 2} text="smallest" size={34} color={GOLD} weight={800} at={K7.divide + 10} />
			<Rich x={RX} y={710} segs={[{t: '÷ 3.330:  ', c: GOLD}, {t: 'C 1.000 : H 2.002 : O 1.000', c: AMB_T}]} size={52} at={K7.carbon - 6} />
			<Sx x={RX} y={770} text="2.002 → 2: very close, so round" size={34} color={INK} weight={800} at={K7.so - 10} />
			<Framed x={RX} y={890} segs={[{t: 'Empirical formula: '}, {t: 'CH_2O', c: AMB_T}]} at={K7.o} size={56} />
			<Fade at={K7.same - 6}>
				{(['C', 'H', 'H', 'O'] as const).map((el, i) => <ETile key={i} el={el} x={1640} y={640 + i * 52} s={48} />)}
				<Sx x={1760} y={690} text="same as" size={30} color={INK} weight={800} at={-1000} />
				<Sx x={1760} y={726} text="glucose" size={30} color={INK} weight={800} at={-1000} />
				<TickMark x={1790} y={770} at={K7.same + 6} s={1.2} />
			</Fade>
			{/* mass share against atom share */}
			<g opacity={bars}>
				<ShareBar x={96} y={640} w={680} h={72} title="share of the mass" grow={smooth(prog(f, K7.seven, 24))} parts={[
					{lab: 'C 40.0', v: 40.0, fill: ELC.C.f, tc: '#ffffff'}, {lab: 'H', v: 6.72, fill: '#f6d9a3', hi: true}, {lab: 'O 53.3', v: 53.28, fill: ELC.O.f, tc: '#ffffff'},
				]} />
				<ShareBar x={96} y={800} w={680} h={72} title="share of the atoms (CH₂O)" grow={smooth(prog(f, K7.atoms, 24))} parts={[
					{lab: 'C', v: 1, fill: ELC.C.f, tc: '#ffffff'}, {lab: 'H', v: 1, fill: '#f6d9a3', hi: true, tc: AMB_T}, {lab: 'H', v: 1, fill: '#f6d9a3', hi: true, tc: AMB_T}, {lab: 'O', v: 1, fill: ELC.O.f, tc: '#ffffff'},
				]} />
			</g>
			<PenRing cx={96 + 0.4 * 680 + 23} cy={676} rx={40} ry={52} at={K7.light} color={AMB_S} seed={8} />
			<Sx x={96} y={930} text="H: 6.7% of the mass, 50% of the atoms" size={34} color={AMB_T} weight={800} at={K7.atoms + 20} />
			<Write x={440} y={600} text="light atoms hide" at={K7.light + 4} size={48} color={AMB_T} />
			{void K7.notice}{void H_}
		</SVG>
	);
};

// ---------- 8. prediction ----------
const K8 = K('prediction', {here: "Here's a trickier", p: 'phosphorus oxide', give: 'same steps give', what: "What's the empirical"});
const PO_TASK = 'Find the empirical formula: 43.64% P, 56.36% O   (P = 30.97, O = 16.00)';
const PORows: React.FC<{ratioAt?: number}> = ({ratioAt = -1000}) => (
	<>
		<Rich x={96} y={340} segs={nRow('P', '43.64', '30.97', '1.409 mol', GOLD)} size={48} />
		<Rich x={96} y={430} segs={nRow('O', '56.36', '16.00', '3.523 mol')} size={48} />
		<Rich x={96} y={540} segs={[{t: '÷ 1.409:  ', c: GOLD}]} size={56} at={ratioAt} />
	</>
);
const RAT_X = 96 + richW([{t: '÷ 1.409:  '}], 56);
/** Tiles: one P and two and a half O (y top), x from 96. */
const TS9 = 110, TY9 = 600;
const xO9 = (i: number) => 250 + i * (TS9 + 14);
const POTiles: React.FC<{crack?: number; dup?: number}> = ({crack = 0, dup = 0}) => {
	const xO = xO9;
	return (
		<g>
			<ETile el="P" x={96} y={TY9} s={TS9} />
			{[0, 1].map(i => <ETile key={i} el="O" x={xO(i)} y={TY9} s={TS9} />)}
			<ETile el="O" x={xO(2)} y={TY9} s={TS9} half o={1 - dup} />
			{crack > 0 && dup < 0.5 ? <path d={`M${xO(2) + TS9 / 2 - 2},${TY9 - 8} l-12,26 l16,20 l-14,24 l14,22 l-10,26`} fill="none" stroke={INK} strokeWidth={4} opacity={crack} /> : null}
			{/* the second copy (x 2): one more P and the other two and a half O; the halves join */}
			<g opacity={dup}>
				<ETile el="P" x={96} y={TY9 + TS9 + 12} s={TS9} />
				<ETile el="O" x={xO(2)} y={TY9} s={TS9} />
				{[3, 4].map(i => <ETile key={i} el="O" x={xO(i)} y={TY9} s={TS9} />)}
			</g>
		</g>
	);
};
export const ScenePrediction: React.FC = () => {
	const h = hold('prediction');
	return (
		<SVG>
			<ThinStrip lit={[0, 1, 2]} cur={-1} />
			<TaskStrip text={PO_TASK} />
			<PORows ratioAt={K8.give} />
			<Rich x={RAT_X} y={540} segs={[{t: 'P 1 : O 2.50', c: AMB_T}]} size={56} at={K8.give} />
			<POTiles />
			<Write x={1150} y={300} text="empirical formula?" at={K8.what} size={50} color={INK} />
			<Chip x={1150} y={340} segs={[{t: 'PO_2?'}]} at={K8.what + 4} size={48} color={INK} hand />
			<Chip x={1150} y={440} segs={[{t: 'PO_3?'}]} at={K8.what + 8} size={48} color={INK} hand />
			<Chip x={1150} y={540} segs={[{t: 'something else?'}]} at={K8.what + 12} size={48} color={INK} hand />
			<BalanceRead x={1150} y={640} h={280} reading="100.00 g" size={40} />
			<Countdown start={h.startFrame} end={h.endFrame} x={1720} y={720} r={64} ringFrom={K8.what} />
			{void K8.here}{void K8.p}
		</SVG>
	);
};

// ---------- 9. multiply through ----------
const K9 = K('multiply-through', {half: 'half an atom', far: 'too far', round: 'Rounding up', po3: 'P O three', mult: 'So multiply both', two: 'by two', gives: 'That gives two', p2o5: 'P two O five', only: 'Only round', endings: 'For endings', instead: 'instead'});
export const SceneMultiply: React.FC = () => {
	const f = useCurrentFrame();
	const dup = smooth(prog(f, K9.two, 30));
	const slide = smooth(prog(f, K9.two - 4, 40));
	const rowW = richW([{t: 'P 1 : O 2.50'}], 56);
	return (
		<SVG>
			<ThinStrip lit={[0, 1, 2]} cur={f >= K9.mult ? 3 : -1} />
			<TaskStrip text={PO_TASK} />
			<PORows />
			<Rich x={RAT_X} y={540} segs={[{t: 'P 1 : O 2.50', c: AMB_T}]} size={56} opacity={1 - prog(f, K9.gives, 12)} />
			<Rich x={RAT_X} y={540} segs={[{t: 'P 2 : O 5', c: AMB_T}]} size={56} at={K9.gives} />
			<Chip x={lerp(RAT_X - 40, RAT_X + rowW + 30, slide)} y={444} segs={[{t: '× 2'}]} at={K9.two} size={40} color={AMB_T} fill="#fdf1dc" />
			<POTiles crack={prog(f, K9.half, 10)} dup={dup} />
			<Fade at={K9.half + 10} out={K9.two}>
				<StrikeLine x1={xO9(2) - 10} y1={TY9 - 8} x2={xO9(2) + TS9 / 2 + 10} y2={TY9 + TS9 + 8} at={K9.half + 12} />
				<StrikeLine x1={xO9(2) + TS9 / 2 + 10} y1={TY9 - 8} x2={xO9(2) - 10} y2={TY9 + TS9 + 8} at={K9.half + 16} />
				<Write x={xO9(2) + TS9 / 2 + 30} y={TY9 + 70} text="no half atoms" at={K9.half + 14} size={44} color={RED_T} />
			</Fade>
			{/* the prediction chips leave; PO3 is the rounded guess, crossed */}
			<Fade at={-1000} out={14}>
				<Chip x={1150} y={340} segs={[{t: 'PO_2?'}]} at={-1000} size={48} color={INK} hand />
				<Chip x={1150} y={540} segs={[{t: 'something else?'}]} at={-1000} size={48} color={INK} hand />
				<BalanceRead x={1150} y={640} h={280} reading="100.00 g" size={40} />
			</Fade>
			<Chip x={1150} y={300} segs={[{t: 'PO_3 (rounded)'}]} at={K9.round} size={48} color={RED_T} strike={K9.po3 + 14} />
			<Write x={1180} y={430} text="too far to round" at={K9.po3 + 20} size={48} color={RED_T} />
			<Framed x={1150} y={600} segs={[{t: 'Empirical formula: '}, {t: 'P_2O_5', c: AMB_T}]} at={K9.p2o5} size={56} />
			<Write x={1660} y={680} text="× 2" at={K9.p2o5 + 12} size={52} color={AMB_T} />
			{/* the rounding rule */}
			<Fade at={K9.only}>
				<rect x={96} y={846} width={1728} height={92} rx={18} fill={PAPER} stroke={INK} strokeWidth={3} />
				<rect x={96} y={846} width={14} height={92} rx={4} fill={TEAL_S} />
				<Rich x={134} y={906} segs={[{t: 'very close (within about 0.05): round', c: INK}]} size={40} weight={800} />
				<Rich x={950} y={906} segs={[{t: '.5 → × 2    .33 → × 3    .25 → × 4', c: AMB_T}]} size={40} weight={800} at={K9.endings} />
			</Fade>
			{void K9.far}{void K9.instead}{void clamp01}{void RED}{void kf}
		</SVG>
	);
};

// ---------- 10. from empirical to molecular ----------
const K10 = K('molecular-formula', {how: 'So how do', only: 'only gives the ratio', both: 'acetic acid both', tell: 'To tell them', glu: "Glucose's is", ch2o: "C H two O's", six: "That's six times", units: 'six C H two O units', c6: 'C six H twelve', mult: 'That multiplier must', go: 'go back and check'});
const Stack: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
	<g opacity={o}>{(['C', 'H', 'H', 'O'] as const).map((el, i) => <ETile key={i} el={el} x={x} y={y + i * (s + 4)} s={s} />)}</g>
);
export const SceneMolecular: React.FC = () => {
	const f = useCurrentFrame();
	const snap = smooth(prog(f, K10.units, 36));
	const vh = 300;
	return (
		<SVG>
			<Write x={96} y={150} text="From empirical to molecular" at={0} size={60} color={INK} cps={40} />
			{/* glucose card: one CH2O stack, then six snap together */}
			<BoxCard x={96} y={196} w={780} h={330}>
				<Sx x={124} y={252} text="glucose" size={48} color={INK} weight={800} at={-1000} />
				<Chip x={340} y={214} segs={[{t: 'CH_2O'}]} at={-1000} size={36} color={AMB_T} />
				{Array.from({length: 6}, (_, i) => <Stack key={i} x={lerp(130, 130 + i * 96, snap)} y={290} s={54} o={i === 0 ? 1 : snap} />)}
				<Rich x={720} y={400} segs={[{t: '× 6?', c: TEAL_T}]} size={48} anchor="middle" at={K10.six} out={K10.units} />
			</BoxCard>
			{/* acetic acid card with the vinegar bottle */}
			<BoxCard x={96} y={556} w={780} h={350}>
				<Sx x={124} y={612} text="acetic acid" size={48} color={INK} weight={800} at={-1000} />
				<Chip x={410} y={574} segs={[{t: 'CH_2O'}]} at={-1000} size={36} color={AMB_T} />
				<Stack x={130} y={650} s={48} />
				<Stack x={190} y={650} s={48} o={prog(f, K10.mult - 20, 14)} />
				<Rich x={270} y={760} segs={[{t: 'C_2H_4O_2 (2 units)', c: INK}]} size={40} at={K10.mult - 20} />
				<Plate p={VINEGAR} x={860 - pw(VINEGAR, vh) - 10} y={580} h={vh} />
				<Sx x={270} y={860} text="vinegar contains acetic acid" size={32} color={INK} hand at={K10.both} />
			</BoxCard>
			{/* the molar-mass rows */}
			<Fade at={K10.tell - 4}><rect x={920} y={196} width={904} height={100} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} /></Fade>
			<Rich x={946} y={264} segs={[{t: 'MM(glucose) = 180.16 g mol^{−1}', c: NAVY_T}]} size={44} at={K10.glu} />
			<Sx x={946} y={264} text="the molar mass tells them apart" size={36} color={NAVY_T} weight={800} at={K10.tell} out={K10.glu} />
			<Rich x={920} y={390} segs={[{t: 'MM(CH_2O) = 12.01 + 2(1.008) + 16.00'}]} size={44} at={K10.ch2o} />
			<Rich x={1150} y={450} segs={[{t: '= 30.03 g mol^{−1}', c: TEAL_T}]} size={44} at={K10.ch2o + 14} />
			<Rich x={920} y={560} segs={[{t: '180.16 ÷ 30.03 = '}, {t: '6.00', c: TEAL_T}]} size={52} at={K10.six} />
			<Framed x={920} y={690} segs={[{t: 'Molecular formula: '}, {t: 'C_6H_12O_6', c: TEAL_T}]} at={K10.c6} size={56} />
			<Write x={1600} y={560} text="6 units" at={K10.units} size={50} color={TEAL_T} />
			<Chip x={920} y={770} segs={[{t: 'multiplier must be whole: 6.00'}]} at={K10.mult} size={38} color={GREEN_INK} />
			<Chip x={1540} y={770} segs={[{t: '× 5.5?'}]} at={K10.mult + 20} size={38} color={RED_T} strike={K10.go - 6} />
			<Write x={1460} y={910} text="go back and check" at={K10.go} size={46} color={RED_T} />
			{void K10.how}{void K10.only}{void AMB_S}{void GOLD}{void PenRing}
		</SVG>
	);
};
const GREEN_INK = '#23704a';
