import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { GAME_CONSTANTS } from '../../lib/constants';
import { useGameState } from '../../lib/stores/useGameState';

interface UrinalTargetProps {
  position: THREE.Vector3;
}

// Create a bullseye target texture similar to the reference image
const createBullseyeTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  
  if (context) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Draw the outer blue ring (6 points)
    context.beginPath();
    context.arc(centerX, centerY, 240, 0, Math.PI * 2);
    context.fillStyle = '#1a4da6'; // Dark blue
    context.fill();
    
    // Draw the white ring (7 points)
    context.beginPath();
    context.arc(centerX, centerY, 200, 0, Math.PI * 2);
    context.fillStyle = 'white';
    context.fill();
    
    // Draw the blue ring (8 points)
    context.beginPath();
    context.arc(centerX, centerY, 160, 0, Math.PI * 2);
    context.fillStyle = '#1a4da6'; // Dark blue
    context.fill();
    
    // Draw the red ring (9 points)
    context.beginPath();
    context.arc(centerX, centerY, 120, 0, Math.PI * 2);
    context.fillStyle = '#b21a1a'; // Dark red
    context.fill();
    
    // Draw the white ring
    context.beginPath();
    context.arc(centerX, centerY, 80, 0, Math.PI * 2);
    context.fillStyle = 'white';
    context.fill();
    
    // Draw the blue bullseye (10 points)
    context.beginPath();
    context.arc(centerX, centerY, 40, 0, Math.PI * 2);
    context.fillStyle = '#1a4da6'; // Dark blue
    context.fill();
    
    // Add text for point values
    context.font = 'bold 28px Arial';
    context.fillStyle = 'white';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    
    // Add the numbers
    context.fillText('6', centerX - 220, centerY);
    context.fillText('7', centerX - 180, centerY);
    context.fillText('8', centerX - 140, centerY);
    context.fillText('9', centerX - 100, centerY);
    context.fillText('10', centerX - 40, centerY);
  }
  
  return canvas;
};

const UrinalTarget: React.FC<UrinalTargetProps> = ({ position }) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetRef = useRef<THREE.Mesh>(null);
  const bonusRef = useRef<THREE.Mesh>(null);
  
  // Create target texture
  const targetTextureCanvas = createBullseyeTexture();
  const targetTexture = new THREE.CanvasTexture(targetTextureCanvas);
  
  // Get game state
  const { bonusActive, bonusPosition } = useGameState();
  
  // Update target animation
  useFrame((_, delta) => {
    if (bonusRef.current) {
      bonusRef.current.visible = bonusActive;
      
      if (bonusActive) {
        // Position bonus indicator on the target
        bonusRef.current.position.set(
          bonusPosition.x * GAME_CONSTANTS.TARGET_SIZE * 0.5, 
          bonusPosition.y * GAME_CONSTANTS.TARGET_SIZE * 0.5, 
          0.01
        );
        
        // Make it rotate for visibility
        bonusRef.current.rotation.z += delta * 2;
      }
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Spotlight focused on the target */}
      <spotLight
        position={[0, 0.1, 0.1]}
        angle={0.5}
        penumbra={0.5}
        intensity={2}
        distance={0.5}
        color={"#ffffff"}
        castShadow={false}
      />
      
      {/* Target in the urinal */}
      <mesh 
        ref={targetRef}
        position={[0, 0, -0.05]} 
        rotation={[0.3, 0, 0]}
        receiveShadow
      >
        <circleGeometry args={[0.18, 32]} />
        <meshStandardMaterial 
          map={targetTexture}
          side={THREE.DoubleSide}
          emissive={"#ffffff"}
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Bonus indicator (hidden by default) */}
      <mesh 
        ref={bonusRef}
        position={[0, 0, 0.01]} 
        rotation={[0, 0, 0]}
        visible={false}
      >
        <planeGeometry args={[0.05, 0.05]} />
        <meshStandardMaterial 
          color="#FFD700"
          emissive="#FFD700"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
};

export default UrinalTarget;
