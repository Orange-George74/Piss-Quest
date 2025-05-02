import React, { useEffect } from 'react';
import { useGameState } from '../../lib/stores/useGameState';
import { GAME_CONSTANTS } from '../../lib/constants';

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
      {/* Score counter - dark box in top-right corner */}
      <div style={{
        position: 'absolute',
        top: '10px',
        right: '10px',
        backgroundColor: '#1a1a1a',
        color: 'white',
        padding: '5px 15px',
        borderRadius: '10px',
        fontSize: '22px',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '40px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
      }}>
        {score}
      </div>
      
      {/* Squirts remaining display - at the bottom with yellow meter */}
      <div style={{
        position: 'absolute',
        bottom: '10px',
        right: '10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '5px',
        width: '300px'
      }}>
        <div style={{
          color: 'white',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: '4px 10px',
          borderRadius: '5px',
          fontSize: '16px',
          marginBottom: '3px'
        }}>
          Squirts Left
        </div>
        <div style={{
          width: '100%',
          height: '25px',
          backgroundColor: '#333333',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
          border: '2px solid #000000'
        }}>
          <div style={{
            width: `${(squirtsLeft / GAME_CONSTANTS.TOTAL_SQUIRTS) * 100}%`,
            height: '100%',
            background: 'linear-gradient(to right, #ffcc00, #ffdd55)',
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
      
      {/* Small droplet indicators - scattered at the bottom */}
      <div style={{ position: 'absolute', bottom: '80px', left: '50%', transform: 'translateX(-50%)' }}>
        {Array(5).fill(0).map((_, i) => (
          <div 
            key={`droplet-${i}`} 
            style={{
              position: 'absolute',
              left: `${(i - 2) * 30}px`,
              bottom: `${Math.sin(i * 1.5) * 20}px`,
              width: '10px',
              height: '15px',
              backgroundColor: i < 3 ? '#f1e9b9' : 'transparent',
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              opacity: 0.8 - (i * 0.15)
            }} 
          />
        ))}
      </div>
    </div>
  );
};

export default GameUI;
