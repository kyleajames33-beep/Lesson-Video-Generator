// P8-01 Biology (insulation model practical). PROVISIONAL TIMING: common.ts imports the pre-build lesson.json; the same
// import line switches to the measured take. The quiet key-notes hold runs at least 45 s (design Revision 4).
import type {ExplainerConfig} from '../../types';
import {SCENES} from './scenes';
import {ASSETS_M8P01B} from './assets';
import {lesson} from './common';

const source = lesson as unknown as ExplainerConfig['lesson'];
const l = {...source, scenes: source.scenes.map(s => (s.id === 'key-notes' ? {...s, durationInFrames: Math.max(1350, s.durationInFrames)} : s))};
const missing = l.scenes.filter(s => !SCENES[s.id]).map(s => s.id);
if (missing.length) throw new Error('P8-01 Biology scenes missing: ' + missing.join(', '));
/** The hook opens on bio-m8-b02's final frame (its key-notes board, which draws no plates). */
export const config_m8p01b: ExplainerConfig = {
	id: 'Explainer-bio-m8-p01',
	lesson: l,
	scenes: Object.fromEntries(l.scenes.map(s => [s.id, SCENES[s.id]])),
	subjectLabel: 'BIOLOGY',
	topicLabel: 'INSULATION MODEL PRACTICAL',
	assets: ASSETS_M8P01B,
};
