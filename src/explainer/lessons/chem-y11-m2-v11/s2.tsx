// Y11 Chem M2 V11 scenes 6 to 8: the unit ladder (rungs with live readouts for the saline; the links light as each
// factor is spoken; the slider sweeps the percentage while the other readouts follow and the factors never change),
// then nitrate in drinking water (the guideline in mol L^-1); measuring a concentration by evaporation (pipette into
// the weighed basin on the balance, heat gently, nearly dry, dry salt, weigh again; the rows to g L^-1, % and mol L^-1);
// the other direction (glucose, with the size check bars and the crossed "divided by mistake").
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BASIN_DRY, BASIN_E, BASIN_HOT, BASIN_XTL, BK_CLEAR, BOTTLE, EVAP, K, NACL, pw} from './common';
import {
	AMB_S, AMB_T, Balance, BasinBowl, Chip, CONC_T, Fade, Framed, GOLD_T, GUIDE_T, GivensCard, INK, LadderCard, Line, Link, MOL_T, PAPER, PB, PCT_T, PenRing, Pipette,
	Plate, RED_T, Rich, RungBox, Sx, SVG, TEAL_S, Tag, TickMark, VOL_T, Wisps, Write, balGeo, kf, lerp, prog, smooth,
} from './parts';
import type {Rung, Seg} from './parts';

const Task: React.FC<{segs: Seg[]; y?: number; w?: number}> = ({segs, y = 186, w = 1050}) => (
	<g>
		<rect x={96} y={y} width={w} height={64} rx={14} fill={PAPER} stroke="rgba(60,45,20,0.3)" strokeWidth={3} />
		<Rich x={120} y={y + 44} segs={[{t: 'Task: ', c: AMB_T}, ...segs]} size={34} />
	</g>
);
const sig3 = (v: number) => (v >= 1 ? v.toFixed(v >= 100 ? 0 : 1) : v.toPrecision(3));

// ---------- 6. the ladder, and nitrate in drinking water ----------
const K6 = K('ladder-nitrate', {put: 'Put them together', pct: 'Percent, times ten', thou: 'times a thousand', mm: 'divided by molar mass', molL: ['is moles per litre', 1], nitrate: 'Try nitrate', guide: 'The Australian guideline', zero: "That's zero point zero five", sixty: 'sixty-two point zero one', eight: 'eight point zero six'});
export const SceneLadder: React.FC = () => {
	const f = useCurrentFrame();
	const s0 = K6.mm + 30, s3 = K6.guide;
	const pct = kf(f, [[s0, 0.9], [s0 + 40, 0.5], [s0 + 80, 0.1], [s3 - 6, 0.9]]);
	const gL = pct * 10, mgL = gL * 1000, molL = gL / NACL.MM;
	const lo = 1 - prog(f, K6.guide, 16);
	const sliding = f > s0 && f < s3;
	const pulse = sliding ? 1 + 0.08 * Math.abs(Math.sin(((f - s0) / 20) * Math.PI)) : 1;
	const R: Rung[] = [
		{key: 'mol', title: [{t: 'mol L^{−1}', c: CONC_T}], value: molL.toFixed(molL < 0.1 ? 4 : 3), x: 160, y: 230, color: CONC_T},
		{key: 'g', title: [{t: 'g L^{−1}', c: AMB_T}], value: gL.toFixed(1), x: 160, y: 470, color: AMB_T},
		{key: 'pct', title: [{t: '% (w/v)', c: PCT_T}], value: `${pct.toFixed(1)}%`, x: 160, y: 710, color: PCT_T},
		{key: 'mg', title: [{t: 'mg L^{−1} ≈ ppm', c: GOLD_T}], value: `${Math.round(mgL)}`, x: 760, y: 470, color: GOLD_T},
	];
	const lit = (at: number) => prog(f, at, 10) * (1 - prog(f, at + 90, 20));
	const sx0 = 760, sx1 = 1260, hx = sx0 + ((pct - 0.1) / 0.8) * (sx1 - sx0);
	return (
		<SVG>
			<Write x={96} y={150} text="The conversion ladder" at={0} size={60} color={INK} cps={40} />
			<g opacity={lo}>
				{R.map(r => <RungBox key={r.key} r={r} lit={r.key === 'g' ? lit(K6.pct) : r.key === 'mg' ? lit(K6.thou) : r.key === 'mol' ? lit(K6.mm) : 0} />)}
				<Link a={[350, 710]} b={[350, 606]} label="× 10" lx={372} ly={670} lit={lit(K6.pct)} pulse={pulse} />
				<Link a={[540, 535]} b={[752, 535]} label="× 1000" lx={580} ly={520} lit={lit(K6.thou)} pulse={pulse} />
				<Link a={[350, 470]} b={[350, 366]} label="÷ 58.44" lx={372} ly={430} lit={lit(K6.mm)} pulse={pulse} />
				<Sx x={760} y={640} text="≈ ppm: dilute water only" size={30} color={INK} weight={700} at={-1000} />
				{/* the slider on the % rung */}
				<Fade at={s0 - 20}>
					<rect x={sx0 - 12} y={760} width={sx1 - sx0 + 24} height={20} rx={10} fill="#ede4d3" />
					<rect x={sx0 - 12} y={760} width={hx - sx0 + 12} height={20} rx={10} fill={PCT_T} />
					{[0.1, 0.5, 0.9].map(t => <Sx key={t} x={sx0 + ((t - 0.1) / 0.8) * (sx1 - sx0)} y={824} text={`${t}%`} size={30} color={INK} anchor="middle" weight={700} at={-1000} />)}
					<circle cx={hx} cy={770} r={22} fill={PAPER} stroke={INK} strokeWidth={5} />
					<Tag x={760} y={890} t="the factors never change" at={s0 + 10} color={CONC_T} size={40} />
				</Fade>
				<PB p={BK_CLEAR} cx={1600} bottom={880} h={360} />
				<Sx x={1600} y={480} text="saline" size={36} color={INK} anchor="middle" weight={800} at={-1000} />
			</g>
			{/* nitrate */}
			<Fade at={K6.guide}>
				<Task segs={[{t: 'Express the nitrate guideline in mol L^{−1}'}]} />
				<LadderCard at={-1000} lit={f > K6.sixty ? 'mm' : 'k'} />
				<GivensCard x={96} y={300} w={1040} lines={[[{t: 'guideline value: 50 mg L^{−1} nitrate (Australian Drinking Water Guidelines)', c: GUIDE_T}], [{t: 'N 14.01, O 16.00 g mol^{−1}'}]]} size={32} lh={50} />
				<PB p={BK_CLEAR} cx={1500} bottom={880} h={340} />
				<Sx x={1500} y={500} text="drinking water" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			</Fade>
			<Rich x={96} y={560} segs={[{t: '50 mg L^{−1} ÷ 1000 = '}, {t: '0.0500 g L^{−1}', c: AMB_T}]} size={46} at={K6.zero} />
			<Rich x={96} y={660} segs={[{t: 'MM(NO_3^{−}) = 14.01 + 3(16.00) = 62.01 g mol^{−1}'}]} size={44} at={K6.sixty} />
			<Framed x={86} y={780} segs={[{t: 'c = 0.0500 ÷ 62.01 = '}, {t: '8.06 × 10^{−4} mol L^{−1}', c: CONC_T}]} at={K6.eight} size={46} />
			<Tag x={96} y={890} t="tiny, so mol L^{−1} is awkward" at={K6.eight + 16} color={GUIDE_T} size={40} />
			{void K6.put}{void K6.molL}{void K6.nitrate}{void sig3}{void MOL_T}
		</SVG>
	);
};

// ---------- 7. measuring a concentration in the lab ----------
const K7 = K('evaporation', {how: 'How do you measure', evap: 'is to evaporate', pip: 'Pipette twenty-five', weighed: 'weighed evaporating basin', heat: 'heat it gently', dry: 'dry salt is left', weigh: 'weigh it again', say: 'Say the salt', grams: 'zero point two two five grams', thats: 'nine point zero zero grams', ten: 'Divide by ten', mm: 'zero point one five four', assumes: 'This assumes'});
const G7 = balGeo(80, 540, 370);
const HOT = {cx: 760, bottom: 900, h: 380};
export const SceneEvaporation: React.FC = () => {
	const f = useCurrentFrame();
	const away = prog(f, K7.heat, 16) * (1 - prog(f, K7.weigh, 16));
	const hot = prog(f, K7.heat, 16) * (1 - prog(f, K7.heat + 40, 14));
	const xtl = prog(f, K7.heat + 40, 14) * (1 - prog(f, K7.dry, 14));
	const dry = prog(f, K7.dry, 14);
	const back = prog(f, K7.weigh, 16);
	const disp = back > 0.5 ? EVAP.full.toFixed(3) : away > 0.5 ? '0.000' : EVAP.basin.toFixed(3);
	const pan = G7.pan;
	const pipO = prog(f, K7.pip - 10, 10) * (1 - prog(f, K7.heat - 10, 10));
	const pfill = kf(f, [[K7.pip + 10, 0.56], [K7.pip + 60, 0]]);
	const bowlH = 140, bw = pw(BASIN_XTL, bowlH);
	return (
		<SVG>
			<Write x={96} y={150} text="Measuring a concentration" at={0} size={60} color={INK} cps={40} />
			<Balance g={G7} text={`${disp} g`} />
			<BasinBowl id="v11b1" p={pan} k={G7.k} plate={BASIN_E} o={Math.max(0, 1 - Math.max(away, back))} />
			<BasinBowl id="v11b2" p={pan} k={G7.k} plate={BASIN_DRY} o={back} />
			<Pipette tx={pan[0]} ty={pan[1] - 60} len={380} fill={pfill} o={pipO} />
			<Chip x={pan[0] + 40} y={330} segs={[{t: '25.0 mL'}]} at={K7.pip} out={K7.heat} size={38} color={VOL_T} fill="#e7ecf6" />
			<Sx x={96} y={940} text="balance reads 0.001 g; illustrative data" size={28} color={INK} weight={700} at={-1000} />
			{/* heating, nearly dry, dry */}
			<PB p={BASIN_HOT} cx={HOT.cx} bottom={HOT.bottom} h={HOT.h} o={hot} />
			<Wisps a={[HOT.cx, HOT.bottom - HOT.h * 0.62]} b={[HOT.cx + 30, HOT.bottom - HOT.h - 60]} at={K7.heat} out={K7.heat + 40} n={3} spread={40} color="#4f5862" />
			<PB p={BASIN_XTL} cx={HOT.cx} bottom={HOT.bottom - 30} h={bowlH * 1.2} o={xtl} />
			<PB p={BASIN_DRY} cx={HOT.cx} bottom={HOT.bottom - 30} h={bowlH * 1.2} o={dry * (1 - back)} />
			<Tag x={HOT.cx - bw / 2} y={640} t="nearly dry: heat gently" at={K7.heat + 40} out={K7.dry + 20} color={INK} size={34} />
			<PenRing cx={pan[0]} cy={pan[1] - 30} rx={110} ry={44} at={K7.weigh + 20} color={AMB_S} />
			<Tag x={420} y={470} t="only dry salt left" at={K7.weigh + 26} color={AMB_T} size={40} />
			<Chip x={960} y={196} segs={[{t: 'heat gently near dryness, then to constant mass'}]} at={K7.heat} size={32} color={INK} />
			{/* rows */}
			{/* the method, each step lit as it is spoken */}
			{([['1  pipette 25.0 mL into a weighed basin', K7.pip, K7.heat], ['2  heat gently until only dry salt is left', K7.heat, K7.weigh], ['3  weigh the basin and salt again', K7.weigh, K7.grams]] as [string, number, number][]).map(([t, a, b], i) => (
				<g key={i}>
					{f >= a && f < b ? <rect x={950} y={278 + i * 56} width={870} height={48} rx={10} fill="#fbefd9" /> : null}
					<Sx x={966} y={314 + i * 56} text={t} size={34} color={INK} weight={800} at={-1000} />
				</g>
			))}
			<Rich x={960} y={500} segs={[{t: 'm(salt) = 45.543 − 45.318 = '}, {t: '0.225 g', c: AMB_T}]} size={44} at={K7.grams} />
			<Framed x={950} y={592} segs={[{t: 'c = 0.225 g ÷ 0.0250 L = '}, {t: '9.00 g L^{−1}', c: AMB_T}]} at={K7.thats} size={44} />
			<Rich x={960} y={676} segs={[{t: '9.00 ÷ 10 = '}, {t: '0.900% (w/v)', c: PCT_T}]} size={44} at={K7.ten} />
			<Framed x={950} y={770} segs={[{t: '9.00 ÷ 58.44 = '}, {t: '0.154 mol L^{−1}', c: CONC_T}]} at={K7.mm} size={44} />
			<Tag x={1630} y={706} t="same saline!" at={K7.mm + 16} color={CONC_T} size={40} />
			<Chip x={960} y={830} segs={[{t: 'only one solute'}]} at={K7.assumes} size={34} color={INK} />
			<Chip x={1300} y={830} segs={[{t: 'no spitting losses'}]} at={K7.assumes + 30} size={34} color={INK} />
			{void K7.how}{void K7.evap}{void K7.weighed}{void K7.say}{void Plate}{void lerp}{void smooth}{void TEAL_S}{void TickMark}
		</SVG>
	);
};

// ---------- 8. the other direction ----------
const K8 = K('other-direction', {both: 'Conversions run both ways', times: "Times glucose's molar mass", forty: 'forty-five point zero', four: 'four point five zero', sure: 'To be sure', which: 'which number should', mole: 'A mole of glucose', much: 'much bigger'});
export const SceneOther: React.FC = () => {
	const f = useCurrentFrame();
	const bars = prog(f, K8.which, 16);
	return (
		<SVG>
			<Write x={96} y={150} text="The other direction" at={0} size={60} color={INK} cps={40} />
			<Task segs={[{t: 'Express 0.250 mol L^{−1} glucose in g L^{−1} and % (w/v)'}]} />
			<LadderCard lit={f > K8.times && f < K8.four ? 'mm' : f >= K8.four ? 'ten' : undefined} />
			<GivensCard x={96} y={300} w={560} lines={[[{t: 'c = 0.250 mol L^{−1}'}], [{t: 'MM(C_6H_12O_6) = 180.16 g mol^{−1}'}]]} size={34} lh={54} />
			<PB p={BOTTLE} cx={330} bottom={860} h={330} />
			<Sx x={330} y={910} text="0.250 mol L^{−1} glucose" size={32} color={CONC_T} anchor="middle" weight={800} at={-1000} />
			<Line x={720} y={400} t="0.250 × 180.16" at={K8.times} size={46} out={K8.forty} />
			<Framed x={710} y={400} segs={[{t: '0.250 × 180.16 = '}, {t: '45.0 g L^{−1}', c: AMB_T}]} at={K8.forty} size={46} />
			<Framed x={710} y={500} segs={[{t: '45.0 ÷ 10 = '}, {t: '4.50% (w/v)', c: PCT_T}]} at={K8.four} size={46} />
			{/* the size check */}
			<g opacity={bars}>
				<rect x={720} y={570} width={40} height={50} rx={6} fill="#e6dcf5" stroke={CONC_T} strokeWidth={4} />
				<Sx x={780} y={606} text="0.250 mol L^{−1}" size={34} color={CONC_T} weight={800} at={-1000} />
				<rect x={720} y={640} width={980 * smooth(prog(f, K8.which + 10, 24))} height={50} rx={6} fill="#fbefd9" stroke={AMB_S} strokeWidth={4} />
				<path d="M1180,632 l14,16 l-14,16 l14,16 l-14,16" fill="none" stroke={INK} strokeWidth={3} />
				<Sx x={1710} y={676} text="45.0 g L^{−1}" size={34} color={AMB_T} anchor="end" weight={800} at={K8.which + 30} />
			</g>
			<Chip x={720} y={720} segs={[{t: '0.250 ÷ 180.16 = 0.00139?'}]} at={K8.sure} size={38} color={RED_T} strike={K8.mole} />
			<Tag x={1260} y={766} t="divided by mistake" at={K8.mole + 8} color={RED_T} size={40} />
			<TickMark x={740} y={850} at={K8.much} s={1.4} color={TEAL_S} />
			<Tag x={780} y={866} t="1 mol ≈ 180 g, so g L^{−1} ≫ mol L^{−1}" at={K8.much + 6} color={AMB_T} size={40} />
			{void K8.both}
		</SVG>
	);
};
