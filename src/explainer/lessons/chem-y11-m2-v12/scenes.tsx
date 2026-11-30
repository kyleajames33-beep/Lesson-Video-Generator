import React from 'react';
import {SceneHook, SceneMass, SceneNotAny, SceneTests} from './s1';
import {SceneDissolve, SceneToMark, SceneTransfer, SceneWeigh} from './s2';
import {SceneErrors, SceneMix, SceneOneDrop, ScenePrediction} from './s3';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s4';

export const SCENES: Record<string, React.FC> = {
	'hook-label': SceneHook, 'not-any-solid': SceneNotAny, 'primary-standard': SceneTests, 'mass-calc': SceneMass,
	'weigh-record': SceneWeigh, dissolve: SceneDissolve, 'quantitative-transfer': SceneTransfer, 'make-to-mark': SceneToMark,
	prediction: ScenePrediction, 'one-drop-over': SceneOneDrop, 'mix-real-c': SceneMix, 'error-pattern': SceneErrors,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
