import React from 'react';
import {SceneHook, SceneLimEx, SceneMethod, SceneMgCompare, SceneRuns} from './s1';
import {SceneMgLeft, SceneMgProduct, SceneMoreMoles, SceneNaClLeft, SceneWhyExcess} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'hook-prediction': SceneHook, 'counting-runs': SceneRuns, 'limiting-excess': SceneLimEx, method: SceneMethod, 'mg-compare': SceneMgCompare,
	'mg-product': SceneMgProduct, 'mg-left': SceneMgLeft, 'more-moles-limits': SceneMoreMoles, 'nacl-left': SceneNaClLeft, 'why-excess': SceneWhyExcess,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, 'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
