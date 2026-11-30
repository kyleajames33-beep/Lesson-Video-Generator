import React from 'react';
import {SceneHook, SceneOilWater, SceneSaltHexane, SceneSaltWater, SceneTrade} from './s1';
import {SceneGuide, SceneIodine, SceneMemory, ScenePrediction, SceneTwoPart} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneFeedback1, SceneFeedback2, SceneHandoff, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, trade: SceneTrade, 'salt-water': SceneSaltWater, 'salt-hexane': SceneSaltHexane, 'oil-water': SceneOilWater, prediction: ScenePrediction,
	iodine: SceneIodine, 'two-part-molecules': SceneTwoPart, 'guide-not-law': SceneGuide, 'memory-line': SceneMemory,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, handoff: SceneHandoff, 'key-notes': SceneNotes,
};
