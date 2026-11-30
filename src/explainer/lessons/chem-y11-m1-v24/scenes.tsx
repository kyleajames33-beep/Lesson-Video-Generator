import React from 'react';
import {SceneAnswer, SceneConduction, SceneElectronSea, SceneHook, SceneLayersSlide, SceneNonDirectional} from './s1';
import {SceneAlloys, SceneBondStrength, SceneCarriers, SceneMemoryLine, ScenePrediction} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneFeedback1, SceneFeedback2, SceneHandoff, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, 'electron-sea': SceneElectronSea, 'non-directional': SceneNonDirectional, conduction: SceneConduction, 'layers-slide': SceneLayersSlide, answer: SceneAnswer,
	'charge-carriers': SceneCarriers, prediction: ScenePrediction, 'bond-strength': SceneBondStrength, alloys: SceneAlloys, 'memory-line': SceneMemoryLine,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, handoff: SceneHandoff, 'key-notes': SceneNotes,
};
