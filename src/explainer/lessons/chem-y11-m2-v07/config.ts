import {lesson} from './common';
import type {ExplainerConfig} from '../../types';
import {SCENES} from './scenes';
import {ASSETS} from './assets';

// Built on PROVISIONAL timing (see common.ts). The quiet key-notes hold runs at least 45 s.
const l0 = lesson as unknown as ExplainerConfig['lesson'];
const l = {...l0, scenes: l0.scenes.map(s => (s.id === 'key-notes' ? {...s, durationInFrames: Math.max(1350, s.durationInFrames)} : s))} as ExplainerConfig['lesson'];
const missing = l.scenes.filter(s => !SCENES[s.id]).map(s => s.id);
if (missing.length) throw new Error('Y11 M2 V07 scenes missing: ' + missing.join(', '));
export const config_y11c_m2v07: ExplainerConfig = {
	id: 'Explainer-chem-y11-m2-v07',
	lesson: l,
	scenes: Object.fromEntries(l.scenes.map(s => [s.id, SCENES[s.id]])),
	subjectLabel: 'CHEMISTRY',
	topicLabel: 'MASS-TO-MASS STOICHIOMETRY',
	accent: '#12827b',
	assets: ASSETS,
};
