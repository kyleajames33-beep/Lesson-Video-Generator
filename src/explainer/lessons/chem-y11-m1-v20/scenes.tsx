import React from 'react';
import {SceneBinary, SceneCopper, SceneGate, SceneHook, ScenePrediction, SceneStock} from './s1';
import {SceneContrast, SceneCovalent, SceneMore, ScenePoly, SceneRun, SceneWhich} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneFeedback1, SceneFeedback2, SceneHandoff, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, 'ionic-or-covalent': SceneGate, 'binary-ionic': SceneBinary, prediction: ScenePrediction, 'stock-numeral': SceneStock, 'copper-oxides': SceneCopper,
	'which-metals': SceneWhich, polyatomic: ScenePoly, 'covalent-prefixes': SceneCovalent, 'more-covalent': SceneMore, contrast: SceneContrast, 'run-through': SceneRun,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, handoff: SceneHandoff, 'key-notes': SceneNotes,
};
