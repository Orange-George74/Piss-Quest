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
                  style={{ background: '#4a6d8c' }}
                  camera={{ position: [0, 1.7, 0.5], fov: 60 }}
                >
                  {/* Basic scene - simplified for debugging */}
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[5, 5, 5]} intensity={1} />
                  
                  {/* Simple object to confirm render is working */}
                  <mesh position={[0, 0, -5]}>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="hotpink" />
                  </mesh>
                  
                  {/* Game Scene (when stable) */}
                  <BathroomScene />
                  
                  {/* Player Controls and Timers - Only active during gameplay */}
                  {gamePhase === 'playing' && <GameTimers />}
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
