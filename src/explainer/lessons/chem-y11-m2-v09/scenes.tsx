import React from 'react';
import {SceneGraph, SceneMethod, ScenePrediction, SceneReadingFalls, SceneSystem} from './s1';
import {SceneEvidence, SceneGasInside, SceneOppositeError, SceneRuns} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'reading-falls': SceneReadingFalls, system: SceneSystem, prediction: ScenePrediction, method: SceneMethod, graph: SceneGraph,
	'runs-prediction': SceneRuns, 'gas-inside': SceneGasInside, 'opposite-error': SceneOppositeError, evidence: SceneEvidence,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
