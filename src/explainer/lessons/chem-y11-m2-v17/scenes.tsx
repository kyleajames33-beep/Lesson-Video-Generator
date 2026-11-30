import React from 'react';
import {SceneFixed, SceneHits, SceneHook, ScenePV, SceneRig} from './s1';
import {SceneCalc, SceneGraphs, SceneHidden, SceneResults, SceneUnits} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'hook-prediction': SceneHook, 'twice-the-hits': SceneHits, 'pv-constant': ScenePV, 'fixed-t-and-n': SceneFixed, investigation: SceneRig,
	'results-pv': SceneResults, 'curve-and-line': SceneGraphs, 'hidden-gas': SceneHidden, 'two-state-calc': SceneCalc, 'units-memory': SceneUnits,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
