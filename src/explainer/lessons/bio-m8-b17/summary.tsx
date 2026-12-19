import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Board, T, Pic, Jobs, Line, q, grey, teal, gold, red, blue, green, Reveal} from './board';
const [name, how, limits, next] = q(14, 'name the job', 'explain how', 'say what', 'Next');
export function Decision() {
	const f = useCurrentFrame();
	return (
		<Board title="Three steps for a kidney technology question">
			<Line x={110} y={257} at={name} label="1    Name the lost job" detail="Which kidney function has failed?" c={red} />
			<Line x={110} y={463} at={how} label="2    Explain the mechanism" detail="How does this treatment take over?" c={teal} />
			<Line x={110} y={668} at={limits} label="3    Weigh the limitations" detail="Which jobs or risks still need attention?" c={gold} />
			<Pic name="machine" x={1343} y={505} w={405} at={how} end={limits} />
			<Pic name="bags" x={1343} y={505} w={476} at={limits} end={next} />
			<Pic name="graft" x={1343} y={452} w={364} at={next} />
			<T x={1354} y={805} center s={43} hand at={next} c={teal}>
				Next up • Module 8 evaluation practice
			</T>
			<Jobs mode={f < how ? 'failure' : f < limits ? 'hd' : f < next ? 'pd' : 'graft'} n={f < next ? 4 : 5} />
		</Board>
	);
}
const notes = [
	['Kidney failure', 'Urea, excess water and potassium build up.'],
	['Haemodialysis', 'Urea diffuses into dialysate. Pressure removes water.'],
	['Repeated sessions', 'The body keeps making urea. Dialysis cannot replace hormones.'],
	['Peritoneal dialysis', 'Water crosses the abdominal lining by osmosis.'],
	['Transplant', 'A working graft filters continuously. Rejection remains a risk.'],
];
export function Notes() {
	return (
		<Board title="Key notes to write in your book">
			{notes.map(([term, a], i) => (
				<Reveal key={term} at={i * 8}>
					<g transform={'translate(100 ' + (245 + i * 157) + ')'}>
						<T x={0} y={0} s={39} c={[red, gold, blue, teal, green][i]}>
							{term}
						</T>
						<T x={465} y={0} s={35} b={500}>
							{a}
						</T>
						<path d="M0 67H1720" stroke="#d2cabc" strokeWidth={2} />
					</g>
				</Reveal>
			))}
			<T x={100} y={1030} s={33} hand c={grey}>
				Pause to copy.
			</T>
		</Board>
	);
}
