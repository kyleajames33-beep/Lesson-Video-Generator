// Y11 Chem M2 V14 scenes 1 to 5: the hook (opens on chem-y11-m2-v13's real final frame, imported read-only: "about"
// is struck, the stopper comes off, the pipette draws a 20.00 mL aliquot, the moles row is framed, ten drawn carbonate
// tokens, three answer chips); double, and the idea (the 1 : 2 token match, the burette with "V(acid) = ?", the gloss);
// the set-up (pipette into the conical flask on the tile, the burette filled through a funnel, the initial reading, the
// titre strip); the endpoint (methyl orange, the acid-added scrubber on usePour, carbonate left, the token lens, the
// orange flash, the lasting orange, the red overshoot); titres you can trust (four runs, the table, the average).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {usePour} from '../../sims/titration-views';
import {EqBox, HCL13, HCL_CARD, HCL_LABEL, HCL_LV, EXACT13, LAB13, PIP13, STD13, V13_NEXT} from '../chem-y11-m2-v13/final';
import {LABEL12} from '../chem-y11-m2-v12/final';
import {CASE, DROPB, K, MENISCUS, carbLeft, hold} from './common';
import {
	AMB_T, Beaker, Burette, Chip, CONC_C, Countdown, Dropper, DropFall, Fade, Flask, FlaskSt, Framed, Funnel, GaugeTR, Gloss, HEAD13, HEAD14, INK, LOW_C, LabelCard, Lens, MOL_C, NAVY_T,
	PAPER, PB, PenRing, Pip, RED_T, Readout, Rich, Sx, SVG, Tag, Tile, TokenMatch, Carb, VOL_C, Write, burAt, burPt, kf, lerp, prog, richW, smooth, vfLevel, vfm,
} from './parts';

const ILL: React.FC<{x: number; y: number; at?: number}> = ({x, y, at = -1000}) => <Sx x={x} y={y} text="illustrative data" size={28} color={INK} weight={700} at={at} />;

// ---------- 1. hook and prediction ----------
const K1 = K('hook-prediction', {here: "Here's the technician's", about: 'but about', our: 'Our standard can', suppose: 'Suppose we take', twenty: 'twenty point zero', thats: "That's two point", quick: 'Quick prediction', same: 'the same,', double: 'double,', half: 'or half'});
export const S1F = vfm(300, 920, 500);
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const g = smooth(prog(f, 0, 30));
	const sm = vfm(300, lerp(880, 920, g), lerp(540, 500, g));
	const off = smooth(prog(f, K1.suppose, 30));
	const stop: [number, number] | 'on' = off > 0 ? [160 * off, 501 * off - Math.sin(Math.PI * off) * 60] : 'on';
	const T = K1.twenty;
	const tx = kf(f, [[0, PIP13.tx], [T - 30, PIP13.tx], [T, 300]]);
	const ty = kf(f, [[0, PIP13.ty], [T - 30, PIP13.ty], [T, S1F.Y(600)]]);
	const len = kf(f, [[0, PIP13.len], [T - 30, PIP13.len], [T, 360]]);
	const fill = kf(f, [[T + 4, 0], [T + 40, 0.74], [T + 60, 0.68]]);
	const cardStrike = prog(f, K1.about, 10);
	const h = hold('hook-prediction');
	return (
		<SVG>
			<g opacity={1 - prog(f, 0, 16)}><Sx x={96} y={150} text={HEAD13} size={60} color={INK} hand weight={700} at={-1000} /></g>
			<Write x={96} y={150} text={HEAD14} at={14} size={56} color={INK} cps={40} />
			<GaugeTR nLock={1} vLock={1} />
			<Flask m={sm} lv={vfLevel(1)} stopper={stop} />
			<LabelCard x={LAB13.x} y={lerp(LAB13.y, 690, g)} w={LAB13.w} lines={LABEL12} size={LAB13.size} />
			<Beaker m={HCL13} lv={HCL_LV} />
			<LabelCard x={HCL_CARD.x} y={HCL_CARD.y} w={HCL_CARD.w} lines={HCL_LABEL} size={HCL_CARD.size} />
			<line x1={HCL_CARD.x + 18} y1={HCL_CARD.y + 98} x2={HCL_CARD.x + 18 + 260 * cardStrike} y2={HCL_CARD.y + 86} stroke={RED_T} strokeWidth={6} strokeLinecap="round" />
			<Tag x={HCL_CARD.x} y={HCL_CARD.y + 290} t="not good enough" at={K1.about + 6} color={CONC_C} size={40} />
			<Chip x={EXACT13.x} y={EXACT13.y} segs={[{t: 'exact c = ?'}]} at={-1000} size={40} color={AMB_T} fill="#fbefd9" />
			<EqBox />
			<Pip tx={tx} ty={ty} len={len} fill={fill} />
			<g opacity={1 - prog(f, 0, 18)}>
				<rect x={440} y={884} width={richW([{t: V13_NEXT}], 34) + 64} height={58} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={472} y={925} text={V13_NEXT} size={34} color={NAVY_T} weight={800} at={-1000} />
			</g>
			<Tag x={96} y={330} t="20.00 mL" at={T + 50} color={VOL_C} size={44} />
			<Framed x={430} y={430} segs={[{t: 'n(Na_2CO_3) = 0.1003 × 0.02000 = '}, {t: '2.006 × 10^{−3} mol', c: MOL_C}]} at={K1.thats} size={42} />
			<g opacity={prog(f, K1.thats + 14, 14)}>
				<rect x={440} y={490} width={520} height={150} rx={16} fill="#eef6fc" stroke={INK} strokeWidth={3} />
				<TokenMatch x={450} y={500} w={500} h={130} paired={0} r={22} />
				<Sx x={440} y={676} text="drawn tokens: 10 (illustrative)" size={28} color={INK} weight={700} at={-1000} />
			</g>
			<Write x={440} y={740} text="moles of acid that react with all of it?" at={K1.quick} size={40} color={INK} />
			<Chip x={440} y={780} segs={[{t: 'the same'}]} at={K1.same} size={44} color={INK} />
			<Chip x={680} y={780} segs={[{t: 'double'}]} at={K1.double} size={44} color={INK} />
			<Chip x={890} y={780} segs={[{t: 'half'}]} at={K1.half} size={44} color={INK} />
			{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1700} y={820} r={50} /> : null}
			{void K1.here}{void K1.our}{void STD13}
		</SVG>
	);
};

// ---------- 2. double, and the idea ----------
const K2 = K('double-idea', {double: 'Double', each: 'each sodium carbonate', twice: 'twice the', key: "That's the key", measure: 'If we measure', what: 'what volume of', know: 'we know the', rest: 'does the rest', measuring: 'Measuring how much'});
const BT2: [number, number] = [1700, 720];
export const SceneDouble: React.FC = () => {
	const f = useCurrentFrame();
	const paired = 10 * smooth(prog(f, K2.each, K2.twice + 30 - K2.each));
	const eqW = richW([{t: 'Na_2CO_3 + 2HCl → 2NaCl + H_2O + CO_2'}], 48) + 70;
	const x2 = 900 - eqW / 2 + 35 + richW([{t: 'Na_2CO_3 + '}], 48);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD14} size={56} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<PenRing cx={1648} cy={260} rx={190} ry={90} at={K2.rest} color={CONC_C} />
			<EqBox />
			<PenRing cx={x2 + 14} cy={316} rx={30} ry={34} at={K2.each} color={LOW_C} />
			<Chip x={96} y={196} segs={[{t: 'double'}]} at={0} size={40} color={INK} />
			<rect x={120} y={420} width={1000} height={380} rx={20} fill="#eef6fc" stroke={INK} strokeWidth={3} />
			<TokenMatch x={140} y={430} w={960} h={360} paired={paired} r={34} />
			<Tag x={120} y={850} t="1 : 2   two acid per carbonate" at={K2.each + 20} color={LOW_C} size={44} />
			<Fade at={0}>
				<Carb x={1180} y={460} r={18} />
				<Sx x={1210} y={472} text="Na₂CO₃" size={32} color={INK} weight={800} at={-1000} />
				<circle cx={1180} cy={520} r={12} fill="#c8443a" stroke={INK} strokeWidth={2} />
				<Sx x={1210} y={532} text="HCl" size={32} color={INK} weight={800} at={-1000} />
			</Fade>
			<Burette tx={BT2[0]} ty={BT2[1]} bh={360} reading={0.5} />
			<Chip x={1160} y={590} segs={[{t: 'V(acid) = ?', c: VOL_C}]} at={K2.what} size={40} color={VOL_C} />
			<Sx x={1160} y={720} text="n(acid): from the ratio" size={30} color={MOL_C} weight={800} at={K2.know} />
			<Gloss x={1160} y={820} term="titration" lines={['measuring how much of one solution', 'reacts with a known amount of another']} at={K2.measuring} color={INK} size={30} w={660} />
			{void K2.double}{void K2.key}{void K2.measure}
		</SVG>
	);
};

// ---------- 3. the set-up ----------
const K3 = K('set-up', {here: "Here's the set-up", pip: 'A pipette delivers', conical: 'a conical flask', spill: 'without spilling', acid: 'The acid goes', burette: 'a burette', marked: 'marked so you', read: 'You read it', diff: 'the difference is', titre: 'called the titre'});
export const RIG3 = {tx: 600, ty: 630, bh: 500, fh: 260};
export const SceneSetup: React.FC = () => {
	const f = useCurrentFrame();
	const fb = RIG3.ty + 16 + RIG3.fh;
	const pipO = 1 - prog(f, K3.acid - 30, 16);
	const pFill = kf(f, [[K3.pip, 0.68], [K3.pip + 90, 0.015]]);
	const bIn = smooth(prog(f, K3.acid - 10, 30));
	const reading = kf(f, [[0, 52], [K3.burette + 20, 52], [K3.burette + 80, CASE.init]]);
	const b = burAt(RIG3.tx, RIG3.ty, RIG3.bh);
	const top = burPt(b.x, b.y, RIG3.bh, 1145, 200);
	const fun = prog(f, K3.burette, 10) * (1 - prog(f, K3.burette + 90, 12));
	const rock = f > K3.spill && f < K3.spill + 30 ? Math.sin((f - K3.spill) / 4) * 5 : 0;
	const lens = prog(f, K3.read, 14);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD14} size={56} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<g transform={`translate(${(1 - bIn) * 520},0)`}>
				<Burette tx={RIG3.tx} ty={RIG3.ty} bh={RIG3.bh} reading={reading} bench={fb} />
				<g opacity={fun}><Funnel tip={[top[0] + 4, top[1] + 30]} k={0.06} /></g>
			</g>
			<Tile cx={RIG3.tx} bottom={fb} fh={RIG3.fh} />
			<g transform={`rotate(${rock},${RIG3.tx},${fb})`}><FlaskSt cx={RIG3.tx} bottom={fb} h={RIG3.fh} s={{empty: 1 - prog(f, K3.pip + 30, 20), clear: prog(f, K3.pip + 30, 20)}} /></g>
			<Pip tx={RIG3.tx} ty={fb - RIG3.fh * 0.78} len={400} fill={pFill} o={pipO} />
			<Sx x={900} y={220} text="dilute, approved solutions; glasses;" size={26} color={INK} weight={700} at={K3.here} />
			<Sx x={900} y={252} text="fill the burette below eye level" size={26} color={INK} weight={700} at={K3.here} />
			<Tag x={900} y={330} t="20.00 mL standard" at={K3.pip + 20} color={VOL_C} size={40} />
			<Gloss x={900} y={360} term="conical flask" lines={['swirl without spilling']} at={K3.spill} color={INK} size={32} />
			<Gloss x={900} y={460} term="burette" lines={['read to 0.05 mL']} at={K3.marked} color={VOL_C} size={32} />
			<Lens cx={1320} cy={700} r={170} to={[RIG3.tx + 10, burReadAt(CASE.init)]} o={lens} fill="#f6fbff">
				<PB p={MENISCUS} cx={1320} bottom={1000} h={760} />
			</Lens>
			<Readout x={1500} y={590} w={320} text="0.50 mL" color={VOL_C} label="initial reading" at={K3.read + 10} size={48} />
			<Rich x={900} y={920} segs={[{t: 'titre = final reading − initial reading', c: VOL_C}]} size={40} at={K3.diff} />
			<Tag x={1500} y={740} t="after − before" at={K3.titre} color={VOL_C} size={40} />
			{void K3.conical}
		</SVG>
	);
};
const burReadAt = (mL: number) => {
	const b = burAt(RIG3.tx, RIG3.ty, RIG3.bh);
	return burPt(b.x, b.y, RIG3.bh, 1145, 260 + (mL / 50) * 920)[1];
};

// ---------- 4. seeing the endpoint ----------
const K4 = K('endpoint', {how: 'But how do', drops: 'few drops of', methyl: 'methyl orange', yellow: 'stays yellow', run: 'Run the acid', then: 'then drop by', flashes: 'orange flashes', moment: 'The moment one', stays: 'it stays orange', endpoint: "That's the endpoint", past: 'One drop past', red: 'turns red'});
const POUR4 = [[K4.run, 0], [K4.run + 90, 15], [K4.flashes + 10, 18.75], [K4.moment + 20, 18.8]] as const;
export const SceneEndpoint: React.FC = () => {
	const f = useCurrentFrame();
	const {added, flow} = usePour(POUR4);
	const push = smooth(prog(f, K4.run - 20, 30));
	const tx = lerp(600, 520, push), ty = lerp(630, 540, push), bh = lerp(500, 440, push), fh = lerp(260, 330, push);
	const fb = ty + 16 + fh;
	const ind = prog(f, K4.methyl + 10, 16);
	const orange = prog(f, K4.moment + 22, 12);
	const left = carbLeft(added);
	const flash = f > K4.flashes && f < K4.flashes + 40 ? Math.sin(((f - K4.flashes) / 40) * Math.PI) : 0;
	const rock = flow > 1e-4 ? Math.sin(f / 5) * 3 : 0;
	const red = prog(f, K4.red, 12);
	const dropO = prog(f, K4.drops - 10, 10) * (1 - prog(f, K4.yellow - 10, 10));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD14} size={56} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Burette tx={tx} ty={ty} bh={bh} reading={CASE.init + added} flow={flow > 1e-4} bench={fb} />
			<Tile cx={tx} bottom={fb} fh={fh} />
			<g transform={`rotate(${rock},${tx},${fb})`}>
				<FlaskSt cx={tx} bottom={fb} h={fh} s={{clear: 1 - ind, yellow: ind * (1 - orange), orange}} />
				{flash > 0.01 ? <ellipse cx={tx} cy={fb - fh * 0.42} rx={fh * 0.12} ry={fh * 0.04} fill="#f08a24" opacity={0.85 * flash} /> : null}
			</g>
			<PB p={DROPB} cx={900} bottom={900} h={240} o={1 - push} />
			<Tag x={950} y={720} t="methyl orange" at={K4.methyl} out={K4.run - 10} color={AMB_T} size={40} />
			<g opacity={dropO}><Dropper tip={[tx + fh * 0.2, fb - fh - 30]} k={0.12} col={0.5} /></g>
			<DropFall x={tx + fh * 0.2} y0={fb - fh - 26} y1={fb - fh * 0.4} at={K4.drops + 20} n={3} every={14} />
			<Readout x={960} y={300} w={520} text={'acid added: ' + added.toFixed(2) + ' mL'} color={VOL_C} at={K4.run} size={44} />
			<Readout x={960} y={410} w={600} text={'carbonate left: ' + (left < 2e-6 ? '0 mol' : (left * 1000).toFixed(2) + ' × 10⁻³ mol')} color={MOL_C} at={K4.run} size={44} />
			<ILL x={960} y={540} at={K4.run} />
			<Lens cx={1500} cy={720} r={180} o={prog(f, K4.how + 60, 14) * (1 - red)} fill="#fff8d8">
				<TokenMatch x={1350} y={640} w={300} h={160} paired={10 * (1 - left / CASE.n)} r={22} />
			</Lens>
			<Tag x={960} y={620} t="slow down: drop by drop" at={K4.then} out={K4.moment} color={AMB_T} size={40} />
			<Gloss x={960} y={580} term="endpoint" lines={['the first colour change that lasts']} at={K4.stays} color={AMB_T} size={32} />
			<PenRing cx={tx} cy={fb - fh * 0.3} rx={fh * 0.42} ry={fh * 0.36} at={K4.endpoint} color="#e07a10" />
			<g opacity={red}>
				<FlaskSt cx={1500} bottom={900} h={260} s={{red: 1}} />
				<Tag x={1340} y={590} t="overshoot: too far" at={K4.red} color={RED_T} size={40} />
				<Sx x={1660} y={820} text="18.85 mL" size={36} color={VOL_C} weight={800} at={-1000} />
			</g>
			<Sx x={960} y={200} text="yellow: carbonate left; orange: all reacted" size={30} color={INK} weight={800} at={K4.yellow} />
			<Write x={960} y={300} text="How do you see when" at={0} out={K4.run - 6} size={48} color={INK} />
			<Write x={960} y={360} text="the carbonate has run out?" at={6} out={K4.run - 6} size={48} color={INK} />
			{void K4.how}{void K4.past}{void Chip}
		</SVG>
	);
};

// ---------- 5. titres you can trust ----------
const K5 = K('titres', {first: 'The first run', repeat: 'Then you repeat', agree: 'until the titres', concordant: 'called concordant', ours: 'Ours are', s75: 'seven five', s85: 'eight five', s80: 'eight zero', average: 'Their average'});
const RUNS: {i: string; f: string; t: string; at: keyof typeof K5}[] = [
	{i: '0.50', f: '20.10', t: '19.60', at: 'first'}, {i: '0.50', f: '19.25', t: '18.75', at: 's75'}, {i: '0.30', f: '19.15', t: '18.85', at: 's85'}, {i: '1.00', f: '19.80', t: '18.80', at: 's80'},
];
export const SceneTitres: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD14} size={56} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			{RUNS.map((r, i) => {
				const at = K5[r.at];
				const x = 230 + i * 300;
				return (
					<g key={i}>
						<FlaskSt cx={x} bottom={560} h={240} s={{orange: 1}} />
						<Fade at={i === 0 ? 0 : at - 20}>
						<Sx x={x} y={610} text={i === 0 ? 'rough' : 'run ' + i} size={34} color={INK} anchor="middle" weight={800} at={-1000} />
						<Sx x={x} y={660} text={r.i + ' → ' + r.f} size={32} color={VOL_C} anchor="middle" weight={700} at={-1000} />
						<Sx x={x} y={710} text={'titre ' + r.t + ' mL'} size={34} color={i === 0 ? RED_T : VOL_C} anchor="middle" weight={800} at={-1000} />
						</Fade>
					</g>
				);
			})}
			<line x1={120} y1={724} x2={340} y2={690} stroke={RED_T} strokeWidth={6} strokeLinecap="round" opacity={prog(f, K5.first + 60, 8)} />
			<Tag x={120} y={770} t="guide only" at={K5.first + 66} color={RED_T} size={40} />
			<path d="M450,740 q0,30 30,30 L1310,770 q30,0 30,-30" fill="none" stroke={VOL_C} strokeWidth={5} opacity={prog(f, K5.s80 + 10, 12)} />
			<Tag x={760} y={810} t="within 0.10 mL" at={K5.s80 + 14} color={VOL_C} size={40} />
			<Sx x={1400} y={400} text="titre table (mL)" size={32} color={INK} weight={800} at={0} />
			{RUNS.map((r, i) => <Sx key={i} x={1400} y={460 + i * 56} text={(i === 0 ? 'rough   ' : 'run ' + i + '   ') + r.t} size={40} color={i === 0 ? RED_T : VOL_C} weight={800} at={i === 0 ? 0 : K5[r.at]} />)}
			<line x1={1396} y1={466} x2={1680} y2={440} stroke={RED_T} strokeWidth={5} opacity={prog(f, K5.first + 60, 8)} />
			<Gloss x={1400} y={690} term="concordant" lines={['agree within', '0.10 mL']} at={K5.concordant} color={VOL_C} size={34} />
			<Rich x={96} y={900} segs={[{t: 'average titre = (18.75 + 18.85 + 18.80) ÷ 3'}]} size={44} at={K5.average} out={K5.average + 40} />
			<Framed x={86} y={900} segs={[{t: 'average titre = (18.75 + 18.85 + 18.80) ÷ 3 = '}, {t: '18.80 mL', c: VOL_C}]} at={K5.average + 40} size={44} />
			<ILL x={1400} y={850} />
			{void K5.repeat}{void K5.ours}
		</SVG>
	);
};
