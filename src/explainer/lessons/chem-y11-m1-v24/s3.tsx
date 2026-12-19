// Y11 Chem M1 V24 scenes 12 to 17: two HSC-style attempts (whole card with its picture: aluminium block and foil; a
// sterling-silver spoon; ring from "Pause here", 10 s countdown), brief feedback (navy givens strip, the lens lattice
// sliding or stalling, green framed answers, one red crossed slip), the handoff (the final frame: the pencil with a
// drift of electrons, the diamond with "no current", the quartz crystal and the "Next" chip; chem-y11-m1-v25 opens on
// it) and the key notes with the memory card, which cross-fade back to the handoff's final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {cues} from '../../cues';
import {Givens, QTag} from '../chem-y11-m1-v01/s3';
import {ALFOIL, DIAMOND, HEAD, METAL, NEXT24, PENCIL, QUARTZ, SPOON, STERLING, at as nat, dur, hold, ph, pw, sc} from './common';
import type {PDef} from './common';
import {
	AMB_T, Card, Chip, CU_T, EL, EL_T, Fade, FramedLines, GREEN_C, Heading, INK, Lens, NAVY_C, PAPER, PauseHoldR, Plate, RED_C, Rich, Sea, Sx, Write, kf, prog, richW, smooth,
} from './parts';
import type {LensG, Seg, SeaG} from './parts';
import {MemoryLine} from './s2';
import {SPEED} from './s1';

const PB: React.FC<{p: PDef; cx: number; top: number; h: number; at?: number; o?: number}> = ({p, cx, top, h, at = -1000, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={top} h={h} at={at} o={o} />;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number}> = ({lines, y0 = 290, lh = 62}) => <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={38} weight={700} />)}</>;
const SILVER = {fill: '#e3e6ea', stroke: '#5f6873', text: '#4a525c'};

// ---------- 12. attempt 1 ----------
const K12 = cues(sc('attempt-1'), {pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Your turn" at={0} />
		<QTag />
		<Card h={700} />
		<Q lines={['Aluminium can be rolled into thin foil, and the foil still', 'conducts electricity. Explain both of these properties in', 'terms of the structure and bonding of aluminium.   (3 marks)']} />
		<Plate p={ALFOIL} x={1270} y={330} h={ph(ALFOIL, 420)} />
		<Sx x={1480} y={620} text="aluminium: a block and foil" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-1')} at={K12.pause} x={140} y={820} cx={1480} cy={740} />
	</svg>
);

// ---------- 13. feedback 1 ----------
const K13 = cues(sc('feedback-1'), {lattice: 'is a lattice', non: 'is non-directional', attracted: 'keeps them attracted', free: 'still free', conducts: 'so it conducts', saying: 'Saying the metallic', slip: 'classic slip'});
const L13: LensG = {cx: 1500, cy: 600, r: 240};
const S13: SeaG = {x0: 1500 - 1.5 * 100, y0: 600 - 1.5 * 100, sp: 100, cols: 4, rows: 4};
export const SceneFeedback1: React.FC = () => {
	const f = useCurrentFrame();
	const s = kf(f, [[K13.non + 10, 0], [K13.attracted, 1]]);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Your turn" at={-1000} />
			<Givens segs={[{t: `Al: Al^{${METAL.Al.q}} cations, ${METAL.Al.e} delocalised electrons per atom     |     rolled into foil; still conducts`}]} />
			<Plate p={ALFOIL} x={1640} y={282} h={ph(ALFOIL, 170)} />
			<Lens g={L13} id="v24f1">
				<Sea g={S13} q={METAL.Al.q} ePer={METAL.Al.e} s={0.85} wash={0.8} slide={{s, rows: 2}} drift={f - K13.free} speed={SPEED} />
			</Lens>
			<FramedLines x={96} y={370} lines={[[{t: 'non-directional bonding: layers slide,', c: GREEN_C}], [{t: 'sea keeps attraction (malleable)', c: GREEN_C}]]} at={K13.attracted} size={44} lh={58} />
			<FramedLines x={96} y={560} lines={[[{t: 'delocalised electrons still free to move:', c: GREEN_C}], [{t: 'conducts', c: GREEN_C}]]} at={K13.conducts} size={44} lh={58} />
			<Chip x={96} y={720} segs={[{t: 'metallic bonds break when rolled'}]} at={K13.saying} size={42} color={INK} strike={K13.slip} />
			<Write x={96} y={870} text="layers slide; bonding kept" at={K13.slip + 4} size={44} color={RED_C} />
			{void K13.lattice}
		</svg>
	);
};

// ---------- 14. attempt 2 ----------
const K14 = cues(sc('attempt-2'), {pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Last one" at={0} />
		<QTag />
		<Card h={700} />
		<Q lines={[`Sterling silver is an alloy of about ${STERLING.Ag}% silver and`, `${STERLING.Cu}% copper. Explain why sterling silver is harder than`, 'pure silver, with reference to its structure.   (3 marks)']} />
		{/* polish 30 Nov 2026 (the card was 73% bare with a long thin spoon): the spoon larger at the top right and the
		    given composition drawn as a bar (by mass); nothing answer-bearing (no lattice) */}
		<Plate p={SPOON} x={1240} y={470} h={ph(SPOON, 570)} />
		<Sx x={1525} y={450} text="sterling silver" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<CompBar x={140} y={520} w={1040} />
		<PauseHoldR h={hold('attempt-2')} at={K14.pause} x={140} y={830} cx={1525} cy={740} />
	</svg>
);
/** The given composition of sterling silver as one bar, by mass (92.5% Ag, 7.5% Cu, from the data table). */
const CompBar: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
	const wa = (w * STERLING.Ag) / 100, h = 100;
	return (
		<g>
			<rect x={x} y={y} width={wa} height={h} fill={SILVER.fill} stroke={SILVER.stroke} strokeWidth={4} />
			<rect x={x + wa} y={y} width={w - wa} height={h} fill="#f0c9a8" stroke="#9c5a2a" strokeWidth={4} />
			<Sx x={x + 28} y={y + 64} text={`silver ${STERLING.Ag}%`} size={38} color={SILVER.text} weight={800} at={-1000} />
			<line x1={x + wa + (w - wa) / 2} y1={y + h} x2={x + wa + (w - wa) / 2} y2={y + h + 30} stroke="#9c5a2a" strokeWidth={4} />
			<Sx x={x + w} y={y + h + 70} text={`copper ${STERLING.Cu}%`} size={38} color={CU_T} anchor="end" weight={800} at={-1000} />
			<Sx x={x} y={y + h + 70} text="sterling silver, by mass" size={34} color={INK} weight={700} at={-1000} />
		</g>
	);
};

// ---------- 15. feedback 2 ----------
const K15 = cues(sc('feedback-2'), {size: 'different size', lattice: 'regular lattice', applied: 'is applied', force: 'more force is', shape: 'change the shape', saying: "Saying it's", trap: 'the trap', disrupted: 'disrupted layers'});
const L15: LensG = {cx: 1500, cy: 600, r: 240};
const S15: SeaG = {x0: 1500 - 1.5 * 100, y0: 600 - 1.5 * 100, sp: 100, cols: 4, rows: 4};
export const SceneFeedback2: React.FC = () => {
	const f = useCurrentFrame();
	const s = kf(f, [[K15.applied, 0], [K15.applied + 24, 0.2]]);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Last one" at={-1000} />
			<Givens segs={[{t: `${STERLING.Ag}% Ag, ${STERLING.Cu}% Cu     |     Cu atoms smaller than Ag`}]} />
			<Plate p={SPOON} x={1600} y={300} h={ph(SPOON, 210)} />
			<Lens g={L15} id="v24f2">
				<Sea g={S15} base={SILVER} wash={0.7} s={1.05} alloy={{big: [5, 10], scale: 0.78, pinch: prog(f, K15.lattice, 16), label: 'Cu', small: true, fill: '#f0c9a8', stroke: '#9c5a2a'}} slide={{s, rows: 2}} />
			</Lens>
			<Rich x={96} y={360} segs={[{t: 'different-sized Cu atoms disrupt the regular layers'}]} size={44} at={K15.lattice} />
			<FramedLines x={96} y={480} lines={[[{t: 'layers slide less easily: more force', c: GREEN_C}], [{t: 'needed: harder', c: GREEN_C}]]} at={K15.shape} size={44} lh={58} />
			<Chip x={96} y={660} segs={[{t: 'harder because it has more atoms'}]} at={K15.saying} size={42} color={INK} strike={K15.trap} />
			<Write x={96} y={810} text="disrupted layers, not more atoms" at={K15.trap + 4} size={44} color={RED_C} />
			{void K15.size}{void K15.force}{void K15.disrupted}
		</svg>
	);
};

// ---------- 16. handoff: carbon, two ways (final frame; chem-y11-m1-v25 opens on it) ----------
const K16 = cues(sc('handoff'), {so: 'So in metals', but: "But metals aren't", graphite: 'The graphite', carbon: 'only of carbon', diamond: 'Diamond is', all: 'conduct at all', sand: 'And sand', silica: 'silicon dioxide, is', next: 'Next time', props: 'different properties'});
/** Final-frame geometry, exported for chem-y11-m1-v25's opening. */
export const HF24 = {pencil: {x: 96, y: 520, w: 560}, diamond: {cx: 980, top: 380, h: 300}, quartz: {cx: 1600, top: 320, h: 430}, chip: {x: 96, y: 190, size: 40}};
// polish 30 Nov 2026: the recap lens enlarged (r 230 to 300) so the frame is not 58% bare before diamond arrives
const HL16: LensG = {cx: 1420, cy: 490, r: 300};
const HS16: SeaG = {x0: 1420 - 2.5 * 110, y0: 490 - 2.5 * 110, sp: 110, cols: 6, rows: 6};
export const SceneHandoff: React.FC = () => {
	const f = useCurrentFrame();
	const P = HF24.pencil;
	const phh = ph(PENCIL, P.w);
	const tipL = nat(PENCIL, P.x, P.y, phh, 1300, 406), tipR = nat(PENCIL, P.x, P.y, phh, 1745, 406);
	const cw = richW([{t: NEXT24}], HF24.chip.size, false, 700) + 64;
	const slideIn = (at: number) => (1 - smooth(prog(f, at, 20))) * 60;
	const bolt = (x: number, y: number) => `M${x + 6},${y - 26} L${x - 10},${y + 4} L${x + 2},${y + 4} L${x - 6},${y + 28} L${x + 12},${y - 6} L${x},${y - 6} Z`;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			{/* recap on "So in metals": the electron sea from this lesson, there from the first frame and leaving as diamond
			    arrives (grade fix 1 Dec 2026: the frame was 83% bare); the final frame is unchanged */}
			<g opacity={1 - prog(f, K16.graphite - 12, 12)}>
                <Sx x={130} y={382} text="Why can a metal bend?" size={52} color={INK} weight={800} at={-1000} />
                <Sx x={130} y={460} text="Layers of ions can slide." size={46} color={CU_T} weight={700} at={-1000} />
                <Sx x={130} y={606} text="Why can it conduct?" size={52} color={INK} weight={800} at={-1000} />
                <Sx x={130} y={684} text="Electrons can move through it." size={46} color={EL_T} weight={700} at={-1000} />
            </g>
            <g opacity={1 - prog(f, K16.diamond - 16, 16)}>
				<Lens g={HL16} id="v24h16">
					<Sea g={HS16} wash={0.85} s={0.95} drift={f} speed={SPEED} />
				</Lens>
				<Sx x={HL16.cx} y={HL16.cy + HL16.r + 50} text="metal: delocalised electrons" size={40} color={EL_T} anchor="middle" weight={800} at={-1000} />
				<Sx x={HL16.cx} y={HL16.cy + HL16.r + 96} text="bends and conducts" size={40} color={CU_T} anchor="middle" weight={800} at={-1000} />
			</g>
			<g transform={`translate(${-slideIn(K16.graphite)},0)`} opacity={prog(f, K16.graphite, 16)}>
				<Plate p={PENCIL} x={P.x} y={P.y} h={phh} />
				{Array.from({length: 6}, (_, i) => {
					const u = (((f - K16.graphite) * 0.012 + i / 6) % 1 + 1) % 1;
					return <circle key={i} cx={tipL[0] + (tipR[0] - tipL[0]) * u} cy={tipL[1]} r={7} fill={EL} stroke={EL_T} strokeWidth={2} />;
				})}
				<Sx x={P.x + P.w / 2} y={P.y + phh + 90} text="C" size={52} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={P.x + P.w / 2} y={P.y + phh + 140} text="graphite: conducts" size={34} color={EL_T} anchor="middle" weight={800} at={-1000} />
			</g>
			<g transform={`translate(0,${slideIn(K16.diamond)})`} opacity={prog(f, K16.diamond, 16)}>
				<PB p={DIAMOND} cx={HF24.diamond.cx} top={HF24.diamond.top} h={HF24.diamond.h} />
				<Sx x={HF24.diamond.cx} y={HF24.diamond.top + HF24.diamond.h + 70} text="C" size={52} color={INK} anchor="middle" weight={800} at={-1000} />
			</g>
			<Fade at={K16.all}>
				<rect x={HF24.diamond.cx - 150} y={HF24.diamond.top + HF24.diamond.h + 100} width={300} height={64} rx={32} fill={PAPER} stroke={INK} strokeWidth={4} />
				<path d={bolt(HF24.diamond.cx - 100, HF24.diamond.top + HF24.diamond.h + 132)} fill="#ffd968" stroke={AMB_T} strokeWidth={3} />
				<line x1={HF24.diamond.cx - 124} y1={HF24.diamond.top + HF24.diamond.h + 108} x2={HF24.diamond.cx - 76} y2={HF24.diamond.top + HF24.diamond.h + 156} stroke={RED_C} strokeWidth={6} strokeLinecap="round" />
				<Sx x={HF24.diamond.cx + 26} y={HF24.diamond.top + HF24.diamond.h + 144} text="no current" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			</Fade>
			<g transform={`translate(${slideIn(K16.silica)},0)`} opacity={prog(f, K16.silica, 16)}>
				<PB p={QUARTZ} cx={HF24.quartz.cx} top={HF24.quartz.top} h={HF24.quartz.h} />
				<Sx x={HF24.quartz.cx} y={HF24.quartz.top + HF24.quartz.h + 70} text="SiO_2" size={52} color={INK} anchor="middle" weight={800} at={-1000} />
			</g>
			<Fade at={K16.props}>
				<rect x={HF24.chip.x} y={HF24.chip.y} width={cw} height={84} rx={22} fill={PAPER} stroke={NAVY_C} strokeWidth={4} />
				<Sx x={HF24.chip.x + 32} y={HF24.chip.y + 56} text={NEXT24} size={HF24.chip.size} color={NAVY_C} weight={700} at={-1000} />
			</Fade>
			{void K16.so}{void K16.but}{void K16.carbon}{void K16.sand}{void K16.next}
		</svg>
	);
};

// ---------- 17. key notes ----------
const NOTE_SIZE = 34;
export const NOTES: Seg[][] = [
	[{t: 'Metal: '}, {t: 'cations', c: CU_T}, {t: ' in a sea of '}, {t: 'delocalised electrons', c: EL_T}, {t: '.'}],
	[{t: 'Metallic bond: non-directional attraction.'}],
	[{t: 'Conducts as a solid: '}, {t: 'electrons drift', c: EL_T}, {t: '; '}, {t: 'cations stay put', c: CU_T}, {t: '.'}],
	[{t: 'Layers slide, the sea holds: malleable and ductile.'}],
	[{t: 'Alloys: different-sized atoms block sliding, so harder.'}],
];
const LN: LensG = {cx: 1520, cy: 480, r: 220};
const SN: SeaG = {x0: 1520 - 1.5 * 95, y0: 480 - 1.5 * 95, sp: 95, cols: 4, rows: 4};
export const SceneNotes: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('key-notes');
	const outA = D - 46;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Fade at={-1000} out={outA} d={18}>
				<Write x={96} y={150} text="Key notes: what to write in your book" at={2} size={60} color={INK} cps={40} />
				<Write x={96} y={214} text="Pause the video if you need more time to copy." at={4} size={38} color={AMB_T} />
				{NOTES.map((l, i) => (
					<Fade key={i} at={i * 3}>
						<circle cx={112} cy={300 + i * 70 - 12} r={8} fill={INK} />
						<Rich x={140} y={300 + i * 70} segs={l} size={NOTE_SIZE} weight={700} />
					</Fade>
				))}
				<MemoryLine at={6} x={96} y={790} w={760} />
				<Fade at={6}>
					<Lens g={LN} id="v24n"><Sea g={SN} wash={0.85} drift={f} speed={SPEED} s={0.85} /></Lens>
					<Sx x={LN.cx} y={LN.cy + LN.r + 50} text="the electron sea" size={34} color={EL_T} anchor="middle" weight={800} at={-1000} />
				</Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('handoff') - 1}><SceneHandoff /></Freeze></Fade> : null}
		</svg>
	);
};
