import React from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameState } from '../../lib/stores/useGameState';

// This component handles the game timers
const GameTimers: React.FC = () => {
  const { 
    updateRefill, updateBonusTimer, gamePhase
  } = useGameState();
  
  // Update timers
  useFrame((_, delta) => {
    if (gamePhase !== 'playing') return;
    
    // Update refill timer
    updateRefill(delta);
    
    // Update bonus timer
    updateBonusTimer(delta);
  });
  
  // This is a logic-only component, no visual elements needed
  return null;
};

export default GameTimers;