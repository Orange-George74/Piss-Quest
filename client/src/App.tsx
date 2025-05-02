import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { KeyboardControls } from "@react-three/drei";
import { useAudio } from "./lib/stores/useAudio";
import { useGameState } from "./lib/stores/useGameState";
import { CONTROLS } from "./lib/constants";
import BathroomScene from "./components/Game/BathroomScene";
import Controls from "./components/Game/Controls";
import GameTimers from "./components/Game/GameTimers";
import GameUI from "./components/Game/GameUI";
import SoundManager from "./components/Game/SoundManager";
import MainMenu from "./components/Menu/MainMenu";
import CharacterCustomization from "./components/Menu/CharacterCustomization";
import GameOver from "./components/Menu/GameOver";
import "@fontsource/inter";

// Main App component
function App() {
  const { gamePhase } = useGameState();
  const [showCanvas, setShowCanvas] = useState(false);
  const { setBackgroundMusic, setHitSound, setSuccessSound } = useAudio();
  
  // Log game phase changes for debugging
  useEffect(() => {
    console.log("Game phase changed to:", gamePhase);
  }, [gamePhase]);

  // Initialize sound effects
  useEffect(() => {
    // Create audio elements
    const bgMusic = new Audio("/sounds/background.mp3");
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    
    const hitSfx = new Audio("/sounds/hit.mp3");
    hitSfx.volume = 0.5;
    
    const successSfx = new Audio("/sounds/success.mp3");
    successSfx.volume = 0.7;
    
    // Set the sounds in the store
    setBackgroundMusic(bgMusic);
    setHitSound(hitSfx);
    setSuccessSound(successSfx);
    
    // Show canvas once everything is loaded
    setShowCanvas(true);
    
    return () => {
      bgMusic.pause();
      hitSfx.pause();
      successSfx.pause();
    };
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {showCanvas && (
        <KeyboardControls map={CONTROLS}>
          {gamePhase === 'menu' && <MainMenu />}
          
          {gamePhase === 'character_selection' && <CharacterCustomization />}
          
          {(gamePhase === 'playing' || gamePhase === 'game_over') && (
            <>
              <div style={{ width: '100%', height: '100%', position: 'absolute' }}>
                <Canvas
                  style={{ background: '#5c8ca7' }}
                  camera={{ 
                    position: [0, 1.6, -1.65], // Standing position (eye height) in front of urinal
                    fov: 70,
                    near: 0.1,
                    far: 100,
                    rotation: [-0.9, 0, 0]    // Looking down at urinal but still showing feet
                  }}
                >
                  {/* Basic scene with urinal and target */}
                  <BathroomScene />
                  
                  {/* Handle shooting */}
                  {gamePhase === 'playing' && (
                    <>
                      <Controls />
                      <GameTimers />
                    </>
                  )}
                </Canvas>
              </div>
              
              {/* Game UI */}
              <GameUI />
              
              {/* Show Game Over screen when game ends */}
              {gamePhase === 'game_over' && <GameOver />}
            </>
          )}
          
          <SoundManager />
        </KeyboardControls>
      )}
    </div>
  );
}

export default App;
