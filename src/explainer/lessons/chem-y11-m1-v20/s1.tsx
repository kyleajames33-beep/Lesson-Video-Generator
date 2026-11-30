// Y11 Chem M1 V20 scenes 1 to 6: V19's final frame (four formula cards) clearing to the two copper oxide powders and
// "copper oxide?"; the first decision (sorting gate: ionic or covalent); two-element ionic names (ending swaps); the
// K2O prediction (3 s ring); the Stock numeral (copper( ) oxide); which copper oxide is which (the charge dial and the
// ion counter work each charge back from the oxide).
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {SceneHandoff as V19Handoff} from '../chem-y11-m1-v19/s3';
import {dur as v19dur} from '../chem-y11-m1-v19/common';
import {CU2O, CUO, HEAD, ION, OPEN_FS, SALT, cuesOf, hold, il, pw} from './common';
import type {PDef} from './common';
import {
	AMB_SUB, BLUE_E, COV_C, Chip, Counter, Countdown, Dial, Fade, Fm, Framed, Heading, INK, ION_C, Lane, MiniStrip, NAVY, PAPER, POS, PenArrow, PenRing, Plate, RED_T, Rich,
	STRIP, StrikeLine, Sx, Write, fmW, fseg, lerp, prog, smooth,
} from './parts';
import type {CS, Seg} from './parts';

export const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; out?: number; o?: number}> = ({p, cx, bottom, h, at = -1000, out, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={bottom - h} h={h} at={at} out={out} o={o} />;
export const Task: React.FC<{text: string; at?: number; out?: number}> = ({text, at = -1000, out}) => <Chip x={96} y={188} segs={fseg(text)} at={at} out={out} size={36} color={NAVY} />;
/** Name segments: plain ink, numerals red, endings blue, prefixes amber. Markup: [II] numeral, {ide} ending, <di> prefix. */
export const nm = (s: string): Seg[] => {
	const out: Seg[] = [];
	const re = /(\[[^\]]*\]|\{[^}]*\}|<[^>]*>|[^[{<]+)/g;
	let m: RegExpExecArray | null;
	while ((m = re.exec(s))) {
		const t = m[0];
		if (t[0] === '[') out.push({t: `(${t.slice(1, -1)})`, c: POS});
		else if (t[0] === '{') out.push({t: t.slice(1, -1), c: BLUE_E});
		else if (t[0] === '<') out.push({t: t.slice(1, -1), c: COV_C});
		else out.push({t, c: INK});
	}
	return out;
};
const GREEN = '#2f8a5b';

// ---------- 1. hook: two copper oxides ----------
const K1 = cuesOf('hook', {last: 'Last time', now: "Now let's go", why: "Here's why", these: 'These two powders', black: 'one is black', asked: 'If you asked', compound: 'exactly one compound', rules: 'naming rules do'});
const RED1 = {cx: 600, bottom: 600, h: 190}, BLK1 = {cx: 1320, bottom: 600, h: 190};
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const old = 1 - prog(f, K1.now, 16);
	return (
		<>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<Heading text="Ion charges: how they decide a formula" at={-1000} out={K1.now} />
				<Heading text={HEAD} at={K1.now + 10} />
				<Fade at={K1.now}><MiniStrip /></Fade>
				<PB p={CU2O} cx={RED1.cx} bottom={RED1.bottom} h={RED1.h} at={K1.these} />
				<PB p={CUO} cx={BLK1.cx} bottom={BLK1.bottom} h={BLK1.h} at={K1.these} />
				<Sx x={RED1.cx} y={RED1.bottom + 50} text="copper + oxygen" size={38} color={INK} anchor="middle" weight={800} at={K1.these + 10} />
				<Sx x={BLK1.cx} y={BLK1.bottom + 50} text="copper + oxygen" size={38} color={INK} anchor="middle" weight={800} at={K1.these + 10} />
				<Write x={RED1.cx - 110} y={RED1.bottom - RED1.h - 20} text="red powder" at={K1.black - 20} size={42} color={RED_T} />
				<Write x={BLK1.cx - 110} y={BLK1.bottom - BLK1.h - 20} text="black powder" at={K1.black} size={42} color={INK} />
				<Write x={860} y={340} text="same two elements" at={K1.these + 30} size={40} color={INK} />
				<Chip x={960} y={700} segs={[{t: 'copper oxide?'}]} at={K1.asked} size={48} color={INK} anchor="middle" strike={K1.compound} />
				<PenArrow a={[800, 730]} b={[RED1.cx + 40, RED1.bottom + 70]} at={K1.asked + 8} color={INK} bend={-0.2} />
				<PenArrow a={[1120, 730]} b={[BLK1.cx - 40, BLK1.bottom + 70]} at={K1.asked + 12} color={INK} bend={0.2} />
				<Write x={1150} y={800} text="which one?" at={K1.compound + 6} size={44} color={RED_T} />
				<Chip x={960} y={830} segs={[{t: 'one name, one compound'}]} at={K1.compound + 16} size={44} color={GREEN} anchor="middle" />
			</svg>
			{old > 0.005 ? <div style={{position: 'absolute', inset: 0, opacity: old}}><Freeze frame={v19dur('handoff') - 1}><V19Handoff /></Freeze></div> : null}
			{void K1.last}{void K1.why}{void K1.rules}{void f}
		</>
	);
};

// ---------- 2. first decision: ionic or covalent? ----------
const K2 = cuesOf('ionic-or-covalent', {iupac: 'come from IUPAC', first: 'The first step', look: 'Look at the', metal: 'A metal with', ions: 'made of ions', only: 'Only nonmetals', ways: 'different ways'});
export const SceneGate: React.FC = () => {
	const f = useCurrentFrame();
	const home = (i: number): [number, number] => [300 + i * 440, 880];
	const dest: [number, number][] = [[240, 560], [520, 560], [800, 560], [1400, 560]];
	const go = (i: number, at: number) => { const u = smooth(prog(f, at, 24)); return [lerp(home(i)[0], dest[i][0], u), lerp(home(i)[1], dest[i][1], u)] as [number, number]; };
	const ats = [K2.ions, K2.ions + 10, K2.ions + 20, K2.only + 10];
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Sx x={1824} y={150} text="IUPAC: International Union of Pure and Applied Chemistry" size={30} color={INK} anchor="end" weight={800} at={K2.iupac} />
			<rect x={560} y={196} width={800} height={90} rx={20} fill={PAPER} stroke={INK} strokeWidth={4} />
			<Rich x={960} y={256} segs={[{t: 'metal (or '}, ...fseg(il(ION.NH4)), {t: ') present?'}]} size={44} anchor="middle" />
			<PenArrow a={[760, 290]} b={[520, 380]} at={K2.look} color={ION_C} bend={0.2} />
			<PenArrow a={[1160, 290]} b={[1400, 380]} at={K2.look + 6} color={COV_C} bend={-0.2} />
			<Sx x={700} y={350} text="yes" size={36} color={ION_C} weight={800} at={K2.look} />
			<Sx x={1180} y={350} text="no" size={36} color={COV_C} weight={800} at={K2.look + 6} />
			<Lane x={96} y={390} w={900} h={330} kind="ionic" label={f >= K2.ways ? 'ionic: name the ions' : 'ionic'} />
			<Lane x={1080} y={390} w={744} h={330} kind="covalent" label={f >= K2.ways ? 'covalent: count the atoms' : 'covalent'} />
			{OPEN_FS.map((fm, i) => {
				const [x, y] = go(i, ats[i]);
				const inLane = f >= ats[i] + 24;
				return (
					<g key={fm}>
						<rect x={x - 120} y={y - 50} width={240} height={96} rx={14} fill={PAPER} stroke={INK} strokeWidth={3.5} />
						<Rich x={x} y={y + 18} segs={fseg(fm)} size={48} anchor="middle" />
						{inLane ? <Sx x={x} y={y + 90} text={i < 3 ? `metal: ${['Fe', 'Cu', 'Ca'][i]}` : 'non-metals: C, O'} size={32} color={i < 3 ? POS : COV_C} anchor="middle" weight={800} at={ats[i] + 24} /> : null}
					</g>
				);
			})}
			<Write x={110} y={790} text="made of ions" at={K2.ions + 30} size={40} color={ION_C} />
			<Write x={1100} y={790} text="atoms share electrons" at={K2.only + 40} size={40} color={COV_C} />
		</svg>
	);
};

// ---------- 3. two-element ionic names ----------
const K3 = cuesOf('binary-ionic', {start: 'Start with', metal: 'Name the metal', ending: 'change the ending', chloride: 'becomes chloride', oxide: 'becomes oxide', sulfide: 'becomes sulfide', nacl: 'is sodium chloride', mgo: 'is magnesium oxide', notice: 'no numbers in', ratio: 'fix the ratio'});
const rows3 = [
	{f: 'NaCl', at: K3.metal, name: 'sodium chlor{ide}', nameAt: K3.nacl, first: 'sodium'},
	{f: 'MgO', at: K3.mgo - 10, name: 'magnesium ox{ide}', nameAt: K3.mgo, first: ''},
	{f: 'Al_2S_3', at: K3.mgo + 30, name: 'aluminium sulf{ide}', nameAt: K3.mgo + 40, first: ''},
];
export const SceneBinary: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text={HEAD} at={-1000} />
		<Task text="Ionic, two elements: metal first, then the non-metal with a new ending" />
		{rows3.map((r, i) => {
			const y = 380 + i * 150;
			return (
				<g key={r.f}>
					<Fm x={120} y={y} f={r.f} size={64} at={i === 0 ? -1000 : r.at} />
					<Sx x={380} y={y} text="→" size={56} color={INK} weight={800} at={i === 0 ? -1000 : r.at} />
					{r.first ? <Sx x={470} y={y} text={r.first} size={56} color={INK} weight={800} at={r.at} out={r.nameAt} /> : null}
					<Rich x={470} y={y} segs={nm(r.name)} size={56} at={r.nameAt} />
				</g>
			);
		})}
		{/* ending swaps */}
		<rect x={1180} y={300} width={644} height={330} rx={20} fill={PAPER} stroke={BLUE_E} strokeWidth={4} />
		<Sx x={1210} y={350} text="the non-metal's ending" size={34} color={BLUE_E} weight={800} at={-1000} />
		<Rich x={1210} y={420} segs={[{t: 'chlorine → '}, ...nm('chlor{ide}')]} size={46} at={K3.chloride} />
		<Rich x={1210} y={500} segs={[{t: 'oxygen → '}, ...nm('ox{ide}')]} size={46} at={K3.oxide} />
		<Rich x={1210} y={580} segs={[{t: 'sulfur → '}, ...nm('sulf{ide}')]} size={46} at={K3.sulfide} />
		<Write x={1200} y={700} text="-ide: the non-metal's ion" at={K3.sulfide + 10} size={40} color={BLUE_E} />
		<PenRing cx={120 + fmW('Al_2S_3', 64) / 2} cy={690} rx={fmW('Al_2S_3', 64) / 2 + 30} ry={50} at={K3.notice} color={AMB_SUB} seed={4} />
		<Write x={120} y={790} text="no numbers in the name" at={K3.notice + 6} size={42} color={AMB_SUB} />
		<Rich x={720} y={790} segs={[{t: '2 × (+3) + 3 × (−2) = 0'}]} size={44} at={K3.ratio} />
		<Write x={720} y={860} text="charges fix the ratio" at={K3.ratio + 8} size={42} color={INK} />
		<PB p={SALT} cx={1500} bottom={900} h={140} />
		<Sx x={1500} y={740} text="sodium chloride (salt)" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		{void K3.start}{void K3.ending}
	</svg>
);

// ---------- 4. prediction ----------
const K4 = cuesOf('prediction', {quick: 'Quick prediction', what: "What's the name", think: 'Have a think'});
export const ScenePrediction: React.FC = () => {
	const h = hold('prediction');
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Quick prediction" at={0} />
			<rect x={560} y={260} width={800} height={340} rx={24} fill={PAPER} stroke={INK} strokeWidth={5} />
			<Fm x={960} y={470} f="K_2O" size={150} anchor="middle" />
			<Sx x={960} y={560} text="made from potassium and oxygen" size={38} color={INK} anchor="middle" weight={800} at={-1000} />
			<Chip x={960} y={640} segs={[{t: 'name?'}]} at={K4.what} size={52} color={INK} anchor="middle" />
			<Countdown start={h.startFrame} end={h.endFrame} x={960} y={790} r={64} ringFrom={K4.think} />
			{void K4.quick}
		</svg>
	);
};

// ---------- 5. a numeral for the charge ----------
const K5 = cuesOf('stock-numeral', {k2o: "It's potassium oxide", job: 'that job', but: 'But copper', either: 'could mean either', fix: 'The fix is', stock: 'a Stock numeral', state: 'oxidation state', atoms: 'number of atoms'});
export const SceneStock: React.FC = () => {
	const f = useCurrentFrame();
	const m = smooth(prog(f, K5.fix - 12, 24));
	const bx = 300 + fmW('copper', 72);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Fm x={120} y={290} f="K_2O" size={72} />
			<Framed x={400} y={290} segs={nm('potassium ox{ide}')} at={K5.k2o} size={56} stroke={GREEN} />
			<PenRing cx={120 + fmW('K', 72) + 12} cy={306} rx={22} ry={28} at={K5.job} color={AMB_SUB} seed={2} />
			<Rich x={120} y={380} segs={[...fseg(il(ION.Na).replace('Na', 'K')), {t: ' only: the charges fix 2 : 1'}]} size={40} at={K5.job + 6} />
			{/* the two copper oxide powders: large while "either powder" is the question, then they step up to the right as the name line arrives */}
			<PB p={CU2O} cx={lerp(560, 1360, m)} bottom={lerp(760, 430, m)} h={lerp(260, 112, m)} at={K5.but} />
			<PB p={CUO} cx={lerp(1340, 1710, m)} bottom={lerp(760, 430, m)} h={lerp(260, 112, m)} at={K5.but + 6} />
			<Sx x={lerp(560, 1360, m)} y={lerp(820, 470, m)} text="red" size={44} color={INK} anchor="middle" weight={800} at={K5.but + 10} />
			<Sx x={lerp(1340, 1710, m)} y={lerp(820, 470, m)} text="black" size={44} color={INK} anchor="middle" weight={800} at={K5.but + 10} />
			<Chip x={960} y={880} segs={[{t: '"copper oxide": which powder?'}]} at={K5.either} out={K5.fix} size={48} color={RED_T} anchor="middle" />
			<Rich x={300} y={600} segs={[{t: 'copper'}, {t: '(   )', c: POS}, {t: ' oxide'}]} size={72} at={K5.fix} />
			<rect x={bx - 4} y={530} width={140} height={90} rx={12} fill="none" stroke={POS} strokeWidth={5} opacity={prog(f, K5.fix, 12)} />
			<Write x={300} y={700} text="Stock numeral: the metal ion's charge" at={K5.stock} size={44} color={POS} />
			<Write x={300} y={760} text="also called its oxidation state" at={K5.state} size={40} color={INK} />
			<Chip x={300} y={800} segs={[{t: 'numeral = charge (oxidation state), not a count'}]} at={K5.atoms} size={40} color={INK} />
			<PenArrow a={[bx + 300, 470]} b={[bx + 90, 540]} at={K5.atoms + 6} color={POS} bend={0.2} />
			<Write x={bx + 300} y={470} text="charge" at={K5.atoms + 10} size={42} color={POS} />
			{void StrikeLine}
		</svg>
	);
};

// ---------- 6. which copper oxide is which? ----------
const K6 = cuesOf('copper-oxides', {find: 'To find the', cuo: 'In c u o', black: 'the black powder', cu2o: 'In c u two o', shared: 'is shared between', red: 'the red powder', two: 'The two in', charge: 'their charge'});
const ST6: CS[] = [
	{at: -1000, c: ION.Cu2, nc: 0, a: ION.O, na: 1},
	{at: K6.cuo + 20, c: ION.Cu2, nc: 1, a: ION.O, na: 1},
	{at: K6.cu2o + 10, c: ION.Cu1, nc: 1, a: ION.O, na: 1},
	{at: K6.shared + 20, c: ION.Cu1, nc: 2, a: ION.O, na: 1},
];
export const SceneCopper: React.FC = () => {
	const f = useCurrentFrame();
	const blackOn = prog(f, K6.cuo + 30, 10) * (1 - prog(f, K6.cu2o, 10));
	const redOn = prog(f, K6.shared + 30, 10);
	const isCu2O = f >= K6.shared + 20;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Task text="Name CuO and Cu_2O" />
			<MiniStrip ticks={{1: K6.red + 10}} />
			{/* the plates, solid from the first frame */}
			{blackOn > 0.005 ? <rect x={70} y={300} width={430} height={180} rx={18} fill="none" stroke="#b08a1e" strokeWidth={6} opacity={blackOn} /> : null}
			{redOn > 0.005 ? <rect x={70} y={580} width={430} height={180} rx={18} fill="none" stroke="#b08a1e" strokeWidth={6} opacity={redOn} /> : null}
			<PB p={CUO} cx={285} bottom={470} h={150} />
			<PB p={CU2O} cx={285} bottom={750} h={150} />
			<Rich x={285} y={530} segs={nm('copper[II] oxide')} size={44} anchor="middle" at={K6.black} />
			<Rich x={285} y={810} segs={nm('copper[I] oxide')} size={44} anchor="middle" at={K6.red} />
			<Sx x={285} y={290} text="black" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={285} y={570} text="red" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			{/* the dial and the counter */}
			<Dial cx={660} cy={420} keys={[[-1000, 2], [K6.cu2o, 1]]} label="copper charge" />
			<Counter g={{cx: 1260, cy: 500, L: 300, hang: 230}} st={ST6} readY={300} />
			<Fm x={560} y={640} f={isCu2O ? 'Cu_2O' : 'CuO'} size={80} at={K6.cuo + 20} />
			<Write x={560} y={730} text="how many" at={K6.two} size={40} color={AMB_SUB} />
			<Write x={560} y={790} text="charge" at={K6.charge} size={40} color={POS} />
			<PenRing cx={560 + fmW('Cu', 80) + 12} cy={655} rx={22} ry={30} at={K6.two} color={AMB_SUB} seed={3} />
			<Chip x={560} y={830} segs={[{t: 'Cu'}, {t: '_2', c: AMB_SUB}, {t: 'O: copper(II) oxide'}]} at={K6.charge} size={36} color={RED_T} strike={K6.charge + 12} />
			<Write x={1060} y={880} text="wrong charge" at={K6.charge + 16} size={40} color={RED_T} />
			{void K6.find}{void STRIP}
		</svg>
	);
};
