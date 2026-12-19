import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
	Board,
	Jobs,
	Pic,
	Line,
	Flow,
	Focus,
	Reveal,
	T,
	q,
	prog,
	violet,
	water,
	blue,
	red,
	grey,
	gold,
	teal,
	green,
	pot,
	paper,
} from './board';

const [repeat, one, australia, count, trans, replace] = q(
	1,
	'three times',
	'one good',
	'In Australia',
	'fifteen thousand',
	'roughly',
	'replace lost',
);
export function Hook() {
	const f = useCurrentFrame();
	return (
		<Board title="What can replace lost kidney function?">
			<T x={100} y={247} s={49} c={gold} hand>
				Dialysis sessions
			</T>
			{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
				<g key={day} transform={'translate(' + (98 + i * 134) + ' 288)'}>
					<T x={58} y={0} s={31} center>
						{day}
					</T>
					{Array.from({length: 7}, (_, j) => (
						<g key={j} opacity={(1 - j * 0.125) * (j ? prog(f, repeat + j * 6, 12) : 1)}>
							<rect
								x={0}
								y={22 + j * 88}
								width={117}
								height={72}
								rx={11}
								fill={[0, 2, 4].includes(i) ? '#f6c36d' : paper}
								stroke="#bcae9a"
								strokeWidth={2}
							/>
						</g>
					))}
				</g>
			))}
			<Reveal at={one} end={australia}>
				<rect x={1350} y={389} width={135} height={95} rx={14} fill="#f6c36d" />
				<T x={1417} y={460} center s={67}>
					?
				</T>
				<T x={1417} y={565} center s={53} hand>
					One clean-out?
				</T>
			</Reveal>
			<Reveal at={australia}>
				<T x={1140} y={231} c={grey} s={29}>
					AUSTRALIA / ANZDATA 2024
				</T>
				<Line at={count} x={1140} y={320} label="15,623 on dialysis" detail="31 December 2023" c={gold} />
				<Line at={trans} x={1140} y={478} label="1,088 transplants" detail="Kidney transplants in 2023" />
				<Pic name="kidney" x={1440} y={772} w={391} at={replace} />
			</Reveal>
		</Board>
	);
}
const [filter, back, waste, fluid, salts, acid, hormone, marrow, vit] = q(
	2,
	'blood is filtered',
	'useful parts',
	'urea',
	'keeps water',
	'salts',
	'acidity',
	'release a hormone',
	'bone marrow',
	'activate vitamin',
);
export function Kidney() {
	const f = useCurrentFrame();
	return (
		<Board title="Which jobs do healthy kidneys do?">
			<Pic name="kidney" x={490} y={499} w={740} />
			<Focus x={655} y={299} r={52} at={filter} end={waste} />
			<Flow at={filter} end={waste} d="M685 291 Q715 252 746 313 L775 351" c={teal} />
			<Flow at={back} end={waste} d="M817 431 L774 426" c={blue} />
			<Flow at={back} end={waste} d="M823 501 L781 492" c={blue} />
			<Line y={246} at={filter} label="Filter blood" detail="About 180 L of filtrate each day" end={hormone} />
			<Line y={424} at={back} label="Take useful substances back" detail="They return to the bloodstream." c={blue} end={hormone} />
			<Line y={606} at={waste} label="Remove urea" detail="Protein breakdown produces this waste." c={violet} end={hormone} />
			<T x={990} y={793} at={fluid} end={hormone} s={41} c={teal} hand>
				Keep water, salts and acidity in range
			</T>
			<Line y={249} at={hormone} label="Release erythropoietin (EPO)" detail="A hormone carries a signal to bone marrow." />
			<Reveal at={marrow}>
				<T x={990} y={441} s={40} c={red}>
					Bone marrow makes red blood cells
				</T>
				{Array.from({length: 6}, (_, i) => (
					<g
						key={i}
						opacity={prog(f, marrow + i * 6, 18)}
						transform={'translate(' + (1050 + i * 118) + ' 542) rotate(' + (i % 2 ? 25 : -25) + ')'}
					>
						<ellipse rx={42} ry={28} fill="#c75450" stroke="#883435" strokeWidth={4} />
						<ellipse rx={25} ry={13} fill="#9b3435" />
					</g>
				))}
			</Reveal>
			<Line y={701} at={vit} label="Activate vitamin D" detail="This helps the body absorb calcium." c={gold} />
			<Jobs mode="normal" n={[waste, fluid, salts, acid, hormone].filter((t) => f >= t).length} />
		</Board>
	);
}
const [damaged, diabetes, high, harder, late, build, urea, waterAt, potassium, rhythm, fatal] = q(
	3,
	'many nephrons',
	'Diabetes',
	'High blood pressure',
	'work harder',
	'feel well',
	'wastes build',
	'Urea rises',
	'extra water',
	'potassium climbs',
	"heart's rhythm",
	'usually fatal',
);
export function Failure() {
	const f = useCurrentFrame(),
		x = 1040 - 245 * prog(f, damaged, 60) - 486 * prog(f, late, 42);
	return (
		<Board title="What happens when filtering fails?">
			<Reveal end={build}>
				<Pic name="kidney" x={467} y={513} w={723} />
				<Focus x={635} y={314} r={60} at={damaged} c={red} />
				<T x={953} y={236} c={grey} s={33}>
					Filtering rate (eGFR in mL/min/1.73 m²)
				</T>
				<path d="M961 309h810" stroke="#ddd7c8" strokeWidth={31} />
				<path d="M961 309h121" stroke={red} strokeWidth={31} />
				<path d="M1690 309h81" stroke={green} strokeWidth={31} />
				<path d={'M' + (731 + x) + ' 262l-18 -26h36Z'} fill={red} transform="translate(0 24)" />
				<T x={956} y={368} s={29} c={red}>
					Below 15
				</T>
				<T x={1690} y={368} s={29} c={green}>
					90+
				</T>
				<Line x={953} y={486} at={diabetes} c={red} label="Diabetes" detail="High glucose damages filtering vessels." />
				<Line x={953} y={662} at={high} end={harder} label="Other causes" detail="High blood pressure or inflamed filters" />
				<Line x={953} y={662} at={harder} label="Remaining nephrons work harder" detail="Symptoms can appear late." />
			</Reveal>
			<Reveal at={build}>
				<T x={110} y={244} c={red}>
					What builds up in the blood?
				</T>
				<rect x={108} y={285} width={750} height={473} rx={80} fill="#fbe0da" stroke={red} strokeWidth={6} />
				{[violet, water, pot].map((c, j) =>
					Array.from({length: 32}, (_, i) => (
						<circle
							key={j * 32 + i}
							cx={165 + (i % 8) * 87 + 21 * j}
							cy={345 + Math.floor(i / 8) * 104 + (i % 2) * 15 + j * 23}
							r={11}
							fill={c}
							opacity={prog(f, [urea, waterAt, potassium][j] + i * 2, 14)}
						/>
					)),
				)}
				<Line y={252} at={urea} c={violet} label="Urea" detail="Less waste leaves the blood." />
				<Line y={424} at={waterAt} c={blue} label="Excess water" detail="Swelling and high blood pressure" />
				<Line y={596} at={potassium} c={gold} label="Excess potassium" detail="The heartbeat can become irregular." />
				<path
					d="M990 742h50l20 -12 20 12 14 -75 14 105 14 -30h72l23 -26 27 26h32l9 -54 14 79 14 -25h22l27 -30 27 30h126l20 -12 15 12 14 -67 14 97 14 -30h90"
					stroke={red}
					fill="none"
					strokeWidth={6}
					pathLength={1}
					strokeDasharray={1}
					strokeDashoffset={1 - prog(f, rhythm - 24, 66)}
				/>
				<T x={100} y={845} s={39} at={fatal} c={red}>
					Without dialysis or a transplant, kidney failure is usually fatal.
				</T>
			</Reveal>
			<Jobs mode="failure" at={damaged} />
		</Board>
	);
}
