import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import lesson from '../../../../work/release-dec17/y12/m5g02b/measured/lesson.json';
import { cueFrame } from '../../cues';
import { FONT_DISPLAY, FONT_HAND, INK, prog } from '../../kit';
import { PauseRing } from '../../shared/scenes';

export { lesson };
export const assets = ['c8-hot-hi-tube', 'm5-g02b-open-crucible', 'c8-pressure-vessel', 'c7-haber-converter'].map(
	(n) => 'assets/chemistry/' + n + '-v1.png',
);
const green = '#0d6b52',
	blue = '#165580',
	amber = '#a35907',
	brick = '#a44130',
	grey = '#655f56',
	purple = '#744089',
	white = '#fffdf8';
const plate: React.CSSProperties = {
	boxSizing: 'border-box',
	background: white,
	border: '2px solid #d8cebd',
	borderRadius: 22,
	boxShadow: '0 8px 22px #3d2d1310',
};
const pos = (left: number, top: number, width: number): React.CSSProperties => ({ position: 'absolute', left, top, width });
const titles = ['Temperature', 'Graph changes', 'Industry', 'Open or sealed'];
const so = '2SO₂(g) + O₂(g) ⇌ 2SO₃(g)';
const prompts = [
	[
		so,
		'ΔH = −196 kJ/mol',
		'A sealed, rigid container at equilibrium is heated from 450 °C to 550 °C.',
		'Use the energy profile and collision theory to explain what happens to [SO₃] and K.',
		'Which rate rises more?',
	],
	[
		'H₂(g) + I₂(g) ⇌ 2HI(g)',
		'The forward reaction releases heat.',
		'The gases are at equilibrium in a sealed container. One change occurs at each of t₁, t₂ and t₃.',
		'Identify each change and justify your answer using the graph.',
		'What happened at each time?',
	],
	[
		so,
		'ΔH = −196 kJ/mol',
		'The Contact process uses about 450 °C, about 1 atm, a vanadium(V) oxide catalyst and excess air.',
		'Justify each condition. Why avoid lower temperatures and high pressures?',
		'What limits the yield or rate?',
	],
	[
		'CaCO₃(s) ⇌ CaO(s) + CO₂(g)',
		'Equal samples, same high temperature',
		'After several hours, all the calcium carbonate in an open crucible in air has decomposed. Some remains in a sealed steel vessel.',
		'Explain why the two samples behave differently.',
		'Where can Q reach K?',
	],
	[
		'N₂O₄(g) ⇌ 2NO₂(g)',
		'ΔH = +57 kJ/mol',
		'Colourless N₂O₄ and brown NO₂ are at equilibrium in a sealed tube. The tube is placed in ice water.',
		'Use the energy profile and collision theory to explain what happens to the colour and K.',
		'Which rate falls more?',
	],
];
// Each entry begins at the measured words in Simon's take. A third field is a claim to cross out.
const steps: Record<string, string[][]> = {
	'q1-profile': [
		['Start', 'Read the plateau heights.'],
		['196 lower', 'Products are 196 kJ/mol lower. The forward reaction releases heat.'],
		['forward reaction climbs', 'Forward barrier = peak − reactants'],
		['reverse climbs', 'Reverse barrier = peak − products'],
		['taller by', 'The reverse barrier is taller by 196 kJ/mol.'],
	],
	'q1-chain': [
		['Heating', 'More collisions clear each barrier. Both rates rise.'],
		['taller barrier', 'The higher barrier gives the larger proportional increase.'],
		['reverse rate is now', 'Reverse rate > forward rate'],
		['uses up', 'Net reverse reaction consumes SO₃.'],
		['level out', 'Rates become equal again at a lower [SO₃].'],
		['Less product', 'K = [SO₃]² / ([SO₂]² [O₂])'],
		['K is smaller', 'At 550 °C, K is smaller.'],
	],
	'q1-mistake': [
		['activation energy', 'More collisions clear the same barriers.', 'Heating lowers Eₐ.'],
		['Heating favours', 'Both speed up. Reverse gains more here.', 'Heating always favours forward.'],
		['K stays', 'Temperature changes K.', 'K is unchanged.'],
	],
	'q2-t1': [
		['axis label', 'Read concentration, then look for jumps.'],
		['only H I', 'Only [HI] jumps up.'],
		['was added', 'At t₁, HI was added.'],
		['curves down', 'The mixture consumes some HI. [H₂] and [I₂] rise gradually.'],
	],
	'q2-t2': [
		['every line', 'All three concentrations jump up.'],
		['volume was decreased', 'At t₂, volume decreased. The lines then stay flat.'],
		['two gas', 'Two gas particles on each side.'],
		['In Q', 'Q = [HI]² / ([H₂][I₂])'],
		['top four', 'Double each concentration. Top × 2² = × 4'],
		['bottom', 'Bottom × 2 × 2 = × 4'],
		['Q still', 'Q × 4 / 4 = Q = K. No shift.'],
	],
	'q2-t3': [
		['no jump', 'No jump. The curves start smoothly.'],
		["it's temperature", 'Temperature changed.'],
		['H I falls', '[HI] falls. Net reaction is reverse.'],
		['mixture was heated', 'At t₃, the mixture was heated. This favours the heat-absorbing direction.'],
		['a catalyst leaves', 'At equilibrium a catalyst leaves concentrations flat.', 'A catalyst caused the curves.'],
	],
	'q3-rows': [
		['One condition', 'Balance yield, rate and practical limits.'],
		['Temperature', 'Colder gives a higher equilibrium yield.'],
		['too slow', 'Lower temperatures slow production.'],
		['450', 'About 450 °C balances yield and rate.'],
		['catalyst', 'V₂O₅ lowers both activation energies.'],
		['same yield', 'Equilibrium comes sooner. Yield stays the same.'],
		['Excess air', 'More O₂ favours SO₃ formation.'],
		['cheaper', 'Air costs less than SO₂.'],
		['Pressure', 'Three gas particles become two. Higher pressure favours SO₃.'],
		['already high', 'At about 1 atm the yield is already high.'],
		['extra cost', 'Extra yield is too small to justify compression.'],
		["Ammonia's", 'For ammonia the extra yield pays for compression.'],
	],
	'q3-mistake': [
		['catalyst increases', 'A catalyst speeds up both directions.', 'Catalyst raises equilibrium yield.'],
		['high pressure', 'Compression raises yield here, but costs too much.', 'Pressure lowers SO₃ yield.'],
	],
	'q4-answer': [
		['First', 'Pure solids stay out of the expression.'],
		['just the carbon', 'K = [CO₂] when both solids are present at equilibrium.'],
		['sealed vessel', 'CO₂ builds up. More reacts back with CaO.'],
		['Q equals', 'Q = K. The rates become equal.'],
		['breakdown stops', 'Some CaCO₃ remains.'],
		['In the crucible', 'CO₂ escapes into air, which contains very little CO₂.'],
		['Q stays', 'Q < K. Decomposition continues.'],
		['is gone', 'All the CaCO₃ decomposes.'],
		["Don't just", 'Explain why Q stays below K.', '“It shifts right.”'],
	],
	'try1-answer': [
		['products sit', 'Products are higher. Splitting N₂O₄ absorbs heat.'],
		['taller barrier', 'Forward barrier is taller by 57 kJ/mol.'],
		['Cooling', 'Both rates fall. Forward falls more.'],
		['reverse is now', 'Reverse rate > forward rate'],
		['joins up', 'Brown NO₂ combines to form colourless N₂O₄.'],
		['paler', 'The mixture turns paler.'],
		['Less product', 'K = [NO₂]² / [N₂O₄]'],
		['K is smaller', 'K decreases on cooling.'],
		['darker', 'Check the profile first.', 'Darker or K unchanged.'],
	],
};
type Context = { id: string; f: number; at: (phrase: string) => number; step: number; type: number };
const art = (i: number, left: number, top: number, width: number, height: number) => (
	<Img src={staticFile(assets[i])} style={{ ...pos(left, top, width), height, objectFit: 'contain' }} />
);
const colours = [blue, amber];
function Profile({ c }: { c: Context }) {
	const { step, id, type, f, at } = c,
		cold = type === 4,
		a = cold ? 398 : 248,
		b = cold ? 258 : 428;
	const focus = id === 'q1-profile',
		visible = !focus || step >= 2,
		both = !focus || step >= 3;
	const rates = id === 'q1-chain' || (id === 'try1-answer' && step >= 2);
	const p = rates ? prog(f, at(cold ? 'Cooling' : 'both rates rise'), 40) : 0;
	const k = rates ? prog(f, at(cold ? 'joins up' : 'uses up'), 95) : 0;
	const height = cold ? [205 - p * 125 + k * 35, 205 - p * 55 - k * 35] : [105 + p * 68 + k * 42, 105 + p * 155 - k * 45];
	const dip = cold ? (id === 'try1-question' ? prog(f, at('cooled'), 34) : 1) : 0;
	return (
		<svg width={940} height={610} viewBox="0 0 940 610" style={{ fontSize: 31, fontWeight: 650 }}>
			{rates ? (
				<g>
					<text x={40} y={58}>
						Reaction rates
					</text>
					<path d="M60 108V455H610" stroke={grey} fill="none" strokeWidth={4} />
					{height.map((h, i) => (
						<g key={i}>
							<rect x={136 + i * 246} width={146} y={453 - h} height={h} rx={8} fill={colours[i]} />
							<text x={209 + i * 246} textAnchor="middle" y={502} fill={colours[i]}>
								{i ? 'Reverse' : 'Forward'}
							</text>
						</g>
					))}
					<path d={'M75 ' + (453 - (cold ? 205 : 105)) + 'h505'} stroke={green} strokeWidth={4} strokeDasharray="12 9" />
					<text x={90} y={144} fill={green}>
						Dashed line = initial rate
					</text>
					{!cold && (
						<g>
							<text x={673} y={150}>
								[SO₃]
							</text>
							<rect x={685} y={190} width={105} height={265} fill="#ede6d8" />
							<rect x={685} y={190 + 105 * k} width={105} height={265 - 105 * k} fill="#cca12b" />
							<text x={650} y={501}>
								Product
							</text>
						</g>
					)}
				</g>
			) : (
				<g>
					<text transform="translate(30 298) rotate(-90)" textAnchor="middle">
						Energy
					</text>
					<path d="M48 74V522H661" stroke={grey} strokeWidth={4} fill="none" />
					<text x={196} y={575}>
						Reaction progress →
					</text>
					<path
						d={'M78 ' + a + ' H202 C286 ' + a + ' 269 91 351 91 S427 ' + b + ' 500 ' + b + ' H640'}
						fill="none"
						stroke={INK}
						strokeWidth={7}
					/>
					<text x={77} y={a + 45}>
						{cold ? 'N₂O₄' : '2SO₂ + O₂'}
					</text>
					<text x={484} y={b + 45}>
						{cold ? '2NO₂' : '2SO₃'}
					</text>
					<path d="M149 91H553" stroke={grey} strokeWidth={3} strokeDasharray="9 8" />
					{[a, b].map((y, i) => {
						const x = 155 + i * 393;
						const u = focus ? prog(f, at(i ? 'reverse climbs' : 'forward reaction climbs'), 26) : 1;
						return (
							<g key={i} opacity={(i ? both : visible) ? 1 : 0} fill={colours[i]}>
								<path d={'M' + x + ' ' + y + ' V' + (y - (y - 91) * u)} stroke={colours[i]} strokeWidth={7} />
								<path d="M-13 20L0 0L13 20Z" transform={'translate(' + x + ' ' + (y - (y - 91) * u) + ')'} />
								<text x={x} textAnchor="middle" y={67}>
									{i ? 'Eₐ reverse' : 'Eₐ forward'}
								</text>
							</g>
						);
					})}
					<path
						d={'M310 ' + a + ' h40 M330 ' + a + ' V' + b + ' M310 ' + b + ' h40'}
						stroke={brick}
						strokeWidth={focus && step === 1 ? 9 : 5}
					/>
					<text x={288} y={Math.max(a, b) + 52} fill={brick}>
						{cold ? '+57' : '−196'}
					</text>
				</g>
			)}
			{cold && (
				<g>
					<rect x={699} y={335} width={211} height={199} rx={22} fill="#bde4f4" stroke={blue} strokeWidth={3} />
					<g transform={'translate(0 ' + dip * 144 + ')'}>
						<rect x={762} y={58} width={86} height={305} rx={42} stroke={INK} strokeWidth={5} fill="#fbfaf5" />
						<rect x={769} y={95} width={72} height={260} rx={34} fill="#9a431b" opacity={0.85 - k * 0.63} />
						<rect x={753} y={50} width={104} height={38} rx={7} fill={grey} />
					</g>
					<text x={804} textAnchor="middle" y={581}>
						Ice water
					</text>
				</g>
			)}
		</svg>
	);
}

// Preserve the unequal H₂ and I₂ concentrations and the 2:1:1 changes at each step.
function Graph({ c }: { c: Context }) {
	const { id, step, f, at } = c;
	const t = ['q2-t1', 'q2-t2', 'q2-t3'].indexOf(id);
	const x = (Math.sqrt(15.25 ** 2 + 4 * 45 * 0.51) - 15.25) / 90;
	const y = 0.03066825;
	const pts = [
		[0.7, 1, 1 - 2 * x, 2 - 4 * x, 2 - 4 * x - 2 * y],
		[0.2, 0.2, 0.2 + x, 0.4 + 2 * x, 0.4 + 2 * x + y],
		[0.05, 0.05, 0.05 + x, 0.1 + 2 * x, 0.1 + 2 * x + y],
	];
	return (
		<svg width={940} height={610} style={{ fontSize: 31, fontWeight: 650 }}>
			{t >= 0 && <rect x={181 + t * 225} y="82" width="230" height="428" rx="14" fill="#fae7bc" opacity={0.7} />}
			<text x={40} y={50} fill={t === 0 && step === 0 ? amber : INK}>
				Concentration (mol/L)
			</text>
			<text x={644} y={50} fill={grey}>
				Made-up values
			</text>
			<path d="M55 80V512H886" stroke={INK} strokeWidth={4} fill="none" />
			{[210, 435, 660].map((v, i) => (
				<g key={v}>
					<path d={'M' + v + ' 85V512'} stroke={grey} strokeWidth={3} strokeDasharray="8 8" />
					<text x={v} textAnchor="middle" y={555}>
						{['t₁', 't₂', 't₃'][i]}
					</text>
				</g>
			))}
			<text x={788} y={565}>
				Time
			</text>
			{pts.map((a, i) => {
				const [start, jump, settle, double, end] = a.map((v) => 510 - 214 * v);
				const col = [blue, '#646d72', purple][i];
				const d =
					'M56 ' +
					start +
					' H210 V' +
					jump +
					' C250 ' +
					settle +
					' 303 ' +
					settle +
					' 366 ' +
					settle +
					' H435 V' +
					double +
					' H660 C697 ' +
					end +
					' 755 ' +
					end +
					' 836 ' +
					end;
				const val = t === 0 ? jump : double;
				const on = t === 0 ? step >= 1 && i === 0 : t === 1 || t === 2;
				const mark = t === 0 ? 'only H I' : t === 1 ? 'every line' : 'no jump';
				return (
					<g key={i}>
						<path d={d} fill="none" stroke={col} strokeWidth={6} />
						<text x={851} y={end + 10} fill={col}>
							{['HI', 'H₂', 'I₂'][i]}
						</text>
						{on && (
							<g opacity={prog(f, at(mark), 15)}>
								<circle cx={210 + t * 225} cy={val} r={15} stroke={brick} fill="none" strokeWidth={5} />
								{t === 1 && (
									<text x={467} y={val - 14} fill={col}>
										×2
									</text>
								)}
							</g>
						)}
					</g>
				);
			})}
		</svg>
	);
}
function Plant({ c }: { c: Context }) {
	const { step, id, f, at } = c;
	const hook = id === 'hook';
	const plants = hook ? ['Ammonia plant', 'Sulfuric acid plant'] : ['Contact process'];
	return (
		<div style={{ display: 'flex', gap: 45, height: 590 }}>
			{plants.map((name, i) => {
				const haber = hook && !i;
				const dial = hook ? prog(f, at(haber ? 'two hundred' : 'about one'), 36) : 1;
				const pressure = step >= 8 || (id === 'q3-mistake' && step === 1);
				const catalyst = step === 4 || step === 5 || (id === 'q3-mistake' && step === 0);
				const draw = hook || step < 0 || pressure;
				const ridge = catalyst ? prog(f, at(id === 'q3-mistake' ? 'catalyst increases' : 'catalyst'), 26) : 0;
				return (
					<div
						key={i}
						style={{ position: 'relative', flex: 1, textAlign: 'center', fontSize: 35, color: green, fontWeight: 750 }}
					>
						{name}
						<svg
							width={415}
							height={345}
							style={{ position: 'absolute', top: 57, left: '50%', transform: 'translateX(-50%)' }}
						>
							<path
								d="M17 283V210H98V110H218V202H370V282"
								fill="none"
								stroke="#847863"
								strokeWidth="14"
								strokeLinejoin="round"
							/>
							<rect x={20} y={235} width={88} height={78} rx={22} fill="#bfc8ca" stroke={grey} strokeWidth={4} />
							<rect x={290} y={247} width={105} height={66} rx={25} fill="#eed79a" stroke={grey} strokeWidth={4} />
							{draw && (
								<g transform="translate(323 98)">
									<circle r={66} fill={white} stroke={grey} strokeWidth={6} />
									<path d="M-49 11 A50 50 0 1 1 49 11" fill="none" stroke={green} strokeWidth={6} strokeDasharray="4 10" />
									<path
										d="M0 0H-49"
										stroke={brick}
										strokeWidth={7}
										transform={'rotate(' + (-12 + dial * (haber ? 190 : 15)) + ')'}
									/>
									<circle r={9} fill={INK} />
								</g>
							)}
						</svg>
						<div style={{ ...pos(0, 65, 415), left: '50%', transform: 'translateX(-50%)' }}>
							{haber ? (
								art(3, 30, -20, 304, 380)
							) : (
								<svg width={415} height={345}>
									<rect x={121} y={30} width={115} height={290} rx={49} fill="#e0e9e7" stroke={INK} strokeWidth={5} />
									{[80, 148, 216].map((v) => (
										<g key={v}>
											<rect x={126} y={v} width={105} height={33} fill={amber} />
											{[0, 1, 2, 3, 4].map((n) => (
												<circle key={n} cx={137 + n * 20} cy={v + 16} r={7} fill="#f0c074" />
											))}
										</g>
									))}
								</svg>
							)}
						</div>
						{catalyst && (
							<svg style={pos(608, 138, 295)} height={300} viewBox="0 0 295 300">
								<text x={145} y={40} fill={green} textAnchor="middle" fontSize={28}>
									Lower barrier
								</text>
								<path
									d="M5 205H45C96 205 83 70 142 70S194 245 250 245H285"
									fill="none"
									stroke={grey}
									strokeWidth={4}
									strokeDasharray="8 6"
								/>
								<path
									d={'M5 205H45C96 205 83 ' + (70 + ridge * 85) + ' 142 ' + (70 + ridge * 85) + ' S194 245 250 245H285'}
									fill="none"
									stroke={green}
									strokeWidth={7}
								/>
							</svg>
						)}
						{step === 11 && (
							<div style={{ ...pos(29, 160, 212), color: blue }}>
								Ammonia
								<br />≈ 200 atm
							</div>
						)}
						{draw && (
							<div style={{ ...pos(0, 415, 415), left: '50%', transform: 'translateX(-50%)', opacity: dial, fontSize: 50 }}>
								≈ {haber ? 200 : 1} atm
							</div>
						)}
						<div style={{ ...pos(0, 505, 415), left: '50%', transform: 'translateX(-50%)', color: INK }}>
							{hook || pressure
								? haber
									? '4 → 2 gas particles'
									: '3 → 2 gas particles'
								: step < 0 || catalyst
									? 'V₂O₅ catalyst beds'
									: step <= 3
										? '≈ 450 °C'
										: step <= 5
											? 'V₂O₅ catalyst beds'
											: 'Excess air supplies O₂'}
						</div>
					</div>
				);
			})}
		</div>
	);
}
function Vessels({ c }: { c: Context }) {
	const { step, f, at } = c;
	return (
		<div style={{ display: 'flex', gap: 16 }}>
			{['Open crucible', 'Sealed steel vessel'].map((name, i) => {
				const active = step >= (i ? 2 : 5);
				const start = active ? at(i ? 'sealed vessel' : 'In the crucible') : 0;
				return (
					<div
						key={name}
						style={{
							position: 'relative',
							flex: 1,
							height: 590,
							fontSize: 34,
							textAlign: 'center',
							fontWeight: 700,
							color: active ? green : INK,
						}}
					>
						{name}
						{art(i + 1, 7, 42, 435, 480)}
						{active && (
							<svg style={pos(0, 0, 450)} height={525}>
								{i === 1 && (
									<rect x={168} y={208} width={114} height={145} rx={20} stroke={blue} strokeWidth={4} fill="#e2f2fa" />
								)}
								{Array.from({ length: 12 }, (_, n) => {
									const phase = ((f - start + n * 12) % 90) / 90;
									return (
										<circle
											key={n}
											cx={
												i
													? 188 + (n % 4) * 24 + 4 * Math.sin(phase * 6.28)
													: 176 + (n % 4) * 30 + 10 * Math.sin(phase * 6.28)
											}
											cy={i ? 233 + Math.floor(n / 4) * 43 + 7 * Math.cos(phase * 6.28) : 130 - phase * 88}
											r={8}
											stroke={blue}
											strokeWidth={3}
											fill="#8bcee8"
											opacity={prog(f, start + n * 7, 12) * (i ? 1 : 1 - phase)}
										/>
									);
								})}
							</svg>
						)}
						<div style={{ ...pos(0, 527, 450), fontSize: 32 }}>
							{!active
								? 'Same temperature'
								: i
									? step >= 3
										? 'Q = K  •  residue'
										: 'CO₂ builds up'
									: step >= 6
										? 'Q < K  •  complete'
										: 'CO₂ escapes'}
						</div>
					</div>
				);
			})}
		</div>
	);
}
const cues = ['Heated', 'A graph', 'Justify', 'Open or sealed'];
const board = [
	['Heated or cooled', 'Check which barrier is taller. Its rate changes more. Only temperature changes K.'],
	[
		'Concentration graph',
		'One jump suggests addition or removal. All jump together for a volume change. Curves without a jump suggest a temperature change.',
	],
	['Justify the conditions', 'Weigh yield against rate and practical limits.'],
	['Open or sealed', 'Write K. Can the product stay long enough for Q to reach K?'],
];
function Board({ c }: { c: Context }) {
	const notes = c.id === 'key-notes';
	const prompts = ['Which rate changes more?', 'Which lines jump? What happens next?', 'Why does the plant use these conditions?', 'Can the gas escape?'];
	return (
		<div style={{ ...pos(96, 108, 1728), fontSize: 38, fontWeight: 600 }}>
			<div style={{ fontFamily: FONT_HAND, fontSize: 56, marginBottom: 45 }}>
				{notes ? 'Key notes: what to write in your book' : 'Which words give the question away?'}
			</div>
			{board.map(([title, body], i) => {
				const p = prog(c.f, notes ? 6 + i * 9 : c.at(cues[i]), 15);
				return (
					<div
						key={title}
						style={{
							...plate,
							display: 'grid',
							gridTemplateColumns: '470px auto',
							gap: 22,
							padding: '26px 34px',
							marginBottom: 22,
							opacity: notes ? p : .8 + .2 * p,
							borderLeft: '9px solid ' + (p > .5 ? green : '#c5b697'),
							transform: 'translateY(' + (1 - p) * 14 + 'px)',
							lineHeight: 1.3,
						}}
					>
						<strong style={{ color: green }}>{title}</strong>
						<div style={{color: !notes && p < .5 ? grey : INK}}>{!notes && p < .5 ? prompts[i] : body}</div>
					</div>
				);
			})}
			{notes && <div style={{ fontFamily: FONT_HAND, fontSize: 42, color: green }}>Pause to copy.</div>}
		</div>
	);
}

function Frame({ id }: { id: string }) {
	const f = useCurrentFrame();
	const scene = lesson.scenes.find((s) => s.id === id)!;
	const at = (phrase: string) => cueFrame(scene, phrase);
	const lines = steps[id] ?? [];
	const timings = lines.map(([phrase]) => at(phrase));
	const step = timings.filter((v) => v <= f).length - 1;
	const type = id.startsWith('try') ? 4 : Number(id[1]) - 1;
	const c = { id, f, at, step, type };
	const hold = scene.responseHold;
	const pause = hold ? at('Pause here') : 0;
	const wrapper: React.CSSProperties = {
		position: 'absolute',
		inset: 0,
		fontFamily: FONT_DISPLAY,
		color: INK,
		fontWeight: 600,
		lineHeight: 1.3,
	};
	if (id === 'decision-board' || id === 'key-notes')
		return (
			<div style={wrapper}>
				<Board c={c} />
			</div>
		);
	if (id === 'hook')
		return (
			<div style={wrapper}>
				<div style={{ ...pos(96, 108, 1728), fontFamily: FONT_HAND, fontSize: 54 }}>
					Why pay for high pressure in only one plant?
				</div>
				<div style={{ ...pos(96, 229, 1728), ...plate, padding: 30 }}>
					<Plant c={c} />
				</div>
				<div style={{ ...pos(96, 915, 1728), display: 'flex', gap: 23 }}>
					{titles.map((t, i) => (
						<div
							key={t}
							style={{
								...plate,
								padding: 20,
								fontSize: 33,
								color: green,
								flex: 1,
								opacity: prog(f, at(['temperature', 'a graph', 'industrial', 'open against'][i]), 12),
							}}
						>
							{i + 1}. {t}
						</div>
					))}
				</div>
			</div>
		);
	const [eq, given, stem, demand, decide] = prompts[type];
	const heading = hold
		? type === 4
			? 'Your turn'
			: 'Question ' + (type + 1)
		: id.endsWith('mistake')
			? 'Check for traps'
			: type === 1
				? 'Read the graph at ' + ['t₁', 't₂', 't₃'][Number(id.slice(-1)) - 1]
				: ['Read the profile', '', 'Yield, rate and limits', 'Where does the CO₂ go?', 'Check your answer'][type];
	const visible = lines.map((v, i) => ({ v, i })).filter(({ i }) => i <= step && i > step - 3);
	const focus =
		type === 2
			? step <= 3
				? 'about 450 °C'
				: step <= 5
					? 'a vanadium(V) oxide catalyst'
					: step <= 7
						? 'excess air'
						: 'about 1 atm'
			: type === 3 && step >= 5
				? 'open crucible'
				: type === 3
					? 'sealed steel vessel'
					: type === 4
						? 'ice water'
						: type === 1
							? 't₁, t₂ and t₃'
							: id === 'q1-chain'
								? '450 °C to 550 °C'
								: 'ΔH = −196 kJ/mol';
	const prompt = eq + '    ' + given.replace(/[.]$/, '') + '. ' + stem + ' ' + demand;
	const parts = prompt.split(focus);
	return (
		<div style={wrapper}>
			<div style={{ ...pos(96, 100, 810), fontFamily: FONT_HAND, fontSize: 53 }}>{heading}</div>
			<div
				style={{
					...pos(910, 51, 914),
					display: 'flex',
					justifyContent: 'flex-end',
					gap: 16,
					opacity: hold ? 1 - prog(f, pause, 10) : 1,
				}}
			>
				{titles.map((v, i) => (
					<span
						key={v}
						style={{
							borderRadius: 22,
							padding: '7px 17px',
							fontSize: 28,
							fontWeight: 720,
							background: type === i ? green : '#e7e0d2',
							color: type === i ? white : grey,
						}}
					>
						{i < type ? '✓ ' : ''}
						{v}
					</span>
				))}
			</div>
			{hold ? (
				<>
					<div
						style={{ ...pos(96, 206, 718), ...plate, padding: '28px 33px', fontSize: 34, borderLeft: '9px solid ' + green }}
					>
						<div style={{ fontSize: 26, color: grey, marginBottom: 18 }}>HSC-style question, written for HSCScience</div>
						<div style={{ fontSize: 40, fontWeight: 750, color: green }}>{eq}</div>
						<div style={{ fontSize: 33, marginBottom: 17 }}>{given}</div>
						{stem}
						<div style={{ fontWeight: 750, marginTop: 18 }}>{demand}</div>
					</div>
					<div
						style={{
							...pos(96, 844, 715),
							fontFamily: FONT_HAND,
							fontSize: 40,
							color: green,
							opacity: prog(f, pause - 50, 16),
						}}
					>
						{decide}
					</div>
					<div
						style={{ ...pos(96, 905, 710), fontSize: 39, color: amber, fontFamily: FONT_HAND, opacity: prog(f, pause, 10) }}
					>
						Pause here to answer.
					</div>
					<PauseRing showAt={pause} start={hold.startFrame} end={hold.endFrame} x={1350} y={894} r={58} />
				</>
			) : (
				<>
					<div style={{ ...pos(96, 186, 1728), ...plate, padding: '18px 29px', fontSize: 30, lineHeight: 1.28 }}>
						{parts[0]}
						<span style={{ textDecoration: step >= 0 ? 'underline 5px #d89832' : 'none', textUnderlineOffset: 5 }}>
							{focus}
						</span>
						{parts[1]}
					</div>
					<div style={{ ...pos(96, 411, 717), display: 'grid', gap: 21 }}>
						{visible.map(({ v, i }) => {
							const p = prog(f, timings[i], 14);
							return (
								<div
									key={i}
									style={{
										...plate,
										borderLeft: '9px solid ' + (step === i ? green : '#ccc1a9'),
										padding: '18px 24px',
										fontSize: 35,
										opacity: p * (step === i ? 1 : 0.69),
										transform: 'translateX(' + (1 - p) * -18 + 'px)',
									}}
								>
									{v[2] && (
										<div
											style={{
												textDecoration: 'line-through',
												textDecorationThickness: 4,
												color: brick,
												fontSize: 32,
												marginBottom: 9,
											}}
										>
											{v[2]}
										</div>
									)}
									<div style={{ color: step === i ? green : INK, fontWeight: step === i ? 740 : 590 }}>{v[1]}</div>
								</div>
							);
						})}
					</div>
				</>
			)}
			<div style={{ ...pos(854, hold ? 159 : 388, 970), ...plate, padding: '10px 13px', height: 632 }}>
				{type === 0 || type === 4 ? (
					<Profile c={c} />
				) : type === 1 ? (
					<Graph c={c} />
				) : type === 2 ? (
					<Plant c={c} />
				) : (
					<Vessels c={c} />
				)}
			</div>
			{type === 1 && hold && art(0, 654, 111, 155, 76)}
		</div>
	);
}
export const scenes: Record<string, React.FC> = Object.fromEntries(
	lesson.scenes.map(({ id }) => [id, () => <Frame id={id} />]),
);
