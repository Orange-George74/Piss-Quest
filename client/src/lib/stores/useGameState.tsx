import { create } from 'zustand';
import * as THREE from 'three';
import { GameState } from '../types';
import { GAME_CONSTANTS, SCORE_TITLES, GamePhase } from '../constants';

export const useGameState = create<GameState>((set, get) => ({
  gamePhase: 'menu',
  score: 0,
  squirtsLeft: GAME_CONSTANTS.TOTAL_SQUIRTS,
  isRefilling: false,
  refillProgress: 1, // Start full
  bonusActive: false,
  bonusPosition: new THREE.Vector2(0, 0),
  bonusTimer: 0,
  finalScore: 0,
  finalTitle: '',
  finalMessage: '',
  
  startGame: () => set({
    gamePhase: 'playing',
    score: 0,
    squirtsLeft: GAME_CONSTANTS.TOTAL_SQUIRTS,
    isRefilling: false,
    refillProgress: 1,
    bonusActive: false
  }),
  
  setGamePhase: (phase: GamePhase) => set({ gamePhase: phase }),
  
  decrementSquirt: () => {
    const { squirtsLeft } = get();
    
    if (squirtsLeft <= 1) {
      // End the game if no squirts left
      get().endGame();
    } else {
      set({
        squirtsLeft: squirtsLeft - 1,
        isRefilling: true,
        refillProgress: 0
      });
    }
  },
  
  startRefill: () => set({ isRefilling: true, refillProgress: 0 }),
  
  updateRefill: (delta: number) => {
    const { isRefilling, refillProgress } = get();
    
    if (isRefilling) {
      const newProgress = refillProgress + (delta / GAME_CONSTANTS.REFILL_TIME);
      
      if (newProgress >= 1) {
        // When refill is complete
        set({ isRefilling: false, refillProgress: 1 });
        
        // Chance to spawn a bonus
        if (Math.random() < GAME_CONSTANTS.BONUS_SPAWN_CHANCE) {
          get().spawnBonus();
        }
      } else {
        set({ refillProgress: newProgress });
      }
    }
  },
  
  addScore: (points: number) => {
    const { score } = get();
    set({ score: score + points });
  },
  
  spawnBonus: () => {
    // Random position for bonus within the target area (normalized -0.8 to 0.8)
    const x = (Math.random() * 1.6 - 0.8) * 0.8;
    const y = (Math.random() * 1.6 - 0.8) * 0.8;
    
    set({
      bonusActive: true,
      bonusPosition: new THREE.Vector2(x, y),
      bonusTimer: GAME_CONSTANTS.BONUS_DURATION
    });
    
    console.log("Bonus spawned at", x, y);
  },
  
  updateBonusTimer: (delta: number) => {
    const { bonusActive, bonusTimer } = get();
    
    if (bonusActive) {
      const newTimer = bonusTimer - delta;
      
      if (newTimer <= 0) {
        set({ bonusActive: false, bonusTimer: 0 });
        console.log("Bonus expired");
      } else {
        set({ bonusTimer: newTimer });
      }
    }
  },
  
  endGame: () => {
    const { score } = get();
    
    // Find the appropriate title based on score
    const scoreTitle = SCORE_TITLES
      .filter(t => t.minScore <= score)
      .reduce((prev, current) => 
        (prev.minScore > current.minScore) ? prev : current
      );
    
    set({
      gamePhase: 'game_over',
      finalScore: score,
      finalTitle: scoreTitle.title,
      finalMessage: scoreTitle.message,
      squirtsLeft: 0
    });
    
    console.log(`Game ended with score: ${score}, title: ${scoreTitle.title}`);
  },
  
  resetGame: () => set({
    gamePhase: 'menu',
    score: 0,
    squirtsLeft: GAME_CONSTANTS.TOTAL_SQUIRTS,
    isRefilling: false,
    refillProgress: 1,
    bonusActive: false,
    finalScore: 0,
    finalTitle: '',
    finalMessage: ''
  })
}));
