import React from 'react';
import {SceneCounts, SceneFinal, SceneHook, SceneProgress, SceneSetup} from './s1';
import {SceneClose, SceneConditions, SceneMass, SceneRoute} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'hook-prediction': SceneHook, 'volume-counts-gas': SceneCounts, 'set-up': SceneSetup, 'progress-curve': SceneProgress, 'final-reading': SceneFinal,
	'measured-conditions': SceneConditions, 'volume-to-mass': SceneMass, 'how-close': SceneClose, 'gas-route': SceneRoute,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
