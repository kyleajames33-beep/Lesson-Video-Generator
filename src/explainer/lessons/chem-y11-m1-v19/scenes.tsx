import React from 'react';
import {SceneAlOx, SceneGroups, SceneHook, SceneNeutral, ScenePrediction, SceneShortcut, SceneWhy} from './s1';
import {SceneBackwards, SceneBrackets, SceneMethod, ScenePoly, SceneRust, SceneVariable} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneFeedback1, SceneFeedback2, SceneHandoff, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, 'why-ions': SceneWhy, 'group-charges': SceneGroups, neutrality: SceneNeutral, 'aluminium-oxide': SceneAlOx, shortcut: SceneShortcut, prediction: ScenePrediction,
	'variable-charge': SceneVariable, rust: SceneRust, backwards: SceneBackwards, polyatomic: ScenePoly, brackets: SceneBrackets, method: SceneMethod,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, handoff: SceneHandoff, 'key-notes': SceneNotes,
};
