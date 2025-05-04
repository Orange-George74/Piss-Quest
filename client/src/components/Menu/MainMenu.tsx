import React, { useState } from 'react';
import { useGameState } from '../../lib/stores/useGameState';
import { cn } from '../../lib/utils';

const MainMenu: React.FC = () => {
  const { setGamePhase } = useGameState();
  const [hoverStart, setHoverStart] = useState(false);
  const [hoverSelect, setHoverSelect] = useState(false);
  
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-blue-900 to-blue-700 text-white">
      <div className="max-w-md w-full p-8 bg-black/60 rounded-lg text-center backdrop-blur-sm border-2 border-yellow-500">
        {/* Title with funky font style for comedic effect */}
        <h1 className="text-6xl font-extrabold mb-2 text-yellow-300" 
            style={{
              fontFamily: "'Comic Sans MS', cursive, sans-serif", 
              textShadow: "3px 3px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
              transform: "rotate(-1deg)",
              letterSpacing: "2px"
            }}>
          PISS QUEST
        </h1>
        
        {/* Updated tagline */}
        <p className="mb-10 text-xl italic text-yellow-100" style={{fontWeight: "bold"}}>
          Can You Hit the Target After a Few Beers?
        </p>
        
        <div className="space-y-4">
          <button
            onClick={() => setGamePhase('playing')}
            onMouseEnter={() => setHoverStart(true)}
            onMouseLeave={() => setHoverStart(false)}
            className={cn(
              "w-full py-4 px-6 text-2xl font-bold rounded-lg transition-all",
              "bg-yellow-500 hover:bg-yellow-400 text-black"
            )}
            style={{
              transform: hoverStart ? 'scale(1.05)' : 'scale(1)',
              boxShadow: "0 0 10px rgba(255,215,0,0.5)"
            }}
          >
            START GAME
          </button>
          
          <button
            onClick={() => setGamePhase('character_selection')}
            onMouseEnter={() => setHoverSelect(true)}
            onMouseLeave={() => setHoverSelect(false)}
            className={cn(
              "w-full py-4 px-6 text-2xl font-bold rounded-lg transition-all",
              "bg-blue-500 hover:bg-blue-400 text-white"
            )}
            style={{
              transform: hoverSelect ? 'scale(1.05)' : 'scale(1)',
              boxShadow: "0 0 10px rgba(0,191,255,0.5)"
            }}
          >
            SELECT YOUR TOOL
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;
