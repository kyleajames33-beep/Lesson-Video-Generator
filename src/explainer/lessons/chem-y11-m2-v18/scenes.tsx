import React from 'react';
import {SceneAbsZero, SceneCelsius, SceneCharles, SceneHook, SceneKelvin, SceneLine} from './s1';
import {SceneCalc, SceneGL, SceneMethod, ScenePartners, SceneSecondary} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'hook-prediction': SceneHook, 'line-misses-zero': SceneLine, 'absolute-zero': SceneAbsZero, 'kelvin-scale': SceneKelvin, 'charles-law': SceneCharles,
	'celsius-fails': SceneCelsius, 'method-limits': SceneMethod, 'charles-calc': SceneCalc, 'gay-lussac-law': SceneGL, 'secondary-data': SceneSecondary,
	'partners-memory': ScenePartners, 'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
