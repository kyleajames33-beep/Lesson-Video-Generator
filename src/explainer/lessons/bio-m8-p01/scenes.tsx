import React from 'react';
import {SceneAim, SceneHook, SceneModel, SceneReadings, SceneSamePredict, SceneSameStart, SceneSetup} from './s1';
import {SceneGraphing, SceneLimits, SceneReadGraph, SceneRepeats, SceneRisk, SceneVRA} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneDecision, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, 'insulation-model': SceneModel, 'aim-variables': SceneAim, 'setup-control': SceneSetup, 'same-start-prediction': SceneSamePredict, 'same-start': SceneSameStart, readings: SceneReadings,
	graphing: SceneGraphing, 'reading-graph': SceneReadGraph, 'repeats-means': SceneRepeats, 'model-limits': SceneLimits, 'validity-reliability': SceneVRA, 'risk-assessment': SceneRisk,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, 'decision-rule': SceneDecision, 'key-notes': SceneNotes,
};
