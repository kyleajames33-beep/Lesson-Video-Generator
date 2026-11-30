import React from 'react';
import {SceneGramsToMoles, ScenePercent, ScenePpm, SceneSame, SceneThreeLabels} from './s1';
import {SceneEvaporation, SceneLadder, SceneOther} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'three-labels': SceneThreeLabels, 'same-solution': SceneSame, 'grams-to-moles': SceneGramsToMoles, 'percent-wv': ScenePercent, 'mg-ppm': ScenePpm,
	'ladder-nitrate': SceneLadder, evaporation: SceneEvaporation, 'other-direction': SceneOther,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
