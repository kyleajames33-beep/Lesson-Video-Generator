import { lesson, assets } from './board';
import { SCENES } from './scenes';
import type { ExplainerConfig } from '../../types';

// Reserve one minute for notes. Only the silent notes tail changes.
export const config_chem_m5_c12: ExplainerConfig = {
	id: 'Explainer-chem-m5-c12',
	lesson: {
		...lesson,
		scenes: lesson.scenes.map((s) => (s.id === 'key-notes' ? { ...s, durationInFrames: Math.max(1800, s.durationInFrames) } : s)),
	},
	scenes: SCENES,
	subjectLabel: 'CHEMISTRY',
	topicLabel: 'SOLUBILITY AND LEACHING',
	accent: '#0d6b52',
	assets,
};
