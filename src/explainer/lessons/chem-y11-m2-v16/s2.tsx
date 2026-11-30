// Y11 Chem M2 V16 scenes 6 to 9: molar volume (two data-sheet cards, each with a syringe run; the warmer gas's
// plunger moves out until the pushes match again), the conditions decide (calculation layout, two columns; two small
// runs show more, slower particles fitting at 0 °C), volume ratios for gas reactions (equation, coefficient outlines,
// volume blocks; a crossed solid example), and particles not atoms (memory card; O2 and He jars, six particles each).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {JAR, K, dur} from './common';
import {COND, HEAD} from './s1';
import {
	AMB_T, Block, Chip, CondStrip, Fade, Framed, GREY_T, GasWin, INK, JarGas, LOW_T, NAVY_T, PAPER, PenArrow, PenRing, RED_T, Rich, SLATE_T2, Sx, SVG, Syringe, TEAL_T, Tag, TaskStrip, TickMark,
	lerp, prog, richW, sealAt, smooth, syrBox, syrGeo, useRun,
} from './parts';
import type {Seg} from './parts';

// ---------- 6. molar volume ----------
const K6 = K('molar-volume', {so: 'So one mole', molar: 'its molar volume', data: 'The data sheet', zero: 'At zero degrees', warm: 'At twenty-five degrees', bigger: 'is bigger because', harder: 'hit harder', expands: 'the gas expands', again: 'kilopascals again'});
const G6 = [syrGeo(130, 300, 170), syrGeo(130, 630, 170)];
const B6 = syrBox(G6[0]);
const CFG6: BoxConfig[] = [
	{seed: 71, frames: dur('molar-volume'), w: B6.w, h: B6.h, species: [{id: 'g', r: 4, mass: 28}], initial: [{species: 'g', count: 10}], speed: 26, temperature: 0.916, volume: 1.6},
	{seed: 73, frames: dur('molar-volume'), w: B6.w, h: B6.h, species: [{id: 'g', r: 4, mass: 28}], initial: [{species: 'g', count: 10}], speed: 26, volume: [[0, 1.6], [K6.harder, 1.6], [K6.harder + 50, 1.6 * 1.0916]]},
];
const CARD6: {cond: string; vm: string; at: number}[] = [{cond: '0 °C, 100 kPa: ', vm: '22.71 L mol^{−1}', at: K6.zero}, {cond: '25 °C, 100 kPa: ', vm: '24.79 L mol^{−1}', at: K6.warm}];
export const SceneMolar: React.FC = () => {
	const f = useCurrentFrame();
	const runs = CFG6.map(c => useRun(c));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={f < K6.again - 20 ? COND : 'T and P: always check'} flash={K6.again - 20} />
			<Chip x={260} y={184} segs={[{t: 'molar volume: ', c: SLATE_T2}, {t: 'the volume of one mole of a gas at stated T and P', w: 700}]} at={K6.molar} size={30} color={INK} fill="#fffaf0" />
			{G6.map((g, i) => {
				const y0 = i === 0 ? 260 : 590;
				const seal = sealAt(g, runs[i].wallX[Math.min(runs[i].frames - 1, f)]);
				const cy = g.Y(510);
				return (
					<g key={i}>
						<rect x={96} y={y0} width={1728} height={300} rx={20} fill={i === 0 ? '#eef3fa' : '#fdf3ea'} stroke={i === 0 ? SLATE_T2 : AMB_T} strokeWidth={3} />
						<Syringe g={g} run={runs[i]} k="N2" u={6} id={'s6' + i} />
						{[-30, 30].map((d, j) => <PenArrow key={j} a={[seal - 110, cy + d]} b={[seal - 14, cy + d]} at={-1000} color={GREY_T} bend={0} width={5} />)}
						<Sx x={seal - 120} y={y0 + 290 - 12} text="100 kPa outside" size={28} color={GREY_T} weight={700} at={-1000} />
						<Rich x={1000} y={y0 + 110} segs={[{t: CARD6[i].cond}]} size={44} at={-1000} />
						<Rich x={1000} y={y0 + 190} segs={[{t: CARD6[i].vm, c: SLATE_T2}]} size={60} at={CARD6[i].at} />
						<Sx x={1000} y={y0 + 250} text={i === 0 ? 'slower particles' : 'faster particles'} size={32} color={INK} weight={700} at={-1000} />
					</g>
				);
			})}
			<Sx x={1600} y={300} text="HSC data sheet" size={32} color={NAVY_T} weight={800} at={K6.data} />
			<Tag x={1460} y={840} t="warmer → bigger" at={K6.harder} color={NAVY_T} size={44} />
			<Sx x={96} y={930} text="22.4 L mol⁻¹: an older value at 1 atm (101.3 kPa); not on the HSC data sheet" size={30} color={INK} weight={700} at={K6.expands} />
			{void K6.so}{void K6.bigger}
		</SVG>
	);
};

// ---------- 7. the conditions decide ----------
const K7 = K('conditions-decide', {so: 'So the conditions', n: 'n equals V', take: 'Take four point', at25: 'At twenty-five degrees', thats: "that's four point", at0: 'At zero degrees', its: "it's over twenty-two", r200: 'zero point two zero zero', r218: 'zero point two one eight', same: 'Same volume, more', colder: 'colder particles push', fit: 'more of them fit', always: 'Always check the'});
const BX = {w: 300, h: 190};
const CFG7: BoxConfig[] = [
	{seed: 81, frames: dur('conditions-decide'), w: BX.w, h: BX.h, species: [{id: 'g', r: 5, mass: 44}], initial: [{species: 'g', count: 10}], speed: 26},
	{seed: 83, frames: dur('conditions-decide'), w: BX.w, h: BX.h, species: [{id: 'g', r: 5, mass: 44}], initial: [{species: 'g', count: 11}], speed: 26, temperature: 0.916},
];
export const SceneDecide: React.FC = () => {
	const runs = CFG7.map(c => useRun(c));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text="T and P: always check" flash={K7.always} />
			<TaskStrip text="Find n in 4.96 L of CO₂" y={190} at={K7.take - 10} />
			<Framed x={96} y={330} segs={[{t: 'n = V ÷ V_m', c: TEAL_T}, {t: '   (V in L)'}]} at={K7.n} size={48} tick={false} />
			{[0, 1].map(i => {
				const x = i === 0 ? 96 : 980;
				return (
					<g key={i}>
						<rect x={x} y={400} width={844} height={520} rx={18} fill={i === 0 ? '#fdf3ea' : '#eef3fa'} stroke={i === 0 ? AMB_T : SLATE_T2} strokeWidth={3} />
						<Sx x={x + 24} y={452} text={i === 0 ? '25 °C, 100 kPa' : '0 °C, 100 kPa'} size={40} color={i === 0 ? AMB_T : SLATE_T2} weight={800} at={-1000} />
						{/* the molar volume these conditions give (from the data sheet, as in the last scene), shown from the start */}
						<Rich x={x + 24} y={512} segs={[{t: 'V_m = ', c: INK}, {t: i === 0 ? '24.79' : '22.71', c: i === 0 ? AMB_T : SLATE_T2}, {t: ' L mol^{−1}', c: INK}]} size={40} />
						<GasWin run={runs[i]} x={x + 520} y={700} k="CO2" u={7} id={'b7' + i} fill={PAPER} frame />
						<Sx x={x + 520} y={680} text={i === 0 ? '25 °C: faster' : '0 °C: slower, more fit'} size={30} color={INK} weight={700} at={-1000} />
					</g>
				);
			})}
			{/* the working is written on its cue; each boxed result (and its tick) on its spoken number */}
			{[{x: 110, vm: '24.79', res: '0.200 mol', at: K7.thats, num: K7.r200}, {x: 994, vm: '22.71', res: '0.218 mol', at: K7.its, num: K7.r218}].map((r, i) => {
				const segs: Seg[] = [{t: 'n = 4.96 ÷ ' + r.vm + ' = '}, {t: r.res, c: TEAL_T, at: r.num}];
				return (
					<g key={i}>
						<Framed x={r.x} y={604} segs={segs} at={r.at} size={44} tick={false} />
						<TickMark x={r.x + richW(segs, 44) + 44 * 0.9 + 44 * 0.55} y={604 - 44 * 0.33} at={r.num + 10} />
					</g>
				);
			})}
			<PenRing cx={110 + 22 + richW([{t: 'n = 4.96 ÷ '}], 44) + 60} cy={589} rx={80} ry={36} at={K7.its + 20} color={NAVY_T} />
			<PenRing cx={994 + 22 + richW([{t: 'n = 4.96 ÷ '}], 44) + 60} cy={589} rx={80} ry={36} at={K7.its + 26} color={NAVY_T} />
			<Tag x={130} y={700} t="conditions pick the Vm" at={K7.its + 30} color={NAVY_T} size={42} />
			<Tag x={130} y={790} t="same volume, more moles" at={K7.same} color={TEAL_T} size={40} />
			<Tag x={130} y={845} t="colder particles push less," at={K7.colder} color={INK} size={38} />
			<Tag x={130} y={895} t="so more of them fit" at={K7.fit} color={INK} size={38} />
			{void K7.so}{void K7.at25}{void K7.at0}
		</SVG>
	);
};

// ---------- 8. volume ratios ----------
const K8 = K('volume-ratios', {short: 'gives a shortcut', inN: 'In N two', coeff: 'the coefficients are', since: 'since equal volumes', vol: 'volume ratios too', ten: 'Ten litres of', thirty: 'thirty litres of', twenty: 'twenty litres of', only: 'But only for', solid: 'A solid or', ratio: 'a volume ratio'});
const EQ8: Seg[] = [{t: 'N_2(g) + 3H_2(g) → 2NH_3(g)'}];
export const SceneRatios: React.FC = () => {
	const f = useCurrentFrame();
	const es = 64, ex = 960 - richW(EQ8, es) / 2, ey = 340;
	const xs = [ex, ex + richW([{t: 'N_2(g) + '}], es), ex + richW([{t: 'N_2(g) + 3H_2(g) → '}], es)];
	const lbl = ['1', '3', '2'];
	const BW = 200, BH = 170, by = 520;
	const blocks: {x: number; fill: string; t: string; at: number}[] = [
		{x: 120, fill: '#8fb2db', t: 'N_2', at: K8.ten},
		{x: 420, fill: '#ffffff', t: 'H_2', at: K8.thirty}, {x: 630, fill: '#ffffff', t: 'H_2', at: K8.thirty + 4}, {x: 840, fill: '#ffffff', t: 'H_2', at: K8.thirty + 8},
		{x: 1180, fill: '#cfc6e8', t: 'NH_3', at: K8.twenty}, {x: 1390, fill: '#cfc6e8', t: 'NH_3', at: K8.twenty + 4},
	];
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<Rich x={ex} y={ey} segs={EQ8} size={es} at={-1000} />
			{xs.map((x, i) => (
				<g key={i}>
					<rect x={x - 8} y={ey - es * 0.95} width={i === 0 ? 30 : es * 0.62} height={es * 1.25} rx={8} fill="none" stroke={TEAL_T} strokeWidth={4} opacity={prog(f, K8.coeff + i * 6, 10)} />
					<Sx x={x + 8} y={ey + 64} text={'mol ' + lbl[i]} size={32} color={TEAL_T} anchor="middle" weight={800} at={K8.coeff + i * 6} />
					<Sx x={x + 8} y={ey + 108} text={'vol ' + lbl[i]} size={32} color={SLATE_T2} anchor="middle" weight={800} at={K8.vol + i * 6} />
				</g>
			))}
			{blocks.map((b, i) => <Fade key={i} at={b.at}><Block x={b.x} y={by} w={BW} h={BH} fill={b.fill} label={'10 L ' + b.t} size={36} /></Fade>)}
			<Sx x={370} y={by + 100} text="+" size={64} color={INK} anchor="middle" weight={800} at={K8.thirty} />
			<Sx x={1110} y={by + 100} text="→" size={64} color={INK} anchor="middle" weight={800} at={K8.twenty} />
			<Sx x={220} y={by + BH + 56} text="10 L" size={44} color={SLATE_T2} anchor="middle" weight={800} at={K8.ten} />
			<Sx x={730} y={by + BH + 56} text="30 L" size={44} color={SLATE_T2} anchor="middle" weight={800} at={K8.thirty} />
			<Sx x={1390} y={by + BH + 56} text="20 L" size={44} color={SLATE_T2} anchor="middle" weight={800} at={K8.twenty} />
			<Tag x={1620} y={by + 100} t="same T and P" at={K8.only} color={NAVY_T} size={40} />
			<Rich x={200} y={850} segs={[{t: 'CaCO_3(s) → CaO(s) + CO_2(g)'}]} size={40} at={K8.solid} weight={700} />
			<Chip x={900} y={812} segs={[{t: '1 L of CaCO_3 → 1 L of CO_2'}]} at={K8.solid + 10} size={36} color={RED_T} strike={K8.ratio - 10} />
			<Tag x={1440} y={860} t="gases only" at={K8.ratio} color={RED_T} size={46} />
			{void K8.short}{void K8.since}{void smooth}{void lerp}
		</SVG>
	);
};

// ---------- 9. particles, not atoms ----------
const K9 = K('particles-not-atoms', {rem: 'So remember', careful: 'Just be careful', particles: "It's particles", molecules: 'which means molecules', helium: 'gases like helium', litre: 'A litre of oxygen', each: 'but each oxygen', twice: 'twice as many'});
export const AID16: Seg[] = [{t: 'Same T, same P, ', c: NAVY_T}, {t: 'same V: ', c: SLATE_T2}, {t: 'same number.', c: TEAL_T}];
export const MemoryCard16: React.FC<{x: number; y: number; w: number; h: number; size?: number; at?: number}> = ({x, y, w, h, size = 56, at = -1000}) => (
	<Fade at={at}>
		<rect x={x} y={y} width={w} height={h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
		<Sx x={x + 26} y={y + 40} text="memory aid" size={30} color={INK} hand at={-1000} />
		<Rich x={x + w / 2} y={y + h / 2 + size * 0.5} segs={AID16} size={size} anchor="middle" hand weight={700} />
	</Fade>
);
const CFG9: BoxConfig[] = [
	{seed: 91, frames: dur('particles-not-atoms'), w: 200, h: 418, species: [{id: 'g', r: 6, mass: 32}], initial: [{species: 'g', count: 6}], speed: 14},
	{seed: 93, frames: dur('particles-not-atoms'), w: 200, h: 418, species: [{id: 'g', r: 6, mass: 4}], initial: [{species: 'g', count: 6}], speed: 14},
];
export const SceneAtoms: React.FC = () => {
	const f = useCurrentFrame();
	const runs = CFG9.map(c => useRun(c));
	const split = prog(f, K9.each + 20, 16) * (1 - prog(f, K9.each + 120, 16));
	const atoms = prog(f, K9.each + 20, 12);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<MemoryCard16 x={160} y={190} w={1600} h={180} at={K9.rem} />
			{[0, 1].map(i => {
				const cx = i === 0 ? 420 : 1180;
				return (
					<g key={i}>
						<JarGas cx={cx} bottom={900} h={480} run={runs[i]} k={i === 0 ? 'O2' : 'He'} u={10} id={'j9' + i} split={i === 0 ? split : 0} />
						<Rich x={cx} y={404} segs={[{t: i === 0 ? 'O_2, 1 L' : 'He, 1 L'}]} size={44} anchor="middle" />
						<Sx x={cx + 170} y={560} text="6 particles" size={40} color={TEAL_T} weight={800} at={K9.particles} />
						<Sx x={cx + 170} y={620} text={i === 0 ? '(molecules)' : '(atoms)'} size={34} color={INK} weight={700} at={i === 0 ? K9.molecules : K9.helium} />
						<g opacity={atoms}><Sx x={cx + 170} y={720} text={i === 0 ? '12 atoms' : '6 atoms'} size={48} color={i === 0 ? LOW_T : AMB_T} weight={800} at={-1000} /></g>
					</g>
				);
			})}
			<Tag x={560} y={940} t="same number of particles, not atoms" at={K9.twice} color={INK} size={40} />
			{void K9.careful}{void K9.litre}{void JAR}{void TickMark}{void PenArrow}
		</SVG>
	);
};
