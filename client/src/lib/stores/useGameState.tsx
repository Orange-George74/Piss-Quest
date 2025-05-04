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
      } else {
        set({ refillProgress: newProgress });
      }
    }
  },
  
  addScore: (points: number) => {
    const { score } = get();
    set({ score: score + points });
  },
  
  endGame: () => {
    // Get the current score from the SCORE display element for accuracy
    let displayScore = 0;
    const scoreDisplay = document.querySelector('.score-value');
    
    // If we can get the displayed score from the UI, use it for consistency
    if (scoreDisplay && scoreDisplay.textContent) {
      try {
        // Parse the displayed score - just get the number from the score value element
        const scoreText = scoreDisplay.textContent.trim().replace(/,/g, ''); // Remove commas if any
        console.log('Found display score text:', scoreText);
        if (scoreText) {
          displayScore = parseInt(scoreText, 10);
          console.log('Parsed display score:', displayScore);
        }
      } catch (e) {
        console.error('Error parsing score from UI:', e);
      }
    }
    
    // Get the state score as fallback
    const { score } = get();
    
    // Use the display score if it's valid, otherwise use the state score
    const finalScoreValue = displayScore > 0 ? displayScore : score;
    
    // Find the appropriate title based on final score
    const scoreTitle = SCORE_TITLES
      .filter(t => t.minScore <= finalScoreValue)
      .reduce((prev, current) => 
        (prev.minScore > current.minScore) ? prev : current
      );
    
    // Clear all splash marks on game end
    const clearAllSplashes = () => {
      // Clear wall splashes
      const wallSplashes = document.querySelectorAll('.wall-splash');
      wallSplashes.forEach(splash => splash.remove());
      
      // Clear target splashes
      const targetSplashes = document.querySelectorAll('.target-splash');
      targetSplashes.forEach(splash => splash.remove());
      
      // Clear any other splashes (from previous implementations)
      const allSplashes = document.querySelectorAll('.splash');
      allSplashes.forEach(splash => splash.remove());
      
      console.log(`Cleared ${wallSplashes.length + targetSplashes.length + allSplashes.length} splash elements`);
    };
    
    // Clear all splash elements
    clearAllSplashes();
    
    // Make sure we update the state score to match what was displayed
    set({
      score: finalScoreValue, // Ensure state score matches display score
      gamePhase: 'game_over',
      finalScore: finalScoreValue, // Use the display score for final score
      finalTitle: scoreTitle.title,
      finalMessage: scoreTitle.message,
      squirtsLeft: 0,
      hitSplashes: [] // Clear hit splashes array
    });
    
    console.log(`Game ended with score: ${finalScoreValue}, title: ${scoreTitle.title}`);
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
    } else if (distanceFromCenter < 0.2) {
      // Inner ring hit
      points = GAME_CONSTANTS.INNER_RING_SCORE;
      console.log("Inner ring hit! +", points);
    } else if (distanceFromCenter < 0.4) {
      // Middle ring hit
      points = GAME_CONSTANTS.MIDDLE_RING_SCORE;
      console.log("Middle ring hit! +", points);
    } else if (distanceFromCenter < 0.6) {
      // Outer ring hit
      points = GAME_CONSTANTS.OUTER_RING_SCORE;
      console.log("Outer ring hit! +", points);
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
  
  resetGame: () => {
    // Clear all splash marks again when resetting to ensure a clean UI
    const clearAllSplashes = () => {
      // Clear wall splashes
      const wallSplashes = document.querySelectorAll('.wall-splash');
      wallSplashes.forEach(splash => splash.remove());
      
      // Clear target splashes
      const targetSplashes = document.querySelectorAll('.target-splash');
      targetSplashes.forEach(splash => splash.remove());
      
      // Clear any other splashes (from previous implementations)
      const allSplashes = document.querySelectorAll('.splash');
      allSplashes.forEach(splash => splash.remove());
    };
    
    // Clear all splash elements
    clearAllSplashes();
    
    set({
      gamePhase: 'menu',
      score: 0,
      squirtsLeft: GAME_CONSTANTS.TOTAL_SQUIRTS,
      isRefilling: false,
      refillProgress: 1,
      finalScore: 0,
      finalTitle: '',
      finalMessage: '',
      hitSplashes: [] // Clear hit splashes array
    });
  }
}));
