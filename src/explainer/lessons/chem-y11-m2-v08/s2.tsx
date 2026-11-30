// Y11 Chem M2 V08 scenes 6 to 10: the product from the limiting reagent (rows, the framed 10.1 g, theoretical yield,
// and the oxygen slider: a live simulation on the gas jar where m(O2) sweeps to 6.58 g, the O2 runs bar grows to meet
// Mg's and MgO formed climbs to 16.6 g, then snaps back); what is left over (start − used, then the conservation
// stack 14.0 g in = 14.0 g out with the plates); sodium and chlorine (painted samples; more moles, still limiting);
// sodium chloride and the chlorine left (guard digit; the crossed "all 20.0 g left"); why choose an excess.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CL_JAR, DISH, GASJAR, K, N_MG, RIBBON, SODIUM, mgoFromO2, ph, pw} from './common';
import {
	AMB_S, AMB_T, BridgeIcon, Chip, ELC, Fade, Framed, INK, MBar, NAVY_T, PAPER, PenRing, Plate, RED_T, Rich, RunsMeter, SVG, Sx, TEAL_S, TEAL_T, TaskStrip, TickMark,
	VIO, VIO_F, ValBox, Write, clamp01, kf, lerp, prog, richW, smooth,
} from './parts';
import {MG_ROWS, TASK5} from './s1';

// ---------- 6. the product comes from the limiting reagent ----------
const K6 = K('mg-product', {so: 'So the oxygen sets', one: 'one to two', ten: 'ten point one grams', yield: 'theoretical yield', mass: "last video's theoretical mass", start: 'Start from the magnesium', claim: 'claim sixteen', needs: 'That needs six', four: 'only have four'});
const JAR6 = {x: 1010, y: 290, h: 320};
export const SceneMgProduct: React.FC = () => {
	const f = useCurrentFrame();
	const m = kf(f, [[K6.needs, 4.0], [K6.four - 14, 6.58], [K6.four + 10, 4.0]]);
	const runsO = m / 32.0;
	const mgo = mgoFromO2(m);
	const mx0 = 1040, mx1 = 1760, sx = (v: number) => mx0 + ((v - 4) / 3) * (mx1 - mx0);
	const k = 1500;
	return (
		<SVG>
			<BridgeIcon lit={[1, 2]} cur={-1} />
			<TaskStrip text="Find the mass of MgO formed. 10.0 g Mg with 4.0 g O₂; O₂ is limiting." />
			<Rich x={96} y={330} segs={MG_ROWS.nO2} size={36} />
			<Rich x={96} y={395} segs={[{t: 'O_2 : MgO = '}, {t: '1 : 2', c: TEAL_T}]} size={40} at={K6.one} />
			<Rich x={96} y={465} segs={[{t: 'n(MgO) = 0.125 × 2 = '}, {t: '0.250 mol', c: TEAL_T}]} size={44} at={K6.one + 10} />
			<Write x={430} y={395} text="from the limiting one only" at={K6.one + 20} size={40} color={TEAL_T} />
			<Rich x={96} y={580} segs={[{t: 'm(MgO) = 0.250 × 40.31 = '}, {t: '10.1 g', c: AMB_T}]} size={48} at={K6.ten - 20} />
			<Framed x={96} y={690} segs={[{t: 'theoretical yield = '}, {t: '10.1 g', c: AMB_T}]} at={K6.ten} size={52} />
			<Fade at={K6.yield - 10}>
				<rect x={96} y={740} width={820} height={110} rx={16} fill={PAPER} stroke={AMB_S} strokeWidth={4} />
				<Sx x={120} y={786} text="theoretical yield: the most product that can form," size={32} color={INK} weight={800} at={-1000} />
				<Sx x={120} y={830} text="calculated from the limiting reagent" size={32} color={INK} weight={800} at={-1000} />
			</Fade>
			<Chip x={96} y={866} segs={[{t: 'from Mg: 0.411 × 40.31 = 16.6 g'}]} at={K6.claim} size={38} color={RED_T} strike={K6.four} />
			{/* the oxygen slider stage */}
			<Plate p={GASJAR} x={JAR6.x} y={JAR6.y} h={JAR6.h} />
			<Plate p={DISH} x={1360} y={340} h={ph(DISH, 440)} />
			<path d="M1190,450 L1340,450 M1316,432 L1342,450 L1316,468" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
			<ValBox x={1010} y={630} w={380} title={[{t: 'm(O_2) available', c: AMB_T}]} value={`${m >= 6.575 ? m.toFixed(2) : m.toFixed(1)} g`} color={AMB_T} stroke={AMB_S} size={48} />
			<ValBox x={1410} y={630} w={414} title={[{t: 'MgO formed', c: AMB_T}]} value={`${mgo.toFixed(1)} g`} color={AMB_T} stroke={AMB_S} size={48} />
			<RunsMeter x={1010} y={800} k={k} lw={110} size={32} gap={50} rows={[
				{label: [{t: 'Mg'}], runs: N_MG / 2, value: (N_MG / 2).toFixed(3)},
				{label: [{t: 'O_2'}], runs: runsO, value: runsO.toFixed(3)},
			]} />
			<g>
				<rect x={mx0 - 10} y={898} width={mx1 - mx0 + 20} height={14} rx={7} fill="#e4e0d8" />
				<rect x={mx0 - 10} y={898} width={sx(m) - mx0 + 10} height={14} rx={7} fill={AMB_S} />
				<circle cx={sx(m)} cy={905} r={20} fill={PAPER} stroke={AMB_T} strokeWidth={5} />
				{[4, 5, 6, 7].map(v => <Sx key={v} x={sx(v)} y={944} text={`${v} g`} size={28} color={INK} anchor="middle" weight={700} at={-1000} />)}
			</g>
			<Write x={1420} y={300} text="both run out together" at={K6.four - 30} out={K6.four + 20} size={42} color={VIO} />
			<Write x={1010} y={280} text="we don't have 6.58 g" at={K6.four + 6} size={42} color={RED_T} />
			{void K6.so}{void K6.mass}{void K6.start}{void TASK5}
		</SVG>
	);
};

// ---------- 7. what's left over ----------
const K7 = K('mg-left', {how: 'How much magnesium', uses: 'The equation uses', mol: 'two five zero moles', six: 'six point zero eight grams', ten: 'Ten point zero minus', un: 'magnesium unreacted', check: 'Check it with', fourteen: 'Fourteen point zero grams', out: 'Out come', is: 'which is fourteen'});
const SK = 40;
export const SceneMgLeft: React.FC = () => {
	const f = useCurrentFrame();
	const outG = smooth(prog(f, K7.out, 60));
	const tot = 14.0 * outG;
	return (
		<SVG>
			<Write x={96} y={150} text="What's left over?" at={0} size={60} color={INK} cps={40} />
			<BridgeIcon lit={[1, 2]} />
			<Rich x={96} y={260} segs={[{t: 'n(Mg used) = 0.125 '}, {t: '× 2', c: TEAL_T}, {t: ' = '}, {t: '0.250 mol', c: TEAL_T}]} size={46} at={K7.uses} />
			<Rich x={96} y={340} segs={[{t: 'm(Mg used) = 0.250 × 24.31 = '}, {t: '6.08 g', c: AMB_T}]} size={46} at={K7.six - 20} />
			<Framed x={96} y={460} segs={[{t: 'm(Mg left) = 10.0 − 6.08 = '}, {t: '3.92 g', c: AMB_T}]} at={K7.ten} size={52} />
			<Chip x={1030} y={404} segs={[{t: 'excess'}]} at={K7.un} size={40} color={AMB_T} fill="#fdf1dc" />
			<Write x={1230} y={448} text="start − used" at={K7.ten + 20} size={48} color={AMB_T} />
			<Sx x={1130} y={270} text="10.0 g Mg, 4.0 g O₂: O₂ limiting" size={36} color={NAVY_T} weight={800} at={-1000} />
			{/* the conservation stage */}
			<line x1={96} x2={1824} y1={520} y2={520} stroke="rgba(60,45,20,0.25)" strokeWidth={3} />
			<Sx x={96} y={570} text="went in" size={40} color={INK} weight={800} at={-1000} />
			<Plate p={RIBBON} x={96} y={600} h={ph(RIBBON, 280)} />
			<Plate p={GASJAR} x={420} y={580} h={190} />
			<MBar x={96} y={800} w={10 * SK} h={60} fill={ELC.Mg.f} label="Mg 10.0 g" />
			<MBar x={96 + 10 * SK} y={800} w={4 * SK} h={60} fill={ELC.O.f} label="O₂ 4.0" tc="#ffffff" />
			<Rich x={96} y={920} segs={[{t: 'in: '}, {t: '14.0 g', c: AMB_T}]} size={52} />
			<Sx x={1000} y={570} text="came out" size={40} color={INK} weight={800} at={-1000} />
			<Plate p={DISH} x={1000} y={590} h={ph(DISH, 280)} />
			<Plate p={RIBBON} x={1310} y={620} h={ph(RIBBON, 200)} o={prog(f, K7.out + 30, 12)} />
			<MBar x={1000} y={800} w={10.08 * SK * outG} h={60} fill="#f1efe9" label="MgO 10.08 g" />
			<MBar x={1000 + 10.08 * SK * outG} y={800} w={3.92 * SK * clamp01(outG * 2 - 1)} h={60} fill={ELC.Mg.f} label="3.92" />
			<Rich x={1000} y={920} segs={[{t: 'out: '}, {t: `${tot.toFixed(1)} g`, c: AMB_T}]} size={52} at={K7.out} />
			<Sx x={1560} y={720} text="10.08: before rounding" size={28} color={INK} weight={700} at={K7.out + 10} />
			<TickMark x={1360} y={900} at={K7.is} s={1.4} />
			<Write x={1400} y={920} text="nothing lost" at={K7.is + 6} size={48} color={TEAL_T} />
			{void K7.how}{void K7.mol}{void K7.check}{void K7.fourteen}{void lerp}{void pw}
		</SVG>
	);
};

// ---------- 8. more moles, still limiting ----------
const K8 = K('more-moles-limits', {now: 'Now a case', ten: 'Ten point zero grams of sodium', eq: 'Two N a plus', na: 'four three five moles', molar: 'seventy point nine', cl: 'two eight two moles', more: 'Sodium has more moles', is: 'So is chlorine', divide: 'Divide by the coefficients', gives: 'Sodium gives', stays: 'chlorine stays', lim: 'Sodium is the limiting', even: 'even though'});
const RX8 = 720;
export const NaPlates: React.FC<{s?: number; x?: number; y?: number; tags?: boolean}> = ({s = 1, x = 96, y = 320, tags = true}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<Plate p={SODIUM} x={0} y={0} h={300} />
		<Plate p={CL_JAR} x={300} y={-20} h={340} />
		{tags ? <>
			<Chip x={pw(SODIUM, 300) / 2} y={320} segs={[{t: '10.0 g Na'}]} at={-1000} size={40} color={AMB_T} anchor="middle" />
			<Chip x={300 + pw(CL_JAR, 340) / 2} y={340} segs={[{t: '20.0 g Cl_2'}]} at={-1000} size={40} color={AMB_T} anchor="middle" />
		</> : null}
	</g>
);
export const SceneMoreMoles: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<BridgeIcon cur={f >= K8.divide ? 0 : -1} />
			<TaskStrip text="Which limits? 10.0 g Na with 20.0 g Cl₂." />
			<NaPlates />
			<rect x={96} y={760} width={560} height={160} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
			<Sx x={120} y={812} text="Na 22.99, Cl 35.45 g mol⁻¹" size={36} color={NAVY_T} weight={800} at={-1000} />
			<Sx x={120} y={870} text="Na: silvery, under oil" size={32} color={NAVY_T} weight={700} at={-1000} />
			<Rich x={RX8} y={320} segs={[{t: '2', c: VIO}, {t: 'Na + Cl_2 → 2NaCl'}]} size={56} at={-1000} />
			<Rich x={RX8} y={400} segs={[{t: 'n(Na) = 10.0 ÷ 22.99 = '}, {t: '0.435 mol', c: TEAL_T}]} size={44} at={K8.na - 20} />
			<Rich x={RX8} y={465} segs={[{t: 'MM(Cl_2) = 2 × 35.45 = 70.90 g mol^{−1}'}]} size={44} at={K8.molar - 10} />
			<Rich x={RX8} y={530} segs={[{t: 'n(Cl_2) = 20.0 ÷ 70.90 = '}, {t: '0.282 mol', c: TEAL_T}]} size={44} at={K8.cl - 20} />
			<Chip x={RX8} y={560} segs={[{t: 'more moles: Na'}]} at={K8.more} size={36} color={INK} />
			<Chip x={RX8 + 330} y={560} segs={[{t: 'fewer grams: Na'}]} at={K8.more + 10} size={36} color={INK} />
			<Chip x={RX8 + 700} y={560} segs={[{t: 'Cl₂ limits?'}]} at={K8.is} size={40} color={AMB_T} hand strike={K8.lim} />
			<Rich x={RX8} y={690} segs={[{t: 'Na: 0.435 ÷ 2 = 0.2175', c: VIO}]} size={48} at={K8.gives} />
			<Rich x={RX8} y={760} segs={[{t: 'Cl_2: 0.282 ÷ 1 = 0.282', c: VIO}]} size={48} at={K8.stays} />
			<Write x={RX8 + 620} y={720} text="more moles, still limiting" at={K8.lim + 10} size={44} color={RED_T} />
			<RunsMeter x={RX8} y={820} k={1100} lw={110} size={34} gap={52} at={K8.lim - 10} tagAt={K8.lim} rows={[
				{label: [{t: 'Na'}], runs: 0.2175, value: '0.2175', tag: 'limiting'},
				{label: [{t: 'Cl_2'}], runs: 0.282, value: '0.282', tag: 'excess'},
			]} />
			{void K8.now}{void K8.ten}{void K8.eq}{void K8.even}{void PenRing}
		</SVG>
	);
};

// ---------- 9. sodium chloride and the chlorine left ----------
const K9 = K('nacl-left', {one: 'one to one', times: 'Times fifty-eight', grams: 'twenty-five point four grams', used: 'The chlorine used', minus: 'two eight two one minus', four: 'four point five eight grams', dont: "Don't say", remains: 'remains'});
export const SceneNaClLeft: React.FC = () => (
	<SVG>
		<BridgeIcon lit={[1, 2]} />
		<TaskStrip text="10.0 g Na with 20.0 g Cl₂ (Na limiting): mass of NaCl, and Cl₂ left over?" />
		<NaPlates s={0.9} x={1390} y={290} tags={false} />
		<Sx x={96} y={300} text="Na limiting: n(Na) = 0.435 mol;  n(Cl₂) at the start = 0.2821 mol" size={36} color={NAVY_T} weight={800} at={-1000} />
		<Rich x={96} y={370} segs={[{t: 'n(NaCl) = 0.435 × 2 ÷ 2 = '}, {t: '0.435 mol', c: TEAL_T}]} size={46} at={K9.one} />
		<Rich x={96} y={445} segs={[{t: 'm(NaCl) = 0.435 × 58.44 = '}, {t: '25.4 g', c: AMB_T}]} size={46} at={K9.times} />
		<Framed x={880} y={445} segs={[{t: 'NaCl: '}, {t: '25.4 g', c: AMB_T}]} at={K9.grams} size={52} />
		<Rich x={96} y={540} segs={[{t: 'n(Cl_2 used) = 0.435 × 1 ÷ 2 = '}, {t: '0.2175 mol', c: TEAL_T}]} size={46} at={K9.used} />
		<Rich x={96} y={630} segs={[{t: 'n(Cl_2 left) = '}, {t: '0.2821', c: AMB_T}, {t: ' − 0.2175 = 0.0646 mol → × 70.90 = '}, {t: '4.58 g', c: AMB_T}]} size={44} at={K9.minus} />
		<PenRing cx={96 + 330} cy={616} rx={90} ry={36} at={K9.minus + 10} color={AMB_S} seed={6} />
		<Sx x={96} y={680} text="keep a guard digit: 0.2821, not 0.282" size={30} color={INK} weight={700} at={K9.minus + 20} />
		<Framed x={96} y={800} segs={[{t: 'Cl_2 left: '}, {t: '4.58 g', c: AMB_T}]} at={K9.four} size={52} />
		<Chip x={700} y={740} segs={[{t: 'Cl₂ left = 20.0 g'}]} at={K9.dont} size={44} color={RED_T} strike={K9.remains - 6} />
		<Write x={700} y={880} text="only the unreacted part" at={K9.remains} size={50} color={RED_T} />
		<Chip x={1300} y={740} segs={[{t: 'left = start − used'}]} at={K9.remains} size={44} color={AMB_T} hand fill="#fdf1dc" />
	</SVG>
);

// ---------- 10. why choose an excess? ----------
const K10 = K('why-excess', {so: 'So why add', because: 'Because the limiting', adding: 'Adding plenty', completely: 'reacts completely', words: 'words like excess', tell: 'They tell you', other: 'from the other'});
export const SceneWhyExcess: React.FC = () => {
	const f = useCurrentFrame();
	// centre of "plenty" inside the chip (Chip centres its weight-800 text in a box sized from weight-700 widths)
	const chipSegs = [{t: 'assumes: the other reactant is in '}, {t: 'plenty'}];
	const plentyX = 96 + (richW(chipSegs, 44, false, 700) + 44 * 1.1) / 2 - richW(chipSegs, 44) / 2 + richW([chipSegs[0]], 44) + richW([chipSegs[1]], 44) / 2;
	const empty = 1 - smooth(prog(f, K10.completely, 40));
	return (
		<SVG>
			<Write x={96} y={150} text="Why choose an excess?" at={0} size={60} color={INK} cps={40} />
			<BridgeIcon />
			<Rich x={96} y={300} segs={[{t: 'The limiting reagent decides the yield.', c: TEAL_T}]} size={52} at={K10.because} />
			<Sx x={96} y={420} text="cheap or easy reactant" size={44} color={INK} weight={800} at={-1000} />
			<rect x={700} y={385} width={900} height={56} rx={10} fill="#f6d9a3" stroke={AMB_S} strokeWidth={5} />
			<Chip x={1620} y={380} segs={[{t: 'excess'}]} at={-1000} size={40} color={AMB_T} fill="#fdf1dc" />
			<Sx x={96} y={560} text="valuable reactant" size={44} color={INK} weight={800} at={-1000} />
			<rect x={700} y={525} width={500} height={56} rx={10} fill="none" stroke={TEAL_S} strokeWidth={5} />
			<rect x={700} y={525} width={500 * empty} height={56} rx={10} fill="#d6eeee" />
			<Chip x={1220} y={520} segs={[{t: 'limiting'}]} at={-1000} size={40} color={TEAL_T} fill="#eef7f6" />
			<TickMark x={1460} y={552} at={K10.completely + 40} s={1.4} />
			<Write x={1500} y={570} text="all used" at={K10.completely + 46} size={48} color={TEAL_T} />
			<Write x={700} y={660} text="plenty of the cheap one, so all the valuable one reacts" at={K10.adding} size={44} color={INK} />
			<Chip x={96} y={740} segs={[{t: 'assumes: the other reactant is in '}, {t: 'plenty', c: AMB_T}]} at={K10.words} size={44} color={NAVY_T} fill="#eef2fa" />
			<PenRing cx={plentyX} cy={774} rx={90} ry={40} at={K10.words + 12} color={AMB_S} seed={3} />
			<Write x={96} y={900} text="excess or plenty: calculate from the other one" at={K10.other - 20} size={52} color={TEAL_T} />
			<PenRing cx={950} cy={553} rx={280} ry={48} at={K10.other} color={TEAL_S} seed={8} />
			{void K10.so}{void K10.tell}{void VIO}{void VIO_F}{void lerp}
		</SVG>
	);
};
