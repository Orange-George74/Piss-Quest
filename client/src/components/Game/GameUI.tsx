import React, { useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameState } from '../../lib/stores/useGameState';
import { GAME_CONSTANTS } from '../../lib/constants';

const GameUI: React.FC = () => {
  const { 
    score, squirtsLeft, refillProgress, isRefilling,
    updateRefill, updateBonusTimer, gamePhase
  } = useGameState();
  
  // Update timers
  useFrame((_, delta) => {
    if (gamePhase !== 'playing') return;
    
    // Update refill timer
    updateRefill(delta);
    
    // Update bonus timer
    updateBonusTimer(delta);
  });
  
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
        backgroundColor: 'rgba(255, 255, 255, 0.3)'
      }} />
    </div>
  );
};

export default GameUI;
