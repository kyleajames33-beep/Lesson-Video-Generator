import React from 'react';
import { useCurrentFrame } from 'remotion';
import { prog, Countdown, DrawPath } from '../../kit';
import { A, B, G, I, R, V, D, at, range, scenes, Board, T, Ring, Show, Flow, Plate, Molecule, Starch, Grain, Arrow } from './board';
import { Tank, Kernels } from './water';

function Hook() {
	const f = useCurrentFrame(),
		poison = at(1, 'toxins'),
		credit = at(1, 'Aboriginal peoples'),
		water = at(1, 'water'),
		shift = prog(f, water, 32);
	return (
		<Board title="What is inside a cycad seed?">
			<Plate p={0} x={98} y={197} w={815 + 28 * prog(f, 0, 280) - 143 * shift} />
			<Show end={water}>
				<Ring x={509} y={507} rx={75} ry={144} t={6} />
				<T x={1010} y={270} s={46}>
					Cycads make seeds, not true fruit.
				</T>
				<T x={1010} y={332} s={37} c={D}>
					The kernel inside the seed stores starch.
				</T>
				<path d="M544 506L1010 433M544 512L1025 666" stroke={D} strokeDasharray="8 8" fill="none" strokeWidth={3} />
				<circle cx={1145} cy={550} r={171} fill="#f9dfaf" stroke={D} strokeWidth={4} />
				{range(15).map((i) => (
					<Grain key={i} x={1145 + 34 * Math.sqrt(i) * Math.cos(i * 2.4)} y={550 + 34 * Math.sqrt(i) * Math.sin(i * 2.4)} />
				))}
				<Show t={poison}>
					{range(30).map((i) => (
						<circle
							key={i}
							cx={1145 + 28 * Math.sqrt(i) * Math.sin(i * 2.4)}
							cy={550 + 28 * Math.sqrt(i) * Math.cos(i * 2.4)}
							r={8}
							fill={R}
						/>
					))}
				</Show>
				<Grain x={1397} y={498} />
				<T x={1450} y={512}>
					Starch for food
				</T>
				<Show t={poison}>
					<circle cx={1397} cy={590} r={10} fill={R} />
					<T x={1450} y={604} c={R}>
						Toxins
					</T>
				</Show>
				<T x={975} y={823} s={40} c={G} t={credit}>
					Aboriginal peoples developed ways
				</T>
				<T x={975} y={880} s={40} c={G} t={credit + 14}>
					to remove these toxins.
				</T>
			</Show>
			<Show t={water}>
				<Plate p={1} x={940 + 90 * (1 - shift)} y={234} w={845} />
				<T x={965} y={955} mid hand s={66} c={G}>
					How does water take the toxin out but leave the food?
				</T>
			</Show>
		</Board>
	);
}
const creditLine = 'Beck (1992), Asmussen (2011) and Australian Museum';
function Knowledge() {
	const f = useCurrentFrame(),
		crack = at(2, 'crack'),
		bag = at(2, 'woven bag'),
		water = at(2, 'running water'),
		last = at(2, 'not a recipe');
	return (
		<Board title="Whose knowledge is this?">
			<Plate p={0} x={95} y={351} w={372} />
			<T x={98} y={234} s={42} c={G}>
				Aboriginal peoples hold this traditional knowledge today.
			</T>
			<Plate p={1} x={485} y={293} w={928 + 25 * prog(f, 0, 310)} />
			<T x={98} y={788} s={33} c={D}>
				Methods vary by place.
			</T>
			<Show t={crack} end={bag}>
				<Ring x={967} y={432} rx={152} ry={65} t={crack} />
			</Show>
			<Show t={bag} end={water}>
				<Ring x={984} y={566} rx={200} ry={71} t={bag} />
			</Show>
			<Show t={water}>
				<Flow x={562} y={730} w={787} />
			</Show>
			<g opacity={1 - 0.6 * prog(f, last, 15)}>
				{['Cracked kernels', 'Woven bag', 'Running water'].map((s, i) => (
					<T key={i} x={1440} y={405 + i * 112} t={[crack, bag, water][i]} s={42} c={i === 2 ? B : I}>
						{s}
					</T>
				))}
			</g>
			<T x={962} y={935} mid hand c={R} s={61} t={last}>
				This is chemistry to understand, not a recipe to try.
			</T>
			<T x={96} y={1014} s={27} c={D}>
				{creditLine}
			</T>
		</Board>
	);
}
function Dissolves() {
	const f = useCurrentFrame(),
		cy = at(3, 'cycasin'),
		ma = at(3, 'macrozamin'),
		sugar = at(3, 'sugar part'),
		oh = at(3, 'O H groups'),
		bond = at(3, 'hydrogen bonds'),
		out = at(3, 'dissolve well'),
		st = at(3, 'Starch'),
		solid = at(3, 'solid grains'),
		packed = at(3, 'held together');
	return (
		<Board title="Why do toxins dissolve while starch stays behind?">
			<Plate p={1} x={95} y={370} w={481} />
			<Show end={st}>
				<T x={638} y={267} t={cy} c={R}>
					Cycasin in Cycas seeds
				</T>
				<T x={638} y={333} t={ma} c={R}>
					Macrozamin in Macrozamia seeds
				</T>
				<T x={1390} y={267} t={cy} s={35} c={A}>
					one sugar
				</T>
				<T x={1390} y={333} t={ma} s={35} c={A}>
					two linked sugars
				</T>
				<g transform={'translate(' + (700 + 130 * prog(f, out, 62)) + ' 492) scale(1.02)'}>
					<Molecule sugar={cy} second={ma} oh={oh} dock={bond} />
				</g>
				<T x={1290} y={431} s={36} c={A} t={sugar} end={bond}>
					Sugar part with OH groups
				</T>
				<T x={650} y={971} s={43} c={B} t={bond}>
					Water forms hydrogen bonds with the OH groups.
				</T>
				<T x={110} y={770} hand s={50} t={out} c={G}>
					Both dissolve in water.
				</T>
			</Show>
			<Show t={st + 10}>
				<T x={670} y={297} s={49}>
					Starch has long chains.
				</T>
				<g transform="translate(678 377) scale(1.52)">
					<Starch bond={packed} oh={solid} />
				</g>
				<T x={655} y={901} c={B} s={39} t={packed}>
					Hydrogen bonds hold the chains together in solid grains.
				</T>
				<T x={655} y={976} c={G} s={43} t={at(3, "don't dissolve")}>
					The grains stay solid in cold water.
				</T>
			</Show>
		</Board>
	);
}
function Crushing() {
	const split = at(4, 'Crushing'),
		surface = at(4, 'more surface'),
		short = at(4, 'shorter path'),
		move = at(4, 'faster');
	return (
		<Board title="Why does crushing speed up leaching?">
			<Kernels {...{ split, surface, short, move }} />
			<T x={520} y={833} mid c={B} t={at(4, 'long way')}>
				Long path from the centre
			</T>
			<T x={1370} y={833} mid c={G} t={surface}>
				More surface touches water.
			</T>
			<T x={1370} y={894} mid c={B} t={short}>
				The path out is shorter.
			</T>
			<T x={960} y={990} mid hand c={G} s={59} t={move}>
				Toxin leaves the pieces faster.
			</T>
		</Board>
	);
}
function Equation({ t }: { t: number }) {
	return (
		<Show t={t}>
			<T x={100} y={256} s={46} c={G}>
				Toxin in seed
			</T>
			<Arrow x={423} y={229} len={142} />
			<Arrow x={565} y={252} angle={180} len={142} c={V} />
			<T x={604} y={256} s={46} c={B}>
				Toxin in water
			</T>
		</Show>
	);
}
function Still() {
	const f = useCurrentFrame(),
		ways = at(5, 'both ways'),
		start = at(5, 'At first'),
		back = at(5, 'builds up'),
		equal = at(5, 'equal'),
		net = at(5, 'no net change'),
		left = at(5, 'left in the seed');
	const t = Math.min(1, Math.max(0, (f - back) / (equal - back)));
	return (
		<Board title="What happens if the water stays still?">
			<Equation t={at(5, 'dissolving')} />
			<Tank
				mode="still"
				title="A small volume of unchanged water"
				x={102}
				y={359}
				k={0.96}
				start={start}
				duration={equal - start}
				arrows={ways}
				graph={left - 48}
				level
			/>
			<Show t={at(5, 'idea')}>
				<T x={1007} y={379} s={44}>
					Rate of movement
				</T>
				{['Out of the seed', 'Back into the seed'].map((s, i) => (
					<g key={i}>
						<T x={1007} y={467 + i * 127} c={i ? V : G} s={35}>
							{s}
						</T>
						<rect x={1007} y={489 + i * 127} width={680} height={36} rx={10} fill="#e3dacb" />
						<rect
							x={1007}
							y={489 + i * 127}
							width={(i ? 365 * t : 653 - 288 * t) * prog(f, start, 18)}
							height={36}
							rx={10}
							fill={i ? V : G}
						/>
					</g>
				))}
			</Show>
			<T x={1007} y={762} s={51} hand c={B} t={at(5, 'dissolving')} end={start - 12}>
				Which way is faster at first?
			</T>
			<T x={1007} y={736} s={46} c={G} t={equal}>
				The two rates are equal.
			</T>
			<T x={1007} y={801} s={33} c={D} t={equal + 12}>
				The water is still far from saturated.
			</T>
			<T x={1007} y={874} t={net}>
				No net change in the seed.
			</T>
			<T x={1007} y={935} t={left} c={R}>
				Some toxin remains.
			</T>
			<T x={98} y={1012} s={32} c={B} t={ways}>
				Leaching removes a substance by dissolving it in water that is then taken away.
			</T>
		</Board>
	);
}
function Running() {
	const flow = at(6, 'carrying dissolved'),
		q = at(6, 'Q below K'),
		wins = at(6, 'forward direction'),
		leave = at(6, 'keeps leaving');
	const f = useCurrentFrame(),
		px = 1410 - 206 * prog(f, q - 8, 23);
	return (
		<Board title="How does the stream change the balance?">
			<Equation t={0} />
			<Show t={q - 10}>
				<path d="M1100 251H1750" stroke={D} strokeWidth={5} />
				<path d="M1500 228v45" stroke={I} strokeWidth={5} />
				<T x={1500} y={215} mid s={38}>
					K
				</T>
				<T x={px} y={215} mid s={38} c={G}>
					Q
				</T>
				<circle cx={px} cy={251} r={12} fill={G} />
			</Show>
			<Tank x={90} y={348} k={0.95} mode="still" title="Small, unchanged volume" start={-200} graph={-200} />
			<Tank
				x={1040}
				y={348}
				k={0.95}
				mode="flow"
				title="Running water"
				start={flow}
				duration={leave - flow + 122}
				graph={flow}
				arrows={flow}
			/>
			<T x={960} y={981} mid s={46} c={G} t={flow} end={wins}>
				The stream carries dissolved toxin away.
			</T>
			<T x={960} y={981} mid s={46} c={G} t={wins + 10}>
				Q &lt; K, so more toxin leaves the seed than returns.
			</T>
		</Board>
	);
}
function Methods() {
	const f = useCurrentFrame(),
		pool = at(7, 'still pools'),
		roast = at(7, 'roasted'),
		aged = at(7, 'aged'),
		observe = at(7, 'observing'),
		emp = at(7, 'empirical knowledge');
	return (
		<Board title="Different methods suit different local conditions">
			<Plate p={1} x={94} y={223} w={511} />
			<Show t={pool}>
				<Plate p={2} x={90} y={574} w={535} />
				<T x={357} mid y={880} c={B}>
					Still pool or waterhole
				</T>
			</Show>
			<Show end={pool}>
				<Tank x={848} y={295} mode="flow" start={-24} title="Running water" graph={0} />
			</Show>
			<Show t={pool + 7} end={roast}>
				<Tank
					x={849}
					y={251}
					mode="pool"
					start={pool}
					duration={at(7, 'balance') - pool}
					graph={pool}
					title="A large volume of still water"
				/>
				<T x={1245} y={946} mid s={38} c={G} t={at(7, 'far more')}>
					Far less toxin remains at equilibrium.
				</T>
			</Show>
			<Show t={roast + 7}>
				<T x={757} y={293} s={44}>
					Some communities roasted seeds before leaching.
				</T>
				<T x={757} y={387} s={44} t={aged}>
					Others aged seeds for months.
				</T>
				<T x={757} y={478} s={39} c={B} t={at(7, 'water was')}>
					Water supply influenced the method.
				</T>
				<DrawPath at={observe} d="M760 559H1750" width={3} color={G} />
				{['Observed', 'Tested', 'Passed on'].map((s, i) => (
					<T key={i} x={760 + i * 327} y={665} c={G} s={45} t={[observe, at(7, 'testing'), at(7, 'passing')][i]}>
						{s}
					</T>
				))}
				<T x={752} y={764} s={49} hand t={at(7, 'many generations')}>
					Over many generations
				</T>
				<T x={752} y={879} s={46} c={G} t={emp}>
					Empirical knowledge comes from evidence.
				</T>
			</Show>
			<T x={96} y={1014} s={27} c={D}>
				{creditLine}
			</T>
		</Board>
	);
}
function Memory() {
	return (
		<Board title="What keeps the toxin moving out?">
			<Tank x={96} y={313} mode="flow" start={0} duration={387} title="Running water" graph={0} />
			<T x={960} y={416} hand s={79} c={G} t={at(8, 'running water')}>
				Running water keeps
			</T>
			<T x={960} y={513} hand s={79} c={G} t={at(8, 'the toxin leaving')}>
				the toxin leaving.
			</T>
			<DrawPath at={at(8, 'leaving')} color={A} d="M969 540Q1218 530 1490 540" />
			<T x={964} y={671} t={at(8, 'dissolves')}>
				The toxin dissolves in water.
			</T>
			<T x={964} y={744} t={at(8, 'flow')} c={B}>
				Flow keeps Q below K.
			</T>
		</Board>
	);
}

function Prompt({ first, answer = false }: { first: boolean; answer?: boolean }) {
	const f = useCurrentFrame(),
		x = first || answer ? 112 : 716;
	const mark = (s: string, t: number) => (
		<tspan style={answer && f >= t ? { textDecoration: 'underline', textDecorationColor: A, fill: A } : {}}>{s}</tspan>
	);
	const lines = first
		? [
				'In a thought experiment, equal masses of crushed cycad kernel are soaked in two ways.',
				<>Sample X is placed in a small container of water that is {mark('never changed', at(10, 'In the small container'))}.</>,
				<>
					Sample Y is placed in a woven bag held in a {mark('flowing stream', at(10, 'In the stream'))}. The toxin in the kernels is{' '}
					{mark('water-soluble', at(10, 'dissolved toxin'))}.
				</>,
				'Explain, using equilibrium, why more toxin is removed from Sample Y.',
			]
		: [
				<>After leaching, a woven bag of crushed cycad kernels</>,
				<>
					{mark('still holds the starch', at(12, 'so it stays behind'))}, but{' '}
					{mark('most of the toxin has been removed', at(12, 'dissolve and are carried away'))}.
				</>,
				'Explain why water separates the toxin from the starch.',
			];
	return (
		<>
			{lines.map((line, i) => (
				<T
					key={i}
					x={x}
					y={222 + (first || answer ? 52 : 73) * i + (i === lines.length - 1 ? 12 : 0)}
					s={i === lines.length - 1 ? 38 : 33}
					c={i === lines.length - 1 ? G : I}
					t={answer ? -100 : i * 11}
				>
					{line}
				</T>
			))}
		</>
	);
}
function Attempt({ first }: { first: boolean }) {
	const h = scenes[first ? 8 : 10].responseHold!,
		pause = first ? at(9, 'Pause here') : at(11, 'Pause here');
	return (
		<Board title="HSC-style question, written for HSCScience">
			<Prompt first={first} />
			{first ? (
				<>
					<Tank x={117} y={491} mode="still" quiet start={9999} k={0.76} title="X   Small container, water never changed" />
					<Tank x={872} y={491} mode="flow" quiet start={9999} k={0.76} title="Y   Bag in a flowing stream" />
				</>
			) : (
				<Plate p={1} x={88} y={293} w={580} />
			)}
			<g transform={first ? 'translate(112 771)' : 'translate(715 456)'}>
				<rect width={first ? 1260 : 1040} height={194} rx={16} stroke="#928978" strokeWidth={3} fill="#fffdf8" />
				{[60, 118, 171].map((y) => (
					<path key={y} d={'M28 ' + y + 'h' + (first ? 1204 : 984)} stroke="#bcb9b1" strokeWidth={2} />
				))}
			</g>
			<T x={1613} y={955} mid hand s={45} t={pause}>
				Pause here to answer.
			</T>
			<Countdown start={h.startFrame} end={h.endFrame} x={1613} y={765} ringFrom={pause} />
		</Board>
	);
}
function Feedback({ first }: { first: boolean }) {
	const stream = at(10, 'In the stream'),
		equal = at(10, 'equals'),
		grain = at(12, 'solid grains'),
		wrong = first ? at(10, 'If you wrote') : at(12, 'If you wrote'),
		cross = first ? at(10, 'equally both ways') : at(12, 'O H groups too');
	return (
		<Board title={first ? 'Why does more toxin leave Sample Y?' : 'Why does the starch stay?'}>
			<Prompt first={first} answer />
			{first ? (
				<>
					<Tank
						title="X   Still water"
						x={104}
						y={462}
						k={0.68}
						mode="still"
						start={0}
						graph={0}
						arrows={at(10, 'both ways')}
						duration={equal}
					/>
					<Tank
						title="Y   Flowing stream"
						x={665}
						y={462}
						k={0.68}
						mode="flow"
						start={stream}
						graph={stream}
						arrows={stream}
						duration={115}
					/>
					<T x={1230} y={519} s={36} c={V} t={equal}>
						The return rate equals
					</T>
					<T x={1230} y={569} s={36} c={V} t={equal}>
						the rate out.
					</T>
					<T x={1230} y={621} s={36} t={at(10, 'no net')}>
						No net change.
					</T>
					<T x={1230} y={715} s={36} c={G} t={at(10, 'carried away')}>
						Flow removes toxin.
					</T>
					<T x={1230} y={765} s={36} c={G} t={at(10, 'Q stays')}>
						Q &lt; K, so net movement
					</T>
					<T x={1230} y={815} s={36} c={G} t={at(10, 'Q stays')}>
						out continues.
					</T>
				</>
			) : (
				<>
					<g transform="translate(185 456) scale(.96)">
						<Molecule upperWaterOnly sugar={0} oh={at(12, 'O H')} dock={at(12, 'hydrogen bonds')} />
					</g>
					<Show t={grain - 20}>
						<g transform="translate(1040 451) scale(.87)">
							<Starch bond={grain} oh={cross} />
						</g>
					</Show>
					<T x={115} y={835} s={34} c={B} t={at(12, 'hydrogen bonds')}>
						Toxin OH groups hydrogen bond with water.
					</T>
					<T x={115} y={886} s={34} c={G} t={at(12, 'dissolve')}>
						The toxin dissolves and washes away.
					</T>
					<T x={952} y={758} s={33} c={B} t={grain}>
						Hydrogen bonds hold starch chains together
					</T>
					<T x={952} y={808} s={33} c={B} t={grain}>
						in tightly packed grains.
					</T>
					<T x={952} y={861} s={33} c={G} t={at(12, "don't dissolve")}>
						The grains stay solid in cold water.
					</T>
				</>
			)}
			<T x={121} y={972} s={39} c={R} t={wrong}>
				{first ? 'In still water the toxin stops dissolving.' : 'Starch stays because it is non-polar.'}
			</T>
			<DrawPath at={cross} dur={12} d={first ? 'M109 967L842 944' : 'M109 967L799 944'} color={R} width={6} />
			<T x={963} y={975} hand s={51} c={G} t={cross}>
				{first ? 'Still moving equally both ways.' : 'Polar, but packed into grains.'}
			</T>
		</Board>
	);
}
function Decision() {
	const next = at(13, 'Next');
	const rows: [number, string, string][] = [
		[at(13, 'name'), 'Name the toxin', 'Its OH groups form hydrogen bonds with water, so it dissolves.'],
		[at(13, 'Crushing'), 'Effect of crushing', 'More exposed surface lets the toxin leave faster.'],
		[at(13, 'both ways'), 'Compare rates', 'Toxin moves both ways. Flow removes it, so Q < K and more leaves than returns.'],
		[at(13, 'credit'), 'Credit the source', 'Aboriginal peoples developed this traditional knowledge over generations.'],
	];
	return (
		<Board title="How would you explain leaching?">
			{rows.map(([t, h, l], i) => (
				<Show key={i} t={t}>
					<T x={108} y={248 + 144 * i} s={43} c={G}>
						{h}
					</T>
					<T x={109} y={303 + 144 * i} s={36}>
						{l}
					</T>
					<DrawPath at={t} color={A} width={4} d={'M110 ' + (266 + 144 * i) + 'h308'} />
				</Show>
			))}
			<Show t={next}>
				<T x={110} y={889} hand s={64} c={B}>
					Next up
				</T>
				<T x={110} y={960} s={46}>
					Solubility rules and precipitation
				</T>
				<Plate p={3} x={1522} y={753} w={145} />
			</Show>
		</Board>
	);
}
function Notes() {
	const lines = [
		['Cycad kernels', 'Aboriginal peoples developed varied leaching methods.'],
		['Soluble toxin', 'Its sugar OH groups form hydrogen bonds with water.'],
		['Starch also has OH groups', 'Hydrogen bonds hold chains in solid grains in cold water.'],
		['Crushing', 'More surface and shorter paths speed removal.'],
		['Toxin in seed ⇌ toxin in water', 'In still water, rates can match while some toxin remains.'],
	];
	return (
		<Board title="Key notes: what to write in your book">
			{lines.map(([h, ...body], i) => (
				<g key={i} transform={'translate(104 ' + (245 + 160 * i) + ')'}>
					<T x={0} y={0} s={40} c={G}>
						{h}
					</T>
					{body.map((v, j) => (
						<T key={j} x={0} y={47 + j * 43} s={34}>
							{v}
						</T>
					))}
				</g>
			))}
			<Plate p={1} x={1279} y={236} w={511} />
			<T x={1534} mid y={664} hand s={54} c={G}>
				Running water
			</T>
			<T x={1534} mid y={726} hand s={54} c={G}>
				carries toxin away.
			</T>
			<T x={1534} mid y={816} s={33} c={B}>
				Q stays below K.
			</T>
		</Board>
	);
}
export const SCENES: Record<string, React.FC> = {
	hook: Hook,
	'whose-knowledge': Knowledge,
	'why-dissolves': Dissolves,
	crushing: Crushing,
	'still-water': Still,
	'running-water': Running,
	'many-methods': Methods,
	'memory-aid': Memory,
	'attempt-1': () => <Attempt first />,
	'feedback-1': () => <Feedback first />,
	'attempt-2': () => <Attempt first={false} />,
	'feedback-2': () => <Feedback first={false} />,
	'decision-rule': Decision,
	'key-notes': Notes,
};
