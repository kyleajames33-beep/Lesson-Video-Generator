// Y11 Chem M2 V20 scenes 6 to 9: use the conditions you measured (three routes; two crossed by their own results),
// from gas volume to mass (g01 layout, one stage at a time), how close and why it's short (comparison bars beside the
// rig: dissolved CO2, gas lost before sealing, the chips-in-a-tube improvement tipped by code, a stiff plunger) and the
// route for any gas question (memory card and four linked boxes).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CALC, FIZZ, FL_SPENT, K} from './common';
import {COND_M, HeadS} from './s1';
import {
	AIR_C, CO2_C, Chip, CondStrip, Fade, Framed, GREY_T, GS19, INK, MASS_T, MOL_T, NAVY_T, PAPER, PenArrow, PenRing, Plate, RED_T, Rich, Rig20, Sx, SVG, T_T, TEAL_T, Tag, TaskStrip,
	TickMark, V_T, eq, fzPt, gsSeal, prog, richW, smooth,
} from './parts';
import type {Seg} from './parts';

// ---------- 6. use the conditions you measured ----------
const K6 = K('measured-conditions', {so: 'So which conditions', measured: 'This gas was', neither: "That's neither of", three: 'three percent out', more: 'more carbonate reacted', impossible: 'which is impossible', use: 'So use P', exactly: 'exactly twenty-five degrees', correct: 'nothing to correct'});
const ROWS6: {segs: Seg[]; res: Seg[]; at: number; strike?: number; tag?: string}[] = [
	{segs: [{t: '24.79 L mol⁻¹ ', c: V_T}, {t: '(25 °C, 100 kPa)', w: 700}], res: [{t: '→ 0.287 g', c: MASS_T}], at: K6.three, strike: K6.three + 20, tag: '≈ 3% low'},
	{segs: [{t: '22.71 L mol⁻¹ ', c: V_T}, {t: '(0 °C, 100 kPa)', w: 700}], res: [{t: '→ 0.313 g > 0.300 g', c: MASS_T}], at: K6.more, strike: K6.impossible, tag: 'impossible'},
	{segs: [...eq('PV = nRT'), {t: ' (21.0 °C, 101.3 kPa)', w: 700}], res: [], at: K6.use},
];
export const SceneConditions: React.FC = () => (
	<SVG>
		<HeadS />
		<CondStrip text={COND_M} x={1150} w={674} />
		<Rich x={96} y={270} segs={[{t: 'measured: ', w: 700}, {t: 'V = 71.0 mL', c: V_T}, {t: ',  '}, {t: 'T = 21.0 °C', c: T_T}, {t: ',  '}, {t: 'P = 101.3 kPa', c: RED_T}]} size={40} at={-1000} />
		{ROWS6.map((r, i) => {
			const y = 380 + i * 120;
			return (
				<g key={i}>
					<rect x={96} y={y - 70} width={1300} height={100} rx={16} fill={PAPER} stroke={INK} strokeWidth={3} />
					<Rich x={124} y={y} segs={r.segs} size={46} />
					<Rich x={800} y={y} segs={r.res} size={44} at={r.at} />
					{r.strike !== undefined ? <Chip x={96} y={y - 70} w={1300} segs={[{t: ' '}]} at={r.strike} size={64} color={RED_T} fill="none" strike={r.strike} /> : null}
					{i === 2 ? <TickMark x={1330} y={y - 18} at={K6.use + 6} s={1.4} /> : null}
					{r.tag ? <Tag x={1420} y={y} t={r.tag} at={(r.strike ?? 0) + 8} color={RED_T} size={42} /> : null}
				</g>
			);
		})}
		<Framed x={86} y={746} segs={[...eq('PV = nRT'), {t: ' with the measured T and P'}]} at={K6.use + 10} size={46} />
		<Chip x={96} y={796} segs={[{t: 'if T = 25 °C and P = 100 kPa: n = V ÷ 24.79'}]} at={K6.exactly} size={36} color={GREY_T} />
		<Tag x={96} y={920} t="correct only what you need" at={K6.correct} color="#3f5f8a" size={42} />
		<g transform="translate(980,520) scale(0.45)"><Rig20 plates={[{p: FL_SPENT, o: 1}]} mL={71.0} label={false} ticks={false} /></g>
		<Sx x={1400} y={940} text="71.0 mL at 21.0 °C, 101.3 kPa" size={30} color={V_T} anchor="middle" weight={800} at={-1000} />
		{void K6.so}{void K6.measured}{void K6.neither}
	</SVG>
);

// ---------- 7. from gas volume to mass ----------
const K7 = K('volume-to-mass', {here: "Here's the calculation", first: 'First, the moles', n: 'n equals P', moles: 'ten to the minus', next: 'Next, the ratio', one: 'one calcium carbonate', same: 'are the same', fin: 'Finally, the mass', times: 'Times a hundred', grams: 'two nine four'});
const GIV7: Seg[][] = [
	[{t: 'V = 71.0 mL = 0.0710 L', c: V_T}],
	[{t: 'P = 101.3 kPa', c: RED_T}],
	[{t: 'T = 21.0 + 273.15 = 294.15 K', c: T_T}],
	[{t: 'R = 8.314', c: NAVY_T}],
];
const EQ7: Seg[] = [{t: 'CaCO_3(s)', c: MASS_T}, {t: ' + 2HCl(aq) → CaCl_2(aq) + H_2O(l) + '}, {t: 'CO_2(g)', c: MOL_T}];
const OutQ: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const o = 1 - prog(f, at - 10, 12);
	return o > 0.01 ? <g opacity={o}><Rich x={900} y={560} segs={[{t: 'm(CaCO_3) = ?', c: MASS_T}]} size={96} /><Sx x={900} y={650} text="from 71.0 mL of CO₂ at 21.0 °C, 101.3 kPa" size={38} color={INK} weight={800} at={-1000} /></g> : null;
};
export const SceneMass: React.FC = () => (
	<SVG>
		<HeadS />
		<TaskStrip text="Find the mass of CaCO_3 that reacted" y={184} at={-1000} />
		<Rich x={96} y={310} segs={EQ7} size={44} />
		<PenRing cx={96 + richW([{t: 'CaCO_3(s)'}], 44) / 2} cy={296} rx={110} ry={34} at={K7.one} color={MOL_T} />
		<PenRing cx={96 + richW(EQ7.slice(0, 2), 44) + richW([EQ7[2]], 44) / 2} cy={296} rx={90} ry={34} at={K7.one + 8} color={MOL_T} />
		<rect x={96} y={350} width={640} height={340} rx={16} fill="#eef2fa" stroke="#24407a" strokeWidth={3} />
		<Sx x={118} y={388} text="givens" size={28} color="#24407a" weight={800} at={-1000} />
		{GIV7.map((g, i) => <Rich key={i} x={118} y={450 + i * 64} segs={g} size={38} />)}
		<Tag x={540} y={420} t="mL → L" at={-1000} color={V_T} size={36} />
		<Sx x={800} y={400} text="1  n(CO₂)" size={30} color={MOL_T} weight={800} at={K7.first} />
		<Rich x={800} y={460} segs={[{t: 'n(CO_2) = PV ÷ RT = 101.3 × 0.0710 ÷ (8.314 × 294.15)'}]} size={36} at={K7.n} />
		<Rich x={800} y={526} segs={[{t: '= '}, {t: '2.94 × 10⁻³ mol', c: MOL_T}]} size={46} at={K7.moles} />
		<Chip x={1260} y={490} segs={[{t: 'with V = 71.0: 2.94 mol → 294 g'}]} at={K7.moles + 30} out={K7.fin} size={30} color={RED_T} strike={K7.moles + 50} />
		<Tag x={1260} y={590} t="mL left in: 1000 × too big" at={K7.moles + 58} out={K7.fin} color={RED_T} size={34} />
		<Sx x={800} y={640} text="2  ratio 1 : 1" size={30} color={MOL_T} weight={800} at={K7.next} />
		<Rich x={800} y={696} segs={[{t: 'n(CaCO_3) = n(CO_2) = '}, {t: '2.94 × 10⁻³ mol', c: MOL_T}]} size={42} at={K7.same} />
		<Sx x={800} y={770} text="3  mass" size={30} color={MASS_T} weight={800} at={K7.fin} />
		<Rich x={800} y={826} segs={[{t: 'm = n × MM = 2.94 × 10⁻³ × 100.09'}]} size={42} at={K7.times} />
		<Framed x={790} y={905} segs={[{t: '= '}, {t: '0.294 g', c: MASS_T}]} at={K7.grams} size={52} />
		<Plate p={FL_SPENT} x={240} y={700} h={240} />
		<OutQ at={K7.n} />
		{void K7.here}{void CALC}
	</SVG>
);

// ---------- 8. how close, and why it's short ----------
const K8 = K('how-close', {so: 'So the gas', ninety: 'about ninety-eight percent', small: 'The small shortfall', dissolves: 'dissolves in the', escapes: 'a little escapes', low: 'Both make the', improve: 'To improve it', tip: 'tip them in', freely: 'slides freely'});
export const SceneClose: React.FC = () => {
	const f = useCurrentFrame();
	const tilt = smooth((f - K8.tip) / 30);
	const [nx, ny] = fzPt(560, 300);
	const [lx, ly] = fzPt(560, 1080);
	const esc = prog(f, K8.escapes, 40);
	const W = 440, BX = 1360;
	return (
		<SVG>
			<HeadS />
			<CondStrip text={COND_M} x={1150} w={674} />
			<g transform="translate(-60,10) scale(0.8)">
				<Rig20 plates={[{p: FIZZ, o: 1}]} mL={71.0} label={false} ring={K8.freely} ticks={false} />
				{f >= K8.dissolves ? [0, 1, 2, 3].map(i => <circle key={i} cx={lx - 120 + i * 80} cy={ly - 10 + (i % 2) * 18} r={11} fill={CO2_C} stroke={INK} strokeWidth={2} opacity={prog(f, K8.dissolves + i * 6, 10)} />) : null}
				{f >= K8.escapes && esc < 0.99 ? <circle cx={nx + 20 * esc} cy={ny - 30 - 160 * esc} r={14} fill={AIR_C} stroke={INK} strokeWidth={2} opacity={1 - esc * 0.5} /> : null}
				{f >= K8.improve ? <g opacity={prog(f, K8.improve, 12)} transform={`rotate(${-50 * tilt},${lx + 40},${ly - 180})`}>
					<rect x={lx + 20} y={ly - 300} width={44} height={140} rx={18} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
					{[0, 1, 2].map(i => <rect key={i} x={lx + 26 + (i % 2) * 14} y={ly - 196 + i * 10 + tilt * 0} width={14} height={12} rx={3} fill="#e9e4d8" stroke={INK} strokeWidth={2} />)}
				</g> : null}
			</g>
			<Sx x={760} y={590} text="71.0 mL" size={44} color={V_T} weight={800} at={-1000} />
			<Tag x={80} y={790} t="dissolved: not collected" at={K8.dissolves + 10} color={GREY_T} size={36} />
			<Tag x={380} y={260} t="lost before sealing" at={K8.escapes + 10} color={GREY_T} size={36} />
			<Chip x={80} y={820} segs={[{t: 'both: volume low → mass low'}]} at={K8.low} size={38} color={RED_T} />
			<Tag x={760} y={850} t="chips in a small tube, tipped in after sealing" at={K8.improve + 10} color={TEAL_T} size={38} />
			<TickMark x={730} y={840} at={K8.tip + 20} />
			<Tag x={BX} y={700} t="a stiff plunger reads low" at={K8.freely + 8} color={TEAL_T} size={36} />
			{/* the comparison bars */}
			<Sx x={BX} y={260} text="mass of CaCO₃" size={38} color={MASS_T} weight={800} at={-1000} />
			<rect x={BX} y={290} width={W * (0.294 / 0.3)} height={80} rx={10} fill="#f8e8c8" stroke={MASS_T} strokeWidth={4} />
			<Sx x={BX + 14} y={343} text="0.294 g (gas)" size={38} color={MASS_T} weight={800} at={-1000} />
			<rect x={BX} y={400} width={W} height={80} rx={10} fill="#f8e8c8" stroke={MASS_T} strokeWidth={4} />
			<Sx x={BX + 14} y={453} text="0.300 g (weighed)" size={38} color={MASS_T} weight={800} at={-1000} />
			<PenRing cx={BX + W * 0.99} cy={330} rx={26} ry={50} at={K8.small} color={RED_T} />
			<Sx x={BX + W + 6} y={343} text="2%" size={36} color={RED_T} weight={800} at={K8.small} />
			<Tag x={BX} y={560} t="98%: close" at={K8.ninety} color={MASS_T} size={48} />
			{void K8.so}{void GS19}{void gsSeal}{void Fade}{void PenArrow}
		</SVG>
	);
};

// ---------- 9. the route for any gas question ----------
const K9 = K('gas-route', {so: "So here's the", cond: 'Conditions first, then', read: 'Read the temperature', turn: 'turn the known', use: 'use the balanced', then: 'then turn those', vol: 'a mass or'});
export const AID20: Seg[] = [{t: 'Conditions first', c: '#3f5f8a'}, {t: ', then ', c: INK}, {t: 'known to moles', c: MOL_T}, {t: ', ratio, ', c: INK}, {t: 'unknown', c: MASS_T}, {t: '.', c: INK}];
export const MemoryCard20: React.FC<{x: number; y: number; w: number; h: number; size?: number; at?: number}> = ({x, y, w, h, size = 56, at = -1000}) => {
	const f = useCurrentFrame();
	const o = prog(f, at, 14);
	if (o <= 0.005) return null;
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={w} height={h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
			<Sx x={x + 26} y={y + 38} text="memory aid" size={28} color={INK} hand at={-1000} />
			<Rich x={x + w / 2} y={y + h / 2 + size * 0.45} segs={AID20} size={size} anchor="middle" hand weight={700} />
		</g>
	);
};
const BOX9: {title: string; lines: Seg[][]; c: string; at: number}[] = [
	{title: 'conditions: T, P', lines: [[{t: 'read them'}]], c: '#3f5f8a', at: K9.read},
	{title: 'known → n', lines: [[{t: 'n = m ÷ MM'}], [{t: 'n = V ÷ Vm'}], [{t: 'n = PV ÷ RT'}]], c: MOL_T, at: K9.turn},
	{title: 'ratio', lines: [[{t: 'coefficients'}]], c: INK, at: K9.use},
	{title: 'n → unknown', lines: [[{t: 'm = n × MM', c: MASS_T}], [{t: 'V = nRT ÷ P', c: V_T}]], c: MASS_T, at: K9.then},
];
export const SceneRoute: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<HeadS />
			<MemoryCard20 x={96} y={200} w={1728} h={170} size={58} at={K9.cond - 10} />
			{BOX9.map((b, i) => {
				const x = 96 + i * 444;
				const lit = prog(f, b.at, 10);
				const fl = Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (f - K9.vol - i * 10) / 24))));
				return (
					<g key={i}>
						<rect x={x} y={450} width={400} height={360} rx={18} fill={fl > 0.05 ? '#fff0cf' : PAPER} stroke={b.c} strokeWidth={3 + 3 * Math.max(lit, fl)} />
						<Sx x={x + 24} y={510} text={b.title} size={40} color={b.c} weight={800} at={-1000} />
						{b.lines.map((l, j) => <Rich key={j} x={x + 24} y={590 + j * 64} segs={l} size={40} weight={700} />)}
						{i < 3 ? <PenArrow a={[x + 404, 630]} b={[x + 440, 630]} at={-1000} color={INK} bend={0} /> : null}
					</g>
				);
			})}
			{void K9.so}
		</SVG>
	);
};
