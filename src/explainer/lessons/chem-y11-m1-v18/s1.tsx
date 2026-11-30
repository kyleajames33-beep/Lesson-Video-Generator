// Y11 Chem M1 V18 scenes 1 to 6: V17's final frame (uranium-238 has given out an alpha particle, "?" is left) clearing
// to the uranium ore and the equation line with its two empty bands; the two numbers and the two rules (nuclide, model
// nucleus, rule lines); the five particle cards; alpha decay of uranium-238 on the calculation board (nucleus counter,
// equation strip, balance rows, element strip pointer); the beta prediction (3 s ring); beta decay of carbon-14 (a
// neutron turns into a proton, the charge readout ticks up, the pointer moves one box forward).
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {SceneHandoff as V17Handoff, HE17, U17} from '../chem-y11-m1-v17/s3';
import {dur as v17dur} from '../chem-y11-m1-v17/common';
import {C14, CO59, CO60, HEAD, MODEL, N14, ORE, PART, TH234, TREE, U238, cuesOf, hold, pw} from './common';
import type {NT, PDef} from './common';
import {
	ARROW, AMB_T, AlphaClu, BRow, BetaDot, Chip, Counter, Countdown, ElStrip, EqStrip, Fade, GREEN_T, Heading, INK, N, NAVY, NeutronDot, Nuc, NucT, P_INK, PAPER, PLUS,
	PenArrow, PenRing, Photon, Plate, ProtonDot, RED_T, RefStrip, Sx, TEAL_T2, Write, clamp01, elBoxCX, eqLayout, flyPt, lerp, prog, rFor, smooth, termCX,
} from './parts';
import type {CState, Term} from './parts';

/** A plate placed by its bottom centre. */
export const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; out?: number; o?: number}> = ({p, cx, bottom, h, at = -1000, out, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={bottom - h} h={h} at={at} out={out} o={o} />;
/** The navy task strip under the heading. */
export const Task: React.FC<{text: string; at?: number; out?: number}> = ({text, at = -1000, out}) => <Chip x={96} y={188} segs={[{t: text}]} at={at} out={out} size={36} color={NAVY} />;
/** Calculation board geometry (scenes 4 and 6). */
export const EQ = {x: 640, y: 400, size: 64};
export const ROW = {x: 620, w: 1204, yT: 452, yB: 550};
export const CNT = {cx: 300, cy: 430, R: 120};
export const STRIP = {x: 700, y: 686};
const VIOLET = '#7a4fd0';

// ---------- 1. hook ----------
const K1 = cuesOf('hook', {now: "Now let's write", when: 'When uranium-two-thirty-eight', element: 'different element', which: 'But which one', track: 'track two numbers', match: 'make them match', reaction: 'nuclear reaction'});
const NU1 = {cx: 800, cy: 470, R: 160};
const HE1: [number, number] = [1250, 400];
export const EQ1 = {x: 1010, y: 720};
const T1: Term[] = [N(U238), ARROW, N(TH234, {symAt: 1e9, aAt: 1e9, zAt: 1e9}), PLUS, N(PART.alpha)];
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const t = smooth(prog(f, K1.now + 6, 26));
	const old = 1 - prog(f, K1.now, 16);
	const cx = lerp(U17.cx, NU1.cx, t), cy = lerp(U17.cy, NU1.cy, t), R = lerp(U17.R, NU1.R, t);
	const r = rFor(U17.p + U17.n, R);
	const he: [number, number] = [lerp(HE17[0], HE1[0], t), lerp(HE17[1], HE1[1], t)];
	const qx = termCX(T1, 2, 64, EQ1.x);
	return (
		<>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<Heading text="Which element is left?" at={-1000} out={K1.reaction} />
				<Heading text={HEAD} at={K1.reaction + 6} />
				{/* the left-behind nucleus and the alpha particle (V17's final geometry, moving to this board) */}
				<Nuc cx={cx} cy={cy} p={U17.p - 2} n={U17.n - 2} r={r} />
				<circle cx={cx} cy={cy - R - 74} r={44} fill={PAPER} stroke={INK} strokeWidth={4} />
				<Sx x={cx} y={cy - R - 50} text="?" size={72} color={INK} anchor="middle" weight={800} at={-1000} />
				<AlphaClu x={he[0]} y={he[1]} r={rFor(54, 225) * 1.3} />
				<Fade at={K1.now + 20}>
					<NucT x={HE1[0] + 80} y={HE1[1] + 30} n={PART.alpha} size={72} ns={44} />
					<Sx x={HE1[0]} y={HE1[1] + 120} text="alpha particle" size={38} color="#a35400" anchor="middle" weight={800} at={-1000} />
					<Sx x={NU1.cx} y={NU1.cy + NU1.R + 56} text="what's left? (model)" size={38} color={INK} anchor="middle" weight={800} at={-1000} />
				</Fade>
				{/* the ore, solid, on the second sentence */}
				<PB p={ORE} cx={290} bottom={800} h={380} at={K1.now + 14} />
				<Write x={70} y={866} text="uranium-238 is in this rock" at={K1.now + 30} size={40} color={AMB_T} />
				<PenArrow a={[430, 470]} b={[NU1.cx - NU1.R - 20, NU1.cy]} at={K1.when} color={AMB_T} bend={-0.2} />
				{/* the question */}
				<PenRing cx={NU1.cx} cy={NU1.cy - NU1.R - 74} rx={70} ry={66} at={K1.element} color={RED_T} seed={4} />
				<Write x={NU1.cx + 90} y={NU1.cy - NU1.R - 60} text="a different element: which?" at={K1.element + 8} size={40} color={RED_T} />
				{/* the equation line, full ink, and its two bands */}
				<Fade at={K1.now + 20}>
					<EqStrip x={EQ1.x} y={EQ1.y} terms={T1} size={64} />
				</Fade>
				<PenRing cx={qx} cy={EQ1.y - 22} rx={40} ry={50} at={K1.which} color={RED_T} seed={7} />
				<BRow x={1000} y={760} w={824} h={70} kind="top" at={K1.match} steps={[{at: K1.match, segs: [{t: '238'}, {t: '   =   '}, {t: '?  +  4'}]}]} size={44} lw={310} />
				<BRow x={1000} y={840} w={824} h={70} kind="bot" at={K1.match + 8} steps={[{at: K1.match + 8, segs: [{t: '92'}, {t: '   =   '}, {t: '?  +  2'}]}]} size={44} lw={310} />
				<Write x={1000} y={600} text="track two numbers on each side" at={K1.track} size={42} color={INK} />
				{/* the cobalt line moves to the bottom left, solid, for later */}
				<Fade at={K1.now + 20} out={K1.match}>
					<Chip x={96} y={894} segs={[{t: '^{59}Co + neutron → ^{60}Co'}]} at={-1000} size={34} color={INK} />
				</Fade>
			</svg>
			{old > 0.005 ? <div style={{position: 'absolute', inset: 0, opacity: old}}><Freeze frame={v17dur('handoff') - 1}><V17Handoff /></Freeze></div> : null}
			{void CO59}{void CO60}
		</>
	);
};

// ---------- 2. two numbers, two rules ----------
const K2 = cuesOf('two-rules', {remember: 'Remember nuclide notation', top: 'The top number', nucleons: 'called nucleons', bottom: 'The bottom number', nucleus: ['the charge on the nucleus', 1], none: 'none appear from nothing', topR: 'top numbers must', botR: 'bottom numbers'});
const BIG = {x: 150, y: 600, size: 230, ns: 120};
const NU2 = {cx: 1460, cy: 470, R: 170};
export const SceneTwoRules: React.FC = () => {
	const f = useCurrentFrame();
	const r = rFor(MODEL.U.p + MODEL.U.n, NU2.R);
	const flashA = prog(f, K2.nucleons, 10) * (1 - prog(f, K2.bottom, 10));
	const flashZ = prog(f, K2.nucleus, 10) * (1 - prog(f, K2.none, 10));
	const nw = 3 * 0.55 * BIG.ns;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<PB p={ORE} cx={1720} bottom={200} h={150} />
			{/* the big nuclide */}
			<NucT x={BIG.x} y={BIG.y} n={U238} size={BIG.size} ns={BIG.ns} />
			<PenRing cx={BIG.x + nw / 2 + 10} cy={BIG.y - BIG.size * 0.6 - 40} rx={nw / 2 + 40} ry={70} at={K2.top} color={AMB_T} seed={2} />
			<Write x={560} y={320} text="mass number: protons + neutrons (nucleons)" at={K2.nucleons} size={42} color={AMB_T} />
			<PenRing cx={BIG.x + nw / 2 + 40} cy={BIG.y + 30} rx={nw / 2 + 10} ry={66} at={K2.bottom} color={TEAL_T2} seed={6} />
			<Write x={560} y={700} text="atomic number: protons = charge (+92)" at={K2.nucleus} size={42} color={TEAL_T2} />
			{/* the model nucleus */}
			<Sx x={NU2.cx} y={NU2.cy - NU2.R - 34} text="uranium-238 (model)" size={36} color={INK} anchor="middle" weight={800} at={-1000} />
			<Nuc cx={NU2.cx} cy={NU2.cy} p={MODEL.U.p} n={MODEL.U.n} r={r} />
			{flashA > 0.005 ? <circle cx={NU2.cx} cy={NU2.cy} r={NU2.R + 16} fill="none" stroke={AMB_T} strokeWidth={10} opacity={flashA} /> : null}
			{flashZ > 0.005 ? <g opacity={flashZ}>
				<circle cx={NU2.cx} cy={NU2.cy} r={NU2.R + 16} fill="none" stroke={TEAL_T2} strokeWidth={10} />
				<Sx x={NU2.cx} y={NU2.cy + NU2.R + 166} text="only the protons carry charge" size={36} color={P_INK} anchor="middle" weight={800} at={-1000} />
			</g> : null}
			<Sx x={NU2.cx - 120} y={NU2.cy + NU2.R + 110} text="proton" size={34} color={P_INK} weight={800} at={K2.top} />
			<ProtonDot x={NU2.cx - 150} y={NU2.cy + NU2.R + 98} r={14} o={prog(f, K2.top, 10)} />
			<Sx x={NU2.cx + 60} y={NU2.cy + NU2.R + 110} text="neutron" size={34} color={INK} weight={800} at={K2.top} />
			<NeutronDot x={NU2.cx + 30} y={NU2.cy + NU2.R + 98} r={14} o={prog(f, K2.top, 10)} />
			{/* the cause, then the two rules */}
			<Chip x={560} y={420} segs={[{t: 'nucleons and charge: never made from nothing'}]} at={K2.none} size={38} color={INK} />
			<Write x={96} y={830} text="top: total nucleons the same on both sides" at={K2.topR} size={46} color={AMB_T} />
			<Write x={96} y={900} text="bottom: total charge the same on both sides" at={K2.botR} size={46} color={TEAL_T2} />
			<Fade at={K2.topR + 30}><path d="M1010,812 l12,14 l26,-30" fill="none" stroke={GREEN_T} strokeWidth={7} strokeLinecap="round" /></Fade>
			<Fade at={K2.botR + 30}><path d="M1010,882 l12,14 l26,-30" fill="none" stroke={GREEN_T} strokeWidth={7} strokeLinecap="round" /></Fade>
			{void K2.remember}
		</svg>
	);
};

// ---------- 3. every particle gets two numbers ----------
const K3 = cuesOf('particle-numbers', {use: 'To use this', alpha: 'An alpha particle', alphaN: 'four on top', beta: 'A beta particle', top0: 'top number is zero', bot1: 'bottom number is minus', gamma: 'A gamma ray', zero: 'zero and zero', neutron: 'And a neutron', nzero: 'zero on the bottom', charge: 'no charge'});
type CardSpec = {x: number; y: number; w: number; h: number; title: string; color: string; ink: string; n?: NT; at: number; numAt: number; zAt?: number; lines: {t: string; at: number}[]; pic: React.ReactNode};
const PCard: React.FC<{c: CardSpec}> = ({c}) => (
	<g>
		<rect x={c.x} y={c.y} width={c.w} height={c.h} rx={20} fill={PAPER} stroke={c.color} strokeWidth={5} />
		<Sx x={c.x + 26} y={c.y + 56} text={c.title} size={40} color={c.ink} weight={800} at={-1000} />
		{c.pic}
		{c.n ? <NucT x={c.x + 30} y={c.y + 170} n={c.n} size={80} ns={46} aAt={c.numAt} zAt={c.zAt ?? c.numAt} symAt={c.at} q=" " /> : <Sx x={c.x + 40} y={c.y + 170} text="γ" size={88} color="#5b2aa8" weight={800} at={c.at} />}
		{c.lines.map((l, i) => <Sx key={i} x={c.x + 26} y={c.y + 234 + i * 46} text={l.t} size={34} color={INK} weight={800} at={l.at} />)}
	</g>
);
export const SceneParticles: React.FC = () => {
	const f = useCurrentFrame();
	const cards: CardSpec[] = [
		{x: 96, y: 200, w: 560, h: 340, title: 'alpha particle (α)', color: '#e07b12', ink: '#a35400', n: PART.alpha, at: K3.alpha, numAt: K3.alphaN, lines: [{t: '2 protons + 2 neutrons', at: K3.alpha + 20}, {t: 'charge +2', at: K3.alphaN + 16}],
			pic: <AlphaClu x={560} y={300} r={16} />},
		{x: 680, y: 200, w: 560, h: 340, title: 'beta particle (β)', color: '#2f6fd0', ink: '#1f4f9e', n: PART.beta, at: K3.beta, numAt: K3.top0, zAt: K3.bot1, lines: [{t: 'not a nucleon: top 0', at: K3.top0}, {t: 'charge −1: bottom −1', at: K3.bot1}],
			pic: <BetaDot x={1150} y={300} r={20} />},
		{x: 1264, y: 200, w: 560, h: 340, title: 'gamma ray (γ)', color: VIOLET, ink: '#5b2aa8', at: K3.gamma, numAt: K3.gamma, lines: [{t: 'no nucleons, no charge', at: K3.gamma + 20}, {t: 'written γ alone; adds 0 and 0', at: K3.zero}],
			pic: <Photon a={[1620, 300]} b={[1800, 300]} at={-1000} color={VIOLET} stay width={7} amp={12} />},
		{x: 96, y: 570, w: 560, h: 300, title: 'neutron (n)', color: '#4f5862', ink: '#4f5862', n: PART.neutron, at: K3.neutron, numAt: K3.nzero, lines: [{t: '1 nucleon, no charge', at: K3.charge}],
			pic: <NeutronDot x={580} y={660} r={24} />},
		{x: 680, y: 570, w: 560, h: 300, title: 'proton (p)', color: P_INK, ink: P_INK, n: PART.proton, at: K3.charge + 24, numAt: K3.charge + 24, lines: [{t: '1 nucleon, charge +1', at: K3.charge + 34}],
			pic: <ProtonDot x={1160} y={660} r={24} />},
	];
	const bx = 680 + 30 + 3 * 0.55 * 46; // beta card: right edge of its number column
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			{cards.map((c, i) => <PCard key={i} c={c} />)}
			{/* how to read any symbol */}
			<rect x={1264} y={570} width={560} height={300} rx={20} fill={PAPER} stroke={INK} strokeWidth={4} />
			<Sx x={1290} y={626} text="every symbol" size={38} color={INK} weight={800} at={-1000} />
			<NucT x={1300} y={760} n={U238} size={96} ns={54} />
			<Sx x={1530} y={706} text="top: nucleons" size={36} color={AMB_T} weight={800} at={-1000} />
			<Sx x={1530} y={780} text="bottom: charge" size={36} color={TEAL_T2} weight={800} at={-1000} />
			<Sx x={1290} y={846} text="same two numbers for particles" size={30} color={INK} weight={700} at={-1000} />
			{/* hand tags */}
			<Write x={760} y={924} text="−1 = its charge" at={K3.bot1 + 10} size={40} color={TEAL_T2} />
			<PenArrow a={[900, 890]} b={[bx - 30, 200 + 196]} at={K3.bot1 + 16} color={TEAL_T2} bend={0.25} />
			<Write x={1460} y={380} text="nothing to count" at={K3.zero + 8} size={40} color="#5b2aa8" />
			{void f}{void K3.use}
		</svg>
	);
};

// ---------- 4. alpha decay: uranium-238 ----------
const K4 = cuesOf('alpha-uranium', {lets: "Let's balance", left: 'ninetytwo on the bottom', two: 'four and two', four: 'and thirtyfour', ninety: 'which is ninety', protons: 'has ninety protons', thorium: 'says thorium', check: 'Check both rows', balanced: "It's balanced"});
const T4: Term[] = [N(U238), ARROW, N(TH234, {aAt: K4.four + 10, zAt: K4.ninety + 10, symAt: K4.thorium}), PLUS, N(PART.alpha)];
const A4: CState[] = [
	{at: -1000, A: 238, Z: 92, p: MODEL.U.p, n: MODEL.U.n, name: 'uranium-238'},
	{at: K4.four + 14, A: 234, Z: 92, p: MODEL.U.p - 2, n: MODEL.U.n - 2, name: 'what is left?'},
	{at: K4.ninety + 10, A: 234, Z: 90, p: MODEL.U.p - 2, n: MODEL.U.n - 2, name: 'what is left?'},
	{at: K4.thorium + 10, A: 234, Z: 90, p: MODEL.U.p - 2, n: MODEL.U.n - 2, name: 'thorium-234'},
];
const STRIP4: [number, string][] = [[88, 'Ra'], [89, 'Ac'], [90, 'Th'], [91, 'Pa'], [92, 'U']];
export const SceneAlpha: React.FC = () => {
	const f = useCurrentFrame();
	const lay = eqLayout(T4, EQ.size, Math.round(EQ.size * 0.56), EQ.x).pos;
	const heX = lay[4].x + lay[4].w / 2;
	const fly = flyPt(f, [CNT.cx + 60, CNT.cy - 40], [heX, EQ.y - 120], K4.four, 26);
	const flyO = prog(f, K4.four, 6) * (1 - prog(f, K4.four + 30, 8));
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Task text="Alpha decay of uranium-238: find the new nuclide" />
			<PB p={ORE} cx={1730} bottom={180} h={130} />
			<Write x={1824 - 330} y={250} text="uranium → thorium" at={K4.thorium + 20} size={36} color={AMB_T} />
			<Counter cx={CNT.cx} cy={CNT.cy} R={CNT.R} states={A4} />
			{flyO > 0.005 ? <AlphaClu x={fly[0]} y={fly[1]} r={11} o={flyO} /> : null}
			<EqStrip x={EQ.x} y={EQ.y} terms={T4} size={EQ.size} frameAt={K4.thorium + 16} />
			<BRow x={ROW.x} y={ROW.yT} w={ROW.w} kind="top" tick={K4.balanced} steps={[
				{at: K4.left, segs: [{t: '238  =  ?'}]},
				{at: K4.two, segs: [{t: '238  =  ?  +  4'}]},
				{at: K4.four, segs: [{t: '?  =  238 − 4  =  234'}]},
				{at: K4.check, segs: [{t: '238  =  234  +  4'}]},
			]} />
			<BRow x={ROW.x} y={ROW.yB} w={ROW.w} kind="bot" tick={K4.balanced + 6} steps={[
				{at: K4.left, segs: [{t: '92  =  ?'}]},
				{at: K4.two, segs: [{t: '92  =  ?  +  2'}]},
				{at: K4.ninety, segs: [{t: '?  =  92 − 2  =  90'}]},
				{at: K4.check + 30, segs: [{t: '92  =  90  +  2'}]},
			]} />
			<ElStrip x={STRIP.x} y={STRIP.y} items={STRIP4} ptr={[[-1000, 92], [K4.thorium, 90]]} />
			<PenArrow a={[elBoxCX(STRIP.x, 4), STRIP.y + 132]} b={[elBoxCX(STRIP.x, 2), STRIP.y + 132]} at={K4.thorium + 18} color={TEAL_T2} bend={-0.25} />
			<Write x={1430} y={760} text="2 places back" at={K4.thorium + 20} size={42} color={TEAL_T2} />
			<Write x={1430} y={720} text="90 protons" at={K4.protons} size={40} color={TEAL_T2} />
			<Write x={1640} y={540} text="both rows" at={K4.balanced + 10} size={38} color={INK} />
			<RefStrip hi={{alpha: K4.two}} />
			{void K4.lets}
		</svg>
	);
};

// ---------- 5. prediction ----------
const K5 = cuesOf('prediction', {quick: 'Quick prediction', what: 'What happens', think: 'Have a think'});
const T5: Term[] = [N(C14), ARROW, N(N14, {aAt: 1e9, zAt: 1e9, symAt: 1e9}), PLUS, N(PART.beta)];
export const ScenePrediction: React.FC = () => {
	const h = hold('prediction');
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Quick prediction" at={0} />
			<Task text="Beta decay of carbon-14: what happens to each number?" />
			<Counter cx={CNT.cx} cy={CNT.cy} R={CNT.R} states={[{at: -1000, A: 14, Z: 6, p: MODEL.C.p, n: MODEL.C.n, name: 'carbon-14'}]} />
			<EqStrip x={EQ.x} y={EQ.y} terms={T5} size={EQ.size} />
			<BRow x={ROW.x} y={ROW.yT} w={ROW.w} kind="top" steps={[{at: -1000, segs: [{t: '14  =  ?  +  0'}]}]} />
			<BRow x={ROW.x} y={ROW.yB} w={ROW.w} kind="bot" steps={[{at: -1000, segs: [{t: '6  =  ?  +  (−1)'}]}]} />
			<Chip x={ROW.x} y={650} segs={[{t: 'beta decay: top number? bottom number?'}]} at={K5.what} size={44} color={INK} />
			<PB p={TREE} cx={1640} bottom={900} h={250} />
			<Sx x={1640} y={630} text="carbon-14 is in" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={1640} y={666} text="every living thing" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			<Countdown start={h.startFrame} end={h.endFrame} x={1100} y={790} r={64} ringFrom={K5.think} />
			{void K5.quick}
		</svg>
	);
};

// ---------- 6. beta decay: carbon-14 ----------
const K6 = cuesOf('beta-carbon', {stays: 'stays at fourteen', up: 'goes up by one', why: "Here's why", turns: 'neutron turns into', leaves: 'electron leaves', seven: 'has seven protons', nitrogen: 'means nitrogen', check: 'Check the bottom', six: 'which is also six', conserved: 'Charge is conserved'});
const T6: Term[] = [N(C14), ARROW, N(N14, {aAt: K6.stays + 20, zAt: K6.seven, symAt: K6.nitrogen}), PLUS, N(PART.beta)];
const B6: CState[] = [
	{at: -1000, A: 14, Z: 6, p: MODEL.C.p, n: MODEL.C.n, name: 'carbon-14'},
	{at: K6.seven, A: 14, Z: 7, p: MODEL.C.p + 1, n: MODEL.C.n - 1, name: 'what is left?'},
	{at: K6.nitrogen + 10, A: 14, Z: 7, p: MODEL.C.p + 1, n: MODEL.C.n - 1, name: 'nitrogen-14'},
];
const STRIP6: [number, string][] = [[5, 'B'], [6, 'C'], [7, 'N'], [8, 'O']];
export const SceneBeta: React.FC = () => {
	const f = useCurrentFrame();
	const lay = eqLayout(T6, EQ.size, Math.round(EQ.size * 0.56), EQ.x).pos;
	const eX = lay[4].x + 30;
	// the swap: one neutron glows and turns into a proton; the electron leaves for the equation's beta symbol
	const sw = smooth(prog(f, K6.turns, 30));
	const swO = clamp01(prog(f, K6.turns - 6, 8)) * (1 - prog(f, K6.seven + 10, 10));
	const nPt: [number, number] = [CNT.cx + 48, CNT.cy + 20];
	const e = flyPt(f, nPt, [eX, EQ.y - 110], K6.leaves, 26);
	const eO = prog(f, K6.leaves, 6) * (1 - prog(f, K6.leaves + 34, 8));
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Task text="Beta decay of carbon-14: find the new nuclide" />
			<Counter cx={CNT.cx} cy={CNT.cy} R={CNT.R} states={B6} same={[K6.seven + 10]} />
			{swO > 0.005 ? <g opacity={swO}>
				<circle cx={nPt[0]} cy={nPt[1]} r={30} fill="none" stroke="#e07b12" strokeWidth={6} />
				{sw < 0.5 ? <NeutronDot x={nPt[0]} y={nPt[1]} r={18} /> : <ProtonDot x={nPt[0]} y={nPt[1]} r={18} />}
				<Write x={96} y={822} text="neutron → proton + electron" at={K6.turns + 6} size={36} color={P_INK} />
			</g> : null}
			{eO > 0.005 ? <BetaDot x={e[0]} y={e[1]} r={14} o={eO} /> : null}
			<EqStrip x={EQ.x} y={EQ.y} terms={T6} size={EQ.size} frameAt={K6.six + 10} />
			<BRow x={ROW.x} y={ROW.yT} w={ROW.w} kind="top" tick={K6.six + 8} steps={[
				{at: K6.stays, segs: [{t: '14  =  ?  +  0,   so  ?  =  14'}]},
				{at: K6.six, segs: [{t: '14  =  14  +  0'}]},
			]} />
			<BRow x={ROW.x} y={ROW.yB} w={ROW.w} kind="bot" tick={K6.six + 2} steps={[
				{at: K6.up, segs: [{t: '6  =  ?  +  '}, {t: '(−1)', c: RED_T}, {t: ',   so  ?  =  7'}]},
				{at: K6.six, segs: [{t: '6  =  7  +  '}, {t: '(−1)', c: RED_T}]},
			]} />
			<ElStrip x={STRIP.x} y={STRIP.y} items={STRIP6} ptr={[[-1000, 6], [K6.seven, 7]]} />
			<PenArrow a={[elBoxCX(STRIP.x, 1), STRIP.y + 132]} b={[elBoxCX(STRIP.x, 2), STRIP.y + 132]} at={K6.seven + 18} color={TEAL_T2} bend={-0.35} />
			<Write x={1290} y={736} text="1 place forward" at={K6.seven + 20} size={42} color={TEAL_T2} />
			<PenRing cx={lay[4].x + 30} cy={EQ.y + 4} rx={46} ry={30} at={K6.conserved} color={TEAL_T2} seed={3} />
			<Write x={lay[4].x - 80} y={EQ.y - 104} text="the −1 balances it" at={K6.conserved + 8} size={40} color={TEAL_T2} />
			<Write x={1120} y={340} text="same" at={K6.stays + 20} size={38} color={AMB_T} />
			<RefStrip hi={{beta: K6.leaves}} />
			{void K6.why}{void K6.check}{void GREEN_T}{void TREE}
		</svg>
	);
};
