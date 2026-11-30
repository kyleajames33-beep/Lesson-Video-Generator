import React from 'react';
import {SceneBridge, SceneHook, SceneWe1Mass, SceneWe1Moles, SceneWhyMore} from './s1';
import {SceneCondition, SceneConservation, SceneReverse, SceneWe2Moles, SceneWe2Ratio} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'hook-prediction': SceneHook, 'why-more': SceneWhyMore, 'mole-bridge': SceneBridge, 'we1-moles': SceneWe1Moles, 'we1-mass': SceneWe1Mass,
	'conservation-check': SceneConservation, 'we2-moles': SceneWe2Moles, 'we2-ratio': SceneWe2Ratio, reverse: SceneReverse, condition: SceneCondition,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, 'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
