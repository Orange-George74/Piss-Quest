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
      <div style={{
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
      }}>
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
      
      {/* Crosshair (always centered) */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        border: '2px solid white',
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        zIndex: 101
      }} />
      
      {/* Weapon display at bottom of screen - only show during gameplay */}
      {gamePhase === 'playing' && <WeaponDisplay />}
      
      {/* Debug controls */}
      <div style={{
        position: 'absolute',
        top: '10px',
        left: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        padding: '10px',
        borderRadius: '5px',
        zIndex: 1000,
        pointerEvents: 'auto'
      }}>
        <button
          onClick={() => {
            console.log("Debug: Start Game clicked");
            useGameState.getState().startGame();
          }}
          style={{
            backgroundColor: '#007BFF',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            borderRadius: '3px',
            cursor: 'pointer',
            marginRight: '5px'
          }}
        >
          Start Game
        </button>
        <button
          onClick={() => {
            console.log("Debug: Current projectiles in Controls component");
            if (typeof window.debugProjectiles === 'function') {
              window.debugProjectiles();
            } else {
              console.log("Debug function not ready yet");
            }
          }}
          style={{
            backgroundColor: '#28A745',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            borderRadius: '3px',
            cursor: 'pointer'
          }}
        >
          Debug
        </button>
      </div>
    </div>
  );
};

export default GameUI;
