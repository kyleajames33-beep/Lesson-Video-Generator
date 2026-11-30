import React from 'react';
import {SceneEquation, SceneHook, SceneInside, SceneMultiply, SceneUnits} from './s1';
import {SceneBalloon, SceneCalc, SceneCombined, SceneIdeal, SceneMolar} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'hook-prediction': SceneHook, 'effects-multiply': SceneMultiply, 'pv-nrt': SceneEquation, 'laws-inside': SceneInside, units: SceneUnits,
	'molar-volume-check': SceneMolar, 'ideal-gas-calc': SceneCalc, 'combined-law': SceneCombined, 'weather-balloon': SceneBalloon, 'why-ideal': SceneIdeal,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
