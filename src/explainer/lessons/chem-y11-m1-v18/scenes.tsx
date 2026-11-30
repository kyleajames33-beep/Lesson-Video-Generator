import React from 'react';
import {SceneAlpha, SceneBeta, SceneHook, SceneParticles, ScenePrediction, SceneTwoRules} from './s1';
import {SceneChanges, SceneGamma, SceneHuman, SceneMissing, ScenePattern, SceneTrap} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneFeedback1, SceneFeedback2, SceneHandoff, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, 'two-rules': SceneTwoRules, 'particle-numbers': SceneParticles, 'alpha-uranium': SceneAlpha, prediction: ScenePrediction, 'beta-carbon': SceneBeta,
	gamma: SceneGamma, pattern: ScenePattern, 'human-made': SceneHuman, 'missing-particle': SceneMissing, 'nucleus-changes': SceneChanges, trap: SceneTrap,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, handoff: SceneHandoff, 'key-notes': SceneNotes,
};
