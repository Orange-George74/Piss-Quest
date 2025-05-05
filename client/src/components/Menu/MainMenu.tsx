import React, { useState } from 'react';
import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';
import { CHARACTER_OPTIONS } from '../../lib/constants';
import { cn } from '../../lib/utils';
import { WeaponType } from '../../lib/types';
import BathroomBackground from './BathroomBackground';
import LoginPanel from '../Auth/LoginPanel';
import { useBedrockPassport } from "@bedrock_org/passport";

const MainMenu: React.FC = () => {
  const { setGamePhase } = useGameState();
  const { 
    setSkinColor, 
    setStreamColor, 
    weaponType, 
    setWeaponType 
  } = usePlayerState();
  const { isLoggedIn, user } = useBedrockPassport();
  
  const [hoverStart, setHoverStart] = useState(false);
  const [selectedWeaponType, setSelectedWeaponType] = useState<WeaponType>(weaponType);
  const [showLoginPanel, setShowLoginPanel] = useState(false);
  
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
            <div 
              style={{
                position: 'absolute',
                top: '0',
                left: '0',
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle, rgba(100,100,100,0.3) 0%, rgba(0,0,0,0) 70%)',
                filter: 'blur(5px)',
                transform: 'scale(1.2)',
                zIndex: 0
              }}
            />
            <img 
              src="/images/weapons/grenade-launcher.png" 
              alt="The Grenade Launcher"
              className="h-full object-contain relative z-10"
              style={{
                filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.5))',
                transform: 'perspective(500px) rotateY(15deg)',
              }}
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
      
      {/* Login button in top right corner */}
      <div className="absolute top-4 right-4 z-20">
        <button 
          onClick={() => setShowLoginPanel(true)}
          className="px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-lg flex items-center transition-colors"
        >
          {isLoggedIn ? (
            <>
              <div className="mr-2 w-6 h-6 rounded-full bg-white overflow-hidden">
                {(user as any)?.picture ? (
                  <img src={(user as any).picture} alt={user?.name || ''} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-200 text-black font-bold">
                    {user?.name?.[0]?.toUpperCase() || '?'}
                  </div>
                )}
              </div>
              My Profile
            </>
          ) : (
            'Sign In'
          )}
        </button>
        
        {/* Desktop Optimized badge - now below the login button */}
        <div className="mt-3 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-yellow-500 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span className="text-yellow-100 font-semibold text-sm tracking-wide">Desktop Optimized</span>
        </div>
      </div>
      
      {/* Login panel (shown/hidden based on state) */}
      {showLoginPanel && <LoginPanel onClose={() => setShowLoginPanel(false)} />}
      
      <div className="max-w-4xl w-full p-8 bg-black/70 rounded-lg text-center backdrop-blur-sm border-2 border-yellow-500 z-10">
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
                // Special background for the grenade launcher to make it more visible
                background: weapon.id === 'grenade_launcher' 
                  ? 'linear-gradient(145deg, rgba(25,25,25,1) 0%, rgba(0,0,0,1) 100%)' 
                  : '',
              }}
            >
              {/* Image container */}
              <div 
                className="w-24 h-24 mb-2 flex items-center justify-center rounded-lg"
                style={{
                  overflow: 'hidden',
                  background: weapon.id === 'grenade_launcher' 
                    ? 'radial-gradient(circle, rgba(40,40,40,1) 0%, rgba(0,0,0,1) 100%)' 
                    : 'rgba(0,0,0,0.4)',
                  boxShadow: weapon.id === 'grenade_launcher'
                    ? 'inset 0 0 10px rgba(100,100,100,0.5)'
                    : 'none'
                }}
              >
                <div className="w-20 h-20 relative">
                  {renderWeaponPreview(weapon.id as WeaponType)}
                </div>
              </div>
              
              {/* Weapon name styled like the reference */}
              <div 
                className="text-lg font-bold text-center" 
                style={{ 
                  color: selectedWeaponType === weapon.id ? '#FFD700' : 'white',
                  textShadow: weapon.id === 'grenade_launcher' ? '0 0 8px rgba(255,255,255,0.5)' : 'none'
                }}
              >
                {weapon.name}
              </div>
              
              {/* Weapon stats visualized as bars */}
              <div className="w-full mt-2">
                <div className="flex items-center mb-1">
                  <span 
                    className="text-xs w-16 text-left"
                    style={{
                      color: weapon.id === 'grenade_launcher' ? '#FFF' : '',
                      fontWeight: weapon.id === 'grenade_launcher' ? 'bold' : ''
                    }}
                  >
                    Power:
                  </span>
                  <div 
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{
                      background: weapon.id === 'grenade_launcher' 
                        ? 'rgba(50,50,50,0.8)' 
                        : 'rgba(55,65,81,1)' // gray-800
                    }}
                  >
                    <div 
                      className="h-full bg-red-500" 
                      style={{ 
                        width: `${weapon.stats.power * 10}%`,
                        boxShadow: weapon.id === 'grenade_launcher' ? '0 0 5px rgba(255,0,0,0.8)' : 'none'
                      }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center mb-1">
                  <span 
                    className="text-xs w-16 text-left"
                    style={{
                      color: weapon.id === 'grenade_launcher' ? '#FFF' : '',
                      fontWeight: weapon.id === 'grenade_launcher' ? 'bold' : ''
                    }}
                  >
                    Accuracy:
                  </span>
                  <div 
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{
                      background: weapon.id === 'grenade_launcher' 
                        ? 'rgba(50,50,50,0.8)' 
                        : 'rgba(55,65,81,1)' // gray-800
                    }}
                  >
                    <div 
                      className="h-full bg-blue-500" 
                      style={{ 
                        width: `${weapon.stats.accuracy * 10}%`,
                        boxShadow: weapon.id === 'grenade_launcher' ? '0 0 5px rgba(0,0,255,0.8)' : 'none'
                      }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center">
                  <span 
                    className="text-xs w-16 text-left"
                    style={{
                      color: weapon.id === 'grenade_launcher' ? '#FFF' : '',
                      fontWeight: weapon.id === 'grenade_launcher' ? 'bold' : ''
                    }}
                  >
                    Capacity:
                  </span>
                  <div 
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{
                      background: weapon.id === 'grenade_launcher' 
                        ? 'rgba(50,50,50,0.8)' 
                        : 'rgba(55,65,81,1)' // gray-800
                    }}
                  >
                    <div 
                      className="h-full bg-green-500" 
                      style={{ 
                        width: `${weapon.stats.capacity * 10}%`,
                        boxShadow: weapon.id === 'grenade_launcher' ? '0 0 5px rgba(0,255,0,0.8)' : 'none'
                      }}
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
