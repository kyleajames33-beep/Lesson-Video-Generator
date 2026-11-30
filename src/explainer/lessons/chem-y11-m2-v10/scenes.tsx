import React from 'react';
import {SceneAmount, SceneLitres, SceneMolesPerLitre, SceneSample, SceneWhich} from './s1';
import {SceneMass, SceneSolutionVolume, SceneVolume, SceneWhy} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'which-concentrated': SceneWhich, 'amount-not-concentration': SceneAmount, 'moles-per-litre': SceneMolesPerLitre, 'litres-first': SceneLitres,
	'sample-moles': SceneSample, 'why-useful': SceneWhy, 'find-volume': SceneVolume, 'from-mass': SceneMass, 'solution-volume': SceneSolutionVolume,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
