// Y11 Chem M2 V12 scenes 9 to 12: the prediction (the neck magnifier with the meniscus one drop over the mark, two
// chips, the 3 s ring on this scene's own hold); one drop over (the full-frame neck close-up with the volume slider:
// n fixed, c read from c = n / V as V runs 249.0 to 251.0 mL; taking some out with the dropper carries ions away;
// short of the mark; the cards file to "lower" and "higher"; the V padlock shuts on the mark); mix, then the real
// concentration (stopper in, ten inversions with a counter, the pale top layer vanishes, the two rows, the label);
// the error board (three columns under c = n / V, the filed cards, the wet flask, the memory card).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {K, STD, VF_N, cOfV, hold} from './common';
import {
	AMB_T, CONC_C, Chip, Countdown, DropFall, Dropper, ErrCard, Fade, Flask, Framed, GaugeTR, Gauge, HEAD12, INK, Ion, LOW_C, LabelCard, MOL_C, MemCard, NeckClose, PenArrow,
	PenRing, RED_T, RedX, Readout, Rich, Sx, SVG, Tag, TickMark, Tray, VOL_C, Write, kf, lerp, prog, smooth, vfLevel, vfm,
} from './parts';
import {FL7, NeckLens, STOP7} from './s2';

// ---------- 9. prediction ----------
const K9 = K('prediction', {quick: 'Quick prediction', suppose: 'Suppose one drop', above: 'just above the', high: 'too high, or'});
export const ScenePrediction: React.FC = () => {
	const f = useCurrentFrame();
	const h = hold('prediction');
	const tipY = FL7.Y(352) - 12;
	// scene 8 ends on the mark: the level rises one drop over only when the drop lands
	const over = smooth(prog(f, K9.suppose + 26, 10));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} />
			<Flask m={FL7} lv={vfLevel(1 + 0.03 * over)} stopper={STOP7} ions={1} />
			<Dropper tip={[FL7.X(1024), tipY]} k={0.15} col={0.4} />
			<DropFall x={FL7.X(1024)} y0={tipY + 4} y1={FL7.Y(vfLevel(1))} at={K9.suppose + 6} n={1} every={20} />
			<NeckLens o={1} dy={46 * over} />
			<Tag x={1250} y={480} t="one drop over" at={K9.above} color={LOW_C} size={44} />
			<Write x={1250} y={410} text="Quick prediction" at={K9.quick} size={52} color={INK} />
			<Chip x={1250} y={540} segs={[{t: 'too high'}]} at={K9.high} size={44} color={INK} />
			<Chip x={1250} y={630} segs={[{t: 'too low'}]} at={K9.high + 8} size={44} color={INK} />
			<Sx x={1250} y={760} text="c = n ÷ V: which one changed?" size={36} color={INK} weight={700} at={K9.high + 12} />
			<Countdown start={h.startFrame} end={h.endFrame} x={1660} y={600} r={56} />
		</SVG>
	);
};

// ---------- 10. one drop over ----------
const K10 = K('one-drop-over', {too: 'Too low', fixed: 'moles are fixed', bigger: 'a little bigger', smaller: 'a little smaller', cant: "you can't fix", out: 'taking some out', carries: 'carries sodium carbonate', withIt: 'with it', start: 'start again', below: 'Stopping below the', opp: 'the opposite', high: 'too high'});
const NK = {x0: 790, x1: 1090, top: 196, bottom: 940, mark: 560, pxPerMl: 150};
const nFresh = STD.rec / STD.MM;
/** The run: slider volume (mL) and the moles in the flask, frame by frame. */
const run10 = (f: number) => {
	const s = K10.smaller, o = K10.out, c = K10.carries, b = K10.below;
	// V only rises on "bigger" and "smaller" (so c only falls while those words are spoken)
	const V = f < b ? kf(f, [[0, 250.3], [K10.bigger, 250.3], [Math.max(K10.bigger + 30, s + 60), 251.0], [Math.max(K10.bigger + 60, s + 90), 250.4], [o + 40, 250.4], [c + 40, 250.0]]) : kf(f, [[b, 250.0], [b + 30, 249.6], [K10.high + 4, 249.6], [K10.high + 16, 250.0]]);
	// taking 0.4 mL out removes solute with it: n scales by 250.0 / 250.4 (concentration unchanged)
	const removed = f < b ? kf(f, [[o + 40, 0], [c + 40, 1]]) : 0;
	const n = nFresh * (1 - removed * (0.4 / 250.4));
	return {V, n, c: n / (V / 1000)};
};
export const SceneOneDrop: React.FC = () => {
	const f = useCurrentFrame();
	const r = run10(f);
	// at "Stopping below" the run restarts with a fresh flask: the readouts dip and come back with the new case named
	const fresh = 1 - 0.9 * prog(f, K10.below - 8, 8) * (1 - prog(f, K10.below, 12));
	const mY = NK.mark - (r.V - 250) * NK.pxPerMl;
	const dropO = prog(f, K10.out, 12) * (1 - prog(f, K10.start, 12));
	const dropDown = smooth(prog(f, K10.out + 6, 30));
	const tip: [number, number] = [930, lerp(150, mY + 70, dropDown)];
	const col = smooth(prog(f, K10.out + 40, K10.carries + 40 - K10.out - 40));
	const ionUp = smooth(prog(f, K10.carries, 40));
	const thumb = vfm(200, 440, 220);
	const sliderX = (V: number) => 1250 + ((V - 249) / 2) * 520;
	const vLock = prog(f, K10.high + 18, 10);
	const fileLow = smooth(prog(f, K10.below - 20, 24)), fileHigh = smooth(prog(f, K10.high + 4, 24));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={vLock} />
			<Flask m={thumb} lv={vfLevel(1)} stopper="off" />
			<rect x={thumb.X(VF_N.neckL) - 14} y={thumb.Y(VF_N.mark) - 30} width={(VF_N.neckR - VF_N.neckL) * thumb.k + 28} height={60} fill="none" stroke={INK} strokeWidth={3} />
			<line x1={thumb.X(VF_N.neckR) + 14} y1={thumb.Y(VF_N.mark)} x2={NK.x0 - 26} y2={NK.mark} stroke={INK} strokeWidth={3} strokeDasharray="8 8" />
			<NeckClose x0={NK.x0} x1={NK.x1} top={NK.top} bottom={NK.bottom} markY={NK.mark} mY={mY} ions={1}>
				{[0, 1].map(i => <Ion key={i} x={lerp(870 + i * 100, 930, ionUp)} y={lerp(mY + 150 + i * 60, mY - 120 - i * 50, ionUp)} kind={i ? 'CO3' : 'Na'} r={17} o={ionUp > 0.01 && f < K10.below ? 1 : 0} />)}
			</NeckClose>
			<Sx x={NK.x1 + 34} y={NK.mark + 12} text="mark" size={34} color={VOL_C} weight={800} at={-1000} />
			<g opacity={dropO}><Dropper tip={tip} k={0.42} col={col} /></g>
			<Chip x={1200} y={190} segs={[{t: 'too low'}]} at={0} size={40} color={INK} />
			<TickMark x={1420} y={220} at={K10.too + 4} s={1.1} />
			<Readout x={1200} y={360} w={560} text={'n = ' + r.n.toFixed(5) + ' mol'} color={MOL_C} at={0} size={50} o={fresh} label={f >= K10.below ? 'new flask, made correctly' : undefined} />
			<Readout x={1200} y={460} w={560} text={'c = ' + r.c.toFixed(4) + ' mol L⁻¹'} color={CONC_C} at={0} size={50} o={fresh} />
			<Readout x={1200} y={560} w={560} text={'V = ' + r.V.toFixed(1) + ' mL'} color={VOL_C} at={0} size={50} o={fresh} />
			<g>
				<line x1={sliderX(249)} x2={sliderX(251)} y1={720} y2={720} stroke={INK} strokeWidth={6} strokeLinecap="round" />
				{[249, 250, 251].map(V => (
					<g key={V}>
						<line x1={sliderX(V)} x2={sliderX(V)} y1={704} y2={736} stroke={INK} strokeWidth={4} />
						<Sx x={sliderX(V)} y={780} text={V.toFixed(1)} size={30} color={V === 250 ? VOL_C : INK} anchor="middle" weight={800} at={-1000} />
					</g>
				))}
				<circle cx={sliderX(Math.max(249, Math.min(251, r.V)))} cy={720} r={18} fill={VOL_C} stroke={INK} strokeWidth={3} />
			</g>
			<g opacity={prog(f, K10.smaller + 20, 12) * (1 - prog(f, K10.below - 10, 12))}>
				<PenArrow a={[1790, 470]} b={[1790, 540]} at={K10.smaller + 20} color={LOW_C} bend={0} width={6} />
				<Tag x={1200} y={850} t="more V, same n → lower c" at={K10.smaller + 24} color={LOW_C} size={40} />
			</g>
			<g opacity={prog(f, K10.below + 30, 12)}>
				<PenArrow a={[1790, 540]} b={[1790, 470]} at={K10.below + 30} color={AMB_T} bend={0} width={6} />
				<Tag x={1200} y={850} t="short → higher" at={K10.below + 34} color={AMB_T} size={40} />
			</g>
			<Sx x={1200} y={926} text="volumes exaggerated: one drop is about 0.05 mL" size={26} color={INK} weight={700} at={K10.smaller} />
			<Chip x={96} y={500} segs={[{t: 'take a little out?'}]} at={K10.cant} size={38} color={INK} />
			<RedX x={96 + 170} y={500 + 29} at={K10.withIt} s={34} />
			<Tag x={96} y={610} t="solute removed too" at={K10.carries + 20} color={LOW_C} size={38} />
			<Tag x={96} y={670} t="only fix: start again" at={K10.start} color={RED_T} size={40} />
			<Tray x={96} y={740} w={300} h={196} label="lower" color={LOW_C} at={0} />
			<Tray x={410} y={740} w={300} h={196} label="higher" color={AMB_T} at={0} />
			<ErrCard x={110} y={790} w={272} text="rinses skipped" color={LOW_C} at={-1000} size={30} />
			<g transform={`translate(${lerp(1200 - 110, 0, fileLow)},${lerp(260 - 846, 0, fileLow)})`}>
				<ErrCard x={110} y={846} w={272} text="over the mark" color={LOW_C} at={K10.smaller + 60} size={30} />
			</g>
			<g transform={`translate(${lerp(1200 - 424, 0, fileHigh)},${lerp(260 - 790, 0, fileHigh)})`}>
				<ErrCard x={424} y={790} w={272} text="short of the mark" color={AMB_T} at={K10.below + 20} size={30} />
			</g>
			{void K10.fixed}{void K10.bigger}{void K10.opp}{void cOfV}{void PenRing}{void Rich}
		</SVG>
	);
};

// ---------- 11. mix, then the real concentration ----------
const K11 = K('mix-real-c', {last: 'Last, put', stopper: 'the stopper in', turn: 'turn the flask', through: 'all the way through', other: 'Otherwise the water', sample: 'a sample from', dilute: 'too dilute', now: 'Now the real', two: 'Two point six', thats: "That's zero point", number: 'the number that'});
export const FL11 = vfm(420, 920, 680);
export const SceneMix: React.FC = () => {
	const f = useCurrentFrame();
	const sIn = smooth(prog(f, K11.stopper, 24));
	const stop: [number, number] = [lerp(STOP7[0] * (600 / 560), 0, sIn), lerp(STOP7[1] * (600 / 560), 0, sIn) - Math.sin(Math.PI * sIn) * 60];
	const t = Math.min(1, Math.max(0, (f - K11.turn) / Math.max(30, K11.through + 10 - K11.turn)));
	const rot = f < K11.turn ? 0 : 90 * (1 - Math.cos(2 * Math.PI * 10 * t));
	const count = Math.min(10, Math.floor(t * 10 + 0.5));
	const pale = 1 - smooth(t);
	const inset = vfm(1000, 900, 330);
	const insetO = 1 - prog(f, K11.now, 14);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Flask m={FL11} lv={vfLevel(1)} stopper={sIn >= 0.999 ? 'on' : stop} pale={pale} ions={1} rot={rot} />
			<Chip x={760} y={200} segs={[{t: 'stopper in, invert 10+ times'}]} at={K11.last} size={38} color={INK} />
			<Rich x={760} y={340} segs={[{t: 'inversions: '}, {t: String(count), c: VOL_C}]} size={56} at={K11.turn} out={K11.now} />
			<Tag x={760} y={420} t="same all the way through" at={K11.through} out={K11.now} color={MOL_C} size={44} />
			<g opacity={insetO}>
				<Flask m={inset} lv={vfLevel(1)} pale={1} ions={1} />
				<Sx x={inset.X(1024)} y={inset.y - 16} text="before mixing" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
				<PenRing cx={inset.X(1024)} cy={inset.Y(1080)} rx={90} ry={60} at={K11.other + 10} color={LOW_C} />
				<Tag x={1130} y={500} t="not mixed: water added" at={K11.other + 10} color={LOW_C} size={40} />
				<Tag x={1130} y={550} t="last sits at the top" at={K11.other + 16} color={LOW_C} size={40} />
				<Tag x={1130} y={640} t="a sample from here:" at={K11.sample} color={LOW_C} size={40} />
				<Tag x={1130} y={690} t="too dilute" at={K11.dilute} color={LOW_C} size={44} />
			</g>
			<Rich x={880} y={500} segs={[{t: 'n = 2.657 ÷ 105.99 = '}, {t: '0.02507 mol', c: MOL_C}]} size={44} at={K11.two} />
			<Framed x={870} y={640} segs={[{t: 'c = 0.02507 ÷ 0.2500 = '}, {t: '0.1003 mol L^{−1}', c: CONC_C}]} at={K11.thats} size={44} />
			<Sx x={880} y={720} text="0.025068 carried" size={28} color={INK} weight={700} at={K11.thats + 10} />
			<LabelCard x={150} y={790} w={560} lines={[[{t: 'Na_2CO_3(aq) '}, {t: '0.1003 mol L^{−1}', c: CONC_C}], [{t: '(standard)'}]]} at={K11.number} size={36} />
			<Tag x={880} y={820} t="from the mass you actually weighed," at={K11.number + 8} color={CONC_C} size={40} />
			<Tag x={880} y={870} t="not the round target" at={K11.number + 14} color={CONC_C} size={40} />
			{void K11.dilute}
		</SVG>
	);
};

// ---------- 12. every error has a direction ----------
const K12 = K('error-pattern', {pattern: 'the pattern behind', loses: 'loses solute', adds: 'adds extra volume', lower: ['lower than you', 1], short: 'leaves the volume short', higher: 'makes it higher', wet: 'still wet', no: 'No effect', anyway: 'mark anyway', remember: 'So remember', grain: 'every grain', drop: 'not a drop'});
const COLS = [{x: 96, label: 'lower', color: LOW_C, why: 'n down or V up → c down'}, {x: 680, label: 'higher', color: AMB_T, why: 'V down → c up'}, {x: 1264, label: 'no effect', color: INK, why: 'n and V unchanged'}];
const CW12 = 560;
export const SceneErrors: React.FC = () => {
	const f = useCurrentFrame();
	const g = smooth(prog(f, 0, 26));
	const into = (from: [number, number], to: [number, number], u: number) => `translate(${lerp(from[0] - to[0], 0, u)},${lerp(from[1] - to[1], 0, u)})`;
	const wetU = smooth(prog(f, K12.no, 24));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<Gauge x={lerp(1824 - 352, 740, g)} y={lerp(182, 186, g)} s={lerp(0.8, 1, g)} nLock={1} vLock={1} />
			{COLS.map((c, i) => (
				<Fade key={i} at={-1000}>
					<rect x={c.x} y={400} width={CW12} height={360} rx={18} fill="#fffaf0" stroke={c.color} strokeWidth={4} />
					<Sx x={c.x + 24} y={452} text={c.label} size={46} color={c.color} hand weight={700} at={-1000} />
					<Sx x={c.x + 24} y={500} text={c.why} size={30} color={c.color} weight={800} at={-1000} />
				</Fade>
			))}
			<g transform={into([110, 790], [120, 530], g)}><ErrCard x={120} y={530} w={500} text="rinses skipped" color={LOW_C} at={-1000} size={32} /></g>
			<ErrCard x={120} y={604} w={500} text="solid spilt" color={LOW_C} at={K12.loses} size={32} />
			<g transform={into([110, 846], [120, 678], g)}><ErrCard x={120} y={678} w={500} text="over the mark" color={LOW_C} at={-1000} size={32} /></g>
			<g transform={into([424, 790], [704, 530], g)}><ErrCard x={704} y={530} w={500} text="short of the mark" color={AMB_T} at={-1000} size={32} /></g>
			<PenRing cx={370} cy={631} rx={270} ry={46} at={K12.loses + 6} color={LOW_C} />
			<PenRing cx={370} cy={705} rx={270} ry={46} at={K12.adds} color={LOW_C} />
			<PenRing cx={954} cy={557} rx={270} ry={46} at={K12.short} color={AMB_T} />
			<g transform={`translate(0,${lerp(-200, 0, wetU)})`} opacity={prog(f, K12.wet, 12)}>
				<ErrCard x={1288} y={530} w={500} text="flask wet with distilled water" color={INK} at={K12.wet} size={30} />
			</g>
			<Sx x={1288} y={640} text="water is added to" size={32} color={INK} weight={700} at={K12.anyway} />
			<Sx x={1288} y={682} text="the mark anyway" size={32} color={INK} weight={700} at={K12.anyway + 4} />
			<MemCard x={260} y={790} w={1400} h={140} size={52} at={K12.remember} atA={K12.grain} atB={K12.drop} />
			{void K12.pattern}{void K12.lower}{void K12.higher}{void RED_T}{void Tray}{void Countdown}
		</SVG>
	);
};
