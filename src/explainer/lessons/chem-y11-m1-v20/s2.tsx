// Y11 Chem M1 V20 scenes 7 to 12: which metals need a numeral (periodic outline, the dial on iron chloride, the rusty
// nail); polyatomic ions keep their names (sulfate, nitrate, carbonate tiles; the crossed "sodium sulfide"); covalent
// prefixes (CO and CO2 sketches, the prefix ruler, atom counts, crossed "monocarbon monoxide"); two more covalent names;
// the big contrast with the memory card; three formulas through the whole method.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CUO, HEAD, ION, RUST, cuesOf, il} from './common';
import {
	AMB_SUB, BLUE_E, COV_C, Chip, Dial, IonCard, Fade, Fm, Framed, GT0, GroupTable, GREY_T, Heading, INK, ION_C, Lane, MiniStrip, Mol, PAPER, POS, PenArrow, PenRing, RED_T, Rich, Sx,
	Tile, VIO, Write, fmW, fseg, prog,
} from './parts';
import {PB, Task, nm} from './s1';

const GREEN = '#2f8a5b';

// ---------- 7. which metals need a numeral? ----------
const K7 = cuesOf('which-metals', {which: 'Which metals need', mostly: 'Mostly the transition', ion: 'more than one ion', fecl3: 'So f e c l three', iii: 'iron three chloride', rust: 'iron oxide in rust', oxide: 'iron three oxide', only: 'only one charge', one: "don't get one"});
const GT7 = {...GT0, y: 330, rh: 86};
export const SceneWhich: React.FC = () => {
	const f = useCurrentFrame();
	const teal = prog(f, K7.only, 12) > 0.5;
	const shade: Partial<Record<number, string>> = teal ? {1: '#e2f3f1', 2: '#e2f3f1', 13: '#e2f3f1'} : {};
	const tbX = GT7.x + 2 * GT7.cw + GT7.gap / 2;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<MiniStrip ticks={{0: K7.iii + 10}} />
			<GroupTable g={GT7} tb={prog(f, K7.ion, 14)} shade={shade} />
			<Sx x={tbX} y={GT7.y + 2 * GT7.rh - 14} text="Fe, Cu" size={36} color={POS} anchor="middle" weight={800} at={K7.ion} />
			<Sx x={GT7.x + 2 * GT7.cw + GT7.gap + 1.5 * GT7.cw} y={GT7.y + 3 * GT7.rh + 44} text="also Pb, Sn (lower rows)" size={32} color={POS} anchor="middle" weight={800} at={K7.ion + 10} />
			<Write x={96} y={260} text="more than one charge: numeral needed" at={K7.ion + 16} size={40} color={POS} />
			{/* iron chloride on the dial */}
			<Dial cx={200} cy={760} r={74} keys={[[-1000, 2], [K7.iii, 3]]} label="iron charge" />
			<Rich x={340} y={720} segs={[...fseg('FeCl_3'), {t: ':  iron chloride?'}]} size={44} at={K7.fecl3} out={K7.iii} />
			<Framed x={360} y={740} segs={[...fseg('FeCl_3'), {t: ':  '}, ...nm('iron[III] chlor{ide}')]} at={K7.iii} size={48} stroke={GREEN} />
			<Write x={340} y={850} text="numeral follows the dial" at={K7.iii + 12} size={40} color={POS} />
			{/* rust */}
			<PB p={RUST} cx={1440} bottom={760} h={110} at={K7.rust} />
			<Rich x={1440} y={810} segs={[...fseg('Fe_2O_3'), {t: ': '}, ...nm('iron[III] ox{ide}')]} size={40} anchor="middle" at={K7.oxide} />
			<Sx x={1440} y={852} text="rust also holds water" size={30} color={INK} anchor="middle" weight={800} at={K7.oxide + 10} />
			<Chip x={96} y={880} segs={[{t: 'sodium chloride,  magnesium oxide'}]} at={K7.one} size={34} color={GREY_T} />
			<Write x={800} y={918} text="one charge only: no numeral needed" at={K7.one + 8} size={36} color={ION_C} />
			{void K7.which}{void K7.mostly}
		</svg>
	);
};

// ---------- 8. polyatomic ions keep their names ----------
const K8 = cuesOf('polyatomic', {next: 'Next, polyatomic', whole: 'as a whole', elements: 'into elements', na2so4: 'is sodium sulfate', ca: 'Calcium nitrate is', amm: 'ammonium carbonate', names: 'Names like', oxygen: 'contains oxygen', calling: 'So calling', own: 'on its own'});
export const ScenePoly: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text={HEAD} at={-1000} />
		<Task text="Polyatomic ions: name the ion whole" />
		<Fm x={120} y={380} f="Na_2SO_4" size={64} />
		<PenRing cx={120 + fmW('Na_2', 64) + fmW('SO_4', 64) / 2} cy={362} rx={fmW('SO_4', 64) / 2 + 20} ry={52} at={K8.elements} color={VIO} seed={5} />
		<Sx x={450} y={380} text="→" size={56} color={INK} weight={800} at={-1000} />
		<Framed x={540} y={380} segs={nm('sodium sulf{ate}')} at={K8.na2so4} size={56} stroke={GREEN} />
		<Fm x={120} y={530} f="Ca(NO_3)_2" size={64} at={K8.ca - 10} />
		<Sx x={450} y={530} text="→" size={56} color={INK} weight={800} at={K8.ca - 10} />
		<Rich x={540} y={530} segs={nm('calcium nitr{ate}')} size={56} at={K8.ca} />
		<Fm x={100} y={680} f="(NH_4)_2CO_3" size={60} at={K8.amm - 20} />
		<Sx x={450} y={680} text="→" size={56} color={INK} weight={800} at={K8.amm - 20} />
		<Rich x={540} y={680} segs={nm('ammonium carbon{ate}')} size={56} at={K8.amm} />
		<Write x={540} y={740} text="ammonium goes first, like a metal" at={K8.amm + 10} size={36} color={POS} />
		<Chip x={96} y={790} segs={[...fseg('Na_2SO_4', RED_T), {t: ': sodium sulfide', c: RED_T}]} at={K8.calling} size={42} color={RED_T} strike={K8.own} />
		<Write x={96} y={910} text="sulfide = S^{2−} alone; sulfate = SO_4^{2−}" at={K8.own + 8} size={40} color={RED_T} />
		{/* the reference tiles */}
		<Tile x={1260} y={250} w={564} h={170} i={ION.SO4} k={4} centre="S" partner="O" size={56} />
		<Tile x={1260} y={450} w={564} h={170} i={ION.NO3} k={3} centre="N" partner="O" size={56} />
		<Tile x={1260} y={650} w={564} h={170} i={ION.CO3} k={3} centre="C" partner="O" size={56} />
		<Write x={1260} y={880} text="-ate: the ion contains oxygen" at={K8.oxygen} size={40} color={BLUE_E} />
		{[250, 450, 650].map((y, i) => <PenRing key={y} cx={1714} cy={y + 85} rx={78} ry={78} at={K8.oxygen + i * 6} color="#d6402e" seed={i + 2} />)}
		{void K8.next}{void K8.whole}{void K8.names}
	</svg>
);

// ---------- 9. covalent compounds: count the atoms ----------
const K9 = cuesOf('covalent-prefixes', {now: 'Now the covalent', noions: 'no ions', co2: 'or as c o two', must: 'must count the', mono: 'Mono means', di: 'di means', tri: 'tri three', tetra: 'tetra four', penta: 'penta five', hexa: 'hexa six', dioxide: 'is carbon dioxide', monoxide: 'is carbon monoxide', drop: 'We drop', not: 'not monocarbon'});
const PRE = [['mono', 1], ['di', 2], ['tri', 3], ['tetra', 4], ['penta', 5], ['hexa', 6]] as const;
export const SceneCovalent: React.FC = () => {
	const f = useCurrentFrame();
	const ats = [K9.mono, K9.di, K9.tri, K9.tetra, K9.penta, K9.hexa];
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Lane x={96} y={196} w={760} h={80} kind="covalent" label="covalent: non-metals only" glow={1} />
			<Write x={900} y={250} text="no ions, no charges" at={K9.noions} size={42} color={COV_C} />
			<Mol cx={230} cy={390} centre="C" partner="O" k={1} r={54} at={K9.co2 - 30} />
			<Fm x={180} y={530} f="CO" size={72} at={K9.co2 - 30} />
			<Sx x={340} y={530} text="1 C, 1 O" size={40} color={COV_C} weight={800} at={K9.must} />
			<Mol cx={860} cy={390} centre="C" partner="O" k={2} r={54} at={K9.co2} />
			<Fm x={790} y={530} f="CO_2" size={72} at={K9.co2} />
			<Sx x={970} y={530} text="1 C, 2 O" size={40} color={COV_C} weight={800} at={K9.must} />
			<Write x={1240} y={400} text="same elements, two ratios" at={K9.co2 + 10} size={48} color={INK} />
			{PRE.map(([p, n], i) => (
				<Chip key={p} x={96 + i * 290} y={580} segs={[{t: `${p} ${n}`}]} at={ats[i]} size={48} color={COV_C} />
			))}
			{/* under each prefix, that many atoms */}
			{PRE.map(([p, n], i) => (
				<g key={p + 'dots'} opacity={prog(f, ats[i] + 4, 10)}>
					{Array.from({length: n}, (_, j) => <circle key={j} cx={120 + i * 290 + j * 34} cy={700} r={14} fill={COV_C} stroke={INK} strokeWidth={2.5} />)}
				</g>
			))}
			{/* the two names wait with an empty prefix slot from "must count the atoms"; each prefix lands on its cue */}
			<Rich x={120} y={810} segs={[...fseg('CO_2'), {t: '   →   '}, {t: 'carbon '}, {t: '?', c: COV_C}, {t: ' oxide'}]} size={56} at={K9.must} out={K9.dioxide} />
			<Rich x={120} y={810} segs={[...fseg('CO_2'), {t: '   →   '}, ...nm('carbon <di>oxide')]} size={56} at={K9.dioxide} />
			<Rich x={120} y={930} segs={[...fseg('CO'), {t: '   →   '}, {t: 'carbon '}, {t: '?', c: COV_C}, {t: ' oxide'}]} size={56} at={K9.must} out={K9.monoxide} />
			<Rich x={120} y={930} segs={[...fseg('CO'), {t: '   →   '}, ...nm('carbon <mon>oxide')]} size={56} at={K9.monoxide} />
			<Chip x={1060} y={780} segs={[{t: 'monocarbon monoxide'}]} at={K9.not} size={40} color={RED_T} strike={K9.not + 14} />
			<Write x={1080} y={910} text="no mono on the first element" at={K9.not + 18} size={40} color={RED_T} />
			<Write x={1240} y={470} text="count every atom" at={K9.must} size={42} color={COV_C} />
			<Sx x={1824} y={150} text="some molecules keep common names: water, ammonia" size={30} color={INK} anchor="end" weight={800} at={K9.drop} />
			{void K9.now}
		</svg>
	);
};

// ---------- 10. two more covalent names ----------
const K10 = cuesOf('more-covalent', {two: 'Two more', tri: 'sulfur trioxide', tet: 'dinitrogen tetroxide', say: 'easier to say'});
export const SceneMore: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text={HEAD} at={-1000} />
		<Lane x={96} y={196} w={760} h={80} kind="covalent" label="covalent: count the atoms" glow={1} />
		<Mol cx={1500} cy={420} centre="S" partner="O" k={3} r={30} />
		<Fm x={120} y={420} f="SO_3" size={72} />
		<Sx x={330} y={420} text="→" size={56} color={INK} weight={800} at={-1000} />
		<Framed x={420} y={420} segs={nm('sulfur <tri>oxide')} at={K10.tri} size={56} stroke={GREEN} />
		<Sx x={120} y={480} text="1 S, 3 O" size={36} color={COV_C} weight={800} at={K10.tri} />
		<Mol cx={1500} cy={680} centre="N" partner="O" k={4} r={28} pair at={K10.tri + 20} />
		<Fm x={120} y={660} f="N_2O_4" size={72} at={K10.tri + 20} />
		<Sx x={330} y={660} text="→" size={56} color={INK} weight={800} at={K10.tri + 20} />
		<Framed x={420} y={660} segs={nm('<di>nitrogen <tetr>oxide')} at={K10.tet} size={56} stroke={GREEN} />
		<Sx x={120} y={720} text="2 N, 4 O" size={36} color={COV_C} weight={800} at={K10.tet} />
		<Sx x={420} y={730} text="(also written tetraoxide)" size={32} color={INK} weight={800} at={K10.tet + 10} />
		<Rich x={120} y={850} segs={[...nm('<mono> + oxide → <mon>oxide'), {t: '        '}, ...nm('<tetra> + oxide → <tetr>oxide')]} size={42} at={K10.say} />
		<Write x={1240} y={560} text="3 O" at={K10.tri + 6} size={40} color={COV_C} />
		<Write x={1240} y={800} text="4 O" at={K10.tet + 6} size={40} color={COV_C} />
		{void K10.two}
	</svg>
);

// ---------- 11. the big contrast ----------
const K11 = cuesOf('contrast', {here: "here's the big", ionic: 'In an ionic', covalent: 'In a covalent', also: "You'll also see", valid: 'valid IUPAC', route: 'numeral route', mem: 'Ionic name the', atoms: 'count the atoms'});
export const SceneContrast: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Lane x={96} y={200} w={840} h={480} kind="ionic" glow={prog(f, K11.route, 12)} />
			<Lane x={984} y={200} w={840} h={480} kind="covalent" />
			<Rich x={126} y={320} segs={nm('copper[II] ox{ide}')} size={52} />
			<Sx x={126} y={384} text="II = charge of Cu" size={40} color={POS} weight={800} at={K11.ionic} />
			<PenRing cx={126 + fmW('copper(', 52) + 18} cy={302} rx={34} ry={34} at={K11.ionic} color={POS} seed={2} />
			{/* the ions the numeral describes: Cu2+ and O2-, beside the black powder itself */}
			<IonCard x={226} y={452} i={ION.Cu2} w={190} h={70} size={44} />
			<IonCard x={436} y={452} i={ION.O} w={190} h={70} size={44} />
			<PB p={CUO} cx={730} bottom={480} h={140} />
			<Rich x={1014} y={320} segs={nm('carbon <di>oxide')} size={52} />
			<Sx x={1014} y={384} text="di = 2 oxygen atoms" size={40} color={COV_C} weight={800} at={K11.covalent} />
			<PenRing cx={1014 + fmW('carbon ', 52) + 22} cy={302} rx={34} ry={34} at={K11.covalent} color={COV_C} seed={4} />
			{/* the molecule the prefix counts */}
			<Mol cx={1560} cy={530} centre="C" partner="O" k={2} r={52} />
			<Fm x={1014} y={520} f="CO_2" size={72} />
			<Sx x={1014} y={590} text="1 C, 2 O" size={40} color={COV_C} weight={800} at={-1000} />
			<Fade at={K11.also}>
				<rect x={126} y={510} width={780} height={150} rx={16} fill={PAPER} stroke={GREY_T} strokeWidth={3} />
				<Sx x={150} y={570} text="also valid IUPAC: copper dichloride" size={36} color={GREY_T} weight={800} at={-1000} />
				<Sx x={150} y={620} text="(counts the ions)" size={36} color={GREY_T} weight={800} at={-1000} />
			</Fade>
			<Write x={560} y={645} text="you'll see this too" at={K11.valid} size={36} color={GREY_T} />
			<Write x={420} y={254} text="our route: the numeral" at={K11.route} size={42} color={ION_C} />
			<Fade at={K11.mem}>
				<rect x={240} y={740} width={1440} height={160} rx={22} fill={PAPER} stroke={INK} strokeWidth={5} />
				<Sx x={280} y={808} text="Ionic: name the charge if it can change." size={48} color={ION_C} hand weight={700} at={-1000} />
				<Sx x={280} y={872} text="Covalent: count the atoms." size={48} color={COV_C} hand weight={700} at={K11.atoms} />
			</Fade>
			{void K11.here}{void Chip}
		</svg>
	);
};

// ---------- 12. putting it together ----------
const K12 = cuesOf('run-through', {lets: "Let's run", fe: 'f e s o four', metal: 'Iron is a metal', sulfate: 'Sulfate is minus', fes: 'iron two sulfate', p: 'p c l five', both: 'are both nonmetals', pcl: 'phosphorus pentachloride', last: 'Last', al: 'Aluminium is a metal', alh: 'aluminium hydroxide'});
export const SceneRun: React.FC = () => {
	const f = useCurrentFrame();
	const st = f < K12.p ? 0 : f < K12.last ? 1 : 2;
	const fs = ['FeSO_4', 'PCl_5', 'Al(OH)_3'];
	const ins = [K12.fe, K12.p, K12.last];
	const ionic = st !== 1;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Task text={`Name ${fs[st]}`} />
			<Lane x={96} y={290} w={500} h={110} kind="ionic" glow={ionic && f >= [K12.metal, 0, K12.al][st] ? 1 : 0} />
			<Lane x={640} y={290} w={500} h={110} kind="covalent" glow={!ionic && f >= K12.both ? 1 : 0} />
			<Fm x={120} y={560} f={fs[st]} size={110} at={ins[st]} />
			{/* the particles inside the current formula: its ions (ionic) or its molecule (covalent) */}
			{st === 0 ? <g opacity={prog(f, K12.fe, 12)}>
				<IonCard x={860} y={490} i={ION.Fe2} label={f >= K12.sulfate ? undefined : 'Fe^{?}'} w={250} h={96} size={64} />
				<IonCard x={860} y={610} i={ION.SO4} w={250} h={96} size={64} />
			</g> : null}
			{st === 1 ? <Mol cx={880} cy={540} centre="P" partner="Cl" k={5} r={50} at={K12.p} /> : null}
			{st === 2 ? <g opacity={prog(f, K12.last, 12)}>
				<IonCard x={770} y={540} i={ION.Al} w={210} h={88} size={58} />
				{[0, 1, 2].map(j => <IonCard key={j} x={1010} y={450 + j * 100} i={ION.OH} w={210} h={88} size={58} />)}
			</g> : null}
			{st === 0 ? <>
				<Rich x={120} y={680} segs={[...fseg(il(ION.SO4)), {t: ': −2, so '}, ...fseg(il(ION.Fe2))]} size={48} at={K12.sulfate} />
				<Rich x={120} y={760} segs={[...fseg(il(ION.Fe2), POS), {t: ': numeral', c: POS}]} size={44} at={K12.fes} />
			</> : null}
			{st === 1 ? <>
				<Sx x={120} y={680} text="1 P, 5 Cl" size={52} color={COV_C} weight={800} at={K12.both} />
				<Write x={120} y={760} text="count the atoms" at={K12.both + 10} size={42} color={COV_C} />
			</> : null}
			{st === 2 ? <>
				<Rich x={120} y={680} segs={[...fseg(il(ION.Al)), {t: ': group 13, one charge'}]} size={48} at={K12.al} />
				<Write x={120} y={760} text="one charge: nothing to add" at={K12.al + 10} size={42} color={ION_C} />
			</> : null}
			{/* the work list: all three formulas wait in the column from the first frame; each name lands, framed, on its cue */}
			<rect x={1200} y={290} width={624} height={600} rx={20} fill={PAPER} stroke={INK} strokeWidth={4} />
			{fs.map((fm, i) => {
				const y0 = 380 + i * 180;
				const done = [K12.fes, K12.pcl, K12.alh][i];
				const cur = st === i;
				return (
					<g key={fm}>
						{cur ? <rect x={1214} y={y0 - 66} width={596} height={168} rx={14} fill="#fbf3df" stroke={AMB_SUB} strokeWidth={4} /> : null}
						<Fm x={1236} y={y0} f={fm} size={56} />
						<Sx x={1790} y={y0} text="name?" size={40} color={INK} anchor="end" weight={800} at={-1000} out={done} />
					</g>
				);
			})}
			<Framed x={1240} y={460} segs={nm('iron[II] sulf{ate}')} at={K12.fes} size={44} stroke={GREEN} />
			<Framed x={1240} y={640} segs={nm('phosphorus <penta>chlor{ide}')} at={K12.pcl} size={40} stroke={GREEN} />
			<Framed x={1240} y={820} segs={nm('aluminium hydrox{ide}')} at={K12.alh} size={44} stroke={GREEN} />
			{void K12.lets}{void PenArrow}{void BLUE_E}
		</svg>
	);
};
