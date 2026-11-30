// Y11 Chem M1 V19 scenes 1 to 7: V18's final frame (Na+ and Cl-, "Na+ + Cl- -> ?") completing to NaCl with salt, then
// rust's 2 : 3; why atoms form the ions they do (sodium loses one electron, oxygen gains two, both match neon); the
// group decides the charge (mini periodic outline with charge chips); the neutrality rule on the ion counter (NaCl,
// MgCl2); aluminium oxide found by stepping the counter to 2 : 3; the cross-over shortcut with cancel-down; the
// calcium chloride prediction (3 s ring).
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {SceneHandoff as V18Handoff, HO} from '../chem-y11-m1-v18/s3';
import {dur as v18dur} from '../chem-y11-m1-v18/common';
import {GROUPQ, GROUPS, HEAD, ION, RUST, SALT, cuesOf, hold, il, pw, qs} from './common';
import type {PDef} from './common';
import {
	Atom2, Chip, Counter, Countdown, Fade, Fm, Framed, GT0, GroupTable, Heading, INK, IonCard, NAVY, NEG, PAPER, POS, PenArrow, PenRing, Plate, RED_T, Rich, Sx, StrikeLine,
	TEAL_Q, Write, AMB_SUB, fmW, fseg, gtX, lerp, prog, slotPt, smooth,
} from './parts';
import type {CS} from './parts';

export const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; out?: number; o?: number}> = ({p, cx, bottom, h, at = -1000, out, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={bottom - h} h={h} at={at} out={out} o={o} />;
export const Task: React.FC<{text: string; at?: number; out?: number}> = ({text, at = -1000, out}) => <Chip x={96} y={188} segs={[{t: text}]} at={at} out={out} size={36} color={NAVY} />;
/** The ion strip (givens): ion cards with a caption, at the left. */
export const IonStrip: React.FC<{items: {i: (typeof ION)[keyof typeof ION]; cap: string; at?: number}[]; x?: number; y?: number}> = ({items, x = 96, y = 300}) => {
	const f = useCurrentFrame();
	return (
		<g>
			{items.map((it, k) => {
				const o = prog(f, it.at ?? -1000, 12);
				return (
					<g key={k} opacity={o}>
						<IonCard x={x + 100} y={y + k * 90} i={it.i} w={200} h={70} size={44} />
						<Sx x={x + 220} y={y + k * 90 + 12} text={it.cap} size={32} color={INK} weight={800} at={-1000} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- 1. hook: salt and rust ----------
const K1 = cuesOf('hook', {last: 'Last time', put: 'Put them together', salt: 'get salt', ion: 'every chloride ion', rust: 'Rust is different', oxygens: 'three oxygens', why: 'Why those numbers', charges: 'charges on the'});
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const old = 1 - prog(f, K1.put, 16);
	return (
		<>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<Heading text="Balancing nuclear equations: make both rows match" at={-1000} out={K1.put} />
				<Heading text={HEAD} at={K1.put} />
				<Fade at={K1.put}>
					<Rich x={480} y={300} segs={[...fseg(il(ION.Na)), {t: ' + '}, ...fseg(il(ION.Cl)), {t: ' → '}]} size={72} anchor="middle" />
					<Fm x={800} y={300} f="NaCl" size={72} at={K1.ion} />
					<Rich x={480} y={390} segs={[{t: '+1', c: POS}, {t: '  −  '}, {t: '1', c: NEG}, {t: '  =  0'}]} size={52} anchor="middle" at={K1.ion + 8} />
					<PB p={SALT} cx={480} bottom={740} h={300} />
					<Sx x={480} y={810} text="salt: sodium chloride" size={46} color={INK} anchor="middle" weight={800} at={-1000} />
				</Fade>
				<Write x={830} y={400} text="1 : 1" at={K1.ion + 14} size={56} color={AMB_SUB} />
				<PenArrow a={[540, 570]} b={[790, 330]} at={K1.ion + 20} color={AMB_SUB} bend={-0.2} />
				{/* rust */}
				<Sx x={1420} y={300} text="rust contains an iron oxide" size={48} color={INK} anchor="middle" weight={800} at={K1.rust + 10} />
				<PB p={RUST} cx={1440} bottom={620} h={250} at={K1.rust} />
				<Rich x={1420} y={720} segs={fseg('Fe_2O_3')} size={72} anchor="middle" at={K1.oxygens} />
				<PenRing cx={1420} cy={700} rx={fmW('Fe_2O_3', 72) / 2 + 40} ry={56} at={K1.oxygens + 16} color={RED_T} seed={3} />
				<Sx x={1420} y={790} text="rust also holds water" size={36} color={INK} anchor="middle" weight={800} at={K1.oxygens + 10} />
				<Chip x={1420} y={830 + 10} segs={[{t: '2 : 3, why?'}]} at={K1.why} size={48} color={RED_T} anchor="middle" />
				<Write x={960} y={960} text="the answer: the charges on the ions" at={K1.charges + 10} size={48} color={TEAL_Q} anchor="middle" />
			</svg>
			{old > 0.005 ? <div style={{position: 'absolute', inset: 0, opacity: old}}><Freeze frame={v18dur('handoff') - 1}><V18Handoff /></Freeze></div> : null}
			{void K1.last}{void K1.salt}{void HO}{void f}
		</>
	);
};

// ---------- 2. why atoms form the ions they do ----------
const K2 = cuesOf('why-ions', {first: 'First, why', shell: 'full outer shell', sodium: 'Sodium is two', losing: 'Losing that one', ion: 'plus one ion', oxygen: 'Oxygen is two', gaining: 'Gaining two', two: 'charge of minus two', electrons: 'protons minus electrons'});
const NA2 = {cx: 360, cy: 520, R: 190}, NE2 = {cx: 960, cy: 520, R: 150}, O2 = {cx: 1560, cy: 520, R: 170};
export const SceneWhy: React.FC = () => {
	const f = useCurrentFrame();
	const lp = prog(f, K2.losing, 26);
	const gone = f >= K2.ion;
	const gp = prog(f, K2.gaining, 26);
	const naTo: [number, number] = [NA2.cx + 260, NA2.cy - 260];
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			{/* sodium */}
			<Atom2 cx={NA2.cx} cy={NA2.cy} R={NA2.R} slots={[2, 8, 8]} fill={[2, 8, gone ? 0 : 1]} label="11+" ringO={[1, 1, gone ? 0 : 1]} leave={gone ? [] : [{ring: 2, slot: 0, to: naTo, p: lp}]} />
			{gone ? <circle cx={naTo[0]} cy={naTo[1]} r={11} fill="#2f6fd0" stroke="#1f4f9e" strokeWidth={2.5} /> : null}
			<Sx x={NA2.cx} y={NA2.cy + NA2.R + 56} text="sodium: 2, 8, 1" size={38} color={INK} anchor="middle" weight={800} at={-1000} out={K2.ion} />
			<Rich x={NA2.cx} y={NA2.cy + NA2.R + 56} segs={[...fseg(il(ION.Na)), {t: ': 2, 8'}]} size={44} anchor="middle" at={K2.ion} />
			<Write x={naTo[0] + 24} y={naTo[1] + 10} text="lose 1" at={K2.losing + 10} size={42} color={RED_T} />
			{/* neon */}
			<Fade at={K2.shell}>
				<Atom2 cx={NE2.cx} cy={NE2.cy} R={NE2.R} slots={[2, 8]} fill={[2, 8]} label="10+" />
				<Sx x={NE2.cx} y={NE2.cy + NE2.R + 56} text="neon: 2, 8" size={38} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={NE2.cx} y={300} text="nearest noble gas:" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={NE2.cx} y={340} text="a full outer shell" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			</Fade>
			{/* oxygen */}
			<Atom2 cx={O2.cx} cy={O2.cy} R={O2.R} slots={[2, 8]} fill={[2, 6]} label="8+" arrive={[{ring: 1, slot: 6, from: [O2.cx + 200, O2.cy - 300], p: gp}, {ring: 1, slot: 7, from: [O2.cx + 260, O2.cy - 240], p: prog(f, K2.gaining + 8, 26)}]} />
			<Sx x={O2.cx} y={O2.cy + O2.R + 56} text="oxygen: 2, 6" size={38} color={INK} anchor="middle" weight={800} at={-1000} out={K2.two} />
			<Rich x={O2.cx} y={O2.cy + O2.R + 56} segs={[...fseg(il(ION.O)), {t: ': 2, 8'}]} size={44} anchor="middle" at={K2.two} />
			<Write x={O2.cx + 120} y={O2.cy - 250} text="gain 2" at={K2.gaining + 10} size={42} color={NEG} />
			{/* same as neon */}
			<Write x={NE2.cx - 110} y={880} text="same as neon" at={K2.two + 10} size={44} color={INK} />
			<PenArrow a={[NE2.cx - 130, 860]} b={[NA2.cx + 60, NA2.cy + NA2.R + 80]} at={K2.two + 16} color={INK} bend={-0.15} />
			<PenArrow a={[NE2.cx + 140, 860]} b={[O2.cx - 60, O2.cy + O2.R + 80]} at={K2.two + 20} color={INK} bend={0.15} />
			{/* tallies */}
			<Sx x={NA2.cx} y={NA2.cy + NA2.R + 100} text="11 protons, 10 electrons: +1" size={34} color={TEAL_Q} anchor="middle" weight={800} at={K2.electrons} />
			<Sx x={O2.cx} y={O2.cy + O2.R + 100} text="8 protons, 10 electrons: −2" size={34} color={TEAL_Q} anchor="middle" weight={800} at={K2.electrons + 6} />
			<Sx x={1824} y={232} text="the octet rule: a model for main-group ions" size={32} color={INK} anchor="end" weight={800} at={K2.shell + 30} />
			{void K2.first}{void K2.sodium}{void K2.oxygen}{void slotPt}{void lerp}{void smooth}
		</svg>
	);
};

// ---------- 3. the group decides the charge ----------
const K3 = cuesOf('group-charges', {because: 'Because atoms', plus3: 'and plus three', minus1: 'and minus one', cations: 'called cations', anions: 'called anions', fourteen: 'Group fourteen', neutral: 'stay neutral'});
export const SceneGroups: React.FC = () => {
	const left = [1, 2, 13], right = [15, 16, 17];
	const chip = (gr: number, at: number) => {
		const k = GROUPS.indexOf(gr);
		const q = GROUPQ[gr];
		return <Chip key={gr} x={gtX(GT0, k) + GT0.cw / 2} y={262} segs={[{t: q > 0 ? `+${q}` : `−${-q}`}]} at={at} size={44} color={q > 0 ? POS : NEG} anchor="middle" />;
	};
	const shade: Partial<Record<number, string>> = {1: POS_FILL, 2: POS_FILL, 13: POS_FILL, 15: NEG_FILL, 16: NEG_FILL, 17: NEG_FILL};
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<GroupTable shade={shade} />
			{left.map((g, i) => chip(g, K3.plus3 + i * 8))}
			{right.map((g, i) => chip(g, K3.minus1 + i * 8))}
			<Rich x={96} y={780} segs={[...fseg(il(ION.Na)), {t: ',  '}, ...fseg(il(ION.Mg)), {t: ',  '}, ...fseg(il(ION.Al))]} size={48} at={K3.plus3 + 20} />
			<Rich x={1000} y={780} segs={[...fseg(il(ION.N)), {t: ',  '}, ...fseg(il(ION.O)), {t: ',  '}, ...fseg(il(ION.Cl))]} size={48} at={K3.minus1 + 20} />
			<Write x={96} y={860} text="metals: cations (+), lose electrons" at={K3.cations} size={42} color={POS} />
			<Write x={1000} y={860} text="non-metals: anions (−), gain electrons" at={K3.anions} size={42} color={NEG} />
			<Write x={gtX(GT0, 3) - 40} y={240} text="usually shares" at={K3.fourteen} size={34} color={INK} />
			<Write x={gtX(GT0, 7) + 4} y={240} text="usually neutral" at={K3.neutral} size={34} color={INK} />
			{void K3.because}{void qs}
		</svg>
	);
};
const POS_FILL = '#fbe6e2', NEG_FILL = '#e3ecf8';

// ---------- 4. the rule: no overall charge ----------
const K4 = cuesOf('neutrality', {now: 'Now the key rule', whole: 'no overall charge', grain: 'A grain of salt', ones: 'negative ones', sodium: 'Sodium is plus one', mg: 'Magnesium is plus two', needs: 'needs two chloride', two: 'M g C l two', small: 'The small number', formula: 'in the formula'});
const ST4: CS[] = [
	{at: -1000, c: ION.Na, nc: 0, a: ION.Cl, na: 0, blank: true},
	{at: K4.sodium, c: ION.Na, nc: 1, a: ION.Cl, na: 0},
	{at: K4.sodium + 40, c: ION.Na, nc: 1, a: ION.Cl, na: 1},
	{at: K4.mg, c: ION.Mg, nc: 1, a: ION.Cl, na: 0},
	{at: K4.mg + 50, c: ION.Mg, nc: 1, a: ION.Cl, na: 1},
	{at: K4.two, c: ION.Mg, nc: 1, a: ION.Cl, na: 2},
];
export const SceneNeutral: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text={HEAD} at={-1000} />
		<Counter g={{cx: 1060, cy: 470, L: 340, hang: 240}} st={ST4} tick={K4.sodium + 50} />
		<PB p={SALT} cx={250} bottom={420} h={150} />
		<Write x={96} y={470} text="no overall charge" at={K4.grain} size={42} color={INK} />
		<Write x={96} y={240} text="total positive charge = total negative charge" at={K4.ones} size={44} color={INK} />
		<Fm x={140} y={640} f="NaCl" size={64} at={K4.sodium + 50} out={K4.mg} />
		<Fm x={140} y={640} f="MgCl_2" size={64} at={K4.two + 10} />
		<PenRing cx={140 + fmW('MgCl', 64) + 14} cy={650} rx={26} ry={30} at={K4.formula} color={AMB_SUB} seed={5} />
		<Write x={96} y={740} text="subscript: how many" at={K4.formula + 6} size={42} color={AMB_SUB} />
		<Write x={96} y={790} text="of that ion" at={K4.formula + 12} size={42} color={AMB_SUB} />
		<Write x={1450} y={880} text="level = no overall charge" at={K4.sodium + 60} size={40} color={INK} />
		{void K4.now}{void K4.whole}{void K4.needs}{void K4.small}
	</svg>
);

// ---------- 5. aluminium oxide ----------
const K5 = cuesOf('aluminium-oxide', {try: "Let's try", al: 'forms plus three', two: 'Oxide is minus two', need: 'We need the total', six1: 'go into is six', six2: 'give minus six', formula: 'The formula is', zero: 'make zero'});
const ST5: CS[] = [
	{at: -1000, c: ION.Al, nc: 1, a: ION.O, na: 1},
	{at: K5.need + 10, c: ION.Al, nc: 1, a: ION.O, na: 2},
	{at: K5.need + 50, c: ION.Al, nc: 2, a: ION.O, na: 2},
	{at: K5.six2, c: ION.Al, nc: 2, a: ION.O, na: 3},
];
export const SceneAlOx: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text={HEAD} at={-1000} />
		<Task text="Formula of aluminium oxide" />
		<IonStrip items={[{i: ION.Al, cap: 'group 13'}, {i: ION.O, cap: 'group 16', at: K5.two}]} />
		<Counter g={{cx: 1180, cy: 500, L: 330, hang: 240}} st={ST5} readY={300} tick={K5.zero} />
		<Write x={96} y={560} text="too much −" at={K5.need + 16} out={K5.need + 46} size={40} color={NEG} />
		<Write x={96} y={560} text="too much +" at={K5.need + 56} out={K5.six2} size={40} color={POS} />
		<Write x={96} y={640} text="3 and 2 both go into 6" at={K5.six1} size={44} color={INK} />
		<Framed x={110} y={780} segs={fseg('Al_2O_3')} at={K5.formula} size={64} />
		<Write x={96} y={880} text="+6 − 6 = 0" at={K5.zero} size={44} color={GREEN} />
		<Write x={420} y={880} text="2 : 3" at={K5.zero + 10} size={48} color={AMB_SUB} />
		{void K5.try}{void K5.al}
	</svg>
);
const GREEN = '#2f8a5b';

// ---------- 6. a shortcut, and simplest ratio ----------
const K6 = cuesOf('shortcut', {quicker: "There's a quicker", cross: 'cross them over', subscript: "other ion's subscript", give: 'give a l two', simplify: 'always simplify', mg: 'Magnesium plus two', cancels: 'cancels down to', simplest: 'simplest ratio', zero: 'add to zero', memory: 'Cross over, cancel'});
const AL6 = {x: 220, y: 400}, MG6 = {x: 1080, y: 400};
export const SceneShortcut: React.FC = () => {
	const f = useCurrentFrame();
	const alW = fmW('Al^{3+}', 96);
	const cr = (x0: number, w0: number, x1: number, at: number, col: string) => <PenArrow a={[x0 + w0 - 10, AL6.y - 80]} b={[x1, AL6.y + 210]} at={at} color={col} bend={0.25} />;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Rich x={AL6.x} y={AL6.y} segs={[...fseg(il(ION.Al)), {t: '      '}, ...fseg(il(ION.O))]} size={96} />
			{cr(AL6.x, alW, AL6.x + 40 + fmW('Al_2O', 96) + 20, K6.subscript, AMB_SUB)}
			<PenArrow a={[AL6.x + alW + 300, AL6.y - 80]} b={[AL6.x + 140, AL6.y + 210]} at={K6.subscript + 8} color={AMB_SUB} bend={-0.25} />
			<Fm x={AL6.x + 40} y={AL6.y + 280} f="Al_2O_3" size={96} at={K6.give} />
			{/* check for zero: the ions the formula stands for, 2 Al3+ and 3 O2- */}
			<g opacity={prog(f, K6.give + 20, 12)}>
				{[0, 1].map(j => <IonCard key={'a' + j} x={180 + j * 170} y={770} i={ION.Al} w={156} h={60} size={38} />)}
				{[0, 1, 2].map(j => <IonCard key={'o' + j} x={540 + j * 170} y={770} i={ION.O} w={156} h={60} size={38} />)}
			</g>
			<Rich x={102} y={860} segs={[{t: '2 × (+3) = +6', c: POS}, {t: '    '}, {t: '3 × (−2) = −6', c: NEG}, {t: '    sum 0', c: GREEN}]} size={40} at={K6.give + 34} />
			<Chip x={MG6.x} y={196} segs={[{t: 'always simplify'}]} at={K6.simplify} size={42} color={INK} />
			<Rich x={MG6.x} y={MG6.y} segs={[...fseg(il(ION.Mg)), {t: '    '}, ...fseg(il(ION.O))]} size={80} at={K6.mg} />
			<Fm x={MG6.x} y={MG6.y + 170} f="Mg_2O_2" size={72} at={K6.mg + 30} />
			<StrikeLine x1={MG6.x - 10} y1={MG6.y + 150} x2={MG6.x + fmW('Mg_2O_2', 72) + 10} y2={MG6.y + 140} at={K6.cancels + 10} />
			<Write x={MG6.x + fmW('Mg_2O_2', 72) + 30} y={MG6.y + 160} text="not this" at={K6.cancels + 14} size={40} color={RED_T} />
			<Write x={MG6.x} y={MG6.y + 250} text="÷ 2" at={K6.cancels} size={48} color={INK} />
			<Framed x={MG6.x + 120} y={MG6.y + 270} segs={fseg('MgO')} at={K6.cancels + 6} size={72} />
			<Write x={MG6.x} y={MG6.y + 380} text="simplest ratio of ions: 1 : 1" at={K6.simplest} size={42} color={AMB_SUB} />
			<Write x={MG6.x} y={MG6.y + 450} text="+2 − 2 = 0" at={K6.zero} size={44} color={GREEN} />
			<Fade at={K6.memory}>
				<rect x={300} y={892} width={1320} height={104} rx={22} fill={PAPER} stroke={INK} strokeWidth={5} />
				<Sx x={960} y={962} text="Cross over, cancel down, check for zero." size={52} color={INK} anchor="middle" hand weight={700} at={-1000} />
			</Fade>
			{void K6.quicker}{void K6.cross}{void f}
		</svg>
	);
};

// ---------- 7. prediction ----------
const K7 = cuesOf('prediction', {quick: 'Quick prediction', what: "What's the formula", think: 'Have a think'});
export const ScenePrediction: React.FC = () => {
	const h = hold('prediction');
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Quick prediction" at={0} />
			<Task text="Calcium chloride: what is the formula?" />
			<IonStrip items={[{i: ION.Ca, cap: 'group 2'}, {i: ION.Cl, cap: 'group 17'}]} />
			<Counter g={{cx: 1180, cy: 500, L: 330, hang: 240}} st={[{at: -1000, c: ION.Ca, nc: 0, a: ION.Cl, na: 0, blank: true}]} readY={300} />
			<Chip x={96} y={520} segs={[{t: 'calcium chloride: formula?'}]} at={K7.what} size={44} color={INK} />
			<Countdown start={h.startFrame} end={h.endFrame} x={330} y={740} r={64} ringFrom={K7.think} />
			{void K7.quick}
		</svg>
	);
};
