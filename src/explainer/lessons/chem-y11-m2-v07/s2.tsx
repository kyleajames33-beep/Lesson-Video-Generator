// Y11 Chem M2 V07 scenes 6 to 10: the conservation check (O2 rows with the O2-not-O chip; the mass slider, a live
// simulation: m(Mg) sweeps to 10.0 g while n(Mg), O2 used and MgO formed update and the Mg + O2 bars always match the
// MgO bar), iron from iron oxide (equation with the pair in use ringed, CO set aside, the Fe2O3 unit's two Fe tiles
// lift out, the share-bar check, the crossed skipped-ratio slip), the bridge read backwards (MgO to Mg) and the
// condition behind every answer (in plenty; theoretical mass; real results a little less).
import React from 'react';
import {interpolateColors, useCurrentFrame} from 'remotion';
import {AR, DISH, GASJAR, K, RIBBON, dur, mgoFor, o2For, ph, pw} from './common';
import {
	AMB_S, AMB_T, Bridge, BridgeIcon, Chip, ELC, ETile, Fade, Framed, GOLD, INK, MBar, NAVY_T, PAPER, PenRing, Plate, RED_T, Rich, SVG, ShareBar, Sx, TEAL_S,
	TEAL_T, TaskStrip, TickMark, ValBox, WaterSlider, Write, kf, lerp, prog, richW, smooth,
} from './parts';
import type {Seg} from './parts';
import {NMG} from './s1';

const GivensBox: React.FC<{lines: Seg[][]; y?: number; h?: number; note?: string}> = ({lines, y = 380, note}) => (
	<g>
		<rect x={96} y={y} width={660} height={70 + lines.length * 60 + (note ? 44 : 0)} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
		<Sx x={120} y={y + 40} text="givens" size={30} color={NAVY_T} weight={800} at={-1000} />
		{lines.map((l, i) => <Rich key={i} x={120} y={y + 100 + i * 60} segs={l.map(s => ({...s, c: s.c ?? NAVY_T}))} size={40} />)}
		{note ? <Sx x={120} y={y + 92 + lines.length * 60} text={note} size={32} color={NAVY_T} weight={800} at={-1000} /> : null}
	</g>
);

// ---------- 6. where the extra mass came from ----------
const K6 = K('conservation-check', {so: 'So where did', from: 'From oxygen', half: 'Half as many', says: 'The equation says', not: 'not sixteen', thats: 'six point five eight grams', eight: 'sixteen point five eight', matches: 'which matches', cons: 'Mass is conserved', changes: 'mass changes'});
const BK = 46, BX = 1010;
export const SceneConservation: React.FC = () => {
	const f = useCurrentFrame();
	const D6 = dur('conservation-check');
	const m = f < K6.cons ? 10 : kf(f, [[K6.cons, 10], [K6.cons + 24, 0], [D6 - 12, 10]]);
	const o2 = o2For(m), mgo = mgoFor(m);
	const o2In = f >= K6.cons ? 1 : smooth(prog(f, K6.thats, 24));
	return (
		<SVG>
			<Write x={96} y={150} text="Where the extra mass came from" at={0} size={60} color={INK} cps={40} />
			<BridgeIcon lit={[0, 1, 2]} />
			{/* the check rows */}
			<Rich x={96} y={270} segs={[{t: 'check: where did the extra 6.6 g come from?'}]} size={40} weight={800} />
			<Rich x={96} y={360} segs={[{t: 'n(O_2) = 0.4114 '}, {t: '÷ 2', c: TEAL_T}, {t: ' = '}, {t: '0.2057 mol', c: TEAL_T}]} size={48} at={K6.half} />
			<Sx x={96} y={405} text="≈ 0.206 mol: half as many O₂ as Mg" size={30} color={INK} weight={700} at={K6.half + 20} />
			<Rich x={96} y={500} segs={[{t: 'MM(O_2) = '}, {t: '2 × 16.00', c: RED_T}, {t: ' = 32.00 g mol^{−1}'}]} size={44} at={K6.says} />
			<Chip x={96} y={530} segs={[{t: 'O_2, not O'}]} at={K6.says + 10} size={38} color={RED_T} />
			<Chip x={340} y={530} segs={[{t: '16.00 alone'}]} at={K6.says + 16} size={38} color={RED_T} strike={K6.not} />
			<Write x={640} y={580} text="O₂ has two O" at={K6.not + 6} size={44} color={RED_T} />
			<Rich x={96} y={690} segs={[{t: 'm(O_2) = 0.2057 × 32.00 = '}, {t: '6.58 g', c: AMB_T}]} size={48} at={K6.thats - 10} />
			<Sx x={96} y={734} text="unrounded moles carried; 0.206 × 32.00 would give 6.59" size={28} color={INK} weight={700} at={K6.thats + 10} />
			<Framed x={96} y={870} segs={[{t: '10.0 + 6.58 = 16.58 g', c: AMB_T}]} at={K6.matches} size={56} />
			<Write x={760} y={860} text="conserved" at={K6.matches + 12} size={48} color={TEAL_T} />
			{/* the conservation stack, live from the slider */}
			<Sx x={BX} y={232} text="reactants used" size={32} color={INK} weight={800} at={-1000} />
			<MBar x={BX} y={250} w={m * BK} h={84} fill={ELC.Mg.f} label={`Mg ${m.toFixed(1)} g`} />
			<rect x={BX + m * BK} y={250} width={o2 * BK} height={84} rx={8} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
			<Sx x={BX + m * BK + (o2 * BK) / 2} y={306} text="?" size={52} color={AMB_T} anchor="middle" weight={800} at={-1000} opacity={1 - o2In} />
			<MBar x={BX + m * BK} y={250} w={o2 * BK * o2In} h={84} fill={ELC.O.f} label={`O₂ ${o2.toFixed(2)} g`} tc="#ffffff" />
			<Sx x={BX} y={382} text="product formed" size={32} color={INK} weight={800} at={-1000} />
			<MBar x={BX} y={400} w={mgo * BK} h={84} fill="#f1efe9" label={`MgO ${mgo.toFixed(2)} g`} />
			<line x1={BX + mgo * BK} x2={BX + mgo * BK} y1={236} y2={500} stroke={TEAL_S} strokeWidth={4} strokeDasharray="10 8" />
			<PenRing cx={BX + mgo * BK} cy={367} rx={44} ry={150} at={K6.cons} color={TEAL_S} seed={5} />
			<Write x={1400} y={560} text="always matches" at={K6.cons + 6} size={50} color={TEAL_T} />
			<ValBox x={1010} y={600} w={260} title={[{t: 'n(Mg)', c: TEAL_T}]} value={`${(m / AR.Mg).toFixed(3)} mol`} color={TEAL_T} stroke={TEAL_S} size={44} />
			<ValBox x={1286} y={600} w={260} title={[{t: 'O_2 used', c: AMB_T}]} value={`${o2.toFixed(2)} g`} color={AMB_T} stroke={AMB_S} />
			<ValBox x={1562} y={600} w={262} title={[{t: 'MgO formed', c: AMB_T}]} value={`${mgo.toFixed(2)} g`} color={AMB_T} stroke={AMB_S} />
			<Rich x={1010} y={790} segs={[{t: 'magnesium burnt: '}, {t: `${m.toFixed(1)} g`, c: AMB_T}]} size={44} />
			<Write x={1010} y={940} text="try any mass: the bars always match" at={K6.cons + 10} size={40} color={TEAL_T} />
			<WaterSlider x0={1040} x1={1760} y={840} g={m} max={10} ticks={[0, 2.5, 5, 7.5, 10]} dp={1} />
			{void K6.so}{void K6.from}{void K6.changes}{void GOLD}
		</SVG>
	);
};

// ---------- 7. a ratio that isn't one to one ----------
const K7 = K('we2-moles', {now: 'Now a ratio', blast: 'blast furnace', eq: 'F e two O three plus', how: 'How much iron', oxide: 'grams of iron oxide', two: 'two substances in the question', plenty: 'plenty of carbon monoxide', molar: "oxide's molar mass", moles: 'five zero one moles'});
export const TASK2 = 'Find the mass of Fe formed from 80.0 g of Fe₂O₃.';
/** The equation; the CO pair (not in the question) fades to a lighter solid ink as `dim` goes 0 to 1 (no strike, no ghost). */
const eq2 = (dim: number): Seg[] => {
	const c = interpolateColors(dim, [0, 1], [INK, CO_DIM]);
	return [{t: 'Fe_2O_3 + '}, {t: '3CO', c}, {t: ' → '}, {t: '2', c: TEAL_T}, {t: 'Fe + '}, {t: '3CO_2', c}];
};
const CO_DIM = '#8a8478';
const EqFe: React.FC<{x: number; y: number; size: number; ring?: number; co?: number}> = ({x, y, size, ring, co}) => {
	const f = useCurrentFrame();
	const w = (t: string) => richW([{t}], size);
	const xFe2 = x + w('Fe_2O_3') / 2, xFe = x + w('Fe_2O_3 + 3CO → ') + w('2Fe') / 2;
	return (
		<g>
			<Rich x={x} y={y} segs={eq2(co === undefined ? 0 : prog(f, co, 14))} size={size} weight={800} />
			{ring !== undefined ? <><PenRing cx={xFe2} cy={y - size * 0.34} rx={w('Fe_2O_3') / 2 + 14} ry={size * 0.6} at={ring} color={AMB_S} seed={3} /><PenRing cx={xFe} cy={y - size * 0.34} rx={w('2Fe') / 2 + 14} ry={size * 0.6} at={ring + 6} color={AMB_S} seed={5} /></> : null}
		</g>
	);
};
const FeUnit: React.FC<{x: number; y: number; s: number; lift?: number}> = ({x, y, s, lift = 0}) => (
	<g>
		<rect x={x - 14} y={y - 14} width={5 * s + 4 * 8 + 28} height={s + 28} rx={16} fill="none" stroke="rgba(60,45,20,0.45)" strokeWidth={3} strokeDasharray="10 8" />
		{[0, 1].map(i => <ETile key={i} el="Fe" x={x + i * (s + 8)} y={y + lift * (s + 30)} s={s} />)}
		{[2, 3, 4].map(i => <ETile key={i} el="O" x={x + i * (s + 8)} y={y} s={s} />)}
	</g>
);
const RX = 820;
export const FE_R = {x: 900, y: 430};
const NFE2O3: Seg[] = [{t: 'n(Fe_2O_3) = '}, {t: '80.0', c: AMB_T}, {t: ' ÷ '}, {t: '159.70', c: NAVY_T}, {t: ' = '}, {t: '0.5009 mol', c: TEAL_T}];
export const SceneWe2Moles: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<BridgeIcon cur={f >= K7.moles - 20 ? 0 : -1} />
			<TaskStrip text={TASK2} />
			<EqFe x={96} y={330} size={60} ring={K7.oxide + 10} co={K7.two + 20} />
			<Write x={940} y={320} text="blast furnace" at={K7.blast} size={42} color={INK} />
			<GivensBox lines={[[{t: 'm(Fe_2O_3) = 80.0 g'}], [{t: 'Fe 55.85, O 16.00 g mol^{−1}'}]]} note="CO in plenty" />
			<Write x={96} y={720} text="CO in plenty: not in the ratio" at={K7.plenty} size={46} color={INK} />
			<Write x={96} y={800} text="CO not needed for this answer" at={K7.moles + 10} size={46} color={INK} />
			<Sx x={FE_R.x - 14} y={FE_R.y - 34} text="one unit of iron oxide" size={36} color={INK} weight={800} at={-1000} />
			<FeUnit x={FE_R.x} y={FE_R.y} s={100} />
			<Rich x={1500} y={FE_R.y + 76} segs={[{t: '→ '}, {t: '2', c: TEAL_T}, {t: ' Fe'}]} size={56} at={K7.oxide + 10} />
			<Sx x={FE_R.x - 14} y={FE_R.y + 170} text="the pair in the question: Fe₂O₃ and Fe" size={40} color={AMB_T} weight={800} at={K7.two} />
			{/* "a ratio that isn't one to one": the magnesium example's 1 : 1 beside this one, cleared before the molar-mass rows */}
			<Rich x={RX} y={720} segs={[{t: 'magnesium example:  '}, {t: 'Mg : MgO = 1 : 1', c: TEAL_T}]} size={46} at={K7.now + 6} out={K7.molar - 16} />
			<Rich x={RX} y={810} segs={[{t: 'this one:  '}, {t: 'not 1 : 1', c: AMB_T}]} size={52} at={K7.now + 12} out={K7.molar - 16} />
			<Rich x={RX} y={680} segs={[{t: 'MM(Fe_2O_3) = 2(55.85) + 3(16.00)'}]} size={48} at={K7.molar} />
			<Rich x={RX + 260} y={745} segs={[{t: '= 159.70 g mol^{−1}', c: NAVY_T}]} size={48} at={K7.molar + 20} />
			<Rich x={RX} y={850} segs={NFE2O3} size={46} at={K7.moles - 30} />
			<Sx x={RX} y={896} text="≈ 0.501 mol" size={32} color={INK} weight={700} at={K7.moles} />
			{void K7.now}{void K7.eq}{void K7.how}
		</SVG>
	);
};

// ---------- 8. the two in the ratio ----------
const K8 = K('we2-ratio', {one: 'one to two', because: 'because each unit', holds: 'two iron atoms', so: 'So we get', times: 'Times fifty-five', iron: 'grams of iron', check: 'quick check', seventy: 'seventy percent iron', of80: 'of eighty grams', matches: 'It matches', skip: 'Skip the ratio', slip: 'classic slip'});
export const SceneWe2Ratio: React.FC = () => {
	const f = useCurrentFrame();
	const lift = smooth(prog(f, K8.holds, 30));
	const mvFe = smooth(prog(f, 0, 24));
	const bars = prog(f, K8.seventy - 10, 14);
	return (
		<SVG>
			<BridgeIcon lit={[0]} cur={f >= K8.times ? 2 : 1} />
			<TaskStrip text={TASK2} />
			<EqFe x={96} y={320} size={48} />
			<Sx x={96} y={400} text="one unit of iron oxide" size={34} color={INK} weight={800} at={-1000} />
			<g transform={`translate(${lerp(FE_R.x - 110, 0, mvFe)},${lerp(FE_R.y - 430, 0, mvFe)})`}><FeUnit x={110} y={430} s={100} lift={lift} /></g>
			<g opacity={1 - bars}><GivensBox y={660} lines={[[{t: 'm(Fe_2O_3) = 80.0 g'}], [{t: 'Fe 55.85, O 16.00 g mol^{−1}'}]]} note="CO in plenty" /></g>
			<Write x={360} y={640} text="1 Fe₂O₃ → 2 Fe" at={K8.holds + 20} size={50} color={TEAL_T} />
			<g opacity={bars}>
				<ShareBar x={96} y={730} w={640} h={64} title="iron oxide by mass" grow={smooth(prog(f, K8.seventy, 24))} parts={[
					{lab: 'Fe 69.9%', v: 69.9, fill: ELC.Fe.f, tc: '#ffffff'}, {lab: 'O 30.1%', v: 30.1, fill: ELC.O.f, tc: '#ffffff'},
				]} />
			</g>
			<Rich x={96} y={870} segs={[{t: 'check: 0.70 × 80.0 ≈ '}, {t: '56 g', c: AMB_T}]} size={44} at={K8.of80} />
			<TickMark x={560} y={856} at={K8.matches} s={1.3} />
			<Rich x={RX} y={300} segs={NFE2O3} size={36} />
			<Rich x={RX} y={390} segs={[{t: 'Fe_2O_3 : Fe = '}, {t: '1 : 2', c: TEAL_T}]} size={48} at={K8.one - 6} />
			<Rich x={RX} y={480} segs={[{t: 'n(Fe) = 0.5009 '}, {t: '× 2', c: TEAL_T}, {t: ' = '}, {t: '1.002 mol', c: TEAL_T}]} size={48} at={K8.so} />
			<Write x={RX + 720} y={480} text="× 2: two Fe per unit" at={K8.so + 14} size={38} color={AMB_T} />
			<Rich x={RX} y={580} segs={[{t: 'm(Fe) = 1.002 × 55.85 = '}, {t: '55.96 g', c: AMB_T}]} size={48} at={K8.times} />
			<Framed x={RX} y={700} segs={[{t: 'm(Fe) = '}, {t: '56.0 g', c: AMB_T}]} at={K8.iron} size={56} />
			<Chip x={RX} y={770} segs={[{t: 'skip the ratio: 0.5009 × 55.85 = 28.0 g'}]} at={K8.skip} size={38} color={RED_T} strike={K8.slip} />
			<Write x={RX + 420} y={910} text="half the iron" at={K8.slip + 8} size={50} color={RED_T} />
			{void K8.because}{void K8.check}
		</SVG>
	);
};

// ---------- 9. the bridge works backwards ----------
const K9 = K('reverse', {back: 'works backwards', what: 'What mass of magnesium', now: 'Now the given', start: 'start from its molar', twenty: 'Twenty point zero over', one: 'One to one', twelve: 'twelve point one grams', same: 'Same four steps', end: 'the other end'});
const BR9 = {x: 300, y: 420, w: 1320, s: 0.74};
export const SceneReverse: React.FC = () => {
	const f = useCurrentFrame();
	const lit = f >= K9.twelve ? 0 : f >= K9.one ? 1 : f >= K9.twenty ? 2 : -1;
	const glow = prog(f, K9.now, 12);
	return (
		<SVG>
			<Write x={96} y={150} text="The bridge works backwards" at={0} size={60} color={INK} cps={40} />
			<TaskStrip text="Find the mass of Mg needed to make 20.0 g of MgO." />
			<Bridge g={BR9} banks={[[{t: 'mass of Mg (wanted)'}], [{t: 'mass of MgO (given)'}]]} piers={['moles of Mg', 'moles of MgO']} rev lit={lit} spans={[K9.twelve - 30, K9.one, K9.twenty]} />
			<PenRing cx={BR9.x + BR9.w} cy={BR9.y} rx={140} ry={66} at={K9.now} color={AMB_S} seed={3} />
			<Write x={BR9.x + BR9.w - 160} y={BR9.y + 110} text="start from the product" at={K9.now + 10} size={44} color={TEAL_T} />
			<GivensBox y={540} lines={[[{t: 'm(MgO) = 20.0 g'}], [{t: 'MgO 40.31, Mg 24.31 g mol^{−1}'}]]} note="oxygen in plenty" />
			<Plate p={DISH} x={96} y={790} h={ph(DISH, 240)} o={0.999} />
			<Plate p={RIBBON} x={420} y={810} h={ph(RIBBON, 230)} />
			<Rich x={RX} y={600} segs={[{t: 'n(MgO) = '}, {t: '20.0', c: AMB_T}, {t: ' ÷ 40.31 = '}, {t: '0.4962 mol', c: TEAL_T}]} size={48} at={K9.twenty} />
			<Rich x={RX} y={690} segs={[{t: 'Mg : MgO = 1 : 1 → n(Mg) = '}, {t: '0.4962 mol', c: TEAL_T}]} size={46} at={K9.one} />
			<Rich x={RX} y={780} segs={[{t: 'm(Mg) = 0.4962 × 24.31 = '}, {t: '12.06 g', c: AMB_T}]} size={48} at={K9.twelve - 20} />
			<Framed x={RX} y={900} segs={[{t: 'm(Mg) = '}, {t: '12.1 g', c: AMB_T}]} at={K9.twelve} size={56} />
			<Write x={RX + 520} y={895} text="same four steps, other end" at={K9.same} size={44} color={TEAL_T} />
			{void K9.back}{void K9.what}{void K9.start}{void K9.end}{void glow}{void pw}{void lerp}{void NMG}
		</SVG>
	);
};

// ---------- 10. the condition behind every answer ----------
const K10 = K('condition', {one: 'One condition', assumed: 'We assumed', plenty: 'in plenty', so: 'so all of', most: 'the most product', theo: 'theoretical mass', real: 'Real experiments', lost: 'is lost', doesnt: "doesn't react", words: 'words like excess'});
const TAGS10 = ['oxygen in plenty (magnesium)', 'CO in plenty (iron)', 'oxygen in plenty (reverse)'];
export const SceneCondition: React.FC = () => {
	const f = useCurrentFrame();
	const gather = smooth(prog(f, K10.plenty, 30));
	const jarH = 360;
	return (
		<SVG>
			<Write x={96} y={150} text="The condition behind every answer" at={0} size={60} color={INK} cps={40} />
			{TAGS10.map((t, i) => (
				<g key={t} opacity={1 - gather} transform={`translate(${lerp(0, 600 - (96 + i * 580), gather)},${lerp(0, 40, gather)})`}>
					<Chip x={96 + i * 580} y={200} segs={[{t}]} at={-1000} size={34} color={NAVY_T} fill="#eef2fa" />
				</g>
			))}
			<Chip x={96} y={200} segs={[{t: 'assumes: the other reactant is in plenty'}]} at={K10.plenty + 10} size={48} color={NAVY_T} fill="#eef2fa" />
			<Write x={1180} y={250} text="check the question says so" at={K10.so} size={44} color={NAVY_T} />
			{/* the magnesium case with its oxygen in plenty */}
			<Plate p={RIBBON} x={96} y={480} h={ph(RIBBON, 360)} />
			<Plate p={GASJAR} x={490} y={400} h={jarH} />
			<Sx x={490 + pw(GASJAR, jarH) / 2} y={800} text="O₂ in plenty" size={34} color={NAVY_T} anchor="middle" weight={800} at={-1000} />
			<path d="M700,600 L780,600 M762,584 L782,600 L762,616" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
			<Plate p={DISH} x={790} y={470} h={ph(DISH, 340)} />
			<Sx x={960} y={760} text="all the Mg reacts" size={34} color={INK} anchor="middle" weight={800} at={K10.so} />
			{/* the gloss and the bar pair */}
			<Fade at={K10.theo - 10}>
				<rect x={1180} y={330} width={644} height={210} rx={18} fill={PAPER} stroke={AMB_S} strokeWidth={4} />
				<Sx x={1204} y={386} text="theoretical mass:" size={40} color={AMB_T} weight={800} at={-1000} />
				<Sx x={1204} y={438} text="the most product that can form" size={34} color={INK} weight={800} at={-1000} />
				<Sx x={1204} y={482} text="if the given substance reacts" size={34} color={INK} weight={800} at={-1000} />
				<Sx x={1204} y={524} text="completely" size={34} color={INK} weight={800} at={-1000} />
			</Fade>
			<Fade at={K10.real}>
				<rect x={1180} y={600} width={600} height={70} rx={10} fill="#f6d9a3" stroke={AMB_S} strokeWidth={5} />
				<Sx x={1200} y={648} text="theoretical: 16.6 g MgO" size={36} color={AMB_T} weight={800} at={-1000} />
				<rect x={1180} y={700} width={530} height={70} rx={10} fill="#e4e0d8" stroke={INK} strokeWidth={3} />
				<Sx x={1200} y={748} text="real: often a little less" size={36} color={INK} weight={800} at={-1000} />
			</Fade>
			<Sx x={1180} y={820} text="losses, incomplete reaction" size={34} color={INK} weight={700} at={K10.lost} />
			<Rich x={96} y={910} segs={[{t: '"... burns in '}, {t: 'excess', c: AMB_T}, {t: ' oxygen ..."  or  "... in '}, {t: 'plenty', c: AMB_T}, {t: ' of oxygen ..."'}]} size={40} at={K10.words - 20} />
			<PenRing cx={96 + richW([{t: '"... burns in '}], 40) + richW([{t: 'excess'}], 40) / 2} cy={896} rx={80} ry={34} at={K10.words} color={AMB_S} seed={4} />
			{void K10.one}{void K10.assumed}{void K10.most}{void K10.doesnt}{void TEAL_S}{void TickMark}
		</SVG>
	);
};
