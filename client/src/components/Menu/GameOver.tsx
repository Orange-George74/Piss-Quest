import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useGameState } from '../../lib/stores/useGameState';
import { GAME_CONSTANTS } from '../../lib/constants';
import { cn } from '../../lib/utils';

// Hide the target container when game over is shown
const hideTargetContainer = () => {
  const targetContainer = document.querySelector('.target-container');
  if (targetContainer && targetContainer instanceof HTMLElement) {
    // Use display:none to completely hide it instead of using a class
    targetContainer.style.display = 'none';
    console.log('Target container hidden for game over screen');
  }
};

// Show the target container when going back to the game
const showTargetContainer = () => {
  const targetContainer = document.querySelector('.target-container');
  if (targetContainer && targetContainer instanceof HTMLElement) {
    // Restore the display property
    targetContainer.style.display = ''; 
    console.log('Target container visibility restored');
  }
};

const GameOver: React.FC = () => {
  const { finalScore, finalTitle, finalMessage, resetGame, startGame } = useGameState();
  const [showRestart, setShowRestart] = useState(false);
  
  // Calculate score percentage with 1000 as max score
  const maxPossibleScore = 1000; // Maximum possible score for a perfect game (rather than using GAME_CONSTANTS.MAX_SCORE)
  const scorePercentage = Math.min(100, (finalScore / maxPossibleScore) * 100);
  
  // Show restart button after a delay and hide target
  useEffect(() => {
    // Hide the target container when game over screen is shown
    hideTargetContainer();
    
    const timer = setTimeout(() => {
      setShowRestart(true);
    }, 2000);
    
    return () => {
      clearTimeout(timer);
      // Show the target container again when game over component unmounts
      showTargetContainer();
    };
  }, []);
  
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-white z-50">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg w-full p-8 bg-gradient-to-b from-blue-900 to-blue-800 rounded-lg text-center"
      >
        <h1 className="text-4xl font-bold mb-2">Game Over!</h1>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-6"
        >
          <h2 className="text-2xl font-bold text-yellow-300">{finalTitle}</h2>
          <p className="text-lg italic mt-2">{finalMessage}</p>
        </motion.div>
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-8"
        >
          <div className="text-5xl font-bold mb-2">{finalScore.toLocaleString()}</div>
          <p className="text-sm opacity-70 mb-4">POINTS</p>
          
          <div className="w-full h-4 bg-gray-700 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${scorePercentage}%` }}
              transition={{ delay: 1, duration: 1 }}
              className="h-full bg-yellow-500"
            ></motion.div>
          </div>
          
          <div className="mt-2 text-sm text-right opacity-70">
            {scorePercentage.toFixed(1)}% of max score
          </div>
        </motion.div>
        
        {showRestart && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mt-10 flex flex-col items-center gap-3"
          >
            <button
              onClick={startGame}
              className={cn(
                "w-full py-3 px-6 text-xl font-bold rounded-lg",
                "bg-yellow-500 hover:bg-yellow-400 text-black"
              )}
            >
              Try Again
            </button>
            
            <button
              onClick={resetGame}
              className="py-2 px-4 rounded-lg hover:bg-white/10"
            >
              Return to Menu
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default GameOver;
