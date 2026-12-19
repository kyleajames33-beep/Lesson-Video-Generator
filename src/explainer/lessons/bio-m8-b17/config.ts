import type {ExplainerConfig} from '../../types';
import {art, lesson} from './board';
import {Hook, Kidney, Failure} from './kidneys';
import {Haemo, Counter, Peritoneal} from './dialysis';
import {Repeat, Attempt, Feedback} from './week';
import {Transplant, Compare, AttemptTwo, FeedbackTwo} from './transplant';
import {Decision, Notes} from './summary';

const scenes: ExplainerConfig['scenes'] = {
	hook: Hook,
	'kidney-jobs': Kidney,
	'kidney-failure': Failure,
	haemodialysis: Haemo,
	'counter-current': Counter,
	'why-repeat': Repeat,
	'peritoneal-dialysis': Peritoneal,
	transplant: Transplant,
	compare: Compare,
	attempt: Attempt,
	'feedback-one': Feedback,
	'attempt-two': AttemptTwo,
	'feedback-two': FeedbackTwo,
	'decision-rule': Decision,
	'key-notes': Notes,
};
for (const scene of lesson.scenes) if (!scenes[scene.id]) throw Error('Missing kidney scene ' + scene.id);
export const config_bio_m8_b17: ExplainerConfig = {
	id: 'Explainer-bio-m8-b17',
	lesson: {
		...lesson,
		scenes: lesson.scenes.map((s) => (s.id === 'key-notes' ? {...s, durationInFrames: Math.max(s.durationInFrames, 60 * lesson.fps)} : s)),
	},
	subjectLabel: 'BIOLOGY',
	topicLabel: 'REPLACING KIDNEY FUNCTION',
	scenes,
	assets: Object.values(art).map((p) => p.src),
};
