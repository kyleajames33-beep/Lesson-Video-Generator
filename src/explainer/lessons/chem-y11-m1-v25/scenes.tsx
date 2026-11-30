import React from 'react';
import {SceneDiamond, SceneGraphite, SceneHook, SceneMolNet, SceneSoftNotWeak} from './s1';
import {SceneAllotropes, SceneCO2, SceneMemory, ScenePrediction, SceneSiO2} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneFeedback1, SceneFeedback2, SceneHandoff, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, 'molecular-or-network': SceneMolNet, diamond: SceneDiamond, graphite: SceneGraphite, 'soft-not-weak': SceneSoftNotWeak, allotropes: SceneAllotropes,
	prediction: ScenePrediction, 'silicon-dioxide': SceneSiO2, 'carbon-dioxide': SceneCO2, 'memory-line': SceneMemory,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, handoff: SceneHandoff, 'key-notes': SceneNotes,
};
