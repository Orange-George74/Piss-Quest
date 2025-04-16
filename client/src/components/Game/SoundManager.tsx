import React, { useEffect } from 'react';
import { useAudio } from '../../lib/stores/useAudio';
import { useGameState } from '../../lib/stores/useGameState';

const SoundManager: React.FC = () => {
  const { backgroundMusic, toggleMute, isMuted } = useAudio();
  const { gamePhase } = useGameState();
  
  // Start or stop background music based on game phase
  useEffect(() => {
    if (!backgroundMusic) return;
    
    if (gamePhase === 'playing') {
      // Only play if not muted
      if (!isMuted) {
        backgroundMusic.play().catch(err => {
          console.log("Could not play background music:", err);
        });
      }
    } else {
      backgroundMusic.pause();
    }
    
    return () => {
      backgroundMusic.pause();
    };
  }, [gamePhase, backgroundMusic, isMuted]);
  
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
  
  // Render mute/unmute button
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
      }}
    >
      {isMuted ? '🔇' : '🔊'}
    </button>
  );
};

export default SoundManager;
