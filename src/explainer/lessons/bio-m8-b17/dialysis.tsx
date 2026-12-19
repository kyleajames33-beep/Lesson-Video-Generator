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
	pot,
	paper,
	sugar,
} from './board';

const [arm, filter, fibres, blood, fluid, wall, urea, large, none, diff, glucose, analogy] = q(
	4,
	'from the arm',
	'a dialyser',
	'hollow fibres',
	'Blood runs',
	'dialysate flows',
	'partially permeable',
	'urea can cross',
	'blood cells',
	'no urea',
	'urea diffuses',
	'normal glucose',
	'clean blood',
);
const [lining, tube, dwell, exchange, extra, osmosis, drain, home, clean, risk] = q(
	7,
	'the peritoneum',
	'runs in',
	'stays for',
	'Urea and potassium',
	'extra glucose',
	'water moves',
	'drained',
	'at home',
	'careful',
	'peritonitis',
);

// A local membrane slice. Each row has a pore at the height of its moving solute.
function Membrane({pd = false}: {pd?: boolean}) {
	const f = useCurrentFrame(),
		start = pd ? exchange : urea,
		g = pd ? extra : glucose;
	return (
		<g transform="translate(943 242)">
			<T x={202} y={-26} center c={red} s={34}>
				{pd ? 'Capillary blood' : 'Inside the fibre'}
			</T>
			<T x={634} y={-26} center c={blue} s={34}>
				{pd ? 'Fluid in abdomen' : 'Dialysate'}
			</T>
			<rect width={842} height={395} fill="#f9dcd6" rx={22} />
			<path d="M421 0h399q22 0 22 22v351q0 22 -22 22H421Z" fill="#dceef4" />
			{Array.from({length: 7}, (_, i) => (
				<rect key={i} x={408} y={i * 60} width={26} height={36} rx={6} fill={grey} />
			))}
			{Array.from({length: 6}, (_, i) => {
				const m = ((f - start + 15 * i) % 90) / 90,
					wet = pd && f >= osmosis && i % 2 === 0,
					c = wet ? water : pd && i % 2 ? pot : violet;
				return (
					<g key={i} opacity={prog(f, start, 10) * (pd ? 1 : 1 - prog(f, g, 10))}>
						<circle cx={238 + 390 * m} cy={48 + i * 60} r={9} fill={c} opacity={Math.min(1, m * 8, (1 - m) * 7)} />
						{[0, 1, 2].map((j) => (
							<circle key={j} cx={58 + j * 51 + (i % 2) * 21} cy={41 + i * 60} r={9} fill={c} />
						))}
					</g>
				);
			})}
			{!pd && (
				<Reveal at={large} end={g}>
					<g transform={'translate(' + (288 + 67 * Math.sin((f - large) * 0.061)) + ' 146)'}>
						<ellipse rx={43} ry={30} fill={red} />
						<ellipse rx={24} ry={14} fill="#d98079" />
					</g>
					<path
						d="M260 283q40 -70 59 -18t-28 34t35 -34"
						stroke={gold}
						strokeWidth={13}
						fill="none"
						strokeLinecap="round"
						transform={'translate(' + 70 * Math.sin((f - large) * 0.057) + ' 0)'}
					/>
				</Reveal>
			)}
			<Reveal at={g}>
				{Array.from({length: pd ? 18 : 12}, (_, i) => (
					<circle
						key={i}
						cx={pd ? 500 + (i % 3) * 117 : (i < 6 ? 75 : 498) + (i % 3) * 122}
						cy={pd ? 51 + Math.floor(i / 3) * 57 : 118 + Math.floor((i % 6) / 3) * 133}
						r={13}
						fill={sugar}
						stroke={gold}
						strokeWidth={2}
					/>
				))}
			</Reveal>
			<T x={420} y={440} s={31} center c={grey}>
				{pd ? 'Peritoneum' : 'Partially permeable wall'}
			</T>
		</g>
	);
}
export function Haemo() {
	const f = useCurrentFrame();
	return (
		<Board title="How does haemodialysis clean blood?">
			<Reveal end={wall}>
				<Pic name="machine" x={435} y={483} w={445} />
				<Flow at={arm} d="M653 384 C548 404 580 281 452 274" c={red} />
				<Flow at={arm} d="M464 473 Q510 564 565 479 L638 443" c={red} />
				<T x={107} y={840} s={34} at={arm} c={red}>
					Blood travels from the arm and back.
				</T>
				<Focus x={438} y={385} r={98} at={filter} c={gold} />
				<Pic name="filter" x={1292} y={514} w={994} at={filter} />
				<T x={1290} y={235} at={filter} center c={gold} s={43}>
					Dialyser
				</T>
				<T x={1290} y={808} at={fibres} end={blood} center>
					Thousands of hollow fibres
				</T>
				<Flow at={blood} d="M880 450H1700" c={red} />
				<Flow at={fluid} d="M1577 724V624H1081V724" c={blue} />
				<T x={1290} y={270} at={blood} center c={red} s={34}>
					Blood inside the fibres →
				</T>
				<T x={1290} y={815} at={fluid} center c={blue} s={34}>
					← Dialysate around the fibres
				</T>
			</Reveal>
			<Reveal at={wall}>
				<Pic name="filter" x={488} y={397} w={703} />
				<Membrane />
				<T x={488} y={643} center s={39} at={urea} end={glucose} c={violet}>
					Urea can cross the wall.
				</T>
				<T x={488} y={736} center s={34} at={large} end={none} c={red}>
					Cells and proteins are too large.
				</T>
				<T x={490} y={724} center s={34} at={none} end={glucose} c={blue}>
					Fresh dialysate contains no urea.
				</T>
				<T x={1365} y={792} center c={violet} at={diff} end={glucose}>
					High → low concentration
				</T>
				<Line x={135} y={677} at={glucose} label="Equal glucose levels" detail="Glucose has no net movement." c={gold} />
				<T x={1365} y={755} center s={42} at={analogy} hand c={blue}>
					Like clean blood without the waste
				</T>
				<T x={1365} y={810} center s={29} at={analogy} c={grey}>
					Dialysate contains no blood cells or proteins.
				</T>
			</Reveal>
			<Jobs mode="hd" at={diff} n={f >= diff ? 1 : 0} />
		</Board>
	);
}

const [opposite, along, steep, counter, pressure, waterAt, low, remove] = q(
	5,
	'opposite way',
	'all along',
	'gradient stays',
	'counter-current flow',
	'pressure difference',
	'extra water',
	'potassium is set low',
	'extra potassium',
);
export function Counter() {
	const f = useCurrentFrame(),
		late = f >= pressure;
	return (
		<Board title="Why send the two fluids in opposite directions?">
			<rect x={106} y={277} width={1162} height={193} rx={22} fill="#f6d8d4" />
			<rect x={106} y={480} width={1162} height={193} rx={22} fill="#d5ebf2" />
			<T x={109} y={234} c={red}>
				Blood →
			</T>
			<Flow d="M320 220H1250" c={red} />
			<T x={111} y={746} c={blue} at={opposite}>
				← Dialysate
			</T>
			<Flow d="M1250 734H367" at={opposite} c={blue} />
			<Reveal at={along} end={pressure}>
				{[0, 1, 2, 3, 4].map((i) => (
					<g key={i} transform={'translate(' + (193 + i * 219) + ' 0)'}>
						{[0, 1].map((j) => {
							const h = (158 - i * 26 - j * 54) * prog(f, along + i * 10, 24);
							return <rect key={j} x={j * 44} y={452 - h} width={34} height={h} rx={4} fill={j ? blue : red} />;
						})}
						<path
							d={'M87 ' + (294 + i * 26) + 'h10v54H87'}
							stroke={violet}
							fill="none"
							strokeWidth={5}
							opacity={prog(f, steep + i * 4, 12)}
						/>
						{Array.from({length: 4 - i}, (_, k) => (
							<circle key={k} cx={12 + k * 22} cy={585} r={8} fill={violet} />
						))}
						<circle cx={31} cy={445 + 118 * (((f - along + 20 * i) % 76) / 76)} r={9} fill={violet} />
					</g>
				))}
				<T x={107} y={820} s={30} c={grey}>
					Relative urea concentration
				</T>
				<rect x={544} y={794} width={25} height={25} fill={red} />
				<T x={589} y={820} s={30} c={red}>
					Blood
				</T>
				<rect x={749} y={794} width={25} height={25} fill={blue} />
				<T x={794} y={820} s={30} c={blue}>
					Dialysate
				</T>
				<T x={1060} y={820} s={30} c={grey}>
					Model
				</T>
			</Reveal>
			<Line x={1326} y={289} at={opposite} end={pressure} label="Opposite flows" detail="Urea moves into the fluid." />
			<T x={1326} y={464} s={32} c={violet} at={steep} end={pressure}>
				A gradient along the fibre
			</T>
			<Reveal at={counter} end={pressure}>
				<T x={1326} y={550} s={41} hand c={teal}>
					Counter-current flow
				</T>
				<T x={1326} y={637} s={28} c={grey}>
					With both flowing one way
				</T>
				<path d="M1330 676Q1450 750 1766 750" stroke={red} strokeWidth={6} fill="none" />
				<path d="M1330 816Q1450 756 1766 756" stroke={blue} strokeWidth={6} fill="none" />
				<T x={1326} y={857} s={30} c={grey}>
					The gradient shrinks.
				</T>
			</Reveal>
			{late && (
				<Reveal at={pressure}>
					{Array.from({length: 13}, (_, i) => (
						<g key={i}>
							<path d={'M' + (166 + 84 * i) + ' 300v59m-12 -13l12 14 12 -14'} stroke={blue} fill="none" strokeWidth={5} />
							<circle
								cx={166 + i * 84}
								cy={390 + 236 * (((f - pressure + i * 13) % 93) / 93)}
								r={11}
								fill={i % 2 && f >= low ? pot : water}
							/>
						</g>
					))}
				</Reveal>
			)}
			<Line x={1310} y={288} at={pressure} label="Pressure pushes" detail="Extra water leaves the blood." c={blue} />
			<T x={1335} y={407} at={waterAt} s={30} c={grey}>
				Ultrafiltration
			</T>
			<Line x={1310} y={530} at={low} label="Low potassium" detail="Potassium diffuses out." c={gold} />
			<T x={1335} y={702} at={remove} s={30} c={grey}>
				The fluid also corrects acidity.
			</T>
			<Jobs mode="hd" n={f >= remove ? 4 : f >= waterAt ? 2 : 1} />
		</Board>
	);
}
export function Peritoneal() {
	const f = useCurrentFrame();
	return (
		<Board title="Peritoneal dialysis uses the abdominal lining">
			<Pic name="pd" x={489} y={511} w={697} />
			<Focus x={492} y={303} r={58} at={lining} end={exchange} />
			<Line y={283} at={lining} end={exchange - 11} label="Peritoneum" detail="A thin lining rich in tiny blood vessels." />
			<Line y={495} at={tube} end={exchange - 11} label="Dialysate enters through a tube" detail="The fluid stays for a few hours." c={blue} />
			<Flow at={tube} end={dwell} d="M835 415Q705 409 627 542" c={blue} />
			<Reveal at={exchange - 11} end={drain}>
				<Membrane pd />
				<T x={1360} y={766} center c={violet} at={exchange} end={extra}>
					Urea and potassium diffuse out.
				</T>
				<T x={1360} y={763} center c={gold} at={extra}>
					Extra glucose in the fluid
				</T>
				<T x={1360} y={818} center c={blue} at={osmosis}>
					Water enters by osmosis.
				</T>
			</Reveal>
			<Flow at={drain} end={home} d="M627 542Q705 409 835 415" c={gold} />
			<Pic name="bags" x={1354} y={377} w={364} at={drain} />
			<T x={1350} y={652} s={37} center at={drain} end={clean}>
				Drain the used fluid and replace it.
			</T>
			<T x={1350} y={732} s={35} c={teal} center at={home} end={clean}>
				At home by day or overnight
			</T>
			<Focus x={762} y={411} r={55} c={red} at={clean} />
			<Line x={1004} y={666} at={clean} end={risk} label="Clean technique matters" detail="Bacteria can enter through the tube." c={red} />
			<Line x={1004} y={666} at={risk} label="Peritonitis" detail="An infection of the abdominal lining" c={red} />
			<Jobs mode="pd" at={exchange} n={f >= drain ? 4 : f >= osmosis ? 3 : 1} />
		</Board>
	);
}
