import React, { useEffect } from 'react';
import { useGameState } from '../../lib/stores/useGameState';
import { GAME_CONSTANTS } from '../../lib/constants';

// This component handles score calculation logic
const ScoreSystem: React.FC = () => {
  const { score, addScore, bonusActive } = useGameState();
  
  // Log score milestones
  useEffect(() => {
    if (score >= GAME_CONSTANTS.MAX_SCORE * 0.25 && score < GAME_CONSTANTS.MAX_SCORE * 0.25 + 50) {
      console.log('Quarter way to maximum score!');
    } else if (score >= GAME_CONSTANTS.MAX_SCORE * 0.5 && score < GAME_CONSTANTS.MAX_SCORE * 0.5 + 50) {
      console.log('Halfway to maximum score!');
    } else if (score >= GAME_CONSTANTS.MAX_SCORE * 0.75 && score < GAME_CONSTANTS.MAX_SCORE * 0.75 + 50) {
      console.log('Almost there, just a little more!');
    } else if (score >= GAME_CONSTANTS.MAX_SCORE) {
      console.log('Maximum score reached! Perfect game!');
    }
  }, [score]);
  
  return null; // This is a logic-only component, no UI
};

export default ScoreSystem;
