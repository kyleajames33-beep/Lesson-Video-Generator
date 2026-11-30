// Y11 Chem M1 V18 scenes 7 to 12: gamma (the lead-shielded vial, an excited technetium nucleus whose readouts hold
// while a gamma ray leaves); the pattern (change table, the nucleus counter running the real uranium-238 chain along the
// element strip, a separate excited nucleus for gamma, the framed memory line); the human-made reaction (the cobalt-60
// source pot, a neutron joining cobalt-59) then one fission equation (a uranium-235 nucleus splitting); the missing
// particle (the tree, N-14 + n giving C-14 + p); what changes in each nucleus (four-row table); the trap (top-only
// balancing crossed, the correct line framed).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BA141, C14, CHAIN, CO59, CO60, HEAD, KR92, MODEL, N14b, PART, POT, TC99, TC99M, TREE, U235, VIAL, cuesOf} from './common';
import {
	ARROW, AMB_T, AlphaClu, BRow, BetaDot, Chip, Counter, ElStrip, EqStrip, Fade, GAMMA, GREEN_T, Heading, INK, N, NeutronDot, Nuc, PAPER, PLUS, PenArrow,
	PenRing, Photon, ProtonDot, RED_T, RefStrip, StrikeLine, Sx, TEAL_T2, Write, clamp01, elBoxCX, eqLayout, flyPt, lerp, prog, rFor, smooth,
} from './parts';
import type {CState, Term} from './parts';
import {EQ, PB, ROW, Task} from './s1';

const VIOLET = '#7a4fd0', VIOLET_T = '#5b2aa8';

// ---------- 7. gamma: only energy leaves ----------
const K7 = cuesOf('gamma', {easy: 'the easy case', tc: 'technetiumninetynine m', extra: 'extra energy', means: 'm means', gives: 'When it gives out', still: 'still technetiumninetynine', leaves: 'Only energy leaves'});
const T7: Term[] = [N(TC99M), ARROW, N(TC99, {aAt: K7.still, zAt: K7.still, symAt: K7.still}), PLUS, GAMMA];
const C7 = {cx: 760, cy: 440, R: 110};
const G7: CState[] = [
	{at: -1000, A: 99, Z: 43, p: MODEL.Tc.p, n: MODEL.Tc.n, name: 'technetium-99m'},
	{at: K7.leaves + 10, A: 99, Z: 43, p: MODEL.Tc.p, n: MODEL.Tc.n, name: 'technetium-99'},
];
export const SceneGamma: React.FC = () => {
	const f = useCurrentFrame();
	const x0 = 1000;
	const lay = eqLayout(T7, 60, 34, x0).pos;
	const glow = 1 - prog(f, K7.leaves, 14);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Task text="Gamma emission from technetium-99m: what changes?" />
			<PB p={VIAL} cx={260} bottom={780} h={360} />
			<Sx x={260} y={830} text="technetium-99m in a" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={260} y={870} text="lead-shielded vial" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<Counter cx={C7.cx} cy={C7.cy} R={C7.R} states={G7} same={[K7.still + 10]} glow={glow} />
			<EqStrip x={x0} y={400} terms={T7} size={60} ns={34} frameAt={K7.still + 30} />
			<PenRing cx={lay[0].x + 52} cy={400 - 40} rx={40} ry={30} at={K7.means} color={AMB_T} seed={5} />
			<Write x={x0} y={300} text="m: a nucleus with extra energy" at={K7.means + 6} size={40} color={AMB_T} />
			<BRow x={980} y={ROW.yT} w={844} kind="top" tick={K7.still + 10} steps={[{at: K7.still, segs: [{t: '99  =  99  +  0'}]}]} />
			<BRow x={980} y={ROW.yB} w={844} kind="bot" tick={K7.still + 16} steps={[{at: K7.still, segs: [{t: '43  =  43  +  0'}]}]} />
			<Sx x={1000} y={690} text="γ adds 0 to each row" size={36} color={INK} weight={800} at={K7.still + 20} />
			<Photon a={[C7.cx + 120, C7.cy - 30]} b={[1300, 760]} at={K7.leaves} dur={22} color={VIOLET} stay width={8} amp={14} />
			<Write x={1330} y={790} text="only energy leaves" at={K7.leaves + 8} size={44} color={VIOLET_T} />
			<Write x={1330} y={850} text="same element, same isotope" at={K7.leaves + 20} size={40} color={INK} />
			<RefStrip hi={{gamma: K7.gives}} />
			{void K7.easy}{void K7.tc}{void K7.extra}
		</svg>
	);
};

// ---------- 8. the pattern ----------
const K8 = cuesOf('pattern', {here: "here's the pattern", alpha: 'Alpha takes four', table: 'periodic table', beta: 'Beta leaves', forward: 'place forward', gamma: 'Gamma changes neither', dont: "You don't need", top: 'Top counts nucleons', charge: 'bottom counts charge'});
const C8 = {cx: 1240, cy: 330, R: 96};
const S8 = [K8.table, K8.forward, K8.dont + 20];
const CH8: CState[] = [
	{at: -1000, A: CHAIN[0].A, Z: CHAIN[0].Z, p: MODEL.U.p, n: MODEL.U.n, name: 'uranium-238'},
	{at: S8[0] + 14, A: CHAIN[1].A, Z: CHAIN[1].Z, p: MODEL.U.p - 2, n: MODEL.U.n - 2, name: 'thorium-234'},
	{at: S8[1] + 14, A: CHAIN[2].A, Z: CHAIN[2].Z, p: MODEL.U.p - 1, n: MODEL.U.n - 3, name: 'protactinium-234'},
	{at: S8[2] + 14, A: CHAIN[3].A, Z: CHAIN[3].Z, p: MODEL.U.p, n: MODEL.U.n - 4, name: 'uranium-234'},
];
const STRIP8: [number, string][] = [[88, 'Ra'], [89, 'Ac'], [90, 'Th'], [91, 'Pa'], [92, 'U'], [93, 'Np'], [94, 'Pu'], [95, 'Am']];
const TB = {x: 96, y: 200, w: 820, rh: 84, c: [260, 280, 280]};
export const ScenePattern: React.FC = () => {
	const f = useCurrentFrame();
	const sx = 870, sy = 760, bw = 116;
	const rows: {k: string; color: string; top: string; bot: string; at: number}[] = [
		{k: 'alpha', color: '#a35400', top: '−4', bot: '−2', at: K8.alpha},
		{k: 'beta', color: '#1f4f9e', top: '0', bot: '+1', at: K8.beta},
		{k: 'gamma', color: VIOLET_T, top: '0', bot: '0', at: K8.gamma},
	];
	const aFly = flyPt(f, [C8.cx + 40, C8.cy - 40], [C8.cx + 230, C8.cy - 150], S8[0], 24);
	const b1 = flyPt(f, [C8.cx + 40, C8.cy], [C8.cx + 240, C8.cy - 120], S8[1], 22);
	const b2 = flyPt(f, [C8.cx + 40, C8.cy], [C8.cx + 240, C8.cy - 120], S8[2], 22);
	const g8 = {cx: 1700, cy: 330, R: 64};
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			{/* change table */}
			<rect x={TB.x} y={TB.y} width={TB.w} height={TB.rh * 4} rx={16} fill={PAPER} stroke={INK} strokeWidth={4} />
			{[1, 2, 3].map(i => <line key={i} x1={TB.x} x2={TB.x + TB.w} y1={TB.y + i * TB.rh} y2={TB.y + i * TB.rh} stroke={INK} strokeWidth={2.5} />)}
			<line x1={TB.x + TB.c[0]} x2={TB.x + TB.c[0]} y1={TB.y} y2={TB.y + TB.rh * 4} stroke={INK} strokeWidth={2.5} />
			<line x1={TB.x + TB.c[0] + TB.c[1]} x2={TB.x + TB.c[0] + TB.c[1]} y1={TB.y} y2={TB.y + TB.rh * 4} stroke={INK} strokeWidth={2.5} />
			<Sx x={TB.x + 24} y={TB.y + 56} text="decay" size={36} color={INK} weight={800} at={-1000} />
			<Sx x={TB.x + TB.c[0] + 24} y={TB.y + 56} text="top" size={36} color={AMB_T} weight={800} at={-1000} />
			<Sx x={TB.x + TB.c[0] + TB.c[1] + 24} y={TB.y + 56} text="bottom" size={36} color={TEAL_T2} weight={800} at={-1000} />
			{rows.map((r, i) => {
				const y = TB.y + (i + 1) * TB.rh + 58;
				return (
					<g key={r.k}>
						<Sx x={TB.x + 24} y={y} text={r.k} size={40} color={r.color} weight={800} at={-1000} />
						<Sx x={TB.x + TB.c[0] + 40} y={y} text={r.top} size={48} color={AMB_T} weight={800} at={r.at} />
						<Sx x={TB.x + TB.c[0] + TB.c[1] + 40} y={y} text={r.bot} size={48} color={TEAL_T2} weight={800} at={r.at + 10} />
					</g>
				);
			})}
			{/* the memory line */}
			<Fade at={K8.top}>
				<rect x={96} y={570} width={820} height={160} rx={20} fill={PAPER} stroke={INK} strokeWidth={5} />
				<Sx x={130} y={636} text="Top counts nucleons," size={50} color={AMB_T} hand weight={700} at={-1000} />
				<Sx x={130} y={704} text="bottom counts charge." size={50} color={TEAL_T2} hand weight={700} at={K8.charge} />
			</Fade>
			{/* the counter runs the real uranium-238 chain */}
			<Counter cx={C8.cx} cy={C8.cy} R={C8.R} states={CH8} />
			{prog(f, S8[0], 4) * (1 - prog(f, S8[0] + 40, 10)) > 0.005 ? <AlphaClu x={aFly[0]} y={aFly[1]} r={10} o={1 - prog(f, S8[0] + 40, 10)} /> : null}
			{f >= S8[1] && f < S8[1] + 50 ? <BetaDot x={b1[0]} y={b1[1]} r={12} o={1 - prog(f, S8[1] + 38, 10)} /> : null}
			{f >= S8[2] && f < S8[2] + 50 ? <BetaDot x={b2[0]} y={b2[1]} r={12} o={1 - prog(f, S8[2] + 38, 10)} /> : null}
			<ElStrip x={sx} y={sy} items={STRIP8} bw={bw} bh={100} ptr={[[-1000, 92], [S8[0] + 14, 90], [S8[1] + 14, 91], [S8[2] + 14, 92]]} />
			{/* labelled chain steps */}
			<PenArrow a={[elBoxCX(sx, 4, bw), sy + 116]} b={[elBoxCX(sx, 2, bw), sy + 116]} at={S8[0] + 16} color="#a35400" bend={-0.3} />
			<Write x={elBoxCX(sx, 3, bw) - 20} y={sy + 178} text="α: −2" at={S8[0] + 20} size={38} color="#a35400" />
			<PenArrow a={[elBoxCX(sx, 2, bw), sy - 10]} b={[elBoxCX(sx, 3, bw), sy - 10]} at={S8[1] + 16} color="#1f4f9e" bend={0.25} />
			<Write x={elBoxCX(sx, 2, bw) - 10} y={sy - 64} text="β: +1" at={S8[1] + 20} size={38} color="#1f4f9e" />
			<PenArrow a={[elBoxCX(sx, 3, bw), sy - 10]} b={[elBoxCX(sx, 4, bw), sy - 10]} at={S8[2] + 16} color="#1f4f9e" bend={0.25} />
			<Write x={elBoxCX(sx, 4, bw) - 10} y={sy - 64} text="β: +1" at={S8[2] + 20} size={38} color="#1f4f9e" />
			<Write x={1460} y={sy + 178} text="uranium again: uranium-234" at={S8[2] + 30} size={36} color={INK} />
			{/* gamma on its own excited nucleus */}
			<Fade at={K8.gamma - 10}>
				<Nuc cx={g8.cx} cy={g8.cy} p={10} n={12} r={rFor(22, g8.R)} glow={1 - prog(f, K8.gamma + 10, 14)} />
				<Photon a={[g8.cx + 40, g8.cy + 60]} b={[g8.cx + 110, g8.cy + 190]} at={K8.gamma + 6} dur={18} color={VIOLET} stay width={6} amp={10} />
				<Sx x={g8.cx} y={g8.cy - g8.R - 40} text="any nucleus with" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={g8.cx} y={g8.cy - g8.R - 8} text="extra energy" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={g8.cx - 60} y={g8.cy + 150} text="top, bottom:" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
				<Sx x={g8.cx - 60} y={g8.cy + 186} text="same" size={34} color={VIOLET_T} anchor="middle" weight={800} at={K8.gamma + 16} />
			</Fade>
			<Sx x={96} y={900} text="the same two rules balance every nuclear reaction" size={34} color={INK} weight={800} at={K8.charge + 10} />
			{void K8.here}{void smooth}
		</svg>
	);
};

// ---------- 9. a human-made reaction, then fission ----------
const K9 = cuesOf('human-made', {now: 'Now a reaction', hit: 'hit with neutrons', absorbs: 'absorbs one', up: 'goes up by one', stays: 'stays at twentyseven', charge: 'has no charge', still: "it's still cobalt", sixty: 'isotope cobaltsixty', made: 'is made', split: 'split a heavy', fission: 'called fission', when: 'When uraniumtwothirtyfive', splits: 'it splits into', three: 'three neutrons fly', tops: 'add to two thirtysix', bottoms: 'bottoms to ninetytwo', hold: 'rules hold'});
const T9: Term[] = [N(CO59), PLUS, N(PART.neutron), ARROW, N(CO60, {aAt: K9.up + 20, zAt: K9.charge + 14, symAt: K9.sixty})];
const T9F: Term[] = [N(U235), PLUS, N(PART.neutron), ARROW, N(BA141), PLUS, N(KR92), PLUS, N(PART.neutron, {coef: '3'})];
const CO9 = {cx: 760, cy: 760, R: 100};
const FU = {cx: 360, cy: 600, R: 150};
export const SceneHuman: React.FC = () => {
	const f = useCurrentFrame();
	const B = K9.fission;
	const stA = 1 - prog(f, B, 14), stB = prog(f, B + 6, 14);
	// stage A: a neutron flies into the cobalt nucleus
	const nIn = flyPt(f, [CO9.cx - 330, CO9.cy - 60], [CO9.cx - 20, CO9.cy], K9.hit, 30);
	const joined = f >= K9.hit + 30;
	const rC = rFor(MODEL.Co.p + MODEL.Co.n + 1, CO9.R);
	// stage B: the uranium-235 nucleus takes a neutron, wobbles, splits; three neutrons fly out
	const nB = flyPt(f, [60, FU.cy], [FU.cx - FU.R + 10, FU.cy], K9.when + 20, 28);
	const sp = smooth(prog(f, K9.splits, 30));
	const wob = f >= K9.when + 48 && f < K9.splits ? 1 : 0;
	const rU = rFor(40, FU.R);
	const ba: [number, number] = [lerp(FU.cx, FU.cx - 150, sp), lerp(FU.cy, FU.cy + 150, sp)];
	const kr: [number, number] = [lerp(FU.cx, FU.cx + 170, sp), lerp(FU.cy, FU.cy - 130, sp)];
	const outs: [number, number][] = [[FU.cx + 300, FU.cy + 150], [FU.cx + 60, FU.cy + 260], [FU.cx - 280, FU.cy - 120]];
	const tn = smooth(prog(f, K9.three, 26));
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			{/* ---- stage A: cobalt-59 + neutron ---- */}
			<g opacity={stA}>
				<Task text="Neutron capture in a reactor: find the product" />
				<PB p={POT} cx={260} bottom={880} h={330} />
				<Sx x={260} y={530} text="cobalt-60 source" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
				<EqStrip x={560} y={EQ.y} terms={T9} size={EQ.size} frameAt={K9.sixty + 10} />
				<BRow x={540} y={ROW.yT} w={1284} kind="top" tick={K9.sixty + 6} steps={[{at: K9.up, segs: [{t: '59  +  1  =  60'}]}]} />
				<BRow x={540} y={ROW.yB} w={1284} kind="bot" tick={K9.sixty + 12} steps={[{at: K9.charge, segs: [{t: '27  +  0  =  27'}]}]} />
				<Nuc cx={CO9.cx} cy={CO9.cy} p={MODEL.Co.p} n={MODEL.Co.n + (joined ? 1 : 0)} r={rC} />
				{f >= K9.hit && !joined ? <NeutronDot x={nIn[0]} y={nIn[1]} r={rC} /> : null}
				<Sx x={CO9.cx} y={CO9.cy + CO9.R + 50} text={f >= K9.sixty ? 'cobalt-60 (model)' : 'cobalt-59 (model)'} size={34} color={INK} anchor="middle" weight={800} at={-1000} />
				<Write x={CO9.cx - 330} y={CO9.cy - 110} text="human-made: in a reactor" at={K9.hit + 4} size={38} color={INK} />
				<ElStrip x={1000} y={686} items={[[26, 'Fe'], [27, 'Co'], [28, 'Ni']]} lit={[[K9.sixty, 27]]} />
				<Write x={1430} y={720} text="+1 nucleon" at={K9.up + 10} size={40} color={AMB_T} />
				<Write x={1430} y={780} text="no charge added" at={K9.charge + 10} size={40} color={TEAL_T2} />
				<Write x={1000} y={866} text="same element, heavier isotope" at={K9.sixty + 14} size={42} color={INK} />
				<PenArrow a={[1580, EQ.y + 20]} b={[400, 560]} at={K9.made} color={INK} bend={0.12} />
				<Write x={1040} y={640} text="cancer treatment, sterilising" at={K9.made + 10} size={38} color={INK} />
			</g>
			{/* ---- stage B: fission ---- */}
			{stB > 0.005 ? <g opacity={stB}>
				<Task text="Fission in a reactor: check both rows" />
				<Chip x={96} y={262} segs={[{t: 'fission: a heavy nucleus splits into two smaller nuclei'}]} at={B + 10} size={36} color={INK} />
				{/* the cobalt work, shrunk to a strip at the top right */}
				<Sx x={1824} y={300} text="earlier:  ^{59}Co + n → ^{60}Co" size={30} color={INK} anchor="end" weight={700} at={-1000} />
				{sp < 0.02 ? <Nuc cx={FU.cx} cy={FU.cy} p={16} n={24} r={rU} flick={wob} /> : <>
					<Nuc cx={ba[0]} cy={ba[1]} p={9} n={13} r={rU} />
					{/* 16 + 24 + 1 in = 9 + 13, 7 + 9, + 3 out (root, 30 Nov: the model conserves nucleons) */}
					<Nuc cx={kr[0]} cy={kr[1]} p={7} n={9} r={rU} />
					<Sx x={ba[0]} y={ba[1] + 110} text="barium-141" size={34} color={INK} anchor="middle" weight={800} at={K9.splits + 20} />
					<Sx x={kr[0]} y={kr[1] - 90} text="krypton-92" size={34} color={INK} anchor="middle" weight={800} at={K9.splits + 20} />
				</>}
				<Sx x={FU.cx} y={FU.cy - FU.R - 30} text="uranium-235 (model)" size={34} color={INK} anchor="middle" weight={800} at={-1000} out={K9.splits} />
				{f >= K9.when + 20 && f < K9.when + 48 ? <NeutronDot x={nB[0]} y={nB[1]} r={rU} /> : null}
				{f >= K9.three ? outs.map((o, i) => <NeutronDot key={i} x={lerp(FU.cx, o[0], tn)} y={lerp(FU.cy, o[1], tn)} r={rU} />) : null}
				<EqStrip x={780} y={440} terms={T9F} size={48} ns={30} at={K9.three} frameAt={K9.hold + 6} />
				<Write x={1480} y={350} text="3 neutrons: count all three" at={K9.three + 20} size={36} color={AMB_T} />
				<BRow x={760} y={500} w={1064} h={80} kind="top" label="top" lw={150} size={40} tick={K9.hold} steps={[{at: K9.tops, segs: [{t: '235 + 1 = 236   |   141 + 92 + 3 × 1 = 236'}]}]} />
				<BRow x={760} y={594} w={1064} h={80} kind="bot" label="bottom" lw={150} size={40} tick={K9.hold + 6} steps={[{at: K9.bottoms, segs: [{t: '92 + 0 = 92   |   56 + 36 + 3 × 0 = 92'}]}]} />
				<ElStrip x={800} y={720} items={[[36, 'Kr'], [56, 'Ba'], [92, 'U']]} lit={[[-1000, 92], [K9.bottoms, 36], [K9.bottoms + 8, 56]]} />
				<Write x={1270} y={790} text="same two rules" at={K9.hold} size={44} color={GREEN_T} />
			</g> : null}
			{void K9.now}{void K9.absorbs}{void K9.stays}{void K9.still}{void K9.split}{void K9.tops}{void clamp01}
		</svg>
	);
};

// ---------- 10. finding a missing particle ----------
const K10 = cuesOf('missing-particle', {sometimes: 'Sometimes the missing', high: 'High in the', hits: 'hits nitrogenfourteen', else: 'something else', left: 'On the left', seven: 'bottoms to seven', accounts: 'accounts for', bottom: 'bottom of one', nucleon: 'One nucleon', proton: 'is a proton'});
const T10: Term[] = [N(N14b), PLUS, N(PART.neutron), ARROW, N(C14), PLUS, N(PART.proton, {aAt: K10.bottom, zAt: K10.bottom + 6, symAt: K10.proton, q: 'X'})];
export const SceneMissing: React.FC = () => {
	const f = useCurrentFrame();
	const x0 = 520;
	const lay = eqLayout(T10, EQ.size, Math.round(EQ.size * 0.56), x0).pos;
	const nx = {cx: 820, cy: 724, R: 76};
	const nIn = flyPt(f, [nx.cx - 300, nx.cy], [nx.cx - 20, nx.cy], K10.hits, 26);
	const hit = f >= K10.hits + 26;
	const pOut = flyPt(f, [nx.cx + 30, nx.cy], [nx.cx + 300, nx.cy - 60], K10.hits + 30, 26);
	const r = rFor(14, nx.R);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Task text="Find particle X" />
			<Sx x={1824} y={232} text="earlier:  ^{59}Co + n → ^{60}Co      ^{235}U + n → ^{141}Ba + ^{92}Kr + 3n" size={30} color={INK} anchor="end" weight={700} at={-1000} />
			<PB p={TREE} cx={240} bottom={880} h={420} />
			<Write x={60} y={420} text="natural: carbon-14 in the atmosphere" at={K10.else} size={36} color="#2f8a5b" />
			<EqStrip x={x0} y={EQ.y} terms={T10} size={EQ.size} frameAt={K10.proton + 10} />
			<PenRing cx={lay[6].x + lay[6].w / 2} cy={EQ.y - 22} rx={54} ry={58} at={K10.else} color={RED_T} seed={8} />
			<BRow x={500} y={ROW.yT} w={1324} kind="top" tick={K10.proton + 6} steps={[
				{at: K10.left, segs: [{t: 'left:  14 + 1 = 15'}]},
				{at: K10.bottom, segs: [{t: 'left 15,   X:  15 − 14 = 1'}]},
			]} />
			<BRow x={500} y={ROW.yB} w={1324} kind="bot" tick={K10.proton + 12} steps={[
				{at: K10.seven, segs: [{t: 'left:  7 + 0 = 7'}]},
				{at: K10.bottom + 6, segs: [{t: 'left 7,   X:  7 − 6 = 1'}]},
			]} />
			{/* the reaction high in the atmosphere */}
			<Nuc cx={nx.cx} cy={nx.cy} p={hit ? 6 : 7} n={hit ? 8 : 7} r={r} />
			<Sx x={nx.cx} y={nx.cy + nx.R + 48} text={hit ? 'carbon-14 (model)' : 'nitrogen-14 (model)'} size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			{f >= K10.hits && !hit ? <NeutronDot x={nIn[0]} y={nIn[1]} r={r} /> : null}
			{f >= K10.hits + 30 ? <ProtonDot x={pOut[0]} y={pOut[1]} r={r} /> : null}
			<Write x={nx.cx + 330} y={nx.cy - 50} text="X" at={K10.hits + 50} size={46} color={RED_T} />
			<Write x={1300} y={720} text="what's left over: 1" at={K10.bottom + 10} size={40} color={AMB_T} />
			<Write x={1300} y={780} text="charge left over: +1" at={K10.bottom + 20} size={40} color={TEAL_T2} />
			<Write x={1300} y={846} text="X = a proton" at={K10.proton + 6} size={44} color={GREEN_T} />
			<RefStrip hi={{proton: K10.proton}} />
			{void K10.sometimes}{void K10.high}{void K10.accounts}{void K10.nucleon}
		</svg>
	);
};

// ---------- 11. what changes in the nucleus ----------
const K11 = cuesOf('nucleus-changes', {so: 'So what actually', alpha: 'Alpha decay removes', beta: 'Beta decay turns', both: 'Both change', trans: 'called transmutation', gamma: 'Gamma changes no', adding: 'adding a neutron', isotope: 'heavier isotope'});
const TB11 = {x: 96, y: 196, rh: 128, c: [300, 190, 220, 1018]};
export const SceneChanges: React.FC = () => {
	const f = useCurrentFrame();
	const X = (i: number) => TB11.x + TB11.c.slice(0, i).reduce((a, b) => a + b, 0);
	const W = TB11.c.reduce((a, b) => a + b, 0);
	const hh = 70;
	const rows: {k: string; color: string; top: string; bot: string; inside: string; at: number}[] = [
		{k: 'alpha', color: '#a35400', top: '−4', bot: '−2', inside: '2 protons and 2 neutrons leave', at: K11.alpha},
		{k: 'beta', color: '#1f4f9e', top: '0', bot: '+1', inside: '1 neutron → 1 proton', at: K11.beta},
		{k: 'gamma', color: VIOLET_T, top: '0', bot: '0', inside: 'no particles change; energy leaves', at: K11.gamma},
		{k: 'neutron capture', color: '#4f5862', top: '+1', bot: '0', inside: '1 more neutron, same element', at: K11.adding},
	];
	const ry = (i: number) => TB11.y + hh + i * TB11.rh;
	const picX = X(3) + 860;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<rect x={TB11.x} y={TB11.y} width={W} height={hh + TB11.rh * 4} rx={16} fill={PAPER} stroke={INK} strokeWidth={4} />
			{[0, 1, 2, 3].map(i => <line key={i} x1={TB11.x} x2={TB11.x + W} y1={ry(i)} y2={ry(i)} stroke={INK} strokeWidth={2.5} />)}
			{[1, 2, 3].map(i => <line key={i} x1={X(i)} x2={X(i)} y1={TB11.y} y2={TB11.y + hh + TB11.rh * 4} stroke={INK} strokeWidth={2.5} />)}
			<Sx x={X(0) + 20} y={TB11.y + 50} text="change" size={34} color={INK} weight={800} at={-1000} />
			<Sx x={X(1) + 20} y={TB11.y + 50} text="top" size={34} color={AMB_T} weight={800} at={-1000} />
			<Sx x={X(2) + 20} y={TB11.y + 50} text="bottom" size={34} color={TEAL_T2} weight={800} at={-1000} />
			<Sx x={X(3) + 20} y={TB11.y + 50} text="inside the nucleus" size={34} color={INK} weight={800} at={-1000} />
			{rows.map((r, i) => {
				const y = ry(i) + 78;
				return (
					<g key={r.k}>
						<Sx x={X(0) + 20} y={y} text={r.k} size={r.k.length > 8 ? 34 : 40} color={r.color} weight={800} at={-1000} />
						<Sx x={X(1) + 40} y={y} text={r.top} size={46} color={AMB_T} weight={800} at={-1000} />
						<Sx x={X(2) + 40} y={y} text={r.bot} size={46} color={TEAL_T2} weight={800} at={-1000} />
						<Sx x={X(3) + 24} y={y} text={r.inside} size={38} color={INK} weight={800} at={r.at} />
					</g>
				);
			})}
			{/* small pictures in the inside column */}
			<Fade at={K11.alpha}>
				<Nuc cx={picX} cy={ry(0) + 64} p={6} n={7} r={rFor(13, 44)} />
				<AlphaClu x={lerp(picX + 40, picX + 110, smooth(prog(f, K11.alpha + 6, 24)))} y={ry(0) + 50} r={9} />
			</Fade>
			<Fade at={K11.beta}>
				<NeutronDot x={picX - 40} y={ry(1) + 64} r={18} o={1} />
				<PenArrow a={[picX - 14, ry(1) + 64]} b={[picX + 40, ry(1) + 64]} at={K11.beta + 6} color={INK} bend={0} head={14} />
				<ProtonDot x={picX + 66} y={ry(1) + 64} r={18} o={prog(f, K11.beta + 18, 8)} />
			</Fade>
			<Fade at={K11.gamma}>
				<Nuc cx={picX - 20} cy={ry(2) + 64} p={6} n={7} r={rFor(13, 44)} glow={1 - prog(f, K11.gamma + 16, 12)} />
				<Photon a={[picX + 30, ry(2) + 64]} b={[picX + 120, ry(2) + 40]} at={K11.gamma + 8} dur={16} color={VIOLET} stay width={5} amp={8} />
			</Fade>
			<Fade at={K11.adding}>
				<NeutronDot x={lerp(picX - 90, picX - 50, smooth(prog(f, K11.adding + 6, 20)))} y={ry(3) + 64} r={14} />
				<Nuc cx={picX + 10} cy={ry(3) + 64} p={6} n={7} r={rFor(13, 44)} />
			</Fade>
			{/* transmutation bracket on the alpha and beta rows */}
			<PenArrow a={[80, ry(0) + 20]} b={[80, ry(2) - 20]} at={K11.both} color={RED_T} bend={0.25} head={0} />
			<Write x={X(1) + 10} y={ry(4) + 70} text="protons change → new element" at={K11.both + 6} size={40} color={RED_T} />
			<Chip x={X(1) + 10} y={ry(4) + 100} segs={[{t: 'transmutation: the number of protons changes, so the element changes'}]} at={K11.trans} size={34} color={RED_T} />
			<Write x={X(3) + 600} y={ry(2) + 40} text="element stays" at={K11.isotope} size={36} color={INK} />
			<Write x={X(3) + 600} y={ry(3) + 40} text="element stays" at={K11.isotope + 8} size={36} color={INK} />
			{void K11.so}
		</svg>
	);
};

// ---------- 12. the trap: check both rows ----------
const K12 = cuesOf('trap', {here: 'Here is the trap', students: 'Students balance', forget: 'forget the bottom', beta: 'In beta decay', tempting: "it's tempting", but: 'But the bottom', element: 'new element', always: 'Always check', separately: 'separately'});
const WRONG: Term[] = [N(C14), ARROW, N(C14), PLUS, N(PART.beta)];
const RIGHT: Term[] = [N(C14), ARROW, N({sym: 'N', A: 14, Z: 7}), PLUS, N(PART.beta)];
const I131: Term[] = [N({sym: 'I', A: 131, Z: 53}), ARROW, N({sym: 'Xe', A: 130, Z: 54}), PLUS, N(PART.beta)];
export const SceneTrap: React.FC = () => {
	const W1 = eqLayout(WRONG, 64, 36, 0).W;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="The trap: check both rows" at={0} />
			<Sx x={96} y={240} text="a student's answer" size={34} color={INK} weight={800} at={-1000} />
			<EqStrip x={140} y={340} terms={WRONG} size={64} />
			<StrikeLine x1={120} y1={330} x2={160 + W1} y2={300} at={K12.element} />
			<Write x={190 + W1} y={330} text="top only" at={K12.element + 6} size={42} color={RED_T} />
			<BRow x={96} y={390} w={980} kind="top" tick={K12.students} steps={[{at: -1000, segs: [{t: '14  =  14  +  0'}]}]} lw={290} />
			<BRow x={96} y={488} w={980} kind="bot" steps={[
				{at: K12.beta, segs: [{t: '6  ≠  6  +  (−1)', c: RED_T}]},
				{at: K12.element + 20, segs: [{t: '6  =  7  +  (−1)'}]},
			]} tick={K12.element + 30} lw={290} />
			<PenRing cx={590} cy={530} rx={240} ry={52} at={K12.but} color={RED_T} seed={9} />
			<EqStrip x={140} y={720} terms={RIGHT} size={64} at={K12.element + 14} frameAt={K12.element + 30} />
			<Write x={140} y={830} text="top same, bottom +1: a new element" at={K12.element + 40} size={40} color={GREEN_T} />
			{/* the same slip in reverse, from the site item */}
			<Fade at={K12.always}>
				<rect x={1140} y={280} width={684} height={300} rx={20} fill={PAPER} stroke={INK} strokeWidth={4} />
				<Sx x={1170} y={330} text="another student's answer" size={32} color={INK} weight={800} at={-1000} />
				<EqStrip x={1170} y={440} terms={I131} size={48} ns={30} />
				<StrikeLine x1={1160} y1={430} x2={1790} y2={400} at={K12.always + 20} />
				<Write x={1170} y={492} text="(top dropped by 1)" at={K12.always + 24} size={32} color={RED_T} />
				<Write x={1170} y={530} text="beta: the top doesn't change" at={K12.always + 30} size={38} color={RED_T} />
			</Fade>
			<Fade at={K12.separately}>
				<rect x={1140} y={640} width={684} height={200} rx={20} fill={PAPER} stroke={INK} strokeWidth={5} />
				<Sx x={1170} y={716} text="1" size={52} color={AMB_T} hand weight={700} at={-1000} />
				<Sx x={1220} y={716} text="check the top row," size={42} color={AMB_T} weight={800} at={-1000} />
				<Sx x={1170} y={800} text="2" size={52} color={TEAL_T2} hand weight={700} at={-1000} />
				<Sx x={1220} y={800} text="then the bottom row" size={42} color={TEAL_T2} weight={800} at={-1000} />
			</Fade>
			{void K12.here}{void K12.forget}{void K12.always}
		</svg>
	);
};
