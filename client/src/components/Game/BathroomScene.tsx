import React from 'react';
import * as THREE from 'three';
import { ROOM_LAYOUT } from '../../lib/constants';

const BathroomScene: React.FC = () => {
  console.log("Rendering super simple bathroom scene");
  
  return (
    <group>
      {/* Enhanced lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[0, 5, 5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[0, 2, 0]} intensity={0.6} color="#f0f0ff" />
      
      {/* Floor - tile pattern */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.5, 0]}
        receiveShadow
      >
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#7a8b99" />
      </mesh>
      
      {/* Tile grout lines */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.49, 0]}
      >
        <gridHelper args={[10, 20, "#555555", "#555555"]} />
      </mesh>
      
      {/* Back wall */}
      <mesh position={[0, 1.5, -2.2]} receiveShadow>
        <boxGeometry args={[4, 4, 0.1]} />
        <meshStandardMaterial color="#b9cad8" />
      </mesh>
      
      {/* Side walls */}
      <mesh position={[-2, 1.5, 0]} rotation={[0, Math.PI/2, 0]} receiveShadow>
        <boxGeometry args={[5, 4, 0.1]} />
        <meshStandardMaterial color="#a8bfd2" />
      </mesh>
      
      <mesh position={[2, 1.5, 0]} rotation={[0, -Math.PI/2, 0]} receiveShadow>
        <boxGeometry args={[5, 4, 0.1]} />
        <meshStandardMaterial color="#a8bfd2" />
      </mesh>
      
      {/* Urinal - Main body */}
      <mesh position={[0, 0.5, -2]}>
        <boxGeometry args={[0.8, 1.2, 0.4]} />
        <meshStandardMaterial color="white" />
      </mesh>
      
      {/* Urinal - Curved top */}
      <mesh position={[0, 1.1, -2]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.1, 16, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="white" />
      </mesh>
      
      {/* Urinal - Inner basin (recess) */}
      <mesh position={[0, 0.5, -1.95]}>
        <boxGeometry args={[0.7, 1, 0.2]} />
        <meshStandardMaterial color="#f0f0f0" />
      </mesh>
      
      {/* Urinal - Bottom drain */}
      <mesh position={[0, 0, -1.9]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.1, 16]} />
        <meshStandardMaterial color="#444444" />
      </mesh>
      
      {/* Urinal - Flush valve on top */}
      <mesh position={[0, 1.15, -2.1]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.2, 8]} />
        <meshStandardMaterial color="#cccccc" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Target (bullseye pattern) */}
      <group position={[0, 0.5, -1.9]}>
        {/* Outer ring */}
        <mesh>
          <ringGeometry args={[0.15, 0.2, 32]} />
          <meshStandardMaterial color="red" />
        </mesh>
        
        {/* Middle ring */}
        <mesh position={[0, 0, 0.005]}>
          <ringGeometry args={[0.1, 0.15, 32]} />
          <meshStandardMaterial color="white" />
        </mesh>
        
        {/* Bullseye center */}
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[0.1, 32]} />
          <meshStandardMaterial color="red" />
        </mesh>
      </group>
      
      {/* Adjacent urinals (for realism) */}
      {/* Left urinal - simplified */}
      <mesh position={[-1.2, 0.5, -2]} scale={0.9}>
        <boxGeometry args={[0.7, 1.2, 0.3]} />
        <meshStandardMaterial color="white" />
      </mesh>
      
      {/* Right urinal - simplified */}
      <mesh position={[1.2, 0.5, -2]} scale={0.9}>
        <boxGeometry args={[0.7, 1.2, 0.3]} />
        <meshStandardMaterial color="white" />
      </mesh>
      
      {/* Bathroom mirror above urinals */}
      <mesh position={[0, 1.8, -2.15]}>
        <boxGeometry args={[3, 1.5, 0.05]} />
        <meshStandardMaterial color="#a0a0ff" metalness={0.6} roughness={0} />
      </mesh>
      
      {/* Mirror frame */}
      <mesh position={[0, 1.8, -2.13]}>
        <boxGeometry args={[3.2, 1.7, 0.02]} />
        <meshStandardMaterial color="#555555" />
      </mesh>
      
      {/* Sink to the side */}
      <mesh position={[-1.5, 0.5, -1.5]}>
        <boxGeometry args={[0.7, 0.1, 0.5]} />
        <meshStandardMaterial color="white" />
      </mesh>
      
      {/* Player hands and body */}
      <group position={[0, -0.2, 0]}>
        {/* Left hand holding */}
        <mesh position={[-0.1, 0, 0.25]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.06, 0.1, 0.08]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
        
        {/* Right hand holding */}
        <mesh position={[0.1, 0, 0.25]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.06, 0.1, 0.08]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
        
        {/* Simplified anatomy */}
        <mesh position={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.03, 0.03, 0.15, 8]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
        
        {/* Tip (for projectile origin) */}
        <mesh position={[0, 0, 0.4]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
