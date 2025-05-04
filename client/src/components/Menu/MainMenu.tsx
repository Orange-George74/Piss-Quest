import React, { useState } from 'react';
import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';
import { CHARACTER_OPTIONS } from '../../lib/constants';
import { cn } from '../../lib/utils';
import { WeaponType } from '../../lib/types';
import HowToPlayModal from './HowToPlayModal';

const MainMenu: React.FC = () => {
  const { setGamePhase } = useGameState();
  const { 
    setSkinColor, 
    setStreamColor, 
    weaponType, 
    setWeaponType 
  } = usePlayerState();
  
  const [hoverStart, setHoverStart] = useState(false);
  const [selectedWeaponType, setSelectedWeaponType] = useState<WeaponType>(weaponType);
  
  // Handle play button click
  const handlePlay = () => {
    // Save the weapon selection
    setWeaponType(selectedWeaponType);
    
    // Set default skin and stream colors based on weapon
    const weapon = CHARACTER_OPTIONS.WEAPON_TYPES.find(w => w.id === selectedWeaponType);
    if (weapon) {
      setSkinColor(weapon.baseColor);
      
      // Set stream color based on weapon type
      if (selectedWeaponType === 'super_soaker') {
        setStreamColor('#F9F6EE'); // White/normal
      } else if (selectedWeaponType === 'grenade_launcher') {
        setStreamColor('#FFE87C'); // Healthy yellow
      } else if (selectedWeaponType === 'sniper') {
        setStreamColor('#E5BE01'); // Dehydrated yellow
      }
    }
    
    // Start the game
    setGamePhase('playing');
  };
  
  // Render weapon images based on type
  const renderWeaponPreview = (type: WeaponType) => {
    switch (type) {
      case 'super_soaker':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <img 
              src="/images/weapons/super-soaker.png" 
              alt="The Super Soaker"
              className="h-full object-contain"
            />
          </div>
        );
      case 'grenade_launcher':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <img 
              src="/images/weapons/grenade-launcher.png" 
              alt="The Grenade Launcher"
              className="h-full object-contain"
            />
          </div>
        );
      case 'sniper':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <img 
              src="/images/weapons/sniper.png" 
              alt="The Sniper"
              className="h-full object-contain"
            />
          </div>
        );
      default:
        return null;
    }
  };
  
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-blue-900 to-blue-950 text-white">
      <div className="max-w-4xl w-full p-8 bg-black/70 rounded-lg text-center backdrop-blur-sm border-2 border-yellow-500">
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
        <p className="mb-6 text-xl italic text-yellow-100" style={{fontWeight: "bold"}}>
          Can You Hit the Target After a Few Beers?
        </p>
        
        {/* SELECT YOUR TOOL Section */}
        <h2 
          className="text-3xl font-bold mb-4 text-center text-yellow-300"
          style={{
            textShadow: "0 0 10px rgba(255,255,0,0.5)",
            letterSpacing: "1px"
          }}
        >
          SELECT YOUR TOOL
        </h2>
        
        {/* Weapon selection grid similar to reference */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {CHARACTER_OPTIONS.WEAPON_TYPES.map((weapon) => (
            <button
              key={weapon.id}
              onClick={() => setSelectedWeaponType(weapon.id as WeaponType)}
              className={cn(
                "flex flex-col items-center justify-center p-3 rounded-lg transition-all transform",
                selectedWeaponType === weapon.id 
                  ? "bg-black ring-2 ring-yellow-400 scale-105" 
                  : "bg-black/60 hover:bg-black/80"
              )}
              style={{
                border: selectedWeaponType === weapon.id ? '2px solid #FFD700' : '1px solid #444',
                boxShadow: selectedWeaponType === weapon.id ? '0 0 15px rgba(255,215,0,0.5)' : 'none',
              }}
            >
              {/* Image container */}
              <div 
                className="w-24 h-24 mb-2 flex items-center justify-center bg-black/40 rounded-lg"
                style={{
                  overflow: 'hidden',
                }}
              >
                <div className="w-20 h-20 relative">
                  {renderWeaponPreview(weapon.id as WeaponType)}
                </div>
              </div>
              
              {/* Weapon name styled like the reference */}
              <div className="text-lg font-bold text-center" style={{ color: selectedWeaponType === weapon.id ? '#FFD700' : 'white' }}>
                {weapon.name}
              </div>
              
              {/* Weapon stats visualized as bars */}
              <div className="w-full mt-2">
                <div className="flex items-center mb-1">
                  <span className="text-xs w-16 text-left">Power:</span>
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-red-500" 
                      style={{ width: `${weapon.stats.power * 10}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center mb-1">
                  <span className="text-xs w-16 text-left">Accuracy:</span>
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500" 
                      style={{ width: `${weapon.stats.accuracy * 10}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-xs w-16 text-left">Capacity:</span>
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500" 
                      style={{ width: `${weapon.stats.capacity * 10}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
        
        {/* START GAME button */}
        <button
          onClick={handlePlay}
          onMouseEnter={() => setHoverStart(true)}
          onMouseLeave={() => setHoverStart(false)}
          className={cn(
            "w-1/2 py-4 px-6 text-2xl font-bold rounded-lg transition-all mx-auto",
            "bg-yellow-500 hover:bg-yellow-400 text-black"
          )}
          style={{
            transform: hoverStart ? 'scale(1.05)' : 'scale(1)',
            boxShadow: "0 0 15px rgba(255,215,0,0.7)"
          }}
        >
          START GAME
        </button>
      </div>
    </div>
  );
};

export default MainMenu;
