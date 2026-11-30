import React from 'react';
import {SceneCharge, SceneHook, SceneLattice, SceneMelting, SceneRatioTrap} from './s1';
import {SceneAqueous, SceneBrittleness, SceneConducting, SceneHardness, SceneMolten, ScenePrediction, SceneSolid, SceneWhole} from './s2';
import {SceneAttempt1, SceneAttempt2, SceneFeedback1, SceneFeedback2, SceneHandoff, SceneNotes} from './s3';

export const SCENES: Record<string, React.FC> = {
	hook: SceneHook, lattice: SceneLattice, melting: SceneMelting, charge: SceneCharge, 'ratio-trap': SceneRatioTrap, hardness: SceneHardness, prediction: ScenePrediction,
	brittleness: SceneBrittleness, 'conducting-needs': SceneConducting, solid: SceneSolid, molten: SceneMolten, aqueous: SceneAqueous, 'whole-answer': SceneWhole,
	'attempt-1': SceneAttempt1, 'feedback-1': SceneFeedback1, 'attempt-2': SceneAttempt2, 'feedback-2': SceneFeedback2, handoff: SceneHandoff, 'key-notes': SceneNotes,
};
