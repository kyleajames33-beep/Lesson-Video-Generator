// Y11 Chem M1 V26 scenes 11 to 16: two HSC-style attempts (whole card with its picture: the gas jar for HCl; the three
// 26-electron molecules and the camping gas burner; ring from "Pause here", 10 s countdown), brief feedback (navy givens
// strip, green framed answers, one red crossed slip), the handoff (the final frame: salt solution, oil and water, iodine
// with hexane and water, and the "Next" chip; chem-y11-m1-v27 opens on it) and the key notes with the H-FON card, which
// cross-fade back to the handoff's final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {Givens, QTag} from '../chem-y11-m1-v01/s3';
import {CAMPGAS, GASJAR, I2TUBE, K, OILTUBE, SALTSOL, SUB, dur, hold, pw} from './common';
import type {PDef} from './common';
import {
	CARD_F, Card, Chip, PenRing, STRIP26, DISP_T, DD_T, FLine, Fade, Framed, GREEN_T, HB_S, HB_T, Heading, INK, NAVY_T, Net3, PauseHoldR, Plate, RED_T, Rich, Sx, Write, diatomic, dmeNet,
	StripMark, ethanolNet, prog, propaneNet, richW,
} from './parts';
import type {Seg} from './parts';
import {Marks} from './s1';
import {HFON} from './s2';

const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; o?: number}> = ({p, cx, bottom, h, at = -1000, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={bottom - h} h={h} at={at} o={o} dy={40} />;
const SVG: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number}> = ({lines, y0 = 290, lh = 58}) => <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={38} weight={700} />)}</>;
const Row: React.FC<{x?: number; y: number; t: string; at: number; size?: number; tick?: boolean}> = ({x = 96, y, t, at, size = 40, tick = false}) => <Framed x={x} y={y} segs={[{t, c: GREEN_T}]} at={at} size={size} stroke={GREEN_T} tick={tick} />;
const HF = diatomic('H', 0.95, 'F'), C3 = propaneNet(), DME = dmeNet(), ETOH = ethanolNet();

// ---------- 11. attempt 1 ----------
const K11 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Heading text="Your turn" at={0} />
		<QTag />
		<Card h={700} />
		<Q lines={['Hydrogen fluoride (HF) boils at 19.5 °C. Hydrogen', 'chloride (HCl) boils at −85 °C, even though an HCl', 'molecule has more electrons than an HF molecule.', 'Explain this difference in boiling points in terms', 'of intermolecular forces.   (3 marks)']} y0={300} lh={66} />
		<PB p={GASJAR} cx={1540} bottom={600} h={330} />
		<Sx x={1540} y={650} text="HCl: a colourless gas" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<Sx x={1540} y={690} text="at room temperature" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-1')} at={K11.pause} x={140} y={936} cx={1000} cy={740} />
		{void K11.turn}
	</SVG>
);

// ---------- 12. feedback 1 ----------
const K12 = K('feedback-1', {both: 'Both have', but: 'But in H F', stronger: 'much stronger', even: 'Even with fewer', saying: 'Saying the H F', slip: 'the classic slip', boiling: "Boiling doesn't"});
export const SceneFeedback1: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<Heading text="Your turn" at={-1000} />
			<Givens segs={[{t: `HF 19.5 °C, ${SUB.HF.e} e^{−}   |   HCl −85 °C, ${SUB.HCl.e} e^{−}   |   explain the difference`}]} />
			<Row y={360} t="HCl: dispersion + dipole–dipole" at={K12.both} />
			<Row y={460} t="HF: dispersion + dipole–dipole + hydrogen bonds" at={K12.but} />
			<Sx x={140} y={530} text="(H bonded to F)" size={34} color={HB_T} weight={800} at={K12.but + 10} />
			<Row y={630} t="stronger total attraction → more energy → higher boiling point" at={K12.even} size={38} tick />
			<Net3 net={HF} v={{cx: 1440, cy: 400, u: 90, yaw: 0, pitch: 0}} rScale={1} />
			<Net3 net={HF} v={{cx: 1680, cy: 400, u: 90, yaw: 0, pitch: 0}} rScale={1} />
			<FLine a={[1440 + 43 + 26, 400]} b={[1680 - 43 - 20, 400]} color={HB_S} o={prog(f, K12.stronger, 12)} width={7} />
			<Sx x={1560} y={490} text="H–F···H–F" size={38} color={HB_T} anchor="middle" weight={800} at={K12.stronger} />
			<Chip x={96} y={700} segs={[{t: 'H–F covalent bond is stronger'}]} at={K12.saying} size={38} color={RED_T} strike={K12.slip + 6} />
			<Write x={140} y={850} text="boiling separates molecules" at={K12.boiling} size={46} color={RED_T} />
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
		<Q lines={['Propane (CH_3CH_2CH_3), methoxymethane (CH_3OCH_3)', 'and ethanol (CH_3CH_2OH) each have 26 electrons per', 'molecule. Their boiling points, in no particular order,', 'are −42 °C, −24 °C and 78 °C. Match each boiling point', 'to its substance and justify your answer in terms of', 'intermolecular forces.   (4 marks)']} y0={270} lh={54} />
		{[C3, DME, ETOH].map((m, i) => <Net3 key={i} net={m} v={{cx: 300 + i * 380, cy: 690, u: 62, yaw: 0, pitch: 0.2}} rScale={0.6} />)}
		{['propane', 'methoxymethane', 'ethanol'].map((t, i) => <Sx key={t} x={300 + i * 380} y={790} text={t} size={32} color={INK} anchor="middle" weight={800} at={-1000} />)}
		<PB p={CAMPGAS} cx={1560} bottom={500} h={230} />
		<Sx x={1560} y={545} text="propane fuels" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<Sx x={1560} y={583} text="camping stoves" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-2')} at={K13.pause} x={140} y={936} cx={1560} cy={720} />
		{void K13.last}
	</SVG>
);

// ---------- 14. feedback 2 ----------
const K14 = K('feedback-2', {propane: 'Propane, minus', nonpolar: "it's non-polar", meth: 'Methoxymethane, minus', polar: 'polar, so', ethanol: 'Ethanol, seventy-eight', adds: 'adds hydrogen bonding', giving: 'Giving methoxymethane', trap: 'the trap', its: 'Its hydrogens'});
export const SceneFeedback2: React.FC = () => (
	<SVG>
		<Heading text="Last one" at={-1000} />
		<Givens segs={[{t: '26 e^{−} each   |   −42, −24, 78 °C   |   match and justify'}]} />
		<Net3 net={C3} v={{cx: 200, cy: 360, u: 46, yaw: 0, pitch: 0.2}} rScale={0.48} />
		<Net3 net={DME} v={{cx: 200, cy: 470, u: 46, yaw: 0, pitch: 0.2}} rScale={0.48} />
		<Net3 net={ETOH} v={{cx: 200, cy: 580, u: 46, yaw: 0, pitch: 0.2}} rScale={0.48} />
		<Row x={330} y={378} t="propane −42 °C: dispersion only" at={K14.propane} />
		<Row x={330} y={488} t="methoxymethane −24 °C: + dipole–dipole" at={K14.meth} />
		<Row x={330} y={598} t="ethanol 78 °C: + hydrogen bonding (O–H)" at={K14.ethanol} tick />
		<Marks g={{...STRIP26, top: 360}} marks={[['EtOH', K14.ethanol + 10]]} size={30} />
		<StripMark g={{...STRIP26, top: 360}} t={SUB.C3H8.bp} label={`${SUB.C3H8.f} ${String(SUB.C3H8.bp).replace("-", "−")}`} at={K14.propane + 10} size={30} dy={18} />
		<StripMark g={{...STRIP26, top: 360}} t={SUB.DME.bp} label={`${SUB.DME.f} ${String(SUB.DME.bp).replace("-", "−")}`} at={K14.meth + 10} size={30} dy={-18} />
		<Chip x={96} y={690} segs={[{t: 'CH_3OCH_3 forms hydrogen bonds'}]} at={K14.giving} size={38} color={RED_T} strike={K14.trap + 6} />
		<Write x={140} y={840} text="no H on O: its H atoms are on C" at={K14.its} size={44} color={RED_T} />
		{void K14.nonpolar}{void K14.polar}{void K14.adds}{void DISP_T}{void DD_T}
	</SVG>
);

// ---------- 15. handoff: the same attractions decide dissolving (final frame; chem-y11-m1-v27 opens on it) ----------
const K15 = K('handoff', {these: 'These same attractions', salt: 'Salt dissolves in', layer: 'separate layer', iodine: 'And iodine barely', hexane: 'easily in hexane', next: 'Next time', dissolves: 'whether a substance dissolves'});
export const NEXT26 = 'Next: how can attractions explain whether a substance dissolves?';
export const P26 = {salt: {cx: 400, bottom: 800, h: 420}, oil: {cx: 960, bottom: 820, h: 470}, iod: {cx: 1520, bottom: 820, h: 470}, tagY: 890};
export const SceneHandoff: React.FC = () => {
	const cw = richW([{t: NEXT26}], 42) + 60;
	return (
		<SVG>
			<Heading text="The same attractions decide dissolving" at={0} />
			<PenRing cx={P26.salt.cx} cy={P26.salt.bottom - P26.salt.h * 0.35} rx={190} ry={120} at={K15.salt} out={K15.layer} color={INK} />
			<PenRing cx={P26.oil.cx} cy={P26.oil.bottom - P26.oil.h * 0.55} rx={110} ry={70} at={K15.layer} out={K15.iodine} color={INK} />
			<PenRing cx={P26.iod.cx} cy={P26.iod.bottom - P26.iod.h * 0.62} rx={110} ry={80} at={K15.hexane} out={K15.next} color={HB_T} />
			<PB p={SALTSOL} cx={P26.salt.cx} bottom={P26.salt.bottom} h={P26.salt.h} />
			<Sx x={P26.salt.cx} y={P26.tagY} text="salt + water" size={40} color={INK} anchor="middle" weight={800} at={K15.salt + 10} />
			<PB p={OILTUBE} cx={P26.oil.cx} bottom={P26.oil.bottom} h={P26.oil.h} />
			<Sx x={P26.oil.cx} y={P26.tagY} text="oil + water" size={40} color={INK} anchor="middle" weight={800} at={K15.layer} />
			<PB p={I2TUBE} cx={P26.iod.cx} bottom={P26.iod.bottom} h={P26.iod.h} />
			<Sx x={P26.iod.cx} y={P26.tagY} text="iodine + hexane + water" size={40} color={INK} anchor="middle" weight={800} at={K15.hexane} />
			<Fade at={K15.next}>
				<rect x={96} y={190} width={cw} height={80} rx={22} fill={CARD_F} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={126} y={244} text={NEXT26} size={42} color={NAVY_T} weight={800} at={-1000} />
			</Fade>
			{void K15.these}{void K15.iodine}{void K15.dissolves}
		</SVG>
	);
};

// ---------- 16. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[{t: 'Boiling overcomes intermolecular forces; covalent bonds stay intact.'}],
	[c('Dispersion', DISP_T), {t: ': in all molecules; more electrons, stronger.'}],
	[c('Dipole–dipole', DD_T), {t: ': polar molecules, on top of dispersion.'}],
	[c('Hydrogen bond', HB_T), {t: ': H on N, O or F to a lone pair on N, O or F.'}],
	[{t: 'Total attraction decides (I_2 184 °C, above water).'}],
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
				<Sx x={270} y={712} text="memory aid" size={30} color={INK} hand at={-1000} />
				<Fade at={6}>
					<rect x={240} y={730} width={1440} height={150} rx={22} fill={CARD_F} stroke={HB_T} strokeWidth={5} />
					<Sx x={290} y={826} text={HFON} size={52} color={HB_T} hand weight={700} at={-1000} />
				</Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('handoff') - 1}><SceneHandoff /></Freeze></Fade> : null}
		</SVG>
	);
};
