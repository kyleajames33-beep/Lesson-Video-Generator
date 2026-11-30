import React from 'react';
import {SceneAddingPulls, SceneBondDipoles, SceneFourGroups, SceneHook, SceneTwoThree, SceneVsepr} from './s1';
import {SceneCancelAdd, SceneLonePairs, SceneMethod, SceneOuterAtoms, ScenePrediction} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneFeedback1, SceneFeedback2, SceneHandoff, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, 'bond-dipoles': SceneBondDipoles, 'adding-pulls': SceneAddingPulls, vsepr: SceneVsepr, 'two-three-groups': SceneTwoThree, 'four-groups': SceneFourGroups,
	prediction: ScenePrediction, 'cancel-or-add': SceneCancelAdd, 'lone-pairs': SceneLonePairs, 'outer-atoms': SceneOuterAtoms, method: SceneMethod,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, handoff: SceneHandoff, 'key-notes': SceneNotes,
};
