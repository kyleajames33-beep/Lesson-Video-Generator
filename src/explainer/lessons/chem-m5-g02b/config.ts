import type { ExplainerConfig } from '../../types';
import { lesson, assets, scenes } from './scenes';

export const config_chem_m5_g02b: ExplainerConfig = {
	id: 'Explainer-chem-m5-g02b',
	lesson: {
		...lesson,
		scenes: lesson.scenes.map(s => s.id === 'key-notes' ? {...s, durationInFrames: 60 * lesson.fps} : s),
	},
	scenes,
	assets,
	subjectLabel: 'CHEMISTRY',
	topicLabel: 'EQUILIBRIUM PRACTICE  /  PART 2',
	accent: '#0d6b52',
	burnCaptions: false,
};
