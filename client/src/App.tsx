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
import MobileOrientationHint from "./components/MobileOrientationHint";
import "@fontsource/inter";
import "./styles/mobile.css";

// Loading screen component
const LoadingScreen = () => (
  <div 
    style={{ 
      width: '100vw', 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      flexDirection: 'column',
      background: 'linear-gradient(to bottom, #1E3B70, #29539B)',
      color: 'white',
      fontSize: '24px',
      fontWeight: 'bold',
      position: 'absolute',
      top: 0,
      left: 0,
      zIndex: 1000
    }}
  >
    <div 
      style={{ 
        fontFamily: "'Comic Sans MS', cursive, sans-serif", 
        fontSize: '48px', 
        color: '#FFD700',
        marginBottom: '20px',
        textShadow: '3px 3px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000',
        transform: 'rotate(-2deg)',
      }}
    >
      PISS QUEST
    </div>
    <div 
      style={{ 
        width: '200px',
        height: '20px',
        background: 'rgba(0,0,0,0.3)',
        borderRadius: '10px',
        marginTop: '20px',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <div 
        style={{ 
          width: '60%', 
          height: '100%', 
          background: '#FFD700',
          borderRadius: '10px',
          animation: 'loading 1.5s infinite',
        }}
      />
    </div>
    <style>
      {`
        @keyframes loading {
          0% { width: 0%; }
          50% { width: 80%; }
          100% { width: 100%; }
        }
      `}
    </style>
  </div>
);

// Scene loader component
const SceneContainer = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time to ensure 3D scene is fully loaded
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen />}
      <div 
        style={{ 
          width: '100%', 
          height: '100%', 
          position: 'absolute',
          visibility: isLoading ? 'hidden' : 'visible' 
        }}
      >
        {children}
      </div>
    </>
  );
};

// Main App component
function App() {
  const { gamePhase } = useGameState();
  const [showCanvas, setShowCanvas] = useState(false);
  const { setBackgroundMusic, setHitSound, setSuccessSound, setMissSound } = useAudio();
  
  // Log game phase changes for debugging
  useEffect(() => {
    console.log("Game phase changed to:", gamePhase);
  }, [gamePhase]);

  // Initialize sound effects
  useEffect(() => {
    // Create audio elements
    // Use the new uploaded toilet sound.mp4 for background music
    const bgMusic = new Audio("/sounds/background-music.mp4");
    bgMusic.loop = true;
    bgMusic.volume = 0.4;
    
    const hitSfx = new Audio("/sounds/hit.mp3");
    hitSfx.volume = 0.5;
    
    const successSfx = new Audio("/sounds/success.mp3");
    successSfx.volume = 0.7;
    
    // Use hit sound for miss with lower volume
    const missSfx = new Audio("/sounds/hit.mp3");
    missSfx.volume = 0.2;
    
    // Set the sounds in the store
    setBackgroundMusic(bgMusic);
    setHitSound(hitSfx);
    setSuccessSound(successSfx);
    setMissSound(missSfx);
    
    // Attempt to play background music (this may be blocked by browsers until user interaction)
    bgMusic.play().catch(err => {
      console.log("Background music auto-play blocked:", err);
      console.log("Music will play on first user interaction");
    });
    
    // Show canvas once everything is loaded
    setShowCanvas(true);
    
    return () => {
      bgMusic.pause();
      hitSfx.pause();
      successSfx.pause();
      missSfx.pause();
    };
  }, [setBackgroundMusic, setHitSound, setSuccessSound, setMissSound]);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Mobile orientation hint - only shows on mobile devices in portrait mode */}
      <MobileOrientationHint />
      
      {showCanvas && (
        <KeyboardControls map={CONTROLS}>
          {gamePhase === 'menu' && <MainMenu />}
          
          {gamePhase === 'character_selection' && <CharacterCustomization />}
          
          {(gamePhase === 'playing' || gamePhase === 'game_over') && (
            <SceneContainer>
              <div style={{ width: '100%', height: '100%', position: 'absolute' }}>
                <Canvas
                  style={{ background: '#e5e5e5' }}
                  camera={{ 
                    position: [0, 0.5, 0.2], // Much closer to the urinal 
                    fov: 60, // Narrower field of view to focus on urinal
                    near: 0.1,
                    far: 100
                  }}
                  shadows
                >
                  <Suspense fallback={null}>
                    {/* Basic scene with urinal and target */}
                    <BathroomScene />
                    
                    {/* Handle shooting */}
                    {gamePhase === 'playing' && (
                      <>
                        <Controls />
                        <GameTimers />
                      </>
                    )}
                  </Suspense>
                </Canvas>
              </div>
              
              {/* Game UI */}
              <GameUI />
              
              {/* Show Game Over screen when game ends */}
              {gamePhase === 'game_over' && <GameOver />}
            </SceneContainer>
          )}
          
          <SoundManager />
        </KeyboardControls>
      )}
    </div>
  );
}

export default App;
