// Y11 Chem M2 V13 scenes 1 to 5: the hook (opens on chem-y11-m2-v12's real final frame, imported read-only: the plates
// grow, both stoppers come off, the pipette draws 25.00 mL of the standard with its ten drawn dots, drains it into the
// empty flask, water goes up to the mark, three answer chips); same moles, more room (the pipette "before", the
// dilution box growing with V2 while the ten dots spread, n fixed and c falling, the cordial glass, the gloss); three
// volumes (stock, aliquot, final volume cards on the apparatus, the crossed "water added"); follow the moles (task,
// givens, two rows, the framed c2); c1V1 = c2V2 (the strip, the two products, the units cancelling, the one-line row).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {LAB12, LABEL12, NEED12, OPT12, STD12, EMPTY12, PIP12, V12_NEXT} from '../chem-y11-m2-v12/final';
import {CASE, GLASS, K, SLIDE, VF_N, cAt, hold} from './common';
import {
	AMB_T, CONC_C, Chip, Countdown, DOT10, DilBox, Dot, Fade, Flask, Framed, GaugeTR, Gloss, HEAD12, HEAD13, INK, LabelCard, MOL_C, NAVY_T, PAPER, PB, PenArrow, PenRing, Pip,
	RED_T, Readout, Rich, Stream, Sx, SVG, Tag, TaskW, TickMark, VOL_C, VolCard, WashBottle, Write, kf, lerp, pipBulb, prog, richW, smooth, vfLevel, vfm, washm,
} from './parts';

export const S1 = vfm(330, 900, 600), N1 = vfm(1250, 900, 600);
export const LEN1 = 400;
const STOP_S: [number, number] = [170, 534], STOP_N: [number, number] = [200, 534];
/** The ten dots inside the new flask's bulb: crowded low before the water, spread after (u 0..1). */
export const flaskDot = (m: ReturnType<typeof vfm>, i: number, u: number): [number, number] => {
	const [a, b] = DOT10[i];
	const x = m.X(lerp(820, 1230, a)), y = m.Y(lerp(lerp(1690, 1360, u), 1790, lerp(b * 0.4 + 0.6, b, u)));
	return [x, y];
};

// ---------- 1. hook and prediction ----------
const K1 = K('hook-prediction', {here: "Here's our standard", ten: 'ten times weaker', so: 'So we pipette', pip: 'pipette twenty-five', run: 'run it into', add: 'add water up', quick: 'Quick prediction', compared: 'Compared with the', more: 'hold more sodium', less: 'less, or', same: 'or the same'});
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const h = hold('hook-prediction');
	const g = smooth(prog(f, 0, 36));
	const sm = vfm(lerp(STD12.x + STD12.k * 341, 330, g), lerp(880, 900, g), lerp(520, 600, g));
	const nm = vfm(lerp(1400, 1250, g), lerp(640, 900, g), lerp(360, 600, g));
	const off = smooth(prog(f, K1.so - 6, 30));
	const stopS: [number, number] | 'on' = off > 0 ? [STOP_S[0] * off, STOP_S[1] * off - Math.sin(Math.PI * off) * 60] : 'on';
	const stopN: [number, number] | 'on' = off > 0 ? [STOP_N[0] * off, STOP_N[1] * off - Math.sin(Math.PI * off) * 60] : 'on';
	const P = K1.pip, R = K1.run, A = K1.add;
	const tx = kf(f, [[0, PIP12.tx], [P - 10, PIP12.tx], [P + 26, 330], [R, 330], [R + 34, 1250], [R + 110, 1250], [R + 136, 760]]);
	const ty = kf(f, [[0, PIP12.ty], [P - 10, PIP12.ty], [P + 26, 560], [R, 560], [R + 34, 540], [R + 110, 540], [R + 136, 880]]);
	const len = lerp(PIP12.len, LEN1, g);
	const fill = kf(f, [[0, 0], [P + 30, 0], [P + 64, 0.75], [P + 86, 0.68], [R + 40, 0.68], [R + 100, 0.01]]);
	const inPip = f >= P + 50 && f < R + 40 ? 10 : 0;
	const lv0 = vfLevel(kf(f, [[R + 40, 0], [R + 100, 0.1], [A + 10, 0.1], [A + 110, 1]]));
	const water = prog(f, A + 6, 8) * (1 - prog(f, A + 110, 8));
	const wm = washm(950, 900, 360);
	const spread = smooth(prog(f, A + 10, 100));
	const bulb = pipBulb(tx, ty, len);
	return (
		<SVG>
			<g opacity={1 - prog(f, 0, 16)}><Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} /></g>
			<Write x={96} y={150} text={HEAD13} at={14} size={60} color={INK} cps={30} />
			<GaugeTR nLock={1} vLock={1} />
			<Flask m={sm} lv={vfLevel(1)} stopper={stopS} />
			<LabelCard x={lerp(LAB12.x, 96, g)} y={lerp(LAB12.y, 690, g)} w={LAB12.w} lines={LABEL12} size={LAB12.size} />
			<Flask m={nm} lv={f > R + 40 ? lv0 : undefined} stopper={stopN} />
			<Sx x={nm.X(VF_N.neckR) + 24} y={nm.Y(VF_N.mark) + 12} text="250.0 mL" size={36} color={VOL_C} weight={800} at={-1000} />
			{/* the ten drawn dots: in the pipette, then out of its bulb into the flask, then spread through the water */}
			{f >= R + 40 ? DOT10.map((_, i) => {
				const t = smooth(prog(f, R + 44 + i * 5, 14));
				const [fx, fy] = flaskDot(N1, i, spread);
				return <Dot key={i} x={lerp(bulb[0], fx, t)} y={lerp(bulb[1], fy, t)} r={10} />;
			}) : null}
			<WashBottle cx={950} bottom={900} h={360} o={prog(f, A - 10, 14)} />
			<Stream a={wm.tip} b={[N1.X(1024) - 4, N1.Y(352) - 4]} v={water} bend={0.35} />
			<Pip tx={tx} ty={ty} len={len} fill={fill} dots={inPip} drop={f > R + 100 ? 1 : 0} />
			<Tag x={400} y={260} t="25.00 mL" at={P + 70} out={A} color={VOL_C} size={44} />
			<Sx x={400} y={300} text="drawn dots, not real numbers" size={28} color={INK} weight={700} at={P + 76} />
			<PenRing cx={N1.X(1024)} cy={N1.Y(VF_N.mark)} rx={46} ry={22} at={A + 40} color={VOL_C} />
			<g opacity={1 - prog(f, 0, 18)}>
				<Chip x={OPT12.weigh.x} y={OPT12.weigh.y} segs={[{t: 'weigh 0.2657 g again?'}]} at={-1000} size={32} color={INK} dashed />
				<Tag x={OPT12.weigh.x + 6} y={OPT12.weigh.y + 102} t="0.001 g is about 0.4% of it" at={-1000} color={INK} size={34} />
				<rect x={500} y={884} width={richW([{t: V12_NEXT}], 34) + 64} height={58} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={532} y={925} text={V12_NEXT} size={34} color={NAVY_T} weight={800} at={-1000} />
			</g>
			<g opacity={1 - prog(f, K1.so - 10, 16)}>
				<Chip x={NEED12.x} y={NEED12.y} segs={[{t: 'need 0.01003 mol L^{−1}', c: CONC_C}]} at={-1000} size={34} color={CONC_C} anchor="middle" />
				<Chip x={OPT12.take.x} y={OPT12.take.y} segs={[{t: 'take some, add water?'}]} at={-1000} size={32} color={AMB_T} fill="#fbefd9" />
			</g>
			<Write x={1440} y={430} text="Quick prediction" at={K1.quick} size={48} color={INK} />
			<Sx x={1440} y={482} text="sodium carbonate in the flask:" size={32} color={INK} weight={800} at={K1.compared} />
			<Chip x={1440} y={520} segs={[{t: 'more'}]} at={K1.more} size={44} color={INK} />
			<Chip x={1440} y={610} segs={[{t: 'less'}]} at={K1.less} size={44} color={INK} />
			<Chip x={1440} y={700} segs={[{t: 'the same'}]} at={K1.same} size={44} color={INK} />
			{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1700} y={820} r={50} /> : null}
			{void K1.here}{void K1.ten}{void EMPTY12}
		</SVG>
	);
};

// ---------- 2. same moles, more room ----------
const K2 = K('same-moles', {same: 'The same', water: 'Water adds volume', none: 'none can escape', every: 'Every particle', ten: 'ten times the', tenth: 'a tenth as', cordial: 'topping up cordial', drink: 'The drink tastes', thats: "That's what dilution", dilution: 'dilution is'});
const sliderV = (f: number) => {
	const t = K2.ten;
	return kf(f, [[0, 25], [t, 25], [t + 20, 50], [t + 34, 50], [t + 54, 100], [t + 68, 100], [t + 96, 250]]);
};
const sx = (V: number) => 1200 + (Math.log10(V / 25) / 1) * 540;
export const BOX2 = {cx: 800, by: 780};
export const boxSide = (V: number) => 160 * Math.sqrt(V / 25);
export const SceneSame: React.FC = () => {
	const f = useCurrentFrame();
	const V = sliderV(f);
	const s = boxSide(V);
	const cord = prog(f, K2.cordial, 16);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD13} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Chip x={96} y={196} segs={[{t: 'the same'}]} at={0} size={40} color={INK} />
			<TickMark x={350} y={226} at={K2.same + 4} s={1.1} />
			<g opacity={1 - cord}>
				<Sx x={96} y={300} text="before: in the pipette" size={34} color={INK} weight={800} at={-1000} />
				<Pip tx={250} ty={780} len={430} fill={0.68} dots={10} />
				<Chip x={300} y={560} segs={[{t: 'dots: 10'}]} at={K2.every} size={34} color={INK} />
			</g>
			<g opacity={cord}>
				<PB p={GLASS} cx={250} bottom={780} h={300} />
				<Tag x={96} y={440} t="weaker taste," at={K2.drink} color={INK} size={40} />
				<Tag x={96} y={460 + 0 * 1} t="" at={-1000} />
				<Tag x={96} y={490} t="same syrup" at={K2.drink + 10} color={MOL_C} size={40} />
			</g>
			<DilBox cx={BOX2.cx} by={BOX2.by} s={s} />
			<Sx x={BOX2.cx} y={BOX2.by - s - 24} text="drawn solute dots: 10" size={34} color={INK} anchor="middle" weight={800} at={K2.every} />
			<Readout x={1180} y={380} w={520} text={'V₂ = ' + (V < 99.95 ? V.toFixed(V < 49.95 ? 2 : 1) : V.toFixed(1)) + ' mL'} color={VOL_C} at={0} size={52} />
			<Readout x={1180} y={480} w={520} text={'c = ' + (cAt(V) * (1 + 1e-9)).toPrecision(4) + ' mol L⁻¹'} color={CONC_C} at={0} size={50} />
			<Chip x={1180} y={590} segs={[{t: 'n unchanged: 2.508 × 10^{−3} mol', c: MOL_C}]} at={K2.water} size={34} color={MOL_C} />
			<g>
				<line x1={sx(25)} x2={sx(250)} y1={700} y2={700} stroke={INK} strokeWidth={6} strokeLinecap="round" />
				{SLIDE.map(v => (
					<g key={v}>
						<line x1={sx(v)} x2={sx(v)} y1={684} y2={716} stroke={INK} strokeWidth={4} />
						<Sx x={sx(v)} y={756} text={v.toFixed(v < 30 ? 2 : 1)} size={30} color={VOL_C} anchor="middle" weight={800} at={-1000} />
					</g>
				))}
				<circle cx={sx(V)} cy={700} r={18} fill={VOL_C} stroke={INK} strokeWidth={3} />
			</g>
			<Tag x={1710} y={432} t="× 10" at={K2.tenth} color={VOL_C} size={44} />
			<Chip x={1706} y={492} segs={[{t: 'c ÷ 10'}]} at={K2.tenth} size={32} color={CONC_C} />
			<Tag x={1180} y={830} t="same dots, more room" at={K2.tenth + 10} color={MOL_C} size={44} />
			<Gloss x={96} y={812} term="dilution" lines={['adding solvent to lower the concentration;', 'the amount of solute stays the same']} at={K2.thats} color={CONC_C} size={34} />
			{void K2.none}{void K2.dilution}{void CASE}
		</SVG>
	);
};

// ---------- 3. three volumes, three names ----------
const K3 = K('three-volumes', {name: 'name three things', stock: 'The stock is', c1: 'is c one', aliquot: 'The aliquot is', v1: 'is V one', final: 'The final volume', v2: 'V two, is', ml: 'fifty point zero millilitres', not: 'Not the water', total: 'The total'});
export const S3 = vfm(300, 900, 560), N3 = vfm(1180, 900, 560);
export const PIP3 = {tx: 760, ty: 880, len: 460};
export const SceneVolumes: React.FC = () => {
	const pb = pipBulb(PIP3.tx, PIP3.ty, PIP3.len);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD13} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Flask m={S3} lv={vfLevel(1)} stopper="off" />
			<Pip tx={PIP3.tx} ty={PIP3.ty} len={PIP3.len} fill={0.68} dots={10} />
			<Flask m={N3} lv={vfLevel(1)} stopper="off" />
			{DOT10.map((_, i) => { const [x, y] = flaskDot(N3, i, 1); return <Dot key={i} x={x} y={y} r={10} />; })}
			<VolCard x={96} y={196} w={560} lines={[[{t: 'stock: ', c: NAVY_T}, {t: 'the solution you take from'}], [{t: 'c_1 = 0.1003 mol L^{−1}', c: CONC_C, at: K3.c1}]]} at={K3.stock} color={NAVY_T} size={32} />
			<PenArrow a={[300, 316]} b={[S3.X(1024) + 10, S3.Y(600)]} at={K3.c1} color={NAVY_T} bend={0.2} />
			<VolCard x={690} y={196} w={740} lines={[[{t: 'aliquot: ', c: VOL_C}, {t: 'the measured portion you transfer'}], [{t: 'V_1 = 25.00 mL', c: VOL_C, at: K3.v1}]]} at={K3.aliquot} color={VOL_C} size={32} />
			<PenArrow a={[900, 316]} b={[pb[0] + 26, pb[1]]} at={K3.v1} color={VOL_C} bend={0.25} />
			<VolCard x={1420} y={380} w={404} lines={[[{t: 'final volume:', c: VOL_C}], [{t: 'the total at the mark'}], [{t: 'V_2 = 250.0 mL', c: VOL_C, at: K3.ml}]]} at={K3.final} color={VOL_C} size={32} />
			<PenArrow a={[1420, 470]} b={[N3.X(VF_N.neckR) + 8, N3.Y(VF_N.mark)]} at={K3.v2} color={VOL_C} bend={0.2} />
			<VolCard x={1420} y={620} w={404} lines={[[{t: 'water added:'}], [{t: 'about 225 mL'}]]} at={K3.not} color={INK} size={32} />
			<line x1={1436} y1={700} x2={1806} y2={640} stroke={RED_T} strokeWidth={7} strokeLinecap="round" opacity={prog(useCurrentFrame(), K3.not + 14, 8)} />
			<Tag x={1440} y={800} t="not V₂" at={K3.not + 16} color={RED_T} size={48} />
			<PenRing cx={1622} cy={460} rx={230} ry={100} at={K3.total} color={VOL_C} />
			{void K3.name}
		</SVG>
	);
};

// ---------- 4. follow the moles ----------
const K4 = K('follow-moles', {follow: 'follow the moles', neq: 'n equals c', zero: 'Zero point one', is: 'is two point', those: 'Those same moles', so: 'So the new', which: 'which is zero', ten: 'Ten times the'});
export const SceneFollow: React.FC = () => (
	<SVG>
		<Sx x={96} y={150} text={HEAD13} size={60} color={INK} hand weight={700} at={-1000} />
		<GaugeTR nLock={1} vLock={1} />
		<TaskW text="Find c_2 after diluting 25.00 mL of 0.1003 mol L^{−1} Na_2CO_3 to 250.0 mL" w={1340} at={0} size={34} />
		<rect x={96} y={300} width={680} height={222} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
		<Sx x={118} y={338} text="givens" size={28} color={NAVY_T} weight={800} at={-1000} />
		<Rich x={118} y={392} segs={[{t: 'c_1 = 0.1003 mol L^{−1}', c: NAVY_T}]} size={36} weight={700} />
		<Rich x={118} y={446} segs={[{t: 'V_1 = 25.00 mL = ', c: NAVY_T}, {t: '0.02500 L', c: VOL_C}]} size={36} weight={700} />
		<Rich x={118} y={500} segs={[{t: 'V_2 = 250.0 mL = ', c: NAVY_T}, {t: '0.2500 L', c: VOL_C}]} size={36} weight={700} />
		<Pip tx={1560} ty={880} len={420} fill={0.68} dots={10} />
		<Flask m={vfm(1730, 900, 420)} lv={vfLevel(1)} stopper="off" />
		<PenArrow a={[1580, 560]} b={[1700, 640]} at={K4.those} color={MOL_C} bend={-0.3} />
		<Rich x={96} y={620} segs={[{t: 'n = c_1 × V_1', c: MOL_C}, {t: ' = 0.1003 × 0.02500', at: K4.zero}, {t: ' = 2.508 × 10^{−3} mol', c: MOL_C, at: K4.is}]} size={48} at={K4.neq} />
		<Tag x={880} y={700} t="these moles move" at={K4.those} color={MOL_C} size={44} />
		<Rich x={96} y={800} segs={[{t: 'c_2 = n ÷ V_2 = 2.508 × 10^{−3} ÷ 0.2500'}]} size={48} at={K4.so} out={K4.which} />
		<Framed x={86} y={800} segs={[{t: 'c_2 = n ÷ V_2 = 2.508 × 10^{−3} ÷ 0.2500 = '}, {t: '0.01003 mol L^{−1}', c: CONC_C}]} at={K4.which} size={48} />
		<Tag x={96} y={910} t="V × 10 → c ÷ 10" at={K4.ten} color={CONC_C} size={44} />
		{void K4.follow}
	</SVG>
);

// ---------- 5. c1V1 = c2V2 ----------
const K5 = K('c1v1-c2v2', {because: 'Because the moles', before: 'Moles before is', after: 'Moles after is', so: 'So c one', ratio: 'appear as a', units: 'units cancel', ml: 'Millilitres on both', zero: 'Zero point one', gives: 'gives the same'});
export const SceneOneLine: React.FC = () => {
	const f = useCurrentFrame();
	const mo = prog(f, K5.so, 18);
	const fx = 300, fy = 720;
	const w1 = richW([{t: 'V_1 ÷ V_2 = 25.00 '}], 44), wm = richW([{t: 'mL'}], 44), w2 = richW([{t: 'V_1 ÷ V_2 = 25.00 mL ÷ 250.0 '}], 44);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD13} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Rich x={96} y={236} segs={[{t: 'n = c_1 × V_1 = '}, {t: '2.508 × 10^{−3} mol', c: MOL_C}]} size={36} />
			<Rich x={96} y={290} segs={[{t: 'c_2 = n ÷ V_2 = '}, {t: '0.01003 mol L^{−1}', c: CONC_C}]} size={36} />
			<Rich x={900} y={410} segs={[{t: 'n before', c: MOL_C}, {t: ' = '}, {t: 'n after', c: MOL_C}]} size={56} anchor="middle" at={K5.because} />
			<g opacity={1 - mo}>
				<Rich x={700} y={500} segs={[{t: 'c_1', c: CONC_C}, {t: 'V_1', c: VOL_C}]} size={64} anchor="middle" at={K5.before} />
				<Rich x={1100} y={500} segs={[{t: 'c_2', c: CONC_C}, {t: 'V_2', c: VOL_C}]} size={64} anchor="middle" at={K5.after} />
			</g>
			<g opacity={mo} transform={`translate(0,${(1 - mo) * -40})`}>
				<rect x={560} y={470} width={680} height={128} rx={20} fill={PAPER} stroke={INK} strokeWidth={5} />
				<Rich x={900} y={566} segs={[{t: 'c_1', c: CONC_C}, {t: 'V_1', c: VOL_C}, {t: ' = '}, {t: 'c_2', c: CONC_C}, {t: 'V_2', c: VOL_C}]} size={80} anchor="middle" />
			</g>
			<Rich x={fx} y={fy} segs={[{t: 'V_1 ÷ V_2 = 25.00 mL ÷ 250.0 mL', c: VOL_C}]} size={44} at={K5.ratio} />
			{[fx + w1, fx + w2].map((x, i) => <line key={i} x1={x - 4} y1={fy - 4} x2={x + wm + 4} y2={fy - 30} stroke={RED_T} strokeWidth={6} strokeLinecap="round" opacity={prog(f, K5.units + i * 6, 8)} />)}
			<Tag x={1080} y={fy} t="same units, any units" at={K5.units + 10} color={VOL_C} size={44} />
			<Rich x={96} y={860} segs={[{t: 'c_2 = c_1V_1 ÷ V_2 = 0.1003 × 25.00 ÷ 250.0'}]} size={44} at={K5.zero} out={K5.gives} />
			<Framed x={86} y={860} segs={[{t: 'c_2 = c_1V_1 ÷ V_2 = 0.1003 × 25.00 ÷ 250.0 = '}, {t: '0.01003 mol L^{−1}', c: CONC_C}]} at={K5.gives} size={44} />
			<PenRing cx={330} cy={278} rx={250} ry={30} at={K5.gives + 10} color={MOL_C} />
			<Pip tx={1500} ty={850} len={460} fill={0.68} dots={10} />
			<Flask m={vfm(1720, 850, 480)} lv={vfLevel(1)} stopper="off" />
			<Rich x={1500} y={910} segs={[{t: 'c_1', c: CONC_C}, {t: 'V_1', c: VOL_C}]} size={40} anchor="middle" at={K5.before} />
			<Rich x={1720} y={910} segs={[{t: 'c_2', c: CONC_C}, {t: 'V_2', c: VOL_C}]} size={40} anchor="middle" at={K5.after} />
			<Tag x={600} y={940} t="same answer as before" at={K5.gives + 14} color={MOL_C} size={40} />
			{void K5.ml}{void Fade}{void Line}
		</SVG>
	);
};
const Line = null;
