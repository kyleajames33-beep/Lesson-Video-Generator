// Y11 Chem M2 V10 scenes 6 to 9: why chemists use concentration (volume times concentration delivers moles: the
// pipette empties its 25.0 mL into a reaction beaker, no weighing); finding a volume (V = n / c, the 1 L bar with its
// 150 mL segment lit); starting from a mass (the salt on its watch glass; moles first, then c); the volume of the
// solution (the volumetric flask's liquid line rising to the etched mark; "made up to" against "water added").
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BK_CLEAR, BK_EMPTY, BOTTLE, K, SALT, VFLASK, VF_N} from './common';
import {FG5, N_EQ, PIP} from './s1';
import {
	AMB_S, AMB_T, CONC_S, CONC_T, Chip, EqStrip, Fade, FlaskStates, Framed, GAS_T, GivensCard, INK, LitreBar, Line, MOL_T, PAPER, PB, PenArrow, PenRing, PIP_MARK, Pipette, RED_T,
	Rich, Sx, SVG, TEAL_S, Tag, TickMark, VFlask, VOL_T, Write, kf, lerp, prog, smooth, vfMap,
} from './parts';
import type {Seg} from './parts';

const Task: React.FC<{segs: Seg[]; y?: number}> = ({segs, y = 186}) => (
	<g>
		<rect x={96} y={y} width={1728} height={64} rx={14} fill={PAPER} stroke="rgba(60,45,20,0.3)" strokeWidth={3} />
		<Rich x={120} y={y + 44} segs={[{t: 'Task: ', c: AMB_T}, ...segs]} size={36} />
	</g>
);

// ---------- 6. why chemists use concentration ----------
const K6 = K('why-useful', {known: 'is known', measuring: 'measuring out a volume', need: 'Need zero point zero one', pip: 'Just pipette', noweigh: "There's no weighing", ready: 'ready to react'});
const RB = {cx: 1640, bottom: 880, h: 250};
export const SceneWhy: React.FC = () => {
	const f = useCurrentFrame();
	const go = kf(f, [[K6.pip, 0], [K6.pip + 40, 1]]);
	const tx = PIP.x + (RB.cx - 30 - PIP.x) * go;
	const ty = PIP.tipY + (RB.bottom - RB.h - 10 - PIP.tipY) * go;
	const tilt = kf(f, [[K6.pip + 40, 0], [K6.pip + 54, 18]]);
	const fill = kf(f, [[K6.pip + 54, PIP_MARK], [K6.pip + 100, 0]]);
	const filled = prog(f, K6.pip + 60, 40);
	return (
		<SVG>
			<Write x={96} y={150} text="Why chemists use concentration" at={0} size={60} color={INK} cps={40} />
			<FlaskStates fx={FG5.fx} fy={FG5.fy} fh={FG5.fh} s={{spent: 1}} />
			<Sx x={FG5.fx + 20} y={FG5.fy + FG5.fh + 46} text="0.400 mol L^{−1}" size={36} color={CONC_T} weight={800} at={-1000} />
			<EqStrip x={1460} y={270} segs={N_EQ} size={56} anchor="middle" />
			<Pipette tx={tx} ty={ty} len={PIP.len} fill={fill} tilt={tilt} />
			<g opacity={1 - go}><Chip x={PIP.x + 40} y={760} segs={[{t: '25.0 mL holds 0.0100 mol'}]} at={-1000} size={36} color={MOL_T} fill="#d6eeee" /></g>
			{/* volume and moles, linked by c */}
			<Chip x={760} y={380} segs={[{t: 'volume (L)'}]} at={K6.measuring} size={40} color={VOL_T} fill="#e7ecf6" />
			<Chip x={1260} y={380} segs={[{t: 'moles'}]} at={K6.measuring + 8} size={40} color={MOL_T} fill="#d6eeee" />
			<Fade at={K6.measuring + 14}>
				<line x1={1000} x2={1240} y1={412} y2={412} stroke={INK} strokeWidth={5} />
				<path d="M1226,398 L1244,412 L1226,426 M1014,398 L996,412 L1014,426" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
				<Sx x={1120} y={392} text="× c" size={40} color={CONC_T} anchor="middle" weight={800} at={-1000} />
			</Fade>
			<PenRing cx={1120} cy={400} rx={70} ry={40} at={K6.noweigh + 10} color={CONC_S} />
			<Chip x={760} y={500} segs={[{t: 'need: 0.0100 mol CaCl_2'}]} at={K6.need} size={40} color={VOL_T} fill={PAPER} />
			<TickMark x={1290} y={530} at={K6.noweigh} s={1.4} />
			<Tag x={760} y={640} t="no weighing:" at={K6.noweigh + 6} color={VOL_T} size={44} />
			<Tag x={760} y={694} t="volume × concentration" at={K6.noweigh + 14} color={VOL_T} size={44} />
			{/* the reaction beaker */}
			<PB p={BK_EMPTY} cx={RB.cx} bottom={RB.bottom} h={RB.h} o={1 - filled} />
			<PB p={BK_CLEAR} cx={RB.cx} bottom={RB.bottom} h={RB.h} o={filled} />
			<Sx x={RB.cx} y={RB.bottom + 44} text="reaction beaker" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
			{void K6.known}{void K6.ready}{void TEAL_S}
		</SVG>
	);
};

// ---------- 7. finding a volume ----------
const K7 = K('find-volume', {divide: 'To find a volume', what: 'What volume of', is: 'is zero point one five zero', ml: 'fifty millilitres', check: 'Quick check', two: 'two moles in every', under: 'well under a litre', does: 'And it does'});
const V_EQ: Seg[] = [{t: 'V', c: AMB_T}, {t: ' = '}, {t: 'n', c: MOL_T}, {t: ' ÷ '}, {t: 'c', c: CONC_T}];
export const SceneVolume: React.FC = () => {
	const LB = {x: 700, y: 680, w: 1000};
	return (
		<SVG>
			<Write x={96} y={150} text="Finding a volume" at={0} size={60} color={INK} cps={40} />
			<Task segs={[{t: 'Find the volume of 2.00 mol L^{−1} HCl that contains 0.300 mol'}]} />
			<EqStrip x={1500} y={350} segs={V_EQ} size={64} anchor="middle" at={K7.divide} />
			<GivensCard x={96} y={290} w={520} lines={[[{t: 'c = 2.00 mol L^{−1}'}], [{t: 'n = 0.300 mol'}]]} size={36} lh={56} />
			<PB p={BOTTLE} cx={330} bottom={850} h={320} />
			<Sx x={330} y={900} text="2.00 mol L^{−1} HCl" size={32} color={CONC_T} anchor="middle" weight={800} at={-1000} />
			<Line x={700} y={520} t="V = 0.300 ÷ 2.00 = 0.150 L" at={K7.is} size={48} out={K7.ml} />
			<Framed x={690} y={520} segs={[{t: 'V = 0.300 ÷ 2.00 = 0.150 L = '}, {t: '150 mL', c: VOL_T}]} at={K7.ml} size={48} />
			<LitreBar x={LB.x} y={LB.y} w={LB.w} litTo={150} litAt={K7.under} />
			<Sx x={LB.x + LB.w} y={LB.y - 18} text="1 L holds 2.00 mol" size={34} color={CONC_T} anchor="end" weight={800} at={K7.two} />
			<Sx x={LB.x + 6} y={LB.y - 18} text="150 mL: 0.300 mol" size={34} color={MOL_T} weight={800} at={K7.under + 14} />
			<Tag x={LB.x} y={860} t="well under 1 L: sensible" at={K7.under + 20} color={VOL_T} size={42} />
			<TickMark x={LB.x + 440} y={846} at={K7.does} s={1.3} />
			{void K7.what}{void K7.check}
		</SVG>
	);
};

// ---------- 8. starting from a mass ----------
const K8 = K('from-mass', {often: 'Often you start', mass: 'mass to moles', mol: 'is zero point one zero zero moles', then: 'Then c equals', is2: 'is zero point two zero zero', steps: 'Two steps', first: 'moles first'});
export const SceneMass: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Starting from a mass" at={0} size={60} color={INK} cps={40} />
		<Task segs={[{t: 'Find the concentration of NaCl: 5.85 g made up to 500 mL'}]} />
		<EqStrip x={1560} y={330} segs={[{t: 'c', c: CONC_T}, {t: ' = '}, {t: 'n', c: MOL_T}, {t: ' ÷ '}, {t: 'V', c: VOL_T}]} size={56} anchor="middle" />
		<GivensCard x={96} y={290} w={560} lines={[[{t: 'm(NaCl) = 5.85 g'}], [{t: 'V = 500 mL'}], [{t: 'Na 22.99, Cl 35.45 g mol^{−1}'}]]} size={34} lh={54} />
		<PB p={SALT} cx={370} bottom={800} h={200} />
		<Sx x={370} y={850} text="5.85 g NaCl" size={34} color={AMB_T} anchor="middle" weight={800} at={-1000} />
		<Rich x={720} y={440} segs={[{t: 'MM(NaCl) = 22.99 + 35.45 = 58.44 g mol^{−1}'}]} size={42} at={K8.mass} />
		<Rich x={720} y={520} segs={[{t: 'n = 5.85 ÷ 58.44 = '}, {t: '0.100 mol', c: MOL_T}]} size={46} at={K8.mol} />
		<Rich x={720} y={600} segs={[{t: 'V = 500 ÷ 1000 = '}, {t: '0.500 L', c: VOL_T}]} size={46} at={K8.then} />
		<Framed x={710} y={690} segs={[{t: 'c = 0.100 ÷ 0.500 = '}, {t: '0.200 mol L^{−1}', c: CONC_T}]} at={K8.is2} size={46} />
		<Rich x={720} y={780} segs={[{t: 'mass', c: AMB_T}, {t: ' → (÷ MM) → '}, {t: 'moles', c: MOL_T}, {t: ' → (÷ V) → '}, {t: 'concentration', c: CONC_T}]} size={38} at={K8.steps} />
		<PenRing cx={1135} cy={768} rx={84} ry={34} at={K8.steps + 16} color={TEAL_S} />
		<Tag x={1060} y={860} t="moles first" at={K8.steps + 24} color={MOL_T} size={44} />
		{void K8.often}{void K8.first}
	</SVG>
);

// ---------- 9. the volume of the solution ----------
const K9 = K('solution-volume', {v: 'Notice the words', made: 'made up to', whole: 'the whole solution', notw: 'not the water', dissolve: 'you dissolve the salt', add: 'then add water', flask: 'volumetric flask', diss: 'Dissolving the salt', slightly: 'slightly more than', lower: 'a little lower', later: 'A later video'});
const VF = {x: 160, y: 240, h: 660};
/** Native y of the volumetric flask's open lip (the stopper sits above it). */
const VF_TOPY = 462;
export const SceneSolutionVolume: React.FC = () => {
	const f = useCurrentFrame();
	const lvl = kf(f, [[K9.dissolve, 0.05], [K9.add, 0.2], [K9.flask, 1]]);
	// the stopper is out while the salt dissolves and water is added (a stream falls into the open neck), back in at the mark
	const open = kf(f, [[K9.dissolve - 30, 0], [K9.dissolve - 8, 1], [K9.flask + 16, 1], [K9.flask + 34, 0]]);
	// the salt glass shrinks towards the open neck (uniform scale) as it is tipped in
	const saltT = (u: number) => `translate(${lerp(760, m.X(VF_N.cx) - 70, u)},${lerp(800, m.Y(VF_TOPY) - 20, u)}) scale(${lerp(1, 0.35, u)}) translate(-760,-800)`;
	const pour = kf(f, [[K9.add, 0], [K9.add + 6, 1], [K9.flask - 4, 1], [K9.flask + 2, 0]]);
	const m = vfMap(VF.x, VF.y, VF.h);
	const markY = m.Y(VF_N.mark);
	return (
		<SVG>
			<Write x={96} y={150} text="The volume of the solution" at={0} size={60} color={INK} cps={40} />
			<rect x={540} y={186} width={1284} height={64} rx={14} fill={PAPER} stroke="rgba(60,45,20,0.3)" strokeWidth={3} />
			<Rich x={564} y={230} segs={[{t: '5.85 g NaCl dissolved and '}, {t: 'made up to', c: AMB_T}, {t: ' 500 mL'}]} size={36} />
			<path d="M1022,242 q90,8 190,0" fill="none" stroke={AMB_S} strokeWidth={6} strokeLinecap="round" opacity={prog(f, K9.made, 10)} />
			<VFlask x={VF.x} y={VF.y} h={VF.h} level={lvl} open={open} pour={pour} />
			{/* the 5.85 g of salt waits on its watch glass, then is tipped into the open neck on "dissolve the salt" */}
			<g opacity={1 - prog(f, K9.dissolve + 10, 14)} transform={saltT(smooth(prog(f, K9.dissolve - 4, 18)))}>
				<PB p={SALT} cx={760} bottom={880} h={170} />
				<Sx x={760} y={930} text="5.85 g NaCl" size={34} color={AMB_T} anchor="middle" weight={800} at={-1000} />
			</g>
			<PenRing cx={m.X(VF_N.cx)} cy={markY} rx={70} ry={26} at={K9.flask + 6} color={VOL_T} />
			<PenArrow a={[470, 400]} b={[m.X(VF_N.neckR) + 18, markY - 6]} at={K9.flask + 10} color={VOL_T} bend={0.25} />
			<Tag x={440} y={340} t="500 mL" at={K9.flask + 14} color={VOL_T} size={42} />
			<Tag x={440} y={384} t="of solution" at={K9.flask + 18} color={VOL_T} size={42} />
			<rect x={800} y={286} width={1024} height={84} rx={16} fill="#efe8f8" stroke={CONC_S} strokeWidth={3} />
			<Rich x={826} y={342} segs={[{t: 'last example: 0.100 mol ÷ 0.500 L = '}, {t: '0.200 mol L^{−1}', c: CONC_T}]} size={36} />
			<Chip x={640} y={430} segs={[{t: 'V = volume of solution'}]} at={K9.v} size={40} color={VOL_T} fill="#e7ecf6" />
			<TickMark x={1170} y={460} at={K9.whole} s={1.4} />
			<Chip x={640} y={520} segs={[{t: 'V = volume of water added'}]} at={K9.notw} size={40} color={RED_T} strike={K9.notw + 14} />
			<Tag x={1240} y={566} t="not the water" at={K9.notw + 20} color={RED_T} size={42} />
			{/* salt in 500 mL of water: a little more than 500 mL */}
			<Fade at={K9.slightly}>
				<PB p={BK_CLEAR} cx={760} bottom={880} h={230} />
				<Rich x={920} y={700} segs={[{t: '500 mL water + salt'}]} size={38} />
				<Rich x={920} y={752} segs={[{t: '→ about 501 to 502 mL', c: VOL_T}]} size={38} />
				<Sx x={920} y={800} text="the salt takes up a little space" size={30} color={INK} weight={700} at={-1000} />
			</Fade>
			<Fade at={K9.lower}>
				<path d="M1560,660 v90 M1536,724 l24,30 l24,-30" fill="none" stroke={AMB_S} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
				<Rich x={1610} y={720} segs={[{t: 'c', c: CONC_T}, {t: ' a little lower'}]} size={38} />
			</Fade>
			<Chip x={920} y={846} segs={[{t: 'standard solutions: a later video'}]} at={K9.later} size={32} color={GAS_T} />
			{void K9.diss}{void VFLASK}{void RED_T}{void MOL_T}
		</SVG>
	);
};
