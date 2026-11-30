// Y11 Chem M1 V24 scenes 7 to 11: three kinds of solid (metal sea, ionic lattice, water molecule) with their charge
// carriers; the Na or Mg prediction (two lenses, 3 s countdown); stronger sea, stronger bond (thicker attraction
// lines, the melting bars rising live); the alloy lens (larger aluminium atoms, rows bulging, the slide stalling, the
// sea still drifting) beside the coins; the memory line with both slides replayed.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {cues} from '../../cues';
import {likePairs} from '../chem-y11-m1-v22/common';
import {MOL} from '../chem-y11-m1-v23/common';
import {COIN, COINS, HEAD, METAL, MP, hold, ph, sc} from './common';
import {
	AL_S, BubLattice, Chip, Countdown, CU_T, EL_T, FORCE, Fade, FramedLines, Heading, INK, Lens, MeltBars, Mol3D, NAVY_C, PAPER, PenRing, Plate, RED_C, Rich, Sea, Sx, TickMark,
	TERRA_T2, Write, kf, prog, smooth,
} from './parts';
import type {LensG, SeaG} from './parts';
import {G5, L5a, L5b, S5, SaltInset, SPEED} from './s1';

// ---------- 7. charge carriers: three kinds of solid ----------
const K7 = cues(sc('charge-carriers'), {pattern: 'a pattern exam', needs: 'needs charged particles', metal: 'In a metal', liquid: 'as a liquid', ionic: 'In an ionic', dissolved: 'molten or dissolved', molecular: 'in a molecular', water: 'pure water', held: 'held in bonds', charge: 'carry the charge'});
const COLS = [360, 960, 1560];
export const SceneCarriers: React.FC = () => {
	const f = useCurrentFrame();
	const lg = (i: number): LensG => ({cx: COLS[i], cy: 455, r: 170}); // larger lenses and particles (grade fix 1 Dec 2026)
	const sm: SeaG = {x0: COLS[0] - 84, y0: 455 - 84, sp: 84, cols: 3, rows: 3};
	const rows: [string, string, number, string][] = [
		['delocalised electrons:', 'conducts solid and liquid', K7.liquid, EL_T],
		['ions: conduct only when', 'molten or dissolved', K7.dissolved, RED_C],
		['outer electrons held in bonds', 'and lone pairs: almost no current', K7.held, INK],
	];
	const tags: [string, string, number, boolean][] = [['free electrons', EL_T, K7.liquid + 10, true], ['free ions (melted or dissolved)', RED_C, K7.dissolved + 10, true], ['nothing free', INK, K7.held + 10, false]];
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Three kinds of solid" at={0} />
			{['metal', 'ionic', 'molecular'].map((t, i) => <Sx key={t} x={COLS[i]} y={262} text={t} size={44} color={INK} anchor="middle" weight={800} at={-1000} />)}
			<Lens g={lg(0)} id="v24c0"><Sea g={sm} s={0.78} wash={0.8} drift={f} speed={SPEED} /></Lens>
			<Lens g={lg(1)} id="v24c1"><BubLattice g={{cx: COLS[1], cy: 455, r: 170}} cols={4} rows={3} sp={76} s={0.66} vib={2} /></Lens>
			<Lens g={lg(2)} id="v24c2"><Mol3D m={MOL.H2O} v={{cx: COLS[2], cy: 440, unit: 125, yaw: 0.4 * Math.sin(f * 0.015), pitch: 0.15}} lone={1} /></Lens>
			<Sx x={960} y={672} text="mobile charge carriers?" size={40} color={NAVY_C} anchor="middle" weight={800} at={K7.needs} />
			{rows.map(([a, b, at, c], i) => (
				<Fade key={i} at={at}>
					<Sx x={COLS[i]} y={724} text={a} size={34} color={c} anchor="middle" weight={800} at={-1000} />
					<Sx x={COLS[i]} y={766} text={b} size={34} color={c} anchor="middle" weight={800} at={-1000} />
				</Fade>
			))}
			{tags.map(([t, c, at, ok], i) => (
				<g key={i}>
					<Write x={COLS[i]} y={846} text={t} at={at} size={38} color={c} anchor="middle" />
					{ok ? <TickMark x={COLS[i] + 250} y={830} at={at + 10} /> : <g opacity={prog(f, at + 10, 8)} stroke={RED_C} strokeWidth={7} strokeLinecap="round"><line x1={COLS[i] + 120} y1={814} x2={COLS[i] + 150} y2={844} /><line x1={COLS[i] + 150} y1={814} x2={COLS[i] + 120} y2={844} /></g>}
				</g>
			))}
			<Sx x={960} y={926} text="exam answers: name the mobile charge carrier" size={34} color={INK} anchor="middle" weight={800} at={K7.molecular} />
			{void K7.pattern}{void K7.metal}{void K7.ionic}{void K7.water}{void K7.charge}
		</svg>
	);
};

// ---------- 8 and 9: sodium against magnesium ----------
export const LNa: LensG = {cx: 420, cy: 520, r: 220}, LMg: LensG = {cx: 1100, cy: 520, r: 220};
const SNa: SeaG = {x0: 420 - 1.5 * 95, y0: 520 - 1.5 * 95, sp: 95, cols: 4, rows: 4};
const SMg: SeaG = {x0: 1100 - 1.5 * 95, y0: 520 - 1.5 * 95, sp: 95, cols: 4, rows: 4};
const NaMg: React.FC<{thickMg?: number; ring?: number}> = ({thickMg = 3, ring = 0}) => (
	<g>
		<Lens g={LNa} id="v24na"><Sea g={SNa} q={METAL.Na.q} ePer={METAL.Na.e} wash={0.6} ring={{i: 5, o: ring, thick: 3}} s={0.85} /></Lens>
		<Lens g={LMg} id="v24mg"><Sea g={SMg} q={METAL.Mg.q} ePer={METAL.Mg.e} wash={0.9} ring={{i: 5, o: ring, thick: thickMg}} s={0.85} seed={3} /></Lens>
		<Sx x={LNa.cx} y={772} text="sodium: Na^{+}, 1 electron per atom" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<Sx x={LMg.cx} y={772} text="magnesium: Mg^{2+}, 2 per atom" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
	</g>
);
const K8 = cues(sc('prediction'), {quick: 'Quick prediction', sodium: 'Sodium gives', magnesium: 'magnesium gives', which: 'Which metal', think: 'Have a think'});
export const ScenePrediction: React.FC = () => {
	const h = hold('prediction');
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Quick prediction" at={0} />
			<NaMg />
			<Chip x={960} y={850} segs={[{t: 'Na or Mg: higher melting point?'}]} at={K8.which} size={44} color={INK} anchor="middle" />
			<Countdown start={h.startFrame} end={h.endFrame} x={760} y={520} r={64} ringFrom={K8.think} />
			{void K8.quick}{void K8.sodium}{void K8.magnesium}
		</svg>
	);
};
const K9 = cues(sc('bond-strength'), {mg: 'Magnesium. Its', plus: 'plus two', twice: 'twice as many', stronger: 'is stronger', sodium: 'Sodium melts', fifty: 'hundred and fifty', more: 'More electrons', bond: 'stronger metallic bond'});
export const SceneBondStrength: React.FC = () => {
	const f = useCurrentFrame();
	const na = kf(f, [[K9.sodium, 0], [K9.sodium + 30, MP.Na]]);
	const mg = kf(f, [[K9.fifty - 40, 0], [K9.fifty + 10, MP.Mg]]);
	const bars = prog(f, K9.sodium - 10, 12);
	const yv = (v: number) => 760 - (v / 700) * 460;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Stronger sea, stronger bond" at={0} />
			<NaMg thickMg={3 + 6 * prog(f, K9.stronger, 14)} ring={prog(f, K9.stronger - 10, 12)} />
			<FramedLines x={1300} y={268} lines={[[{t: 'Mg melts higher'}]]} at={K9.mg} size={40} />
			<PenRing cx={SMg.x0 + 1 * SMg.sp} cy={SMg.y0 + 1 * SMg.sp} rx={44} ry={42} at={K9.plus} color={CU_T} seed={4} />
			<MeltBars x={1520} top={300} bottom={760} max={700} bars={[{label: 'Na', v: MP.Na, shown: na}, {label: 'Mg', v: MP.Mg, shown: mg}]} o={bars} />
			<g opacity={bars}>
				<Sx x={1520} y={yv(na) - 16} text={`${Math.round(na)} °C`} size={44} color={TERRA_T2} anchor="middle" weight={800} at={-1000} />
				<Sx x={1720} y={yv(mg) - 16} text={`${Math.round(mg)} °C`} size={44} color={TERRA_T2} anchor="middle" weight={800} at={-1000} />
				<Sx x={1620} y={860} text="CRC via PubChem" size={28} color={INK} anchor="middle" weight={700} at={-1000} />
			</g>
			<FramedLines x={96} y={862} lines={[[{t: 'more electrons in the sea + higher cation charge'}], [{t: '= stronger metallic bond'}]]} at={K9.more} size={40} lh={52} />
			{void K9.mg}{void K9.twice}{void K9.bond}
		</svg>
	);
};

// ---------- 10. alloys: bumps in the layers ----------
const K10 = cues(sc('alloys'), {mix: 'Now mix', alloy: 'An alloy is', coins: 'Australian coins', copper: 'mostly copper', nickel: 'and nickel', bigger: 'are bigger than', bumps: 'like bumps', layers: 'in the layers', slide: 'tries to slide', way: 'in the way', force: 'more force', harder: 'is harder', wear: 'resist wear', conducts: 'still conducts'});
const L10: LensG = {cx: 1250, cy: 560, r: 300};
const S10: SeaG = {x0: 1250 - 2.5 * 100, y0: 560 - 2 * 100, sp: 100, cols: 6, rows: 5};
const BIG = [1 * 6 + 2, 2 * 6 + 4, 3 * 6 + 1];
export const SceneAlloys: React.FC = () => {
	const f = useCurrentFrame();
	const s = kf(f, [[K10.slide, 0], [K10.slide + 24, 0.22], [K10.force, 0.24]]);
	const pinch = prog(f, K10.layers, 20);
	const t = f - K10.conducts;
	const al = BIG[0];
	const ax = S10.x0 + (al % 6) * S10.sp + s * S10.sp, ay = S10.y0 + Math.floor(al / 6) * S10.sp;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Alloys: bumps in the layers" at={0} />
			<Plate p={COINS} x={96} y={330} h={ph(COINS, 460)} at={K10.coins} dy={20} />
			<Chip x={96} y={650} segs={[{t: `about ${COIN.Cu}% copper, ${COIN.Al}% aluminium, ${COIN.Ni}% nickel`}]} at={K10.copper} size={32} color={INK} />
			<Sx x={96} y={300} text="an alloy: a metal mixed with other elements" size={34} color={INK} weight={800} at={K10.alloy} />
			{/* the copper lattice is on screen from the first frame (grade fix 1 Dec 2026: the frame was 77% bare); the bigger
			    aluminium atoms cross-fade in on "and nickel", as before */}
			<Lens g={L10} id="v24l10" src={f >= K10.coins ? [420, 480] : undefined}>
				<g opacity={1 - prog(f, K10.nickel, 14)}><Sea g={S10} wash={0.8} s={0.85} drift={t} speed={SPEED * 0.8} /></g>
				<g opacity={prog(f, K10.nickel, 14)}><Sea g={S10} wash={0.8} s={0.85} alloy={{big: BIG, scale: 1.35, pinch}} slide={{s, rows: 2}} drift={t} speed={SPEED * 0.8} /></g>
			</Lens>
			<Sx x={L10.cx} y={L10.cy - L10.r - 20} text={f < K10.nickel ? 'pure copper: identical cations' : 'alloy: some bigger atoms'} size={36} color={CU_T} anchor="middle" weight={800} at={-1000} />
			<g opacity={prog(f, K10.slide - 10, 10)} stroke={FORCE} strokeWidth={10} strokeLinecap="round" fill="none">
				<line x1={880} y1={S10.y0 + 0.5 * S10.sp} x2={975} y2={S10.y0 + 0.5 * S10.sp} />
				<path d={`M${955},${S10.y0 + 0.5 * S10.sp - 22} L${982},${S10.y0 + 0.5 * S10.sp} L${955},${S10.y0 + 0.5 * S10.sp + 22}`} />
			</g>
			<PenRing cx={S10.x0 + (BIG[1] % 6) * S10.sp} cy={S10.y0 + Math.floor(BIG[1] / 6) * S10.sp} rx={58} ry={56} at={K10.bigger} color={AL_S} seed={2} />
			<Write x={1580} y={330} text="bigger atoms" at={K10.bigger + 6} size={42} color={AL_S} />
			<g opacity={prog(f, K10.way, 10)} stroke={RED_C} strokeWidth={7} strokeLinecap="round">
				<line x1={ax - 70} y1={ay - 30} x2={ax - 70} y2={ay + 30} />
				<line x1={ax - 84} y1={ay - 30} x2={ax - 84} y2={ay + 30} />
			</g>
			<Write x={1580} y={470} text="stuck" at={K10.way + 4} size={44} color={RED_C} />
			<FramedLines x={96} y={800} lines={[[{t: 'alloy: harder than pure copper'}]]} at={K10.harder} size={44} />
			<Write x={L10.cx} y={912} text="electron sea still there" at={K10.conducts} size={42} color={EL_T} anchor="middle" />
			{void K10.mix}{void K10.bumps}{void K10.wear}{void smooth}
		</svg>
	);
};

// ---------- 11. one line to remember ----------
const K11 = cues(sc('memory-line'), {keep: 'a line to', metals: 'Metals slide,', salts: 'salts split.', layers: 'Metal layers slide', ionic: 'ionic crystals split', together: 'charges together'});
export const SceneMemoryLine: React.FC = () => {
	const f = useCurrentFrame();
	const s = kf(f, [[K11.metals - 10, 0], [K11.metals + 30, 1]]);
	const g = kf(f, [[K11.salts - 6, 0], [K11.salts + 30, 1]]);
	const lift = kf(f, [[K11.salts + 30, 0], [K11.salts + 50, 34]]);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="One line to remember" at={0} />
			<Lens g={L5a} id="v24l11a"><Sea g={S5} wash={0.85} slide={{s, rows: 2}} ring={{i: 1 * S5.cols + 2, o: 1}} /></Lens>
			<Lens g={L5b} id="v24l11b"><SaltInset G={G5} g={g} lift={lift} /></Lens>
			<Sx x={L5a.cx} y={290} text="metal: the sea holds every cation" size={34} color={CU_T} anchor="middle" weight={800} at={K11.layers} />
			<Sx x={L5b.cx} y={290} text="salt: like charges meet" size={34} color={RED_C} anchor="middle" weight={800} at={K11.ionic} />
			<Sx x={L5b.cx} y={242} text={`like-charge pairs: ${likePairs(g)}`} size={32} color={RED_C} anchor="middle" weight={800} at={K11.salts} />
			<MemoryLine at={K11.metals} />
			{void K11.keep}{void K11.together}{void PAPER}{void Rich}
		</svg>
	);
};
/** The framed memory card (hand lettering): copper-brown "Metals slide," red "salts split." */
export const MemoryLine: React.FC<{at: number; x?: number; y?: number; w?: number}> = ({at, x = 560, y = 900, w = 800}) => {
	const f = useCurrentFrame();
	const v = prog(f, at, 14);
	if (v <= 0.005) return null;
	return (
		<g opacity={v}>
			<rect x={x} y={y - 86} width={w} height={136} rx={22} fill={PAPER} stroke={NAVY_C} strokeWidth={5} />
			<Sx x={x + 28} y={y - 48} text="memory aid" size={30} color={INK} hand at={-1000} />
			<Rich x={x + 28} y={y + 18} segs={[{t: 'Metals slide, ', c: CU_T}, {t: 'salts split.', c: RED_C}]} size={54} hand weight={700} />
			<TickMark x={x + w - 44} y={y - 10} at={at + 12} s={1.1} />
		</g>
	);
};
export {HEAD};
