import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { GAME_CONSTANTS } from '../../lib/constants';
import { useGameState } from '../../lib/stores/useGameState';

interface UrinalTargetProps {
  position: THREE.Vector3;
}

const UrinalTarget: React.FC<UrinalTargetProps> = ({ position }) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetRef = useRef<THREE.Mesh>(null);
  const bonusRef = useRef<THREE.Mesh>(null);
  
  console.log("Rendering UrinalTarget at position:", position);
  
  // Load textures
  const urinalTexture = useTexture('/textures/urinal.svg');
  const targetTexture = useTexture('/textures/target.svg');
  const bonusTexture = useTexture('/textures/bonus.svg');
  
  // Log when textures are loaded
  useEffect(() => {
    if (urinalTexture) {
      console.log("Urinal texture loaded successfully");
    }
    if (targetTexture) {
      console.log("Target texture loaded successfully");
    }
    if (bonusTexture) {
      console.log("Bonus texture loaded successfully");
    }
  }, [urinalTexture, targetTexture, bonusTexture]);
  
  // Log when component mounts
  useEffect(() => {
    console.log("UrinalTarget component mounted");
    return () => console.log("UrinalTarget component unmounted");
  }, []);
  
  // Get game state
  const { bonusActive, bonusPosition } = useGameState();
  
  // Update target
  useFrame((_, delta) => {
    if (bonusRef.current) {
      bonusRef.current.visible = bonusActive;
      
      if (bonusActive) {
        // Position bonus indicator on the target
        bonusRef.current.position.set(
          bonusPosition.x * GAME_CONSTANTS.TARGET_SIZE, 
          bonusPosition.y * GAME_CONSTANTS.TARGET_SIZE, 
          0.01
        );
        
        // Make it rotate for visibility
        bonusRef.current.rotation.z += delta * 2;
      }
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Urinal base */}
      <mesh receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[0.6, 1, 0.4]} />
        <meshStandardMaterial 
          map={urinalTexture} 
          color="white" 
        />
      </mesh>
      
      {/* Target on back wall of urinal */}
      <mesh 
        ref={targetRef}
        position={[0, 0, -0.2]} 
        rotation={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[GAME_CONSTANTS.TARGET_SIZE * 2, GAME_CONSTANTS.TARGET_SIZE * 2]} />
        <meshStandardMaterial 
          map={targetTexture}
          transparent={true}
        />
      </mesh>
      
      {/* Bonus indicator (hidden by default) */}
      <mesh 
        ref={bonusRef}
        position={[0, 0, 0.01]} 
        rotation={[0, 0, 0]}
        visible={false}
      >
        <planeGeometry args={[0.1, 0.1]} />
        <meshStandardMaterial 
          map={bonusTexture}
          transparent={true}
          color="#FFD700"
          emissive="#FFD700"
          emissiveIntensity={0.5}
        />
      </mesh>
      
      {/* Drain */}
      <mesh position={[0, -0.45, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.1, 16]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
    </group>
  );
};

export default UrinalTarget;
