import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useGameState } from '../../lib/stores/useGameState';
import { GAME_CONSTANTS } from '../../lib/constants';
import { cn } from '../../lib/utils';
import BathroomBackground from './BathroomBackground';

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
  
  // Calculate score percentage based on MAX_SCORE of 700
  const scorePercentage = Math.min(100, (finalScore / GAME_CONSTANTS.MAX_SCORE) * 100);
  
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
    <div className="absolute inset-0 flex items-center justify-center text-white z-50">
      {/* Bathroom background from the game */}
      <BathroomBackground />
      
      {/* 16+ Warning image in top left corner */}
      <div className="absolute top-4 left-4 z-20 w-48">
        <img 
          src="/images/age-warning.png" 
          alt="16+ Warning: This game contains explicit images that may be offensive to some players" 
          className="w-full" 
        />
      </div>
      
      {/* Desktop Optimized badge - positioned at the top right */}
      <div className="absolute top-4 right-4 z-20">
        <div className="bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-yellow-500 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span className="text-yellow-100 font-semibold text-sm tracking-wide">Desktop Optimized</span>
        </div>
      </div>
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg w-full p-8 bg-black/90 backdrop-blur-sm rounded-lg text-center z-10"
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
              onClick={resetGame}
              className={cn(
                "w-full py-3 px-6 text-xl font-bold rounded-lg",
                "bg-yellow-500 hover:bg-yellow-400 text-black"
              )}
            >
              Return to Tool Selection
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default GameOver;
