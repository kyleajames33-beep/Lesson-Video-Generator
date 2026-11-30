import React from 'react';
import {SceneDipole, SceneDispersion, SceneFairTest, SceneHook, SceneWhatBoils} from './s1';
import {SceneHBonds, SceneMethod, ScenePrediction, SceneTotal, SceneWaterH2S} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneFeedback1, SceneFeedback2, SceneHandoff, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, 'what-boils': SceneWhatBoils, dispersion: SceneDispersion, 'fair-test': SceneFairTest, 'dipole-dipole': SceneDipole, 'hydrogen-bonds': SceneHBonds,
	prediction: ScenePrediction, 'water-h2s': SceneWaterH2S, 'total-attraction': SceneTotal, method: SceneMethod,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, handoff: SceneHandoff, 'key-notes': SceneNotes,
};
