import React from 'react';
import {SceneFollow, SceneHook, SceneOneLine, SceneSame, SceneVolumes} from './s1';
import {SceneAcid, SceneBench, SceneChecks, SceneRinse} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneConclusion, SceneFeedback1, SceneFeedback2, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	'hook-prediction': SceneHook, 'same-moles': SceneSame, 'three-volumes': SceneVolumes, 'follow-moles': SceneFollow, 'c1v1-c2v2': SceneOneLine,
	'bench-pipette': SceneBench, 'rinse-rules': SceneRinse, 'backwards-acid': SceneAcid, 'two-checks': SceneChecks,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2,
	'conclusion-handoff': SceneConclusion, 'key-notes': SceneNotes,
};
