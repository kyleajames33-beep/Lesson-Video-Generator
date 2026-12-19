import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Board, T, Pic, Flow, Focus, Line, Jobs, Reveal, Wrong, q, prog, green, grey, red, blue, teal, gold, paper} from './board';
import {Think} from './week';
const [whole, donorSource] = q(8, 'whole organ', 'living or deceased');
const [low, joins, all, stop, foreign, attack, rejection, match, drugs, risk] = q(
	8,
	'placed low',
	'joined to',
	'filters all',
	'dialysis can stop',
	'recognise',
	'attack it',
	'rejection',
	'Close tissue',
	'immunosuppressant drugs',
	'infections',
);
export function Transplant() {
	const f = useCurrentFrame();
	return (
		<Board title="How much can a transplant restore?">
			<Pic name="graft" x={532} y={515} w={480} />
			<Reveal at={whole} end={foreign}>
				<path d="M246 254 H310 L350 272 M237 752 H395 L442 729" fill="none" stroke={grey} strokeWidth={3} />
				<T x={96} y={235} c={grey} s={32}>Original</T>
				<T x={96} y={275} c={grey} s={32}>kidney</T>
				<T x={96} y={764} c={grey} s={32}>Bladder</T>
			</Reveal>
			<Focus x={705} y={581} r={112} at={low} end={foreign} c={green} />
			<Flow d="M524 500 Q602 578 674 578" c={red} at={joins} end={all} />
			<Flow d="M673 593Q589 580 493 537" c={blue} at={joins} end={all} />
			<Flow d="M683 618 Q623 610 587 708" c={gold} at={joins} end={all} />
			<Line y={264} at={donorSource} end={foreign} label="Donor kidney" detail="From a living or deceased donor" />
			<T x={1015} y={370} s={34} b={500} c={green} at={low} end={foreign}>
				Low in the abdomen, near the bladder
			</T>
			<Line
				y={462}
				at={joins}
				end={foreign}
				label="Blood vessels and bladder"
				detail="The original kidneys usually stay in place."
				c={blue}
			/>
			<Line
				y={667}
				at={all}
				end={foreign}
				label="Continuous filtering and hormones"
				detail="A functioning graft restores these jobs."
				c={green}
			/>
			<T x={1015} y={784} s={33} c={green} at={stop} end={foreign}>
				Dialysis can stop and diet limits ease.
			</T>
			<Reveal at={foreign}>
				{[-1, 0, 1].map((i) => {
					const angle = i * 0.67,
						p = prog(f, attack - 48, 80) - 0.65 * prog(f, drugs, 30),
						distance = 260 - 148 * p;
					return (
						<g key={i} opacity={1 - 0.75 * prog(f, drugs, 24)}>
							<circle cx={708 + 69 * Math.cos(angle)} cy={580 + i * 61} r={11} fill={red} stroke={paper} strokeWidth={3} />
							<circle
								cx={708 + distance * Math.cos(angle)}
								cy={580 + i * distance * 0.68}
								r={32}
								fill="#e8d5eb"
								stroke="#805793"
								strokeWidth={5}
							/>
							<circle cx={701 + distance * Math.cos(angle)} cy={580 + i * distance * 0.68} r={17} fill="#805793" />
						</g>
					);
				})}
			</Reveal>
			<Line
				x={1020}
				y={247}
				at={foreign}
				end={rejection}
				label="Foreign antigens"
				detail="Immune cells recognise donor proteins."
				c={red}
			/>
			<Line x={1020} y={247} at={rejection} label="Rejection" detail="Immune cells attack the donor kidney." c={red} />
			<Line x={1020} y={425} at={match} label="Close tissue matching" detail="A closer match helps reduce rejection." />
			<Line x={1020} y={605} at={drugs} label="Lifelong immunosuppressants" detail="These drugs dampen the immune attack." c={blue} />
			<T x={1045} y={798} at={risk} s={33} c={red}>
				Greater risk of infections and some cancers
			</T>
			<Jobs mode="graft" at={all} />
		</Board>
	);
}
const [hd, home, pd, graft, long, short, wait, surgery, fail, bridge] = q(
	9,
	'In-centre',
	'Home haemodialysis',
	'Peritoneal dialysis',
	'A transplant',
	'many people live',
	"aren't enough",
	'wait for one',
	'surgery',
	'eventually fail',
	'while they wait',
);
const columns = [
	[
		'In-centre haemodialysis',
		'Diffusion in a dialyser',
		'Often 3 visits per week',
		'No hormone production',
		'Travel and recovery time',
		'Access infection or fatigue',
		'Home treatment is also possible.',
	],
	[
		'Peritoneal dialysis',
		'Diffusion across the lining',
		'Daily at home',
		'No hormone production',
		'Greater independence',
		'Peritonitis',
		'Needs training and a suitable home',
	],
	[
		'Transplant',
		'A donor kidney',
		'Continuous function',
		'Restores hormone functions',
		'Daily medication',
		'Rejection or infection',
		'The wait can take years.',
	],
];
export function Compare() {
	const f = useCurrentFrame();
	return (
		<Board title="How do the three options compare?">
			{columns.map((col, i) => {
				const c = [gold, teal, green][i],
					at = [hd, pd, graft][i],
					cx = 373 + i * 584;
				return (
					<g key={i} opacity={f >= [pd, graft, 99999][i] ? 0.65 : 1}>
						<Pic name={(['machine', 'bags', 'graft'] as const)[i]} x={cx} y={263} w={[136, 170, 130][i]} />
						<T x={cx} y={421} s={38} c={c} center>
							{col[0]}
						</T>
						{col.slice(1).map((item, j) => (
							<g key={j}>
								<path d={'M' + (cx - 258) + ' ' + (449 + j * 64) + 'h516'} stroke="#c7bfb2" strokeWidth={2} />
								<T
									x={cx}
									y={495 + j * 64}
									s={j === 5 ? 28 : 31}
									center
									c={j === 4 ? red : j === 5 ? c : grey}
									at={j === 5 ? [home, pd + 60, wait][i] : at + j * 10}
								>
									{item}
								</T>
							</g>
						))}
					</g>
				);
			})}
			<Reveal at={long}>
				<rect x={96} y={884} width={1728} height={107} rx={22} fill="#e3eee5" />
				<T x={960} y={951} center s={40} c={green}>
					{f >= bridge
						? 'Dialysis can keep people alive while they wait for a transplant.'
						: f >= fail
							? 'If a graft fails, the person may need dialysis again.'
							: f >= surgery
								? 'Surgery is unsuitable for some people.'
								: f >= short
									? 'Demand for donor kidneys exceeds supply.'
									: 'For many suitable patients, a transplant offers longer survival.'}
				</T>
			</Reveal>
		</Board>
	);
}
const [age, work, brother, evaluate, pause] = q(12, 'thirty-eight-year-old', 'work full time', 'brother', 'Evaluate', 'Pause here');
const [functioning, job, donor, operation, immune, loss, verdict, wrong] = q(
	13,
	'works all',
	'work more',
	'matched living',
	'surgery',
	'lifelong',
	'still be rejected',
	'Overall',
	'classic mistake',
);
function Case({feedback = false}: {feedback?: boolean}) {
	const f = useCurrentFrame(),
		x = 129;
	return (
		<g>
			<rect x={95} y={201} width={805} height={630} rx={28} stroke="#d6ccbc" strokeWidth={3} fill={paper} />
			<T x={x} y={275} s={29} c={grey}>
				PATIENT HISTORY
			</T>
			{[
				'A 38-year-old has kidney failure.',
				'They have had haemodialysis at a',
				'hospital unit three times a week',
				'for two years.',
				'',
				'They work full time.',
				'',
				'Their brother is a close tissue match',
				'and wants to donate a kidney.',
			].map((l, i) => (
				<T
					key={i}
					x={x}
					y={361 + i * 51}
					s={38}
					c={feedback && ((i === 5 && f >= job) || (i >= 7 && f >= donor)) ? teal : grey}
					at={feedback ? 0 : i < 5 ? age : i < 7 ? work : brother}
				>
					{l}
				</T>
			))}
			{feedback && (
				<>
					<path d="M130 631h334" stroke={teal} strokeWidth={5} opacity={prog(f, job, 12)} />
					<path d="M130 732h613" stroke={teal} strokeWidth={5} opacity={prog(f, donor, 12)} />
				</>
			)}
		</g>
	);
}
export function AttemptTwo() {
	return (
		<Board title="Question 2   /   A potential living donor">
			<Case />
			<Think index={11} at={pause} />
			<Reveal at={evaluate}>
				<T x={995} y={346} c={teal} s={49}>
					The decision
				</T>
				{['Evaluate a kidney transplant for', 'this person, compared with', 'continuing haemodialysis.'].map((l, i) => (
					<T key={i} x={995} y={455 + i * 68} s={48}>
						{l}
					</T>
				))}
				<T x={995} y={724} c={grey}>
					5 marks
				</T>
			</Reveal>
		</Board>
	);
}
export function FeedbackTwo() {
	return (
		<Board title="Question 2   /   Weigh the benefits and risks">
			<Case feedback />
			<Line y={239} at={functioning} label="Continuous function" detail="The transplant restores hormone functions." />
			<T x={1015} y={358} s={33} at={job}>
				No hospital sessions interrupt work.
			</T>
			<Line y={454} at={donor} label="A willing matched donor" detail="This could avoid the deceased-donor wait." c={blue} />
			<Line y={634} at={operation} label="Both need surgery" detail="The donor also faces surgical risks." c={red} />
			<T x={1015} y={745} s={32} at={immune} c={red}>
				Lifelong immune suppression raises infection risk.
			</T>
			<T x={1015} y={805} s={32} at={loss} c={red}>
				The graft may still be rejected or fail.
			</T>
			<T x={102} y={949} s={39} at={verdict} c={green}>
				A transplant is preferable here if both are suitable.
			</T>
			<Wrong x={1224} y={949} at={wrong} label="A transplant is a cure." w={369} />
		</Board>
	);
}
