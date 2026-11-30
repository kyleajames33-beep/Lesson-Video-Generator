import React from 'react';
import {SceneDouble, SceneEndpoint, SceneHook, SceneSetup, SceneTitres} from './s1';
import {SceneKnown, ScenePattern, SceneRinse, SceneUnknown} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'hook-prediction': SceneHook, 'double-idea': SceneDouble, 'set-up': SceneSetup, endpoint: SceneEndpoint, titres: SceneTitres,
	'known-ratio': SceneKnown, 'unknown-volume': SceneUnknown, 'slip-pattern': ScenePattern, 'rinse-errors': SceneRinse,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
