import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { GAME_CONSTANTS } from '../../lib/constants';
import { useGameState } from '../../lib/stores/useGameState';

interface UrinalTargetProps {
  position: THREE.Vector3;
}

// Create a traditional bullseye target texture similar to the reference image
const createBullseyeTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  
  if (context) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Draw tan/paper background
    context.fillStyle = '#e6d6a9'; // Tan/beige paper color
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw small marks in the corners to simulate paper folds
    context.fillStyle = '#bba978';
    context.fillRect(0, 0, 30, 30);
    context.fillRect(canvas.width - 30, 0, 30, 30);
    context.fillRect(0, canvas.height - 30, 30, 30);
    context.fillRect(canvas.width - 30, canvas.height - 30, 30, 30);
    
    // Draw the concentric circles
    const numRings = 10;
    const maxRadius = 220;
    const ringWidth = maxRadius / numRings;
    
    for (let i = numRings; i > 0; i--) {
      context.beginPath();
      context.arc(centerX, centerY, i * ringWidth, 0, Math.PI * 2);
      context.strokeStyle = '#000000';
      context.lineWidth = 1;
      context.stroke();
      
      // Add ring numbers (1-10)
      if (i < numRings) {
        // Draw numbers around the ring in different positions
        for (let angle = 0; angle < 2 * Math.PI; angle += Math.PI / 2) {
          const x = centerX + (i * ringWidth + ringWidth/2) * Math.cos(angle);
          const y = centerY + (i * ringWidth + ringWidth/2) * Math.sin(angle);
          
          context.save();
          context.translate(x, y);
          context.rotate(angle + Math.PI/2);
          context.font = '12px Arial';
          context.fillStyle = '#000000';
          context.textAlign = 'center';
          context.textBaseline = 'middle';
          context.fillText(i.toString(), 0, 0);
          context.restore();
        }
      }
    }
    
    // Draw the black bullseye
    context.beginPath();
    context.arc(centerX, centerY, ringWidth, 0, Math.PI * 2);
    context.fillStyle = '#000000';
    context.fill();
    
    // Draw some subtle stain marks to make it look used
    context.globalAlpha = 0.05;
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = Math.random() * 10 + 5;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fillStyle = '#a38d56';
      context.fill();
    }
    context.globalAlpha = 1.0;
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
        position={[0, 0.2, 0.2]}
        angle={0.7}
        penumbra={0.7}
        intensity={4}
        distance={0.5}
        color={"#ffffff"}
        castShadow={false}
      />
      
      {/* Target backing (paper square) */}
      <mesh
        position={[0, 0, -0.07]}
        rotation={[-0.2, 0, 0]}
        receiveShadow
      >
        <boxGeometry args={[0.25, 0.25, 0.005]} />
        <meshStandardMaterial color="#e6d6a9" roughness={0.9} />
      </mesh>
      
      {/* Target in the urinal */}
      <mesh 
        ref={targetRef}
        position={[0, 0, -0.065]} 
        rotation={[-0.2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[0.24, 0.24]} />
        <meshStandardMaterial 
          map={targetTexture}
          side={THREE.DoubleSide}
          roughness={0.8}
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
