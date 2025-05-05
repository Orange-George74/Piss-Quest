import React, { useState } from 'react';
import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';
import { CHARACTER_OPTIONS } from '../../lib/constants';
import { cn } from '../../lib/utils';
import { WeaponType } from '../../lib/types';
import BathroomBackground from './BathroomBackground';

const CharacterCustomization: React.FC = () => {
  const { setGamePhase } = useGameState();
  const { 
    setSkinColor, 
    setStreamColor, 
    weaponType, 
    setWeaponType 
  } = usePlayerState();
  
  // Local state for selected weapon
  const [selectedWeaponType, setSelectedWeaponType] = useState<WeaponType>(weaponType);
  
  // Get selected weapon data
  const selectedWeapon = CHARACTER_OPTIONS.WEAPON_TYPES.find(w => w.id === selectedWeaponType);
  
  // Handle selection and start game
  const handleSelectAndStart = () => {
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
    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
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
      
      <div className="w-full max-w-4xl p-8 bg-black/70 text-center backdrop-blur-sm z-10">
        {/* Title styled similar to the reference */}
        <h1 
          className="text-4xl font-extrabold mb-8 text-center text-yellow-300"
          style={{
            textShadow: "0 0 10px rgba(255,255,0,0.5)",
            letterSpacing: "2px"
          }}
        >
          SELECT YOUR TOOL
        </h1>
        
        {/* Weapon selection grid similar to reference */}
        <div className="grid grid-cols-3 gap-4 mt-4">
          {CHARACTER_OPTIONS.WEAPON_TYPES.map((weapon) => (
            <button
              key={weapon.id}
              onClick={() => setSelectedWeaponType(weapon.id as WeaponType)}
              className={cn(
                "flex flex-col items-center justify-center p-4 rounded-lg transition-all transform",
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
                className="w-36 h-36 mb-4 flex items-center justify-center bg-black/40 rounded-lg"
                style={{
                  overflow: 'hidden',
                }}
              >
                <div className="w-28 h-28 relative">
                  {renderWeaponPreview(weapon.id as WeaponType)}
                </div>
              </div>
              
              {/* Weapon name styled like the reference */}
              <div className="text-xl font-bold text-center" style={{ color: selectedWeaponType === weapon.id ? '#FFD700' : 'white' }}>
                {weapon.name}
              </div>
              
              {/* Team or feature line */}
              <div className="text-sm text-center mt-1 text-gray-400">
                {weapon.description}
              </div>
              
              {/* Weapon stats visualized as bars */}
              <div className="w-full mt-4">
                <div className="flex items-center mb-1">
                  <span className="text-xs w-20 text-left">Power:</span>
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-red-500" 
                      style={{ width: `${weapon.stats.power * 10}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center mb-1">
                  <span className="text-xs w-20 text-left">Accuracy:</span>
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500" 
                      style={{ width: `${weapon.stats.accuracy * 10}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-xs w-20 text-left">Capacity:</span>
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
        
        {/* Bottom buttons */}
        <div className="flex justify-center gap-6 mt-8">
          <button
            onClick={() => setGamePhase('menu')}
            className="py-3 px-8 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold transition-all"
          >
            BACK
          </button>
          <button
            onClick={handleSelectAndStart}
            className="py-3 px-8 bg-yellow-600 hover:bg-yellow-500 text-black rounded-lg font-bold transition-all"
            style={{
              boxShadow: "0 0 10px rgba(255,165,0,0.5)"
            }}
          >
            START GAME
          </button>
        </div>
      </div>
    </div>
  );
};

export default CharacterCustomization;
