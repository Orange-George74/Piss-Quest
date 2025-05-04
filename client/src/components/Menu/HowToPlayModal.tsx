import React from 'react';
import { GAME_CONSTANTS } from '../../lib/constants';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Modal backdrop with blur effect */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose} 
      />
      
      {/* Modal content */}
      <div className="relative bg-gray-900 rounded-xl border-2 border-yellow-500 shadow-2xl max-w-3xl w-11/12 max-h-[90vh] overflow-y-auto">
        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-4xl font-bold text-yellow-300" style={{
              textShadow: "2px 2px 0 #000",
              fontFamily: "'Comic Sans MS', cursive, sans-serif"
            }}>
              How To Play
            </h2>
            
            {/* Close button */}
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Game objective */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-yellow-200 mb-3">Game Objective</h3>
            <p className="text-gray-200 mb-4">
              Your mission is simple but challenging: aim and hit the bullseye target in the urinal to score points. 
              The closer to the center, the more points you'll earn. But beware - each visit to the bathroom gets progressively 
              more difficult as your character gets increasingly tipsy!
            </p>
          </div>
          
          {/* Controls */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-yellow-200 mb-3">Controls</h3>
            <ul className="list-disc list-inside text-gray-200 space-y-2">
              <li><span className="font-bold text-white">Mouse:</span> Aim your stream</li>
              <li><span className="font-bold text-white">Left Click:</span> Shoot</li>
              <li><span className="font-bold text-white">Mobile:</span> Touch the "SHOOT" button on screen</li>
            </ul>
          </div>
          
          {/* Scoring System with visual target */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-yellow-200 mb-3">Scoring System</h3>
            
            <div className="flex flex-col md:flex-row gap-6 items-center">
              {/* Target visual */}
              <div className="relative flex-shrink-0 w-[200px] h-[200px] bg-white rounded-full border-2 border-black">
                {/* Score rings */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[130px] h-[130px] rounded-full border-2 border-black" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[85px] h-[85px] rounded-full border-2 border-black" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[45px] h-[45px] rounded-full bg-red-600" />
                
                {/* Crosshairs */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-black" />
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-[2px] bg-black" />
                
                {/* Point labels */}
                <div className="absolute top-[25px] left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-2 py-1 rounded text-sm font-bold">
                  +{GAME_CONSTANTS.OUTER_RING_SCORE}
                </div>
                <div className="absolute top-[50px] left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-2 py-1 rounded text-sm font-bold">
                  +{GAME_CONSTANTS.MIDDLE_RING_SCORE}
                </div>
                <div className="absolute top-[75px] left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-2 py-1 rounded text-sm font-bold">
                  +{GAME_CONSTANTS.INNER_RING_SCORE}
                </div>
                <div className="absolute top-[100px] left-1/2 transform -translate-x-1/2 bg-black/70 text-yellow-300 px-2 py-1 rounded text-sm font-bold">
                  +{GAME_CONSTANTS.BULLSEYE_SCORE}
                </div>
                
                {/* Bonus target example */}
                <div className="absolute bottom-[30px] right-[30px] w-[35px] h-[35px] rounded-full bg-yellow-400/80 border-2 border-orange-500 flex items-center justify-center animate-pulse" style={{
                  boxShadow: "0 0 15px 5px rgba(255, 215, 0, 0.7)"
                }}>
                  <span className="text-xs font-bold text-white text-shadow-sm transform rotate-[-10deg]">+200</span>
                </div>
              </div>
              
              {/* Scoring explanation */}
              <div className="flex-1">
                <ul className="space-y-3 text-gray-200">
                  <li className="flex items-center">
                    <div className="w-4 h-4 rounded-full bg-red-600 mr-3"></div>
                    <span><strong>Bullseye:</strong> {GAME_CONSTANTS.BULLSEYE_SCORE} points</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-4 h-4 rounded-full border-2 border-gray-800 bg-transparent mr-3"></div>
                    <span><strong>Inner Ring:</strong> {GAME_CONSTANTS.INNER_RING_SCORE} points</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-4 h-4 rounded-full border-2 border-gray-800 bg-transparent mr-3"></div>
                    <span><strong>Middle Ring:</strong> {GAME_CONSTANTS.MIDDLE_RING_SCORE} points</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-4 h-4 rounded-full border-2 border-gray-800 bg-transparent mr-3"></div>
                    <span><strong>Outer Ring:</strong> {GAME_CONSTANTS.OUTER_RING_SCORE} points</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-4 h-4 rounded-full bg-yellow-400 border-2 border-orange-500 mr-3" style={{
                      boxShadow: "0 0 10px rgba(255, 215, 0, 0.7)"
                    }}></div>
                    <span><strong>Bonus Target:</strong> {GAME_CONSTANTS.BONUS_SCORE} points</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Bonus targets */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-yellow-200 mb-3">Bonus Targets</h3>
            <p className="text-gray-200 mb-3">
              Keep an eye out for golden bonus targets that appear occasionally on the target. These special targets:
            </p>
            <ul className="list-disc list-inside text-gray-200 space-y-2">
              <li>Appear with a {GAME_CONSTANTS.BONUS_SPAWN_CHANCE * 100}% chance after each bladder refill</li>
              <li>Last for {GAME_CONSTANTS.BONUS_DURATION} seconds before disappearing</li>
              <li>Award an extra {GAME_CONSTANTS.BONUS_SCORE} points when hit</li>
              <li>Look like a glowing gold circle with a +{GAME_CONSTANTS.BONUS_SCORE} indicator</li>
            </ul>
          </div>
          
          {/* Game mechanics */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-yellow-200 mb-3">Game Mechanics</h3>
            <ul className="list-disc list-inside text-gray-200 space-y-2">
              <li>You have a total of {GAME_CONSTANTS.TOTAL_SQUIRTS} squirts per game</li>
              <li>Each shot depletes one squirt, regardless of whether you hit the target</li>
              <li>Different weapons produce different sized splashes</li>
              <li>Yellow splashes stick to surfaces where shots land</li>
              <li>The game gets progressively harder as your character gets tipsier</li>
              <li>Maximum possible score: {GAME_CONSTANTS.MAX_SCORE} points</li>
            </ul>
          </div>
          
          {/* Tips */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-yellow-200 mb-3">Pro Tips</h3>
            <ul className="list-disc list-inside text-gray-200 space-y-2">
              <li>The Super Soaker is best for beginners due to its balance of accuracy and power</li>
              <li>The Sniper is highly accurate but produces smaller splashes</li>
              <li>The Grenade Launcher has high power but lower accuracy - expect more sway!</li>
              <li>Aim for bonus targets whenever they appear for massive score boosts</li>
              <li>Take your time with early shots, as later shots will become much harder</li>
            </ul>
          </div>
          
          {/* Close button */}
          <div className="text-center mt-6">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-lg transition-colors"
            >
              I'M READY TO PLAY!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowToPlayModal;