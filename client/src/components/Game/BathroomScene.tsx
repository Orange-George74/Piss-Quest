import React, { useRef, useState, useEffect, useMemo, Suspense } from 'react';
import * as THREE from 'three';
import { useLoader, useThree } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { TextureLoader } from 'three/src/loaders/TextureLoader.js';
import Character from './Character';

// Loading screen component to show while assets are loading
const LoadingScreen = () => {
  const { viewport } = useThree();
  return (
    <mesh position={[0, 0, -1]}>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <meshBasicMaterial color="#3a8eb9" /> {/* Blue bathroom tile color */}
      <Suspense fallback={null}>
        <mesh position={[0, 0, 0.1]}>
          <circleGeometry args={[0.5, 32]} />
          <meshBasicMaterial color="white" />
        </mesh>
        <mesh position={[0, 0, 0.2]}>
          <ringGeometry args={[0.15, 0.19, 32]} />
          <meshBasicMaterial color="red" />
        </mesh>
        <mesh position={[0, 0, 0.3]}>
          <ringGeometry args={[0.08, 0.12, 32]} />
          <meshBasicMaterial color="blue" />
        </mesh>
        <mesh position={[0, 0, 0.4]}>
          <ringGeometry args={[0.03, 0.06, 32]} />
          <meshBasicMaterial color="yellow" />
        </mesh>
        <mesh position={[0, 0, 0.5]}>
          <circleGeometry args={[0.02, 32]} />
          <meshBasicMaterial color="black" />
        </mesh>
      </Suspense>
    </mesh>
  );
};

// Bathroom scene with urinal, first-person view
const BathroomScene: React.FC = () => {
  console.log("Rendering first-person urinal view");
  
  // Reference for the urinal model
  const urinalRef = useRef<THREE.Group>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Set loading to false after a short delay to ensure everything is ready
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);
  
  // Try to load the urinal model
  const [modelError, setModelError] = useState<string | null>(null);
  const urinalModel = useLoader(OBJLoader, '/models/Urinal.obj', 
    undefined, 
    (error: any) => {
      console.error("Failed to load urinal model:", error);
      setModelError(error.toString());
    }
  );
  
  // Load target texture
  const targetTexture = useLoader(TextureLoader, '/textures/target.svg');
  
  // Load graffiti textures
  const graffitiTextures = [
    useLoader(TextureLoader, '/images/graffiti/1.png'),
    useLoader(TextureLoader, '/images/graffiti/2.png'),
    useLoader(TextureLoader, '/images/graffiti/3.png'),
    useLoader(TextureLoader, '/images/graffiti/4.png'),
    useLoader(TextureLoader, '/images/graffiti/5.png'),
    useLoader(TextureLoader, '/images/graffiti/6.png'),
  ];
  
  // Set up the urinal model when it loads
  useEffect(() => {
    if (urinalModel && urinalRef.current) {
      console.log("Urinal model loaded successfully");
      
      // Apply materials to the model
      urinalModel.traverse((child: any) => {
        if (child instanceof THREE.Mesh) {
          // Make the bottom part of the urinal darker for better contrast with weapons
          // Check if this is the lower part of the urinal (using position.y)
          if (child.position.y < 0) {
            child.material = new THREE.MeshStandardMaterial({ 
              color: '#666666', // Much darker gray for better weapon contrast
              roughness: 0.2,
              metalness: 0.1
            });
          } else {
            // Keep the rest of the urinal white
            child.material = new THREE.MeshStandardMaterial({ 
              color: '#ffffff',
              roughness: 0.2,
              metalness: 0.1
            });
          }
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      
      // Scale and position the model appropriately
      urinalModel.scale.set(0.01, 0.01, 0.01);
      
      // Add the model to the ref
      urinalRef.current.add(urinalModel.clone());
      
      // ----------------------------------------
      // CREATE THE TARGET INSIDE THE URINAL MODEL
      // ----------------------------------------
      
      // Create a target (after the model loaded successfully)
      const targetGroup = new THREE.Group();
      
      // White background
      const backgroundGeometry = new THREE.CircleGeometry(0.15, 32);
      const backgroundMaterial = new THREE.MeshBasicMaterial({ color: 'white' });
      const background = new THREE.Mesh(backgroundGeometry, backgroundMaterial);
      background.position.set(0, -0.15, -0.35);
      targetGroup.add(background);
      
      // Red ring
      const redRingGeometry = new THREE.RingGeometry(0.10, 0.14, 32);
      const redRingMaterial = new THREE.MeshBasicMaterial({ color: 'red', side: THREE.DoubleSide });
      const redRing = new THREE.Mesh(redRingGeometry, redRingMaterial);
      redRing.position.set(0, -0.15, -0.349);
      targetGroup.add(redRing);
      
      // Blue ring
      const blueRingGeometry = new THREE.RingGeometry(0.06, 0.09, 32);
      const blueRingMaterial = new THREE.MeshBasicMaterial({ color: 'blue', side: THREE.DoubleSide });
      const blueRing = new THREE.Mesh(blueRingGeometry, blueRingMaterial);
      blueRing.position.set(0, -0.15, -0.348);
      targetGroup.add(blueRing);
      
      // Yellow ring
      const yellowRingGeometry = new THREE.RingGeometry(0.03, 0.05, 32);
      const yellowRingMaterial = new THREE.MeshBasicMaterial({ color: 'yellow', side: THREE.DoubleSide });
      const yellowRing = new THREE.Mesh(yellowRingGeometry, yellowRingMaterial);
      yellowRing.position.set(0, -0.15, -0.347);
      targetGroup.add(yellowRing);
      
      // Black bullseye center
      const centerGeometry = new THREE.CircleGeometry(0.02, 32);
      const centerMaterial = new THREE.MeshBasicMaterial({ color: 'black' });
      const center = new THREE.Mesh(centerGeometry, centerMaterial);
      center.position.set(0, -0.15, -0.346);
      targetGroup.add(center);
      
      // Add spotlight for target
      const targetLight = new THREE.SpotLight('white', 10);
      targetLight.position.set(0, 0.1, -0.1);
      targetLight.target.position.set(0, -0.15, -0.35);
      targetLight.angle = 0.6;
      targetLight.penumbra = 0.2;
      targetLight.distance = 1;
      targetGroup.add(targetLight);
      targetGroup.add(targetLight.target);
      
      // Add target group to scene
      urinalRef.current.add(targetGroup);
    }
  }, [urinalModel]);
  
  return (
    // First-person view - no rotation to simulate looking straight ahead
    <group>
      {/* Show loading screen during initial load */}
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <>
          {/* Enhanced lighting */}
          <ambientLight intensity={1.0} />
          <directionalLight position={[1, 3, 1]} intensity={1.2} />
          <hemisphereLight intensity={0.8} />
          
          {/* Add a spot light aimed at the urinal */}
          <spotLight 
            position={[0, 1.7, 0]} 
            intensity={0.6} 
            angle={0.5} 
            penumbra={0.5} 
            target-position={[0, 0.4, -0.7]}
            castShadow
          />
        </>
      )}
      
      {/* Bathroom walls and floor with blue tiles to match reference image */}
      {!isLoading && (
        <>
          <group>
            {/* Back wall with blue tiling */}
            <mesh position={[0, 0.8, -0.8]} receiveShadow>
              <planeGeometry args={[3, 2.5]} />
              <meshStandardMaterial color="#3a8eb9" /> {/* Blue color from reference */}
            </mesh>
            
            {/* Floor with blue tiles */}
            <mesh position={[0, -0.6, 0]} rotation={[-Math.PI/2, 0, 0]}>
              <planeGeometry args={[3, 3]} />
              <meshStandardMaterial color="#3a8eb9" />
            </mesh>
            
            {/* Left wall */}
            <mesh position={[-1.5, 0.8, 0]} rotation={[0, Math.PI/2, 0]} receiveShadow>
              <planeGeometry args={[3, 2.5]} />
              <meshStandardMaterial color="#3a8eb9" />
            </mesh>
            
            {/* Right wall */}
            <mesh position={[1.5, 0.8, 0]} rotation={[0, -Math.PI/2, 0]} receiveShadow>
              <planeGeometry args={[3, 2.5]} />
              <meshStandardMaterial color="#3a8eb9" />
            </mesh>
            
            {/* Graffiti on walls - following specific placement instructions */}
            
            {/* Graffiti 1 - "INTERN WAS HERE" orange splash - larger and in top left corner */}
            <mesh position={[-0.57, 0.5, -0.78]} rotation={[0, 0, -0.05]}>
              <planeGeometry args={[0.33, 0.2]} /> {/* Double size as requested */}
              <meshBasicMaterial 
                map={graffitiTextures[0]} 
                transparent={true} 
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </mesh>
            
            {/* Graffiti 2 - "MACHINE GUN ZOEY" - ULTRA VISIBLE with white tint */}
            <mesh position={[0.65, 0.65, -0.75]} rotation={[0, 0, 0.05]}>
              <planeGeometry args={[0.60, 0.30]} /> {/* Much larger for visibility */}
              <meshBasicMaterial 
                map={graffitiTextures[1]} 
                transparent={true} 
                depthWrite={false}
                side={THREE.DoubleSide}
                opacity={1.0} /* Force full opacity */
                color={"#ffffff"} /* Add white tint to make it more visible */
              />
            </mesh>
            
            {/* Graffiti 3 - "WTF AM I DOING..." - ULTRA VISIBLE */}
            <mesh position={[0, 0.35, -0.75]} rotation={[0, 0, 0]}>
              <planeGeometry args={[0.8, 0.5]} /> {/* MUCH larger for visibility */}
              <meshBasicMaterial 
                map={graffitiTextures[2]} 
                transparent={true} 
                depthWrite={false}
                side={THREE.DoubleSide}
                opacity={1.0} /* Force full opacity */
                color={"#ffffff"} /* Add white tint to make it more visible */
              />
            </mesh>
            
            {/* Graffiti 4 - "Smile" - 20% larger as requested */}
            <mesh position={[0.5, 0.4, -0.78]} rotation={[0, 0, 0]}>
              <planeGeometry args={[0.288, 0.288]} /> {/* Increased by 20% from 0.24 */}
              <meshBasicMaterial 
                map={graffitiTextures[3]} 
                transparent={true} 
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </mesh>
            
            {/* Graffiti 5 - "G74" - keeping this one the same as it was visible */}
            <mesh position={[-0.55, 0.1, -0.78]} rotation={[0, 0, 0.1]}>
              <planeGeometry args={[0.1, 0.07]} />
              <meshBasicMaterial 
                map={graffitiTextures[4]} 
                transparent={true} 
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </mesh>
            
            {/* Graffiti 6 - "MY HARDEST HIT" - 50% larger as requested */}
            <mesh position={[-0.5, 0.8, -0.77]} rotation={[0, 0, 0]}>
              <planeGeometry args={[0.36, 0.24]} /> {/* 50% larger than original 0.24, 0.16 */}
              <meshBasicMaterial 
                map={graffitiTextures[5]} 
                transparent={true} 
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </mesh>
            
            {/* Tile grout lines - horizontal on back wall */}
            {Array(10).fill(0).map((_, i) => (
              <mesh key={`h-${i}`} position={[0, i * 0.25, -0.79]}>
                <boxGeometry args={[3, 0.004, 0.001]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            ))}
            
            {/* Tile grout lines - vertical on back wall */}
            {Array(13).fill(0).map((_, i) => (
              <mesh key={`v-${i}`} position={[-1.5 + i * 0.25, 0.8, -0.79]}>
                <boxGeometry args={[0.004, 2.5, 0.001]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            ))}
            
            {/* Floor tile grout lines - horizontal */}
            {Array(10).fill(0).map((_, i) => (
              <mesh key={`fh-${i}`} position={[0, -0.599, -1.5 + i * 0.25]} rotation={[-Math.PI/2, 0, 0]}>
                <boxGeometry args={[3, 0.004, 0.001]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            ))}
            
            {/* Floor tile grout lines - vertical */}
            {Array(13).fill(0).map((_, i) => (
              <mesh key={`fv-${i}`} position={[-1.5 + i * 0.25, -0.599, 0]} rotation={[-Math.PI/2, 0, 0]}>
                <boxGeometry args={[0.004, 3, 0.001]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            ))}
          </group>
          
          {/* Force the model to fail loading to use our custom urinal with target */}
          {/* Urinal Model positioned at the right height for first-person view */}
          <group 
            ref={urinalRef} 
            position={[0, 0, -0.5]} 
            rotation={[0, Math.PI, 0]}
          />
          
          {/* Explicit target right in front */}
          <group position={[0, -0.05, -0.35]}>
            <mesh position={[0, 0, 0.02]} rotation={[0, 0, 0]}>
              <planeGeometry args={[0.4, 0.4]} />
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0, 0.03]} rotation={[0, 0, 0]}>
              <ringGeometry args={[0.15, 0.19, 32]} />
              <meshBasicMaterial color="#ff0000" side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0, 0.04]} rotation={[0, 0, 0]}>
              <ringGeometry args={[0.08, 0.12, 32]} />
              <meshBasicMaterial color="#0000ff" side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0, 0.05]} rotation={[0, 0, 0]}>
              <ringGeometry args={[0.03, 0.06, 32]} />
              <meshBasicMaterial color="#ffff00" side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0, 0.06]} rotation={[0, 0, 0]}>
              <circleGeometry args={[0.02, 32]} />
              <meshBasicMaterial color="#000000" side={THREE.DoubleSide} />
            </mesh>
          </group>
          
          {/* Fallback urinal if model fails to load */}
          {modelError && (
            <group position={[0, 0, -0.5]}>
              {/* Main urinal body - bottom part darker for better contrast with weapons */}
              <mesh position={[0, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.6, 0.7, 0.4]} />
                <meshStandardMaterial color="#666666" roughness={0.1} /> {/* Much darker gray for better weapon contrast */}
              </mesh>
              
              {/* Curved inner part */}
              <mesh position={[0, 0, 0.1]} rotation={[0.2, 0, 0]}>
                <boxGeometry args={[0.5, 0.65, 0.4]} />
                <meshStandardMaterial color="#cccccc" roughness={0.1} /> {/* Slightly darker than pure white */}
              </mesh>
              
              {/* Inner cavity */}
              <mesh position={[0, 0, 0.15]}>
                <boxGeometry args={[0.4, 0.5, 0.35]} />
                <meshStandardMaterial color="#f8f8f8" side={THREE.BackSide} roughness={0.15} />
              </mesh>
              
              {/* Drain */}
              <mesh position={[0, -0.25, 0.15]}>
                <circleGeometry args={[0.05, 24]} />
                <meshStandardMaterial color="#333333" />
              </mesh>
              
              {/* Target on back wall of the fallback urinal */}
              <group>
                {/* Spotlight for target */}
                <spotLight
                  position={[0, 0.3, 0.5]}
                  angle={0.6}
                  penumbra={0.5}
                  intensity={5}
                  distance={1}
                  color={"#ffffff"}
                  castShadow={false}
                />
                
                {/* White background */}
                <mesh position={[0, 0, -0.19]} rotation={[0, 0, 0]}>
                  <circleGeometry args={[0.14, 32]} />
                  <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} />
                </mesh>
                
                {/* Red ring */}
                <mesh position={[0, 0, -0.18]} rotation={[0, 0, 0]}>
                  <ringGeometry args={[0.10, 0.13, 32]} />
                  <meshStandardMaterial color="#ff0000" side={THREE.DoubleSide} />
                </mesh>
                
                {/* Blue ring */}
                <mesh position={[0, 0, -0.17]} rotation={[0, 0, 0]}>
                  <ringGeometry args={[0.07, 0.09, 32]} />
                  <meshStandardMaterial color="#0000ff" side={THREE.DoubleSide} />
                </mesh>
                
                {/* Yellow center ring */}
                <mesh position={[0, 0, -0.16]} rotation={[0, 0, 0]}>
                  <ringGeometry args={[0.03, 0.06, 32]} />
                  <meshStandardMaterial color="#ffff00" side={THREE.DoubleSide} />
                </mesh>
                
                {/* Black bullseye */}
                <mesh position={[0, 0, -0.15]} rotation={[0, 0, 0]}>
                  <circleGeometry args={[0.025, 32]} />
                  <meshStandardMaterial color="#000000" side={THREE.DoubleSide} />
                </mesh>
              </group>
            </group>
          )}
          
          {/* Let's simplify and just go back to the original urinal model */}
          
          {/* ULTRA BRIGHT TARGET at the back of the urinal */}
          <group position={[0, -0.10, -0.50]}>
            {/* White background with red edges */}
            <mesh>
              <circleGeometry args={[0.2, 32]} />
              <meshBasicMaterial color="white" />
            </mesh>
            
            {/* Outer red ring */}
            <mesh position={[0, 0, 0.001]}>
              <ringGeometry args={[0.15, 0.18, 32]} />
              <meshBasicMaterial color="red" />
            </mesh>
            
            {/* Middle blue ring */}
            <mesh position={[0, 0, 0.002]}>
              <ringGeometry args={[0.08, 0.11, 32]} />
              <meshBasicMaterial color="blue" />
            </mesh>
            
            {/* Inner yellow ring */}
            <mesh position={[0, 0, 0.003]}>
              <ringGeometry args={[0.03, 0.06, 32]} />
              <meshBasicMaterial color="yellow" />
            </mesh>
            
            {/* Bullseye center */}
            <mesh position={[0, 0, 0.004]}>
              <circleGeometry args={[0.02, 32]} />
              <meshBasicMaterial color="black" />
            </mesh>
          </group>
          
          {/* SUPER INTENSE spotlight directly on target */}
          <spotLight 
            position={[0, 0.1, 0]} 
            target-position={[0, -0.1, -0.5]}
            angle={0.5} 
            penumbra={0} 
            distance={0.8}
            intensity={30}
            color={"#ffffff"}
          />
          
          {/* Small puddle at bottom of urinal */}
          <mesh position={[0, -0.36, -0.45]} rotation={[-Math.PI/2, 0, 0]}>
            <circleGeometry args={[0.12, 32]} />
            <meshStandardMaterial color="#f1e9b9" transparent opacity={0.4} />
          </mesh>
          
          {/* Player character with weapon */}
          <Character />
        </>
      )}
    </group>
  );
};

export default BathroomScene;