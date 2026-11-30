import React from 'react';
import {SceneExcess, SceneHook, ScenePrediction, SceneRatio} from './s1';
import {SceneConc, SceneDry, SceneErrors, SceneFilter, SceneMoles} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'hook-ions': SceneHook, 'precipitate-ratio': SceneRatio, prediction: ScenePrediction, 'excess-test': SceneExcess,
	'filter-wash': SceneFilter, 'constant-mass': SceneDry, 'mass-to-moles': SceneMoles, 'ratio-concentration': SceneConc, 'error-pattern': SceneErrors,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
