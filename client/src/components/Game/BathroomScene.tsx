import React from 'react';
import * as THREE from 'three';
import { GAME_CONSTANTS } from '../../lib/constants';
import { useGameState } from '../../lib/stores/useGameState';

// A more direct implementation to ensure rendering works
const BathroomScene: React.FC = () => {
  console.log("Rendering simplified urinal scene");
  
  // Get current game state for the bonus target
  const { bonusActive, bonusPosition } = useGameState();
  
  return (
    <group>
      {/* Basic lighting */}
      <ambientLight intensity={1.0} />
      <directionalLight position={[0, 1, 0]} intensity={1.5} />
      <directionalLight position={[1, 1, 1]} intensity={0.5} />
      
      {/* Floor */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <planeGeometry args={[5, 5]} />
        <meshBasicMaterial color="#a0a0a0" />
      </mesh>
      
      {/* Back tiled wall */}
      <mesh position={[0, 1, -1.5]}>
        <planeGeometry args={[3, 3]} />
        <meshBasicMaterial color="#e0e0e0" />
        {/* Grid pattern for tiles */}
        <lineSegments>
          <edgesGeometry args={[new THREE.PlaneGeometry(3, 3, 6, 6)]} />
          <lineBasicMaterial color="#999999" />
        </lineSegments>
      </mesh>
      
      {/* Urinal fixture */}
      <group position={[0, 0.7, -1.2]}>
        {/* Main urinal body - white porcelain */}
        <mesh>
          <boxGeometry args={[0.8, 1, 0.4]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        
        {/* Inner bowl */}
        <mesh position={[0, -0.2, 0.05]}>
          <cylinderGeometry args={[0.3, 0.2, 0.5, 16, 1, true]} />
          <meshBasicMaterial color="#fafafa" side={THREE.DoubleSide} />
        </mesh>
        
        {/* Drain */}
        <mesh position={[0, -0.45, 0.05]} rotation={[-Math.PI/2, 0, 0]}>
          <circleGeometry args={[0.1, 16]} />
          <meshBasicMaterial color="#333333" />
        </mesh>
        
        {/* Flush handle */}
        <mesh position={[0, 0.3, 0.21]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.1, 8]} />
          <meshBasicMaterial color="#c0c0c0" />
        </mesh>
        
        {/* Target with bullseye */}
        <group position={[0, 0, -0.2]}>
          {/* Cardboard backing */}
          <mesh>
            <boxGeometry args={[0.5, 0.5, 0.02]} />
            <meshBasicMaterial color="#d4a76a" />
          </mesh>
          
          {/* "WINNER" text */}
          <mesh position={[0, 0.15, 0.02]}>
            <planeGeometry args={[0.4, 0.1]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          
          {/* Bullseye rings */}
          <mesh position={[0, 0, 0.02]}>
            <ringGeometry args={[0.03, 0.08, 16]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          
          <mesh position={[0, 0, 0.02]}>
            <ringGeometry args={[0.08, 0.13, 16]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          
          <mesh position={[0, 0, 0.02]}>
            <ringGeometry args={[0.13, 0.18, 16]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          
          {/* Center dot */}
          <mesh position={[0, 0, 0.02]}>
            <circleGeometry args={[0.03, 16]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          
          {/* Bonus indicator (visible when bonus is active) */}
          {bonusActive && (
            <mesh 
              position={[
                bonusPosition.x * 0.2, 
                bonusPosition.y * 0.2, 
                0.03
              ]}
            >
              <circleGeometry args={[0.03, 16]} />
              <meshBasicMaterial color="#FFD700" />
            </mesh>
          )}
        </group>
      </group>
      
      {/* Simple hands at the bottom of the screen */}
      <group position={[0, 0.3, -0.3]}>
        <mesh>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshBasicMaterial color="#FFD6B0" />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
