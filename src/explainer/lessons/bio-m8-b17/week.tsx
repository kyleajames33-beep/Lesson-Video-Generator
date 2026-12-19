import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Board, T, Jobs, Line, q, prog, Reveal, Wrong, lesson, grey, teal, red, gold, blue, violet, paper} from './board';
import {Countdown} from '../../kit';
const [made, session, between, drink, food, hormones, injections, vit, assist] = q(
	6,
	'keeps making',
	'four to five',
	'Between sessions',
	'limit how',
	'eat foods',
	"can't make hormones",
	'injections',
	'vitamin D',
	'assists',
);
const [graph, pause] = q(10, 'graph shows', 'Pause here');
const [fall, rise, long, mistake] = q(11, 'urea diffuses', 'keeps making', 'longest gap', 'classic mistake');
const data = [
	[0, 36],
	[0.2, 10],
	[2, 30],
	[2.2, 10],
	[4, 30],
	[4.2, 10],
	[7, 36],
];
function Week({mode}: {mode: 'explain' | 'test' | 'answer'}) {
	const f = useCurrentFrame(),
		demo = mode === 'explain',
		ans = mode === 'answer',
		x = (d: number) => 169 + d * 122,
		y = (v: number) => 701 - v * 10;
	return (
		<g>
			<T x={121} y={230} c={violet} s={34}>
				{demo ? 'Blood urea over one week' : 'Blood urea concentration (mmol/L)'}
			</T>
			{[0, 10, 20, 30, 40].map((v) => (
				<g key={v}>
					<path d={'M169 ' + y(v) + 'h857'} stroke="#cfc7ba" strokeWidth={2} />
					{!demo && (
						<T x={125} y={y(v) + 9} s={28} center c={grey}>
							{v}
						</T>
					)}
				</g>
			))}
			{[0, 2, 4].map((d) => (
				<rect key={d} x={x(d)} y={293} width={25} height={408} fill="#edba58" opacity={0.48} />
			))}
			<path d="M169 293V701H1036" fill="none" stroke={grey} strokeWidth={3} />
			{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon'].map((day, d) => (
				<T key={d} x={x(d)} y={748} s={29} center c={grey}>
					{day}
				</T>
			))}
			{data.slice(1).map(([d, v], i) => {
				const [a, b] = data[i],
					on = ans ? (i % 2 ? f >= rise : f >= fall) : demo && i % 2 === 1 && f >= between;
				return (
					<path
						key={d}
						d={'M' + x(a) + ' ' + y(b) + ' L' + x(d) + ' ' + y(v)}
						fill="none"
						stroke={on ? (i % 2 ? teal : gold) : violet}
						strokeWidth={on ? 10 : 7}
						pathLength={1}
						strokeDasharray={1}
						strokeDashoffset={1 - (demo ? prog(f, session + i * 12, 13) : mode === 'test' ? prog(f, graph + i * 3, 7) : 1)}
						strokeLinecap="round"
					/>
				);
			})}
			<rect x={164} y={791} width={24} height={25} fill="#edba58" />
			<T x={208} y={814} s={29} c={gold}>
				Dialysis session
			</T>
			<T x={765} y={814} s={28} c={grey}>
				Illustrative data
			</T>
			{ans && (
				<Reveal at={long}>
					<path d="M657 307v-30h366v30" stroke={teal} strokeWidth={4} fill="none" />
					<T x={837} y={263} s={28} center c={teal}>
						About 3 days
					</T>
					<circle cx={1023} cy={341} r={16} stroke={teal} strokeWidth={6} fill={paper} />
				</Reveal>
			)}
		</g>
	);
}
export function Repeat() {
	return (
		<Board title="Why is one session never enough?">
			<Week mode="explain" />
			<Line
				x={1117}
				y={273}
				at={made}
				label="The body keeps making urea"
				detail="Failed kidneys cannot clear it."
				end={hormones}
				c={violet}
			/>
			<Line x={1117} y={464} at={session} label="A typical schedule" detail="4 to 5 hours, 3 times a week" c={gold} end={hormones} />
			<T x={1117} y={659} at={between} end={hormones} c={teal}>
				Levels rise between sessions.
			</T>
			<T x={1117} y={745} at={drink} end={hormones} s={32}>
				People may limit fluid intake
			</T>
			<T x={1117} y={791} at={food} end={hormones} s={32}>
				and choose lower-potassium foods.
			</T>
			<Line x={1117} y={301} at={hormones} label="Missing hormone functions" detail="Dialysis cannot take these over." c={red} />
			<T x={1117} y={490} at={injections}>
				EPO injections help make red cells.
			</T>
			<T x={1117} y={576} at={vit}>
				Vitamin D tablets can help too.
			</T>
			<T x={1117} y={746} at={assist} hand s={47} c={gold}>
				Dialysis gives partial support.
			</T>
			<Jobs mode="hd" n={4} />
		</Board>
	);
}
export function Think({index, at}: {index: number; at: number}) {
	const h = lesson.scenes[index].responseHold!;
	return (
		<>
			<T x={1330} y={106} s={28} c={grey}>
				HSC-style question by HSCScience
			</T>
			<T x={1210} y={967} s={50} hand c={gold} at={at}>
				Pause here to answer.
			</T>
			<Countdown start={h.startFrame} end={h.endFrame} ringFrom={at} x={1750} y={947} r={58} />
		</>
	);
}
export function Attempt() {
	return (
		<Board title="Question 1   /   A week of dialysis">
			<Week mode="test" />
			<Think index={9} at={pause} />
			{[
				'A patient with kidney failure has',
				'haemodialysis every Monday,',
				'Wednesday and Friday.',
				'',
				'(a) Explain why blood urea falls',
				'during each session.  (2 marks)',
				'',
				'(b) Explain why it rises between',
				'sessions and why it is highest on',
				'Monday morning.  (3 marks)',
			].map((l, i) => (
				<T key={i} x={1128} y={247 + i * 57} s={38} c={i < 3 ? grey : i < 7 ? teal : blue} at={i < 3 ? 10 : i < 7 ? graph : graph + 44}>
					{l}
				</T>
			))}
		</Board>
	);
}
export function Feedback() {
	const f = useCurrentFrame();
	return (
		<Board title="Question 1   /   Explain both slopes">
			<Week mode="answer" />
			<Line x={1120} y={241} at={fall} label="During treatment" detail="Urea diffuses down its gradient." c={gold} />
			<Reveal at={fall} end={rise}>
				<rect x={1125} y={344} width={312} height={104} fill="#f5d2cc" />
				<rect x={1437} y={344} width={325} height={104} fill="#d9eef4" />
				<path d="M1437 344v104" stroke={grey} strokeWidth={5} strokeDasharray="12 18" />
				{[0, 1, 2].map((i) => (
					<circle key={i} cx={1180 + ((f - fall + i * 22) % 86) * 6} cy={365 + i * 30} r={9} fill={violet} />
				))}
				<T x={1124} y={495} c={red} s={30}>
					Blood
				</T>
				<T x={1452} y={495} c={blue} s={30}>
					Fresh dialysate
				</T>
			</Reveal>
			<Line x={1120} y={444} at={rise} label="Between sessions" detail="Protein breakdown still makes urea." />
			<T x={1145} y={551} at={rise} s={33}>
				Failed kidneys cannot clear it.
			</T>
			<Line x={1120} y={680} at={long} label="Monday morning" detail="The longest gap gives the highest peak." c={violet} />
			<Wrong x={110} y={949} label="Each session repairs the kidneys." at={mistake} w={548} />
			<T x={860} y={949} s={39} c={teal} at={mistake}>
				Each session removes urea.
			</T>
		</Board>
	);
}
