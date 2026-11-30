import React from 'react';
import {SceneEmpMol, SceneHook, SceneMasses, SceneMethod, SceneRatio} from './s1';
import {SceneMolecular, SceneMultiply, ScenePrediction, SceneWe1Moles, SceneWe1Ratio} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, 'masses-not-counts': SceneMasses, ratio: SceneRatio, 'empirical-molecular': SceneEmpMol, method: SceneMethod,
	'we1-moles': SceneWe1Moles, 'we1-ratio': SceneWe1Ratio, prediction: ScenePrediction, 'multiply-through': SceneMultiply, 'molecular-formula': SceneMolecular,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, 'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
