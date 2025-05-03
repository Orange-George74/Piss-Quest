import React, { useEffect, useMemo } from 'react';
import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';
import { GAME_CONSTANTS, CHARACTER_OPTIONS } from '../../lib/constants';
import { WeaponType } from '../../lib/types';

// Component for rendering the 2D weapon display
const WeaponDisplay: React.FC = () => {
  const { weaponType, skinColor, streamColor } = usePlayerState();
  
  // Get weapon data from constants
  const weaponData = useMemo(() => {
    return CHARACTER_OPTIONS.WEAPON_TYPES.find(w => w.id === weaponType);
  }, [weaponType]);
  
  // Render different weapon images based on type - smaller sizes to stay at bottom
  const renderWeapon = () => {
    switch(weaponType) {
      case 'super_soaker':
        return (
          <div style={{ 
            position: 'relative', 
            width: '100%', 
            height: '100%',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <img 
              src="/images/weapons/super-soaker.png" 
              alt="Super Soaker Weapon"
              style={{
                position: 'absolute',
                bottom: '-20px',
                width: '120px',
                height: '192px',
                objectFit: 'contain',
                zIndex: 10,
                filter: 'drop-shadow(0 0 8px rgba(0,0,0,0.7))',
                transform: 'translateY(-20px)' // Move it up a bit
              }}
            />
          </div>
        );
      
      case 'grenade_launcher':
        return (
          <div style={{ 
            position: 'relative', 
            width: '100%', 
            height: '100%',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <img 
              src="/images/weapons/grenade-launcher.png" 
              alt="Grenade Launcher Weapon"
              style={{
                position: 'absolute',
                bottom: '-20px',
                width: '144px',
                height: '192px',
                objectFit: 'contain',
                zIndex: 10,
                filter: 'drop-shadow(0 0 8px rgba(0,0,0,0.7))',
                transform: 'translateY(-20px)' // Move it up a bit
              }}
            />
          </div>
        );
        
      case 'sniper':
        return (
          <div style={{ 
            position: 'relative', 
            width: '100%', 
            height: '100%',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <img 
              src="/images/weapons/sniper.png" 
              alt="Sniper Weapon"
              style={{
                position: 'absolute',
                bottom: '-20px',
                width: '84px',
                height: '216px',
                objectFit: 'contain',
                zIndex: 10,
                filter: 'drop-shadow(0 0 8px rgba(0,0,0,0.7))',
                transform: 'translateY(-20px)' // Move it up a bit
              }}
            />
          </div>
        );
    }
  };
  
  // Weapon container at the very bottom of the screen
  return (
    <div style={{
      position: 'fixed', // Change to fixed to ensure it stays at bottom
      bottom: '0',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '400px',
      height: '168px', // Increased height by 20% to match the bigger weapons
      zIndex: 102,
      pointerEvents: 'none'
    }}>
      {/* Render the specific weapon based on selected type */}
      {renderWeapon()}
      
      {/* Stream effect when shooting - positioned based on weapon type */}
      <div style={{
        position: 'absolute',
        bottom: weaponType === 'sniper' ? '212px' : 
                weaponType === 'grenade_launcher' ? '188px' : '188px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '8px',
        height: '80px',
        backgroundColor: streamColor,
        borderRadius: '4px',
        opacity: 0.8,
        display: 'none' // Will be shown when shooting
      }}></div>
    </div>
  );
};

const GameUI: React.FC = () => {
  const { 
    score, squirtsLeft, refillProgress, isRefilling, gamePhase
  } = useGameState();
  
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      fontFamily: 'Inter, sans-serif'
    }}>
      {/* Score display */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: '10px 20px',
        borderRadius: '10px',
        fontSize: '24px',
        fontWeight: 'bold'
      }}>
        {score.toLocaleString()}
      </div>
      
      {/* Squirts remaining display */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        right: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '5px'
      }}>
        <div style={{
          color: 'white',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          padding: '5px 10px',
          borderRadius: '5px',
          fontSize: '14px'
        }}>
          Squirts Left
        </div>
        <div style={{
          width: '200px',
          height: '20px',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${(squirtsLeft / GAME_CONSTANTS.TOTAL_SQUIRTS) * 100}%`,
            height: '100%',
            backgroundColor: '#FFD700',
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>
      
      {/* Refill indicator */}
      {isRefilling && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px'
        }}>
          <div style={{
            color: 'white',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            padding: '5px 15px',
            borderRadius: '5px',
            fontSize: '16px'
          }}>
            Refilling...
          </div>
          <div style={{
            width: '200px',
            height: '20px',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            borderRadius: '10px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${refillProgress * 100}%`,
              height: '100%',
              backgroundColor: '#00BFFF',
              transition: 'width 0.1s ease'
            }} />
          </div>
        </div>
      )}
      
      {/* Bullseye target directly in front of the user */}
      <div 
        className="target-container"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%) translateY(80px)',
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          backgroundColor: 'white',
          boxShadow: '0 0 25px 15px rgba(255,255,255,0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 100,
          border: '3px solid black',
          overflow: 'hidden'
        }}
      >
        {/* Outer target ring */}
        <div style={{
          position: 'absolute',
          width: '165px',
          height: '165px',
          borderRadius: '50%',
          border: '3px solid black',
        }}></div>
        
        {/* Middle target ring */}
        <div style={{
          position: 'absolute',
          width: '110px',
          height: '110px',
          borderRadius: '50%',
          border: '3px solid black',
        }}></div>
        
        {/* Red bullseye center */}
        <div style={{
          position: 'absolute',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: '#d20000'
        }}></div>
        
        {/* Vertical line */}
        <div style={{
          position: 'absolute',
          width: '3px',
          height: '250px',
          backgroundColor: 'black'
        }}></div>
        
        {/* Horizontal line */}
        <div style={{
          position: 'absolute',
          width: '250px',
          height: '3px',
          backgroundColor: 'black'
        }}></div>
      </div>
      
      {/* Dynamic crosshair that follows weapon sway */}
      <div 
        id="dynamic-crosshair"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '40px',
          height: '40px',
          zIndex: 101,
          pointerEvents: 'none'
        }}
      >
        {/* Crosshair outer circle - bright neon green for high visibility */}
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
          border: '3px solid #39FF14', // Neon green
          borderRadius: '50%',
          boxShadow: '0 0 15px rgba(57, 255, 20, 0.9)' // Stronger glow
        }} />
        
        {/* Crosshair lines - double-colored for visibility on any background */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '0',
          width: '100%',
          height: '4px',
          background: 'linear-gradient(to right, #ff00ff, #39FF14)', // Magenta to neon green
          transform: 'translateY(-50%)',
          boxShadow: '0 0 8px rgba(255, 255, 255, 0.8)'
        }} />
        <div style={{
          position: 'absolute',
          left: '50%',
          top: '0',
          height: '100%',
          width: '4px',
          background: 'linear-gradient(to bottom, #ff00ff, #39FF14)', // Magenta to neon green
          transform: 'translateX(-50%)',
          boxShadow: '0 0 8px rgba(255, 255, 255, 0.8)'
        }} />
        
        {/* Center point - bright red with strong glow */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          backgroundColor: '#FF0000', // Bright red
          boxShadow: '0 0 10px #FF0000, 0 0 20px rgba(255, 0, 0, 0.7)' // Strong glow
        }} />
      </div>
      
      {/* Weapon display at bottom of screen - only show during gameplay */}
      {gamePhase === 'playing' && <WeaponDisplay />}
    </div>
  );
};

export default GameUI;
