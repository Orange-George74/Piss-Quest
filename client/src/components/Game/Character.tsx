import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';

const Character: React.FC = () => {
  const { camera } = useThree();
  const { gamePhase } = useGameState();
  const { skinColor, streamColor, cameraRotation } = usePlayerState();
  
  // References for hand models
  const leftHandRef = useRef<THREE.Group>(null);
  const rightHandRef = useRef<THREE.Group>(null);
  const playerModelRef = useRef<THREE.Group>(null);
  
  // Update character position and rotation to follow camera
  useFrame((state, delta) => {
    if (gamePhase !== 'playing') return;
    
    if (playerModelRef.current) {
      // Position the player model slightly below and in front of the camera
      playerModelRef.current.position.set(
        camera.position.x,
        camera.position.y - 0.2,
        camera.position.z
      );
      
      // Apply camera rotation to player model
      playerModelRef.current.rotation.copy(cameraRotation);
    }
  });
  
  return (
    <group ref={playerModelRef}>
      {/* Both hands holding the "equipment" */}
      <group 
        position={[0, -0.5, -0.4]} // Lower in the view
        rotation={[0.5, 0, 0]} // Tilted down to point at urinal
      >
        {/* Left hand */}
        <group 
          ref={leftHandRef}
          position={[-0.08, 0, 0]}
          rotation={[0, 0.2, 0]}
        >
          <mesh castShadow>
            <boxGeometry args={[0.04, 0.08, 0.04]} />
            <meshStandardMaterial color={skinColor} />
          </mesh>
          {/* Thumb */}
          <mesh position={[-0.025, 0, 0.02]} rotation={[0, 0, 0.3]} castShadow>
            <boxGeometry args={[0.02, 0.05, 0.02]} />
            <meshStandardMaterial color={skinColor} />
          </mesh>
        </group>
        
        {/* Right hand */}
        <group 
          ref={rightHandRef}
          position={[0.08, 0, 0]}
          rotation={[0, -0.2, 0]}
        >
          <mesh castShadow>
            <boxGeometry args={[0.04, 0.08, 0.04]} />
            <meshStandardMaterial color={skinColor} />
          </mesh>
          {/* Thumb */}
          <mesh position={[0.025, 0, 0.02]} rotation={[0, 0, -0.3]} castShadow>
            <boxGeometry args={[0.02, 0.05, 0.02]} />
            <meshStandardMaterial color={skinColor} />
          </mesh>
        </group>
        
        {/* Player "anatomy" (simplified) - between the hands */}
        <mesh position={[0, 0, 0.015]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.15, 8]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
        
        {/* End of the "equipment" - where streams come from */}
        <mesh position={[0, 0, 0.09]} castShadow>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
      </group>
    </group>
  );
};

export default Character;
