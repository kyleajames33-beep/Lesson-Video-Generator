// Y11 Chem M1 V27 scenes 6 to 10: the iodine prediction (3 s countdown); iodine in hexane (dispersion for dispersion,
// the violet layer, like dissolves like); molecules with both kinds of part (methanol against hexan-1-ol, the chain
// slider C1 to C6 with its solubility readout); a guide, not a law (NaCl against AgCl bars, the AgCl lens where no ion
// lifts); the memory line with the two-step check and the mixing lens.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {AGCL_GL, ALC, I2TUBE, K, NACL_GL, RATIO_NA_AG, SRC_SOL, fmtThousands, hold, pw, solText} from './common';
import type {PDef} from './common';
import {
	Arm, CARD_F, Chain2, Chip, Cloud, Countdown, DISP_S, DISP_T, FLine, FORM_T, Fade, GIVE_T, HAL_D, HB_S, HB_T, Heading, INK, Ion2, Ledger, Lens, Net3, PenArrow, PenRing, Plate,
	RED_T, Readout, SolBar, Sx, Water2, Write, chainEnd, chainPts, clamp01, clearOf, diatomic, faceAngle, lerp, lerpAngle, prog, smooth,
} from './parts';

const SVG: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; o?: number}> = ({p, cx, bottom, h, at = -1000, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={bottom - h} h={h} at={at} o={o} />;
const I2 = diatomic('I', HAL_D.I);
/** Small flat I2 (two violet balls). */
const I2s: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => {
	const dx = Math.cos(a) * 22 * s, dy = Math.sin(a) * 22 * s;
	return (
		<g>
			<line x1={x - dx} y1={y - dy} x2={x + dx} y2={y + dy} stroke={INK} strokeWidth={5} />
			<circle cx={x - dx} cy={y - dy} r={18 * s} fill="#6b3fa0" stroke={INK} strokeWidth={2.5} />
			<circle cx={x + dx} cy={y + dy} r={18 * s} fill="#6b3fa0" stroke={INK} strokeWidth={2.5} />
		</g>
	);
};
const WATS: [number, number, number][] = [[-90, -80, 0.3], [40, -110, 2.0], [110, -10, 4.2], [-120, 40, 5.0], [0, 20, 1.3], [80, 100, 3.3], [-50, 120, 2.6]];
const HEXS: [number, number, number][] = [[-130, -90, 0.2], [-110, 10, -0.15], [-140, 110, 0.25]];

// ---------- 6. prediction ----------
const K6 = K('prediction', {quick: 'Quick prediction', iodine: 'Iodine, I two', will: 'Will it dissolve', think: 'Have a think'});
export const ScenePrediction: React.FC = () => {
	const f = useCurrentFrame();
	const h = hold('prediction');
	return (
		<SVG>
			<Heading text="Quick prediction" at={0} />
			<Chip x={560} y={196} segs={[{t: 'I_2: water or hexane?'}]} at={K6.quick} size={44} />
			<Lens id="v27l6w" cx={420} cy={560} r={210} fill="#eef5fb">
				{WATS.map(([x, y], i) => WATS.map(([x2, y2], j) => (j > i && Math.hypot(x - x2, y - y2) < 140 ? <FLine key={i + '-' + j} a={[420 + x + (x2 - x) * 0.3, 560 + y + (y2 - y) * 0.3]} b={[420 + x + (x2 - x) * 0.7, 560 + y + (y2 - y) * 0.7]} color={HB_S} width={4} /> : null)))}
				{WATS.map(([x, y, a], i) => <Water2 key={i} x={420 + x} y={560 + y} a={a} />)}
			</Lens>
			<Lens id="v27l6h" cx={1500} cy={560} r={210} fill="#fbf7ee">
				{HEXS.map(([x, y, a], i) => <Chain2 key={i} x={1500 + x} y={560 + y} n={6} ang={a} step={46} r={10} />)}
			</Lens>
			<Sx x={420} y={820} text="water (polar)" size={40} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={1500} y={820} text="hexane (non-polar)" size={40} color={INK} anchor="middle" weight={800} at={-1000} />
			<Cloud cx={960} cy={500} rx={170} ry={95} />
			<Net3 net={I2} v={{cx: 960, cy: 500, u: 70, yaw: 0, pitch: 0}} rScale={0.85} />
			<Sx x={960} y={650} text="I_2: non-polar" size={40} color={INK} anchor="middle" weight={800} at={K6.iodine} />
			<Countdown start={h.startFrame} end={h.endFrame} x={960} y={790} r={56} ringFrom={K6.think} />
			{void K6.will}{void f}
		</SVG>
	);
};

// ---------- 7. iodine: a fair trade ----------
const K7 = K('iodine', {hexane: 'Hexane. Iodine', so: 'and so do hexane', when: 'When iodine dissolves', violet: 'turns violet', water: 'In water, iodine', idea: "That's the idea", like: 'like dissolves like', polar: 'Polar solutes', solvents: 'in non-polar solvents'});
const LI = {cx: 1060, cy: 590, r: 250};
export const SceneIodine: React.FC = () => {
	const f = useCurrentFrame();
	const mix = smooth(prog(f, K7.when, 60));
	const I2P: [number, number, number][] = [[880, 430, 0.3], [960, 520, 1.8], [1150, 450, 0.9], [1220, 620, 2.4], [1000, 700, 0.2]];
	const start: [number, number][] = [[900, 700], [990, 700], [1080, 700], [945, 750], [1035, 750]];
	const HX: [number, number, number][] = [[840, 360, 0.2], [1040, 380, -0.1], [880, 600, 0.15], [1120, 540, -0.2], [940, 470, 0.05]];
	return (
		<SVG>
			<Heading text="Iodine: a fair trade" at={0} />
			<PB p={I2TUBE} cx={250} bottom={810} h={470} />
			<PenRing cx={250} cy={810 - 470 * 0.62} rx={90} ry={70} at={K7.violet + 10} color={DISP_T} />
			<Ledger rows={[{give: 'dispersion (I_2, hexane)', form: 'dispersion (I_2–hexane)', tilt: 0, verdict: 'a fair trade', verdictColor: FORM_T, at: K7.when}]} />
			<Lens id="v27l7" cx={LI.cx} cy={LI.cy} r={LI.r} fill="#fbf7ee">
				<g transform="translate(0,30)">
				{HX.map(([x, y, a], i) => <Chain2 key={i} x={x - 60} y={y} n={6} ang={a} step={38} r={9} />)}
				{I2P.map(([x, y, a], i) => {
					const X = lerp(start[i][0], x, mix), Y = lerp(start[i][1], y, mix);
					return (
						<g key={i}>
							<FLine a={[X - 40, Y - 30]} b={[X - 70, Y - 56]} color={DISP_S} o={mix} width={5} />
							<FLine a={[X + 40, Y + 26]} b={[X + 70, Y + 52]} color={DISP_S} o={mix} width={5} />
							<I2s x={X} y={Y} a={a * mix} />
						</g>
					);
				})}
				</g>
			</Lens>
			<Write x={1360} y={360 + 0} text="hexane layer: violet" at={K7.violet} size={40} color="#6b3fa0" />
			<Sx x={1360} y={404} text="(iodine dissolved)" size={32} color="#6b3fa0" weight={800} at={K7.violet + 10} />
			<Write x={1360} y={480} text="water layer: pale" at={K7.water} size={40} color={INK} />
			<Sx x={1360} y={524} text="(only slightly)" size={32} color={INK} weight={800} at={K7.water + 10} />
			<Write x={1360} y={630} text="dispersion for" at={K7.when + 20} size={42} color={DISP_T} />
			<Write x={1360} y={676} text="dispersion" at={K7.when + 26} size={42} color={DISP_T} />
			<Chip x={1360} y={740} segs={[{t: 'like dissolves like'}]} at={K7.like} size={40} />
			<Sx x={96} y={880} text="polar and ionic solutes → polar solvents (water)" size={36} color={HB_T} weight={800} at={K7.polar} />
			<Sx x={96} y={926} text="non-polar solutes → non-polar solvents (hexane)" size={36} color={DISP_T} weight={800} at={K7.solvents - 30} />
			<Sx x={1820} y={926} text="hexane is flammable: fume cupboard, no flames" size={26} color={INK} anchor="end" weight={700} at={-1000} />
			{void K7.hexane}{void K7.so}{void K7.idea}{void I2}{void Net3}
		</SVG>
	);
};

// ---------- 8. molecules with both kinds of part ----------
const K8 = K('two-part-molecules', {what: 'What about a', methanol: 'Methanol has', miscible: "it's miscible", hexanol: 'Hexan-one-ol has', water: 'a litre of water', watch: 'Watch the chain', grows: 'As the non-polar', soluble: 'less soluble'});
export const SceneTwoPart: React.FC = () => {
	const f = useCurrentFrame();
	const t0 = K8.watch + 20, t1 = Math.max(t0 + 120, K8.grows + 20);
	const step = Math.min(5, Math.max(0, Math.floor(((f - t0) / (t1 - t0)) * 6)));
	const n = f < t0 ? 1 : step + 1;
	const alc = ALC[n - 1];
	const LW = {cx: 1520, cy: 520, r: 220};
	const mix = smooth(prog(f, K8.miscible - 10, 50));
	const meoh: [number, number, number][] = [[1440, 420, 0.4], [1580, 560, -0.5], [1480, 640, 0.2]];
	const mpts = meoh.flatMap(([x, y, a]) => chainPts(lerp(LW.cx + 300, x, mix), y, 1, a, 36, true));
	return (
		<SVG>
			<Heading text="Molecules with both kinds of part" at={0} />
			<Chain2 x={130} y={330} n={1} oh ohRing={prog(f, K8.methanol, 12)} step={40} r={11} />
			<Sx x={300} y={342} text="methanol: miscible (mixes in any amount)" size={34} color={INK} weight={800} at={K8.miscible} />
			<Chain2 x={130} y={460} n={6} oh ohRing={prog(f, K8.hexanol, 12)} step={40} r={11} />
			<Sx x={460} y={472} text="hexan-1-ol: about 6 g per litre (25 °C)" size={34} color={INK} weight={800} at={K8.water} />
			<Sx x={460} y={512} text="PubChem" size={26} color={INK} weight={700} at={K8.water + 10} />
			<Lens id="v27l8" cx={LW.cx} cy={LW.cy} r={LW.r} fill="#eef5fb">
				{WATS.map(([x, y, a], i) => <Water2 key={i} x={LW.cx + x * 1.1} y={LW.cy + y * 1.1} a={a} s={0.9} o={clearOf([LW.cx + x * 1.1, LW.cy + y * 1.1], mpts, 50)} />)}
				{meoh.map(([x, y, a], i) => {
					const X = lerp(LW.cx + 300, x, mix), Y = y;
					const e = chainEnd(X, Y, 1, a, 36);
					return (
						<g key={i}>
							<Chain2 x={X} y={Y} n={1} oh step={36} r={10} ang={a} />
							<FLine a={[e[0] + 8, e[1] + 14]} b={[e[0] + 40, e[1] + 52]} color={HB_S} o={mix} width={5} />
						</g>
					);
				})}
			</Lens>
			<Sx x={LW.cx} y={LW.cy + LW.r + 50} text="methanol mixing into water" size={32} color={INK} anchor="middle" weight={800} at={K8.miscible} />
			{/* the chain slider */}
			<Chain2 x={130} y={660} n={n} oh ohRing={1} step={46} r={12} />
			<Sx x={96} y={770} text="carbons in the chain" size={30} color={INK} weight={800} at={-1000} />
			<rect x={96} y={793} width={500} height={14} rx={7} fill="#e9e1d1" stroke={INK} strokeWidth={2.5} />
			{ALC.map((a, i) => <Sx key={a.n} x={96 + (500 * i) / 5} y={850} text={`C${a.n}`} size={30} color={INK} anchor="middle" weight={800} at={-1000} />)}
			<circle cx={96 + (500 * (n - 1)) / 5} cy={800} r={17} fill={CARD_F} stroke={DISP_S} strokeWidth={5} />
			<Readout x={700} y={640} w={560} text={solText(alc.gL)} label={`${alc.name}: solubility in water (about 25 °C)`} size={44} color={FORM_T} frame={FORM_T} />
			<Sx x={700} y={760} text="values from different sources and temperatures" size={26} color={INK} weight={700} at={-1000} />
			<Write x={700} y={850} text="bigger non-polar part → less soluble in water" at={K8.soluble} size={44} color={INK} />
			<Write x={130} y={590} text="chain takes over" at={K8.grows} size={42} color={DISP_T} />
			{void K8.what}{void clamp01}
		</SVG>
	);
};

// ---------- 9. a guide, not a law ----------
const K9 = K('guide-not-law', {guide: 'a useful guide', silver: 'Silver chloride is', yet: 'Yet only about', chloride: 'grams of sodium chloride', ions: 'Its ions hold', apart: 'pulling them apart', so: 'So for any', formed: 'broken and formed'});
export const SceneGuide: React.FC = () => {
	const f = useCurrentFrame();
	const LA = {cx: 1360, cy: 540, r: 210};
	const turn = smooth(prog(f, K9.apart - 30, 30));
	const ag: {k: 'Ag' | 'Cl'; x: number; y: number}[] = Array.from({length: 8}, (_, n) => ({k: ((n % 4 + Math.floor(n / 4)) % 2 === 0 ? 'Ag' : 'Cl') as 'Ag' | 'Cl', x: LA.cx - 100 + (n % 4) * 64, y: LA.cy + 60 + Math.floor(n / 4) * 62}));
	const ws: [number, number, number][] = [[LA.cx - 130, LA.cy - 60, 0.4], [LA.cx - 30, LA.cy - 90, 2.3], [LA.cx + 70, LA.cy - 60, 4.4], [LA.cx + 160, LA.cy - 10, 1.0], [LA.cx - 60, LA.cy - 10, 3.0]];
	const tgt = ag[0]; // the Ag+ cation: water turns oxygen-first toward it (scene 3's rule)
	return (
		<SVG>
			<Heading text="A guide, not a law" at={0} />
			<Ledger rows={[{give: 'Ag^{+}–Cl^{−} (held very tightly)', form: 'ion–dipole (not enough)', tilt: -1, verdict: 'barely dissolves', verdictColor: RED_T, at: K9.ions}]} />
			<SolBar x={300} base={850} w={170} h={420} color="#bcd7ee" label="NaCl" sub={`about ${NACL_GL} g per litre of water`} at={K9.yet - 10} brk />
			<SolBar x={700} base={850} w={170} h={4} color="#c9ccd1" label="AgCl" sub={`about ${AGCL_GL} g per litre`} at={K9.yet} />
			<path d={`M520,${850 - 420} Q600,640 680,846`} fill="none" stroke={INK} strokeWidth={4} opacity={prog(f, K9.chloride + 10, 12)} />
			<Write x={560} y={600} text={`×${fmtThousands(RATIO_NA_AG)}`} at={K9.chloride + 16} size={44} color={INK} />
			<Sx x={96} y={930} text={SRC_SOL} size={26} color={INK} weight={700} at={K9.chloride} />
			<Lens id="v27l9" cx={LA.cx} cy={LA.cy} r={LA.r} fill="#eef5fb">
				{ag.map((a, i) => <Ion2 key={i} k={a.k} x={a.x} y={a.y} s={0.9} />)}
				{ws.map(([x, y, a], i) => <Water2 key={i} x={x} y={y} a={lerpAngle(a, faceAngle(x, y, tgt.x, tgt.y, false), turn)} s={0.9} />)}
			</Lens>
			<Sx x={LA.cx} y={800} text="water turns toward it, no ion lifts off" size={32} color={INK} anchor="middle" weight={800} at={K9.apart} />
			<Chip x={1000} y={840} segs={[{t: 'all ionic compounds dissolve in water'}]} at={K9.so} size={32} color={RED_T} strike={K9.formed + 6} />
			<Write x={1060} y={950 - 14} text="a guide, not a law" at={K9.formed + 14} size={42} color={RED_T} />
			{void K9.guide}{void K9.silver}{void GIVE_T}{void PenArrow}
		</SVG>
	);
};

// ---------- 10. one line to remember ----------
const K10 = K('memory-line', {here: "here's a line", trade: 'Dissolving is a trade', fair: 'trade is fair', first: "That's a first", mix: 'when they mix'});
export const AID27 = 'Dissolving is a trade: like dissolves like because the trade is fair.';
export const SceneMemory: React.FC = () => {
	const f = useCurrentFrame();
	const sp = smooth(prog(f, K10.mix - 20, 60));
	const A: [number, number][] = [[-50, -30], [-30, 20], [-60, 40], [-20, -50]], B: [number, number][] = [[50, -20], [30, 40], [60, 10], [20, -60]];
	return (
		<SVG>
			<Heading text="A line to keep" at={0} />
			<Arm cx={230} cy={330} tilt={0} w={220} />
			<Sx x={230} y={430} text="a fair trade" size={34} color={FORM_T} anchor="middle" weight={800} at={-1000} />
			<Fade at={K10.trade}>
				<rect x={400} y={260} width={1420} height={150} rx={22} fill={CARD_F} stroke={INK} strokeWidth={5} />
				<Write x={440} y={356} text={AID27} at={K10.trade} size={50} color={INK} cps={Math.max(14, (AID27.length * 30) / Math.max(30, K10.fair + 20 - K10.trade))} />
			</Fade>
			<Sx x={140} y={540} text="1  strongest attractions in the solute? in the solvent?" size={38} color={INK} weight={800} at={K10.first} />
			<Sx x={140} y={610} text="2  about as strong back when mixed? first prediction: dissolves" size={38} color={INK} weight={800} at={K10.first + 14} />
			<Lens id="v27l10" cx={1680} cy={770} r={120}>
				{A.map(([x, y], i) => <circle key={'a' + i} cx={1680 - 40 + x * lerp(1, 0.2, sp) + i * 28 * sp} cy={770 + y} r={14} fill={HB_S} stroke={INK} strokeWidth={2} />)}
				{B.map(([x, y], i) => <circle key={'b' + i} cx={1680 + 40 + x * lerp(1, 0.2, sp) - i * 28 * sp} cy={770 + y} r={14} fill={DISP_S} stroke={INK} strokeWidth={2} />)}
			</Lens>
			<Sx x={1180} y={782} text="mixing itself helps" size={36} color={INK} weight={800} at={K10.mix} />
			{[['salt + water: a fair trade → dissolves', FORM_T], ['oil + water: a bad trade → separate layer', RED_T], ['I_2 + hexane: a fair trade → dissolves', FORM_T]].map(([t, col], i) => (
				<Chip key={i} x={140} y={680 + i * 76} segs={[{t, c: col}]} at={i * 6} size={32} color={col} />
			))}
			{void K10.here}{void K10.trade}{void HB_T}{void Ion2}
		</SVG>
	);
};
