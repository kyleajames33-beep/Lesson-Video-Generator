// Y11 Chem M1 V19 scenes 8 to 13: calcium chloride on the counter, then the transition block and iron's two ions (the
// rusty nail); rust's iron oxide (Fe3+ to Fe2O3, the cation flipped to Fe2+ re-levels at FeO); working backwards from
// FeCl3 and FeCl2; the six polyatomic tiles; calcium nitrate with brackets (and the crossed "CaNO32"); the three-step
// method with the memory card.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {HEAD, ION, RUST, cuesOf, il} from './common';
import {
	AMB_SUB, Chip, Counter, Fade, Fm, Framed, GroupTable, Heading, INK, IonCard, NEG, PAPER, POS, PenArrow, PenRing, RED_T, Rich, StrikeLine, Sx, TEAL_Q, Tile, VIO,
	Write, fmW, fseg, gtX, prog,
} from './parts';
import type {CS} from './parts';
import {IonStrip, PB, Task} from './s1';

const GREEN = '#2f8a5b';
const G = {cx: 1180, cy: 500, L: 330, hang: 240};

// ---------- 8. one charge or more? ----------
const K8 = cuesOf('variable-charge', {ions1: 'two chloride ions', back: 'back to rust', iron: 'Iron is a', lose: 'Iron can lose', ions2: 'three plus ions', because: "That's because", cant: "can't read", name: 'The name tells', formula: 'from the formula'});
const ST8: CS[] = [
	{at: -1000, c: ION.Ca, nc: 1, a: ION.Cl, na: 1},
	{at: K8.ions1 - 20, c: ION.Ca, nc: 1, a: ION.Cl, na: 2},
];
export const SceneVariable: React.FC = () => {
	const f = useCurrentFrame();
	const B = K8.back;
	const sA = 1 - prog(f, B, 14), sB = prog(f, B + 6, 14);
	const GT8 = {x: 96, y: 290, cw: 112, rh: 96, gap: 190};
	const tbX = gtX(GT8, 2) - GT8.gap / 2;
	const tbY = GT8.y + 2 * GT8.rh + GT8.rh / 2;
	const BX = 96, BY = 650;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<g opacity={sA}>
				<Task text="Calcium chloride" />
				<IonStrip items={[{i: ION.Ca, cap: 'group 2'}, {i: ION.Cl, cap: 'group 17'}]} />
				<Counter g={G} st={ST8} readY={300} tick={K8.ions1} />
				<Framed x={110} y={640} segs={fseg('CaCl_2')} at={K8.ions1} size={64} />
			</g>
			{sB > 0.005 ? <g opacity={sB}>
				<GroupTable g={GT8} tb={prog(f, K8.iron, 14)} />
				{/* the rusty nail: iron's own example, solid from the board's first frame */}
				<PB p={RUST} cx={1550} bottom={500} h={195} />
				<Sx x={1550} y={560} text="iron oxide in rust" size={44} color={INK} anchor="middle" weight={800} at={-1000} />
				{/* iron's card arrives on "Iron is a transition metal"; its two arrows and ions arrive on cue */}
				<Fade at={K8.iron}>
					<rect x={BX} y={BY} width={824} height={250} rx={20} fill={PAPER} stroke={INK} strokeWidth={4} />
					<Sx x={BX + 30} y={BY + 130} text="iron (Fe)" size={52} color={INK} weight={800} at={-1000} />
					<Sx x={BX + 30} y={BY + 180} text="transition metal" size={34} color={INK} weight={800} at={-1000} />
				</Fade>
				<PenArrow a={[BX + 350, BY + 110]} b={[BX + 570, BY + 70]} at={K8.lose + 6} color={POS} bend={-0.15} />
				<PenArrow a={[BX + 350, BY + 150]} b={[BX + 570, BY + 190]} at={K8.lose + 14} color={POS} bend={0.15} />
				<Sx x={BX + 370} y={BY + 56} text="lose 2" size={36} color={POS} weight={800} at={K8.lose + 10} />
				<Sx x={BX + 370} y={BY + 232} text="lose 3" size={36} color={POS} weight={800} at={K8.lose + 18} />
				<IonCard x={BX + 700} y={BY + 66} i={ION.Fe2} o={prog(f, K8.ions2 - 30, 10)} w={200} h={76} size={48} />
				<IonCard x={BX + 700} y={BY + 186} i={ION.Fe3} o={prog(f, K8.ions2, 10)} w={200} h={76} size={48} />
				<Write x={980} y={700} text="outer subshells close in energy" at={K8.because} size={42} color={INK} />
				<Chip x={980} y={760} segs={[{t: 'charge from the group?'}]} at={K8.cant} size={40} color={RED_T} strike={K8.cant + 20} />
				<PenRing cx={tbX} cy={tbY} rx={110} ry={60} at={K8.cant + 10} color={RED_T} seed={6} />
				<Chip x={980} y={850} segs={[{t: 'from the name (next video)'}]} at={K8.name} size={38} color={NEG} />
				<Chip x={980} y={930} segs={[{t: 'from the formula'}]} at={K8.formula} size={38} color={NEG} />
			</g> : null}
		</svg>
	);
};

// ---------- 9. iron oxides: same elements, different charge ----------
const K9 = cuesOf('rust', {inr: "In rust's", same: 'same pattern', two: 'Two iron ions', three: 'f e two o three', with: 'With iron two', one: 'one to one', fe: 'giving f e', formula: 'different formula'});
const ST9: CS[] = [
	{at: -1000, c: ION.Fe3, nc: 1, a: ION.O, na: 1},
	{at: K9.two, c: ION.Fe3, nc: 2, a: ION.O, na: 2},
	{at: K9.two + 40, c: ION.Fe3, nc: 2, a: ION.O, na: 3},
	{at: K9.with, c: ION.Fe2, nc: 2, a: ION.O, na: 3},
	{at: K9.one - 10, c: ION.Fe2, nc: 1, a: ION.O, na: 1},
];
export const SceneRust: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text={HEAD} at={-1000} />
		<Task text="Formula of the iron oxide in rust (iron three plus oxide)" />
		<PB p={RUST} cx={330} bottom={430} h={150} />
		<Sx x={330} y={470} text="iron oxide in rust" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<Rich x={1824} y={290} segs={[{t: 'like '}, ...fseg('Al_2O_3'), {t: ': 3 and 2 → 6'}]} size={36} anchor="end" at={K9.same} />
		<Counter g={{...G, cy: 540}} st={ST9} readY={330} tick={K9.three} />
		<Framed x={110} y={620} segs={fseg('Fe_2O_3')} at={K9.three} size={64} />
		<PenArrow a={[260, 560]} b={[300, 480]} at={K9.three + 10} color={INK} bend={0.2} />
		<Write x={96} y={720} text="charge changed" at={K9.with + 6} size={42} color={RED_T} />
		<Framed x={110} y={830} segs={fseg('FeO')} at={K9.fe} size={64} />
		<Chip x={96} y={880} segs={[{t: 'same elements, different charge, different formula'}]} at={K9.formula} size={30} color={INK} />
		{void K9.inr}
	</svg>
);

// ---------- 10. working backwards from a formula ----------
const K10 = cuesOf('backwards', {also: 'You can also', fecl3: 'In f e c l three', minus3: 'up to minus three', plus3: 'must be plus three', fecl2: 'In f e c l two', plus2: 'iron plus two', next: 'next time'});
const ST10: CS[] = [
	{at: -1000, c: ION.Fe3, nc: 1, a: ION.Cl, na: 0, cLabel: 'Fe^{?}', cq: '?'},
	{at: K10.minus3 - 30, c: ION.Fe3, nc: 1, a: ION.Cl, na: 3, cLabel: 'Fe^{?}', cq: '?'},
	{at: K10.plus3, c: ION.Fe3, nc: 1, a: ION.Cl, na: 3},
	{at: K10.fecl2, c: ION.Fe2, nc: 1, a: ION.Cl, na: 2, cLabel: 'Fe^{?}', cq: '?'},
	{at: K10.plus2, c: ION.Fe2, nc: 1, a: ION.Cl, na: 2},
];
export const SceneBackwards: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text={HEAD} at={-1000} />
		<Task text="Find iron's charge" />
		<Counter g={G} st={ST10} readY={300} />
		<Fm x={110} y={380} f="FeCl_3" size={80} />
		<PenRing cx={110 + fmW('FeCl', 80) + 18} cy={392} rx={28} ry={34} at={K10.fecl3 + 10} color={NEG} seed={4} />
		<Write x={96} y={470} text="3 × (−1) = −3" at={K10.minus3} size={44} color={NEG} />
		<Framed x={110} y={570} segs={[{t: 'so '}, ...fseg(il(ION.Fe3))]} at={K10.plus3} size={56} />
		<Fm x={110} y={720} f="FeCl_2" size={80} at={K10.fecl2} />
		<Write x={96} y={800} text="2 × (−1) = −2" at={K10.fecl2 + 30} size={44} color={NEG} />
		<Framed x={110} y={890} segs={[{t: 'so '}, ...fseg(il(ION.Fe2))]} at={K10.plus2} size={56} />
		<Chip x={1100} y={860} segs={[{t: 'the charge is the key to the name'}]} at={K10.next} size={38} color={TEAL_Q} />
		{void K10.also}
	</svg>
);

// ---------- 11. polyatomic ions ----------
const K11 = cuesOf('polyatomic', {some: 'Some ions', called: 'called polyatomic', one1: 'charge of minus one', two: 'are minus two', three: 'minus three', one2: 'plus one', each: 'Each stays', heart: 'by heart'});
const TW = 500, TH = 170;
export const ScenePoly: React.FC = () => {
	const f = useCurrentFrame();
	const wob = (at: number) => (f >= at && f < at + 20 ? Math.sin(((f - at) / 20) * Math.PI * 2) * 4 : 0);
	const tile = (x: number, y: number, i: (typeof ION)[keyof typeof ION], at: number, k: number, c: string, p: string, n: number, edge?: string) => (
		<g transform={`translate(${wob(K11.each + n * 6)},0)`}><Tile x={x} y={y} w={TW} h={TH} i={i} at={at} k={k} centre={c} partner={p} edge={edge} /></g>
	);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			{tile(96, 200, ION.OH, K11.one1, 1, 'O', 'H', 0)}
			{tile(616, 200, ION.NO3, K11.one1 + 10, 3, 'N', 'O', 1)}
			{tile(96, 390, ION.CO3, K11.two, 3, 'C', 'O', 2)}
			{tile(616, 390, ION.SO4, K11.two + 10, 4, 'S', 'O', 3)}
			{tile(96, 580, ION.PO4, K11.three, 4, 'P', 'O', 4)}
			{tile(616, 580, ION.NH4, K11.one2, 4, 'N', 'H', 5, POS)}
			<Write x={1140} y={720} text="the only positive one" at={K11.one2 + 10} size={40} color={POS} />
			<PenArrow a={[1140, 700]} b={[1110, 660]} at={K11.one2 + 16} color={POS} bend={0.3} />
			{/* the example: sulfate, from the first frame */}
			<rect x={1200} y={200} width={624} height={420} rx={22} fill={PAPER} stroke={VIO} strokeWidth={5} />
			<Tile x={1240} y={240} w={540} h={200} i={ION.SO4} k={4} centre="S" partner="O" size={72} />
			<Sx x={1230} y={500} text="polyatomic ion: bonded atoms" size={36} color={INK} weight={800} at={-1000} />
			<Sx x={1230} y={546} text="with an overall charge" size={36} color={INK} weight={800} at={-1000} />
			<Write x={1230} y={600} text="one unit" at={K11.each} size={42} color={VIO} />
			<Chip x={96} y={800} segs={[{t: 'not on the data sheet: learn these six'}]} at={K11.heart} size={40} color={INK} />
			{void K11.some}{void K11.called}
		</svg>
	);
};

// ---------- 12. brackets ----------
const K12 = cuesOf('brackets', {shows: 'Calcium nitrate shows', ca: 'Calcium is plus two', need: 'need two nitrate', outside: 'two outside', close: 'close bracket two', without: 'Without brackets', itself: 'ion itself'});
const ST12: CS[] = [
	{at: -1000, c: ION.Ca, nc: 1, a: ION.NO3, na: 1},
	{at: K12.need, c: ION.Ca, nc: 1, a: ION.NO3, na: 2},
];
const G12 = {cx: 1180, cy: 440, L: 330, hang: 200};
const NitratePair: React.FC = () => {
	const f = useCurrentFrame();
	const merge = prog(f, K12.outside, 16);
	return (
		<g>
			<Tile x={800} y={850} w={440} h={150} i={ION.NO3} k={3} centre="N" partner="O" size={52} />
			<g opacity={1 - merge}><Tile x={1280} y={850} w={440} h={150} i={ION.NO3} k={3} centre="N" partner="O" size={52} at={K12.need} /></g>
			<g opacity={merge}>
				<Sx x={786} y={958} text="(" size={150} color={AMB_SUB} anchor="end" weight={400} at={-1000} />
				<Sx x={1254} y={958} text=")" size={150} color={AMB_SUB} weight={400} at={-1000} />
				<Sx x={1300} y={990} text="2" size={72} color={AMB_SUB} weight={800} at={-1000} />
				<Sx x={1360} y={940} text="two whole nitrate ions" size={40} color={AMB_SUB} weight={800} at={-1000} />
			</g>
		</g>
	);
};
export const SceneBrackets: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text={HEAD} at={-1000} />
		<Task text="Formula of calcium nitrate" />
		<IonStrip items={[{i: ION.Ca, cap: 'group 2'}, {i: ION.NO3, cap: 'nitrate'}]} />
		<Counter g={G12} st={ST12} readY={262} tick={K12.need + 20} />
		{/* the nitrate group itself: one tile from the start, a second on "need two", then one bracketed tile with an outside 2 */}
		<NitratePair />
		<Write x={96} y={530} text="+2 − 1 − 1 = 0" at={K12.need + 20} size={44} color={GREEN} />
		<Framed x={110} y={660} segs={fseg('Ca(NO_3)_2')} at={K12.outside} size={72} />
		<Write x={96} y={740} text="2 of the whole ion" at={K12.close} size={42} color={AMB_SUB} />
		<Fm x={110} y={860} f="CaNO_3_2" size={64} at={K12.without} base={INK} />
		<StrikeLine x1={100} y1={850} x2={130 + fmW('CaNO_32', 64)} y2={836} at={K12.itself} />
		<Write x={96} y={940} text="not 32 oxygens: brackets keep the ion whole" at={K12.itself + 6} size={36} color={RED_T} />
		{void K12.shows}{void K12.ca}
	</svg>
);

// ---------- 13. one rule to keep ----------
const K13 = cuesOf('method', {so: 'So the method', find: 'Find each', choose: 'Choose how many', then: 'Then write', never: 'Never change', use: 'ions you use'});
export const SceneMethod: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text={HEAD} at={-1000} />
		<Write x={96} y={280} text="1. find each ion's charge" at={K13.find} size={52} color={INK} />
		<Write x={96} y={370} text="2. choose how many: total charge 0" at={K13.choose} size={52} color={INK} />
		<Write x={96} y={460} text="3. write the simplest ratio" at={K13.then} size={52} color={INK} />
		<Rich x={1150} y={330} segs={[...fseg(il(ION.Al)), {t: '  '}, ...fseg(il(ION.O)), {t: '  →  '}, ...fseg('Al_2O_3')]} size={72} />
		<Write x={1640} y={440} text="change these" at={K13.use} size={40} color={AMB_SUB} />
		<PenArrow a={[1700, 410]} b={[1690, 350]} at={K13.use + 6} color={AMB_SUB} bend={0.2} />
		<Write x={1150} y={230} text="never these" at={K13.use + 10} size={40} color={RED_T} />
		<PenArrow a={[1260, 240]} b={[1250, 280]} at={K13.use + 14} color={RED_T} bend={0.2} />
		<Fade at={K13.never}>
			<Rich x={96} y={590} segs={[...fseg(il(ION.SO4)), {t: ' → '}, ...fseg('SO_3^{2−}'), {t: ' ?'}]} size={44} />
			<StrikeLine x1={90} y1={576} x2={500} y2={566} at={K13.never + 16} />
			<Rich x={620} y={590} segs={[...fseg(il(ION.Al)), {t: ' → '}, ...fseg('Al^{2+}'), {t: ' ?'}]} size={44} />
			<StrikeLine x1={610} y1={576} x2={960} y2={566} at={K13.never + 22} />
		</Fade>
		<Chip x={1060} y={540} segs={[{t: 'change how many ions, never the ions'}]} at={K13.use} size={40} color={INK} />
		<rect x={300} y={730} width={1320} height={130} rx={22} fill={PAPER} stroke={INK} strokeWidth={5} />
		<Sx x={960} y={814} text="Cross over, cancel down, check for zero." size={54} color={INK} anchor="middle" hand weight={700} at={-1000} />
		{void K13.so}{void TEAL_Q}{void Fm}
	</svg>
);
