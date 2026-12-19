import type {ExplainerConfig} from '../../types';
import lesson from '../../../../work/release-dec18/review/v05-af0ca0e77fcf.json';
import {SCENES} from './scenes';
import {ASSETS} from './assets';

// Year 12 Physics M7 V05 with the measured pause after the question. The quiet key-notes hold
// runs at least 45 s.
const source = lesson as unknown as ExplainerConfig['lesson'];
const l = {...source, scenes: source.scenes.map(s => (s.id === 'key-notes' ? {...s, durationInFrames: Math.max(1350, s.durationInFrames)} : s))};
const missing = l.scenes.filter(s => !SCENES[s.id]).map(s => s.id);
if (missing.length) throw new Error('phys-y12-m7-v05 scenes missing: ' + missing.join(', '));
export const config_phys_y12_m7_v05: ExplainerConfig = {
	id: 'Explainer-phys-y12-m7-v05',
	lesson: l,
	scenes: Object.fromEntries(l.scenes.map(s => [s.id, SCENES[s.id]])),
	subjectLabel: 'PHYSICS',
	topicLabel: 'DIFFRACTION',
	accent: '#13767a',
	assets: ASSETS,
	burnCaptions: false,
};
