// Scene map for phys-y12-m7-v03 (15 scenes, ids from the lesson.json).
import type React from 'react';
import {S01, S02, S03, S04, S05} from './voiced-s1';
import {S06, S07, S08, S09, S10} from './voiced-s2';
import {S11, S12, S13, S14, S15} from './voiced-s3';

export const SCENES: Record<string, React.FC> = {
	hook: S01,
	spectroscope: S02,
	continuous: S03,
	emission: S04,
	fingerprints: S05,
	absorption: S06,
	'reflected-sunlight': S07,
	'three-rules': S08,
	investigation: S09,
	'attempt-1': S10,
	'feedback-1': S11,
	'attempt-2': S12,
	'feedback-2': S13,
	handoff: S14,
	'key-notes': S15,
};
