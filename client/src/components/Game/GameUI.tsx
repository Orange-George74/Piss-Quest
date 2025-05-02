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
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        backgroundColor: 'white',
        boxShadow: '0 0 20px 10px rgba(255,255,255,0.8)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 100
      }}>
        {/* Red outer ring */}
        <div style={{
          width: '170px',
          height: '170px',
          borderRadius: '50%',
          border: '15px solid red',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {/* Blue middle ring */}
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            border: '12px solid blue',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            {/* Yellow inner ring */}
            <div style={{
              width: '75px',
              height: '75px',
              borderRadius: '50%',
              border: '9px solid yellow',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              {/* Black bullseye center */}
              <div style={{
                width: '35px',
                height: '35px',
                borderRadius: '50%',
                backgroundColor: 'black'
              }}></div>
            </div>
          </div>
        </div>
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
    </div>
  );
};

export default GameUI;
