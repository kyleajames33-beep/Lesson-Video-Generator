// Y11 Chem M1 V25 scenes 11 to 16: two HSC-style attempts (whole card with its picture: the silicon carbide cutting
// disc; the pencil and the diamond; ring from "Pause here", 10 s countdown), brief feedback (navy givens strip, green
// framed answers, one red crossed slip), the handoff (the final frame: network melting against molecular boiling, the
// boiling point strip with water and methane and the "Next" chip; chem-y11-m1-v26 opens on it) and the key notes with
// the memory card, which cross-fade back to the handoff's final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {Givens, QTag} from '../chem-y11-m1-v01/s3';
import {DIAMOND, K, PADLOCK, PENCIL, SICDISC, T, dur, hold, pw} from './common';
import type {PDef} from './common';
import {
	BLUE_T, BoilStrip, CARD_F, CHAR, Card, Chip, Fade, Framed, GREEN_T, Heading, INK, Lens, NAVY_T, Net3, PauseHoldR, PenRing, Plate, RED_T, Rich, STRIP25, StripMark, Sx,
	TERRA_T, WEAK, WeakLine, Write, clamp01, lerp, methaneNet, prog, richW, sicNet, smooth, sty, waterNet,
} from './parts';
import type {Seg} from './parts';
import {DIA, GR3} from './s1';
import {MemoryCard25} from './s2';

const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number}> = ({p, cx, bottom, h, at = -1000}) => <Plate p={p} x={cx - pw(p, h) / 2} y={bottom - h} h={h} at={at} />;
const SVG: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number}> = ({lines, y0 = 290, lh = 58}) => <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={38} weight={700} />)}</>;
/** A framed green answer row with a tick. */
const Row: React.FC<{x?: number; y: number; t: string; at: number; size?: number; tick?: boolean}> = ({x = 96, y, t, at, size = 42, tick = false}) => <Framed x={x} y={y} segs={[{t, c: GREEN_T}]} at={at} size={size} stroke={GREEN_T} tick={tick} />;
const SIC = sicNet();

// ---------- 11. attempt 1 ----------
const K11 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Heading text="Your turn" at={0} />
		<QTag />
		<Card h={700} />
		<Q lines={['Silicon carbide (SiC) is used in cutting discs. In its', 'structure, each silicon atom is covalently bonded to', 'four carbon atoms and each carbon atom to four', 'silicon atoms, in a continuous three-dimensional', 'arrangement.', 'Explain why silicon carbide is very hard and', 'heat-resistant.   (3 marks)']} y0={286} lh={62} />
		<PB p={SICDISC} cx={1530} bottom={560} h={260} />
		<Sx x={1530} y={612} text="a silicon carbide cutting disc" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-1')} at={K11.pause} x={140} y={936} cx={1530} cy={730} />
		{void K11.turn}
	</SVG>
);

// ---------- 12. feedback 1 ----------
const K12 = K('feedback-1', {network: 'a covalent network', every: 'Every atom', them: 'many of them', heating: 'Heating it apart', energy: 'amount of energy', saying: "Saying it's held", slip: 'the classic slip', no: 'There are no'});
const L12 = {cx: 1520, cy: 600, r: 220};
export const SceneFeedback1: React.FC = () => {
	const f = useCurrentFrame();
	const v = {cx: L12.cx, cy: L12.cy, u: 84, yaw: 0.4 + f * 0.005, pitch: 0.3};
	const grow = lerp(1, 5, smooth(prog(f, K12.every, 40)));
	return (
		<SVG>
			<Heading text="Your turn" at={-1000} />
			<Givens segs={[{t: 'each Si to 4 C, each C to 4 Si   |   continuous 3D   |   explain: very hard, heat-resistant'}]} />
			<PB p={SICDISC} cx={1520} bottom={368} h={92} />
			<Lens id="v25l12" cx={L12.cx} cy={L12.cy} r={L12.r}>
				<Net3 net={SIC} v={v} atomO={i => clamp01(grow - (Math.hypot(...SIC.atoms[i].p) / 1.0) + 0.5)} rScale={0.8} />
			</Lens>
			<Sx x={1340} y={872} text="Si" size={34} color="#8a5f22" weight={800} at={-1000} />
			<Sx x={1420} y={872} text="tan," size={34} color={INK} weight={700} at={-1000} />
			<Sx x={1520} y={872} text="C charcoal" size={34} color={CHAR} weight={800} at={-1000} />
			<Sx x={96} y={352} text="covalent network solid" size={44} color={INK} weight={800} at={K12.network} />
			<Row y={452} t="strong covalent bonds in all 3 dimensions" at={K12.every} />
			<Row y={552} t="deforming breaks many bonds: very hard" at={K12.them} />
			<Row y={652} t="heating it apart breaks bonds: heat-resistant" at={K12.heating} tick />
			<Chip x={96} y={720} segs={[{t: 'weak forces between SiC molecules'}]} at={K12.saying} size={38} color={RED_T} strike={K12.slip + 10} />
			<Write x={140} y={870} text="no molecules: a network" at={K12.no} size={46} color={RED_T} />
			{void K12.energy}
		</SVG>
	);
};

// ---------- 13. attempt 2 ----------
const K13 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Heading text="Last one" at={0} />
		<QTag />
		<Card h={700} />
		<Q lines={['Graphite is used to make electrodes and as a dry', 'lubricant in locks. Diamond is used to tip drill bits.', 'Explain these uses with reference to the structure', 'and bonding of each allotrope.   (4 marks)']} y0={300} lh={70} />
		<Plate p={PENCIL} x={1290} y={300} h={(470 / PENCIL.box[2]) * PENCIL.box[3]} />
		<Sx x={1525} y={410} text="graphite" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<PB p={DIAMOND} cx={1525} bottom={810} h={290} />
		<Sx x={1525} y={858} text="diamond" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		{/* polish (30 Nov): the lock the question names, so the lower card is not bare */}
		<PB p={PADLOCK} cx={520} bottom={800} h={210} />
		<Sx x={690} y={790} text="a lock" size={34} color={INK} weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-2')} at={K13.pause} x={140} y={936} cx={1000} cy={740} />
		{void K13.last}
	</SVG>
);

// ---------- 14. feedback 2 ----------
const K14 = K('feedback-2', {three: 'three bonds per carbon', one: 'one delocalised', electrode: 'as an electrode', layers: 'Its layers', lubricates: 'it lubricates', diamond: 'Diamond has four', cutting: 'ideal for cutting', saying: 'Saying graphite', trap: 'the trap'});
/** Feedback 2's two structure lenses, solid from the scene's first frame (grade fix 1 Dec 2026: the frame was 63% bare
 *  before the rows arrived): graphite's stacked sheets above, diamond's 3D network below, each with its use. */
const FB2G = {cx: 1660, cy: 420, r: 135}, FB2D = {cx: 1660, cy: 755, r: 135};
export const SceneFeedback2: React.FC = () => {
	const f = useCurrentFrame();
	return (
	<SVG>
		<Heading text="Last one" at={-1000} />
		<Givens segs={[{t: 'graphite: electrodes, lock lubricant   |   diamond: drill bits'}]} />
		<Lens id="v25fb2g" cx={FB2G.cx} cy={FB2G.cy} r={FB2G.r}>
			<Net3 net={GR3} v={{cx: FB2G.cx, cy: FB2G.cy, u: 34, yaw: 0.25 + f * 0.003, pitch: 0.42}} rScale={0.5} />
		</Lens>
		<Sx x={FB2G.cx} y={FB2G.cy + FB2G.r + 36} text="graphite: layers" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<Lens id="v25fb2d" cx={FB2D.cx} cy={FB2D.cy} r={FB2D.r}>
			<Net3 net={DIA} v={{cx: FB2D.cx, cy: FB2D.cy, u: 40, yaw: 0.4 + f * 0.003, pitch: 0.35}} rScale={0.42} />
		</Lens>
		<Sx x={FB2D.cx} y={FB2D.cy + FB2D.r + 36} text="diamond: 3D network" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<Row y={360} t="graphite: 3 bonds per C, 1 delocalised electron" at={K14.three} />
		<Row y={460} t="electrons move along layers: conducts (electrode)" at={K14.electrode} />
		<Row y={560} t="weak attractions between layers: slide (lubricant)" at={K14.layers} />
		<Row y={660} t="diamond: 4 bonds per C, 3D network: very hard (drill bits)" at={K14.diamond} tick />
		<Chip x={96} y={720} segs={[{t: "graphite's covalent bonds are weak"}]} at={K14.saying} size={38} color={RED_T} strike={K14.trap + 8} />
		<Write x={140} y={870} text="weak between layers; strong within" at={K14.trap + 16} size={46} color={RED_T} />
		{void K14.one}{void K14.lubricates}{void K14.cutting}
	</SVG>
	);
};

// ---------- 15. handoff: breaking bonds or separating molecules (final frame; chem-y11-m1-v26 opens on it) ----------
const K15 = K('handoff', {network: 'network solids', molecular: 'molecular substances, like', pulls: 'pulls the molecules', different: 'can be very different', water: 'Water boils', methane: 'but methane', two: 'sixty-two', next: 'Next time', points: 'boiling points'});
export const NEXT25 = 'Next: why can molecular substances have very different boiling points?';
export const H25 = {dia: {cx: 300, cy: 430, r: 140}, mol: {cx: 300, cy: 770, r: 140}, water: {x: 1560, t: T.water}, methane: {x: 1600, t: T.methane}};
const WATER = waterNet(), METHANE = methaneNet();
/** The handoff board drawn at local frame f with its cue times (the final frame uses the scene's last frame). */
export const SceneHandoff: React.FC = () => {
	const f = useCurrentFrame();
	const apart = smooth(prog(f, K15.pulls, 60));
	const wPos: [number, number][] = [[-60, -40], [55, -50], [-50, 55], [60, 45]];
	const cw = richW([{t: NEXT25}], 40) + 60;
	const {dia, mol} = H25;
	return (
		<SVG>
			<Heading text="Breaking bonds or separating molecules?" at={0} />
			{/* network: melting breaks covalent bonds */}
			<Lens id="v25l15a" cx={dia.cx} cy={dia.cy} r={dia.r}>
				<Net3 net={DIA} v={{cx: dia.cx, cy: dia.cy, u: 56, yaw: 0.4 + f * 0.005, pitch: 0.35}} rScale={0.52} />
			</Lens>
			<Sx x={470} y={410} text="network solid:" size={36} color={INK} weight={800} at={K15.network} />
			<Sx x={470} y={456} text="melting breaks" size={36} color={INK} weight={800} at={K15.network} />
			<Sx x={470} y={502} text="covalent bonds" size={36} color={INK} weight={800} at={K15.network} />
			{/* molecular: boiling only pulls molecules apart */}
			<Lens id="v25l15b" cx={mol.cx} cy={mol.cy} r={mol.r}>
				{wPos.map(([x, y], i) => <Net3 key={i} net={WATER} v={{cx: mol.cx + x * (1 + apart * 0.6), cy: mol.cy + y * (1 + apart * 0.6), u: 40, yaw: i * 1.3 + f * 0.01, pitch: 0.2}} rScale={0.5} />)}
				{[[0, 1], [0, 2], [1, 3], [2, 3]].map(([a, b], i) => {
					const s = 1 + apart * 0.6;
					return <WeakLine key={i} a={[mol.cx + wPos[a][0] * s * 0.6, mol.cy + wPos[a][1] * s * 0.6]} b={[mol.cx + wPos[b][0] * s * 0.6, mol.cy + wPos[b][1] * s * 0.6]} o={1 - apart} />;
				})}
			</Lens>
			<Sx x={470} y={750} text="molecular:" size={36} color={INK} weight={800} at={K15.molecular} />
			<Sx x={470} y={796} text="boiling separates" size={36} color={INK} weight={800} at={K15.pulls} />
			<Sx x={470} y={842} text="whole molecules" size={36} color={INK} weight={800} at={K15.pulls} />
			{/* the strip */}
			<BoilStrip at={-1000} />
            <g opacity={1 - prog(f, K15.two - 70, 15)}>
                <Sx x={1180} y={446} text="Water or methane?" size={48} color={INK} weight={800} at={-1000} />
                <Sx x={1180} y={530} text="Which boils above" size={44} color={INK} weight={700} at={-1000} />
                <Sx x={1180} y={589} text="room temperature?" size={44} color={INK} weight={700} at={-1000} />
            </g>
			<StripMark t={T.water} label={`water ${T.water} °C`} at={K15.two - 50} />
			<StripMark t={T.methane} label={`methane ${String(T.methane).replace('-', '−')} °C`} at={K15.two} />
			<Fade at={K15.two - 40}><Net3 net={WATER} v={{cx: H25.water.x, cy: sty(STRIP25, T.water) + 4, u: 66, yaw: f * 0.03, pitch: 0.2}} rScale={0.8} /></Fade>
			<Fade at={K15.two + 10}><Net3 net={METHANE} v={{cx: H25.methane.x, cy: sty(STRIP25, T.methane) - 6, u: 62, yaw: f * 0.03, pitch: 0.3}} rScale={0.8} /></Fade>
			<Fade at={K15.next}>
				<rect x={96} y={190} width={cw} height={78} rx={22} fill={CARD_F} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={126} y={243} text={NEXT25} size={40} color={NAVY_T} weight={800} at={-1000} />
			</Fade>
			{void K15.water}{void K15.methane}{void K15.points}
		</SVG>
	);
};

// ---------- 16. key notes ----------
const NOTE_SIZE = 34;
const b = (t: string): Seg => ({t, c: BLUE_T}), tt = (t: string): Seg => ({t, c: TERRA_T});
export const NOTES: Seg[][] = [
	[{t: 'Network: covalent bonds throughout (layers or 3D); no molecules.'}],
	[{t: 'Diamond: 4 bonds per C in 3D: hardest; '}, b('no free electrons'), {t: '.'}],
	[{t: 'Graphite: 3 bonds per C in layers; '}, b('1 free electron'), {t: '; layers slide.'}],
	[{t: 'Allotropes: forms of one element (diamond, graphite, C_60).'}],
	[{t: 'SiO_2: 3D network, hard, '}, tt('melts about 1700 °C'), {t: '; CO_2 is molecular.'}],
];
export const SceneNotes: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('key-notes');
	const outA = D - 46;
	return (
		<SVG>
			<Fade at={-1000} out={outA} d={18}>
				<Write x={96} y={150} text="Key notes: what to write in your book" at={2} size={60} color={INK} cps={40} />
				<Write x={96} y={214} text="Pause the video if you need more time to copy." at={4} size={38} color="#9c5a00" />
				{NOTES.map((n, i) => (
					<Fade key={i} at={i * 3}>
						<circle cx={112} cy={306 + i * 74 - 12} r={8} fill={INK} />
						<Rich x={140} y={306 + i * 74} segs={n} size={NOTE_SIZE} weight={700} />
					</Fade>
				))}
				<Sx x={330} y={720} text="memory aid" size={30} color={INK} hand at={-1000} />
				<MemoryCard25 x={300} y={736} w={1320} at={6} size={46} />
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('handoff') - 1}><SceneHandoff /></Freeze></Fade> : null}
			{void WEAK}{void PenRing}{void Chip}
		</SVG>
	);
};
