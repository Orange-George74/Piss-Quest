import React, { useEffect } from 'react';
import { useAudio } from '../../lib/stores/useAudio';
import { useGameState } from '../../lib/stores/useGameState';

const SoundManager: React.FC = () => {
  const { backgroundMusic, toggleMute, isMuted } = useAudio();
  const { gamePhase } = useGameState();
  
  // Start background music as soon as the component mounts (app loads)
  useEffect(() => {
    if (!backgroundMusic) return;
    
    // Play background music immediately if not muted
    if (!isMuted) {
      backgroundMusic.play().catch(err => {
        console.log("Could not play background music:", err);
      });
    }
    
    return () => {
      backgroundMusic.pause();
    };
  }, [backgroundMusic, isMuted]);
  
  // Add keyboard shortcut for muting (M key)
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [toggleMute]);
  
  // Render mute/unmute button with improved styling
  return (
    <button
      onClick={toggleMute}
      style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        border: 'none',
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        zIndex: 1000,
        transition: 'background-color 0.2s, transform 0.2s',
        boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.backgroundColor = 'rgba(30, 30, 30, 0.8)';
        e.currentTarget.style.transform = 'scale(1.05)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      {isMuted ? '🔇' : '🔊'}
    </button>
  );
};

export default SoundManager;
