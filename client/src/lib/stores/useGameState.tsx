import { create } from 'zustand';
import * as THREE from 'three';
import { GameState, HitSplash, WeaponType } from '../types';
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
  hitSplashes: [], // Array to store hit splashes on the target
  
  startGame: () => set({
    gamePhase: 'playing',
    score: 0,
    squirtsLeft: GAME_CONSTANTS.TOTAL_SQUIRTS,
    isRefilling: false,
    refillProgress: 1,
    bonusActive: false,
    hitSplashes: []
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
  
  // Record a hit on the target based on the weapon type
  recordHit: (position: THREE.Vector2, weaponType: WeaponType) => {
    // Determine splash size based on weapon type
    let splashSize = 12; // Default medium for super_soaker
    let splashColor = "#F9F6EE"; // Default stream color (light yellow)
    
    // Adjust size based on weapon type
    if (weaponType === "grenade_launcher") {
      splashSize = 24; // Large splash for grenade launcher
      splashColor = "#E5BE01"; // More yellow
    } else if (weaponType === "sniper") {
      splashSize = 6; // Small splash for sniper
      splashColor = "#FFE87C"; // Lighter yellow
    }
    
    // Create a new hit splash
    const newSplash: HitSplash = {
      position,
      size: splashSize,
      timestamp: Date.now(),
      color: splashColor
    };
    
    // Calculate score based on distance from center
    const distanceFromCenter = position.length();
    let points = 0;
    
    if (distanceFromCenter < 0.1) {
      // Bullseye
      points = GAME_CONSTANTS.BULLSEYE_SCORE;
      console.log("BULLSEYE! +", points);
    } else if (distanceFromCenter < 0.5) {
      // Regular hit
      points = GAME_CONSTANTS.REGULAR_HIT_SCORE;
      console.log("Target hit! +", points);
    } else {
      // Missed the target
      console.log("Missed the target");
    }
    
    // Add score if hit
    if (points > 0) {
      get().addScore(points);
    }
    
    // Update the state with the new splash
    const { hitSplashes } = get();
    set({ hitSplashes: [...hitSplashes, newSplash] });
    
    // Decrement squirt count
    get().decrementSquirt();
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
    finalMessage: '',
    hitSplashes: [] // Clear hit splashes
  })
}));
