import React, { useState } from 'react';
import { useGameState } from '../../lib/stores/useGameState';
import { cn } from '../../lib/utils';

const MainMenu: React.FC = () => {
  const { setGamePhase } = useGameState();
  const [hoverStart, setHoverStart] = useState(false);
  const [hoverCustomize, setHoverCustomize] = useState(false);
  
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-blue-900 to-blue-700 text-white">
      <div className="max-w-md w-full p-8 bg-black/50 rounded-lg text-center backdrop-blur-sm">
        <h1 className="text-5xl font-bold mb-2 text-yellow-300">Piss-our Challenge</h1>
        <p className="mb-10 text-lg italic">Can you aim when you're swaying?</p>
        
        <div className="space-y-4">
          <button
            onClick={() => setGamePhase('playing')}
            onMouseEnter={() => setHoverStart(true)}
            onMouseLeave={() => setHoverStart(false)}
            className={cn(
              "w-full py-3 px-6 text-xl font-bold rounded-lg transition-all",
              "bg-yellow-500 hover:bg-yellow-400 text-black"
            )}
            style={{
              transform: hoverStart ? 'scale(1.05)' : 'scale(1)',
            }}
          >
            Start Game
          </button>
          
          <button
            onClick={() => setGamePhase('character_selection')}
            onMouseEnter={() => setHoverCustomize(true)}
            onMouseLeave={() => setHoverCustomize(false)}
            className={cn(
              "w-full py-3 px-6 text-xl font-bold rounded-lg transition-all",
              "bg-blue-500 hover:bg-blue-400 text-white"
            )}
            style={{
              transform: hoverCustomize ? 'scale(1.05)' : 'scale(1)',
            }}
          >
            Customize Character
          </button>
        </div>
        
        <div className="mt-12 text-sm">
          <h2 className="text-lg font-bold mb-2">How to Play</h2>
          <ul className="text-left list-disc pl-5 space-y-1">
            <li>Aim with your mouse</li>
            <li>Shoot with SPACE or left mouse click</li>
            <li>Hit the target to score points</li>
            <li>Bullseye hits score double points</li>
            <li>Watch for bonus targets!</li>
            <li>Hitting is harder as you get drunker</li>
            <li>Press M to mute/unmute sounds</li>
            <li>Press ESC to return to menu</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;
