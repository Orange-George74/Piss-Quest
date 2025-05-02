import React from 'react';
import * as THREE from 'three';
import { GAME_CONSTANTS } from '../../lib/constants';

// Create a simple target for the urinal
const createTarget = (position: THREE.Vector3) => {
  return (
    <group position={position}>
      {/* Cardboard backing */}
      <mesh>
        <boxGeometry args={[0.25, 0.25, 0.01]} />
        <meshStandardMaterial color="#d4a76a" roughness={0.9} />
      </mesh>
      
      {/* Target rings */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={`ring-${i}`} position={[0, 0, 0.006]}>
          <ringGeometry args={[0.02 + i*0.02, 0.02 + i*0.02 + 0.005, 32]} />
          <meshStandardMaterial color="black" />
        </mesh>
      ))}
      
      {/* Bullseye center */}
      <mesh position={[0, 0, 0.006]}>
        <circleGeometry args={[0.02, 32]} />
        <meshStandardMaterial color="black" />
      </mesh>
      
      {/* Crosshair lines */}
      <mesh position={[0, 0, 0.007]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.25, 0.005, 0.001]} />
        <meshStandardMaterial color="black" />
      </mesh>
      
      <mesh position={[0, 0, 0.007]} rotation={[0, 0, Math.PI/2]}>
        <boxGeometry args={[0.25, 0.005, 0.001]} />
        <meshStandardMaterial color="black" />
      </mesh>
    </group>
  );
};

const BathroomScene: React.FC = () => {
  console.log("Rendering optimized bathroom scene with single urinal");
  
  return (
    <group>
      {/* Basic lighting - matches the flat lighting in the reference image */}
      <ambientLight intensity={0.9} />
      <directionalLight position={[0, 1, 0]} intensity={0.5} />
      
      {/* Ceiling grid - matching the exact reference image with large square panels */}
      <group position={[0, 2.5, 0]}>
        {/* Main ceiling - light gray color */}
        <mesh rotation={[Math.PI/2, 0, 0]}>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#c5c5c5" />
        </mesh>
        
        {/* Horizontal grid lines - large square panels */}
        {Array.from({ length: 11 }).map((_, i) => (
          <mesh key={`ch-line-${i}`} position={[0, 0, -5 + i]} rotation={[Math.PI/2, 0, 0]}>
            <boxGeometry args={[10, 0.05, 0.03]} />
            <meshStandardMaterial color="#999999" />
          </mesh>
        ))}
        
        {/* Vertical grid lines */}
        {Array.from({ length: 11 }).map((_, i) => (
          <mesh key={`cv-line-${i}`} position={[-5 + i, 0, 0]} rotation={[Math.PI/2, 0, Math.PI/2]}>
            <boxGeometry args={[10, 0.05, 0.03]} />
            <meshStandardMaterial color="#999999" />
          </mesh>
        ))}
        
        {/* Ceiling dot in center (as seen in reference) */}
        <mesh position={[0, -0.02, 0]} rotation={[Math.PI/2, 0, 0]}>
          <circleGeometry args={[0.02, 16]} />
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
        </mesh>
      </group>
      
      {/* Floor - plain color to not distract */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.5, 0]}
        receiveShadow
      >
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#aaaaaa" /> 
      </mesh>
      
      {/* Wall with white tiles - moved forward to be visible within view distance */}
      <group position={[0, 1, -3.5]}>
        {/* Main wall */}
        <mesh>
          <boxGeometry args={[10, 3, 0.05]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Simple black urinal silhouette (to match the second image you shared) */}
      <group position={[0, 1.0, -3.5]}>
        {/* Main body */}
        <mesh>
          <circleGeometry args={[0.2, 32]} />
          <meshBasicMaterial color="black" />
        </mesh>
        
        {/* Flush pipe */}
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[0.04, 0.3, 0.01]} />
          <meshBasicMaterial color="black" />
        </mesh>
        
        {/* Flush valve */}
        <mesh position={[0, 0.4, 0]}>
          <circleGeometry args={[0.05, 16]} />
          <meshBasicMaterial color="black" />
        </mesh>
        
        {/* Target in the center */}
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[0.02, 16]} />
          <meshBasicMaterial color="white" />
        </mesh>
        
        {/* Invisible target for hit detection (larger than visual target) */}
        {createTarget(new THREE.Vector3(0, 0, 0.02))}
      </group>
      
      {/* Equipment - positioned to be just visible at bottom of view */}
      <group position={[0, 0.3, -1.2]}>
        {/* Hands */}
        <mesh position={[-0.1, 0, 0]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.05, 0.08, 0.05]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
        
        <mesh position={[0.1, 0, 0]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.05, 0.08, 0.05]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
        
        {/* Equipment */}
        <mesh position={[0, 0, 0.1]}>
          <cylinderGeometry args={[0.03, 0.03, 0.15, 8]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
        
        {/* Tip */}
        <mesh position={[0, 0, 0.2]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
