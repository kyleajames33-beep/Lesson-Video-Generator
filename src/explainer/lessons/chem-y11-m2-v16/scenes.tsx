import React from 'react';
import {SceneHook, SceneLaw, SceneMass, SceneSpace, SceneVolume} from './s1';
import {SceneAtoms, SceneDecide, SceneMolar, SceneRatios} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'hook-prediction': SceneHook, 'empty-space': SceneSpace, 'what-sets-volume': SceneVolume, 'mass-cancels': SceneMass, 'avogadro-law': SceneLaw,
	'molar-volume': SceneMolar, 'conditions-decide': SceneDecide, 'volume-ratios': SceneRatios, 'particles-not-atoms': SceneAtoms,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
