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
  
  // Render different weapon shapes based on type
  const renderWeapon = () => {
    const baseColor = skinColor;
    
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
            {/* Base shaft */}
            <div style={{
              position: 'absolute',
              bottom: '40px',
              width: '70px',
              height: '180px',
              borderRadius: '35px 35px 0 0',
              backgroundColor: baseColor,
              zIndex: 10
            }}></div>
            {/* Head */}
            <div style={{
              position: 'absolute',
              bottom: '220px',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: baseColor,
              zIndex: 10
            }}></div>
            {/* Testicles */}
            <div style={{
              position: 'absolute',
              bottom: '0',
              width: '120px',
              height: '60px',
              borderRadius: '60px 60px 40px 40px',
              backgroundColor: baseColor,
              zIndex: 10
            }}></div>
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
            {/* Thicker shaft */}
            <div style={{
              position: 'absolute',
              bottom: '50px',
              width: '90px',
              height: '170px',
              borderRadius: '45px 45px 0 0',
              backgroundColor: baseColor,
              zIndex: 10
            }}></div>
            {/* Larger head */}
            <div style={{
              position: 'absolute',
              bottom: '220px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              backgroundColor: baseColor,
              zIndex: 10
            }}></div>
            {/* Larger testicles */}
            <div style={{
              position: 'absolute',
              bottom: '0',
              width: '150px',
              height: '80px',
              borderRadius: '75px 75px 50px 50px',
              backgroundColor: baseColor,
              zIndex: 10
            }}></div>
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
            {/* Thinner, longer shaft */}
            <div style={{
              position: 'absolute',
              bottom: '30px',
              width: '50px',
              height: '220px',
              borderRadius: '25px 25px 0 0',
              backgroundColor: baseColor,
              zIndex: 10
            }}></div>
            {/* Smaller head */}
            <div style={{
              position: 'absolute',
              bottom: '250px',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: baseColor,
              zIndex: 10
            }}></div>
            {/* Smaller testicles */}
            <div style={{
              position: 'absolute',
              bottom: '0',
              width: '90px',
              height: '45px',
              borderRadius: '45px 45px 30px 30px',
              backgroundColor: baseColor,
              zIndex: 10
            }}></div>
          </div>
        );
    }
  };
  
  // Render hands holding the weapon
  return (
    <div style={{
      position: 'absolute',
      bottom: '0',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '400px',
      height: '350px',
      zIndex: 102,
      pointerEvents: 'none'
    }}>
      {/* Left hand */}
      <div style={{
        position: 'absolute',
        bottom: '100px',
        left: '100px',
        width: '70px',
        height: '120px',
        backgroundColor: '#FFD6B0',
        borderRadius: '20px',
        transform: 'rotate(15deg)',
        zIndex: 11
      }}></div>
      
      {/* Right hand */}
      <div style={{
        position: 'absolute',
        bottom: '100px',
        right: '100px',
        width: '70px',
        height: '120px',
        backgroundColor: '#FFD6B0',
        borderRadius: '20px',
        transform: 'rotate(-15deg)',
        zIndex: 11
      }}></div>
      
      {/* Render the specific weapon based on selected type */}
      {renderWeapon()}
      
      {/* Stream effect when shooting */}
      <div style={{
        position: 'absolute',
        bottom: '280px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '10px',
        height: '100px',
        backgroundColor: streamColor,
        borderRadius: '5px',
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
    </div>
  );
};

export default GameUI;
