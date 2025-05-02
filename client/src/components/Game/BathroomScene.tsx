import React from 'react';
import * as THREE from 'three';
import { GAME_CONSTANTS } from '../../lib/constants';

// Function to create a wall-mounted urinal with a target
const createUrinal = (position: THREE.Vector3, hasTarget: boolean = false) => {
  return (
    <group position={position}>
      {/* Wall-mounted urinal - main bowl - more oval-shaped */}
      <mesh rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.35, 0.45, 0.9, 32, 1, true, Math.PI*0.25, Math.PI*1.5]} />
        <meshStandardMaterial color="white" side={THREE.DoubleSide} />
      </mesh>
      
      {/* Urinal inner bowl */}
      <mesh rotation={[0, 0, 0]} position={[0, 0, 0.02]}>
        <cylinderGeometry args={[0.33, 0.43, 0.88, 32, 1, true, Math.PI*0.25, Math.PI*1.5]} />
        <meshStandardMaterial color="#f8f8f8" side={THREE.DoubleSide} />
      </mesh>
      
      {/* Bottom part - flat surface */}
      <mesh position={[0, -0.45, 0.15]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.45, 32, 0, Math.PI*1.5]} />
        <meshStandardMaterial color="white" />
      </mesh>
      
      {/* Drain */}
      <mesh position={[0, -0.44, 0.2]} rotation={[-Math.PI/2, 0, 0]}>
        <ringGeometry args={[0.04, 0.06, 16]} />
        <meshStandardMaterial color="#444444" />
      </mesh>
      
      {/* Flush mechanism */}
      <mesh position={[0, 0.55, -0.05]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.12, 16]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Flush button */}
      <mesh position={[0, 0.55, 0.03]} rotation={[Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.04, 16]} />
        <meshStandardMaterial color="#303030" metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Flush pipe */}
      <mesh position={[0, 0.3, -0.05]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Target (based on the cardboard design in reference) */}
      {hasTarget && (
        <group position={[0, -0.05, 0.2]}>
          {/* Cardboard background */}
          <mesh>
            <boxGeometry args={[0.4, 0.4, 0.02]} />
            <meshStandardMaterial color="#d4a76a" /> {/* Cardboard color */}
          </mesh>
          
          {/* Target circles */}
          <mesh position={[0, 0, 0.011]}>
            <ringGeometry args={[0.18, 0.19, 32]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          
          <mesh position={[0, 0, 0.012]}>
            <ringGeometry args={[0.14, 0.15, 32]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          
          <mesh position={[0, 0, 0.013]}>
            <ringGeometry args={[0.1, 0.11, 32]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          
          <mesh position={[0, 0, 0.014]}>
            <ringGeometry args={[0.06, 0.07, 32]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          
          {/* Bullseye center */}
          <mesh position={[0, 0, 0.015]}>
            <circleGeometry args={[0.06, 32]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          
          {/* Crosshair lines */}
          <mesh position={[0, 0, 0.016]} rotation={[0, 0, Math.PI/4]}>
            <boxGeometry args={[0.4, 0.01, 0.001]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          
          <mesh position={[0, 0, 0.016]} rotation={[0, 0, -Math.PI/4]}>
            <boxGeometry args={[0.4, 0.01, 0.001]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          
          {/* WINNER text */}
          <mesh position={[0, 0.12, 0.016]}>
            <boxGeometry args={[0.3, 0.08, 0.001]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
        </group>
      )}
    </group>
  );
};

const BathroomScene: React.FC = () => {
  console.log("Rendering optimized bathroom scene with single urinal");
  
  return (
    <group>
      {/* Basic lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 2, 0]} intensity={0.8} color="#f8f8ff" />
      
      {/* Floor with blue tiles as in reference */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.5, 0]}
        receiveShadow
      >
        <planeGeometry args={[5, 5]} />
        <meshStandardMaterial color="#4a8db7" /> {/* Light blue color */}
      </mesh>
      
      {/* Floor tile grid - white grout lines */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.49, 0]}
      >
        <gridHelper args={[5, 10, "#ffffff", "#ffffff"]} />
      </mesh>
      
      {/* Player's feet visible at bottom */}
      <group position={[0, -0.46, -1.4]}>
        {/* Left shoe */}
        <mesh position={[-0.15, 0, 0]} rotation={[0, 0.2, 0]}>
          <boxGeometry args={[0.12, 0.08, 0.25]} />
          <meshStandardMaterial color="#6b4c35" /> {/* Brown shoe color */}
        </mesh>
        
        {/* Right shoe */}
        <mesh position={[0.15, 0, 0]} rotation={[0, -0.2, 0]}>
          <boxGeometry args={[0.12, 0.08, 0.25]} />
          <meshStandardMaterial color="#6b4c35" /> {/* Brown shoe color */}
        </mesh>
        
        {/* Pant legs */}
        <mesh position={[-0.15, 0.15, 0]}>
          <boxGeometry args={[0.1, 0.25, 0.2]} />
          <meshStandardMaterial color="#4d7ca8" /> {/* Blue jeans color */}
        </mesh>
        
        <mesh position={[0.15, 0.15, 0]}>
          <boxGeometry args={[0.1, 0.25, 0.2]} />
          <meshStandardMaterial color="#4d7ca8" /> {/* Blue jeans color */}
        </mesh>
      </group>
      
      {/* Back wall with ceramic tiles - more light beige/white like in reference */}
      <group position={[0, 1, -2.1]}>
        {/* Main wall */}
        <mesh>
          <boxGeometry args={[5, 3, 0.1]} />
          <meshStandardMaterial color="#f5f2ea" /> {/* Light beige ceramic color */}
        </mesh>
        
        {/* Horizontal tile lines */}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={`h-line-${i}`} position={[0, -1.5 + i * 0.4, 0.06]}>
            <boxGeometry args={[5, 0.01, 0.01]} />
            <meshStandardMaterial color="#dbd8d0" />
          </mesh>
        ))}
        
        {/* Vertical tile lines */}
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh key={`v-line-${i}`} position={[-2.5 + i * 0.45, 0, 0.06]}>
            <boxGeometry args={[0.01, 3, 0.01]} />
            <meshStandardMaterial color="#dbd8d0" />
          </mesh>
        ))}
      </group>
      
      {/* Single urinal in front of player - positioned to be clearly visible */}
      <group position={[0, -0.2, -2]}>
        {createUrinal(new THREE.Vector3(0, 0, 0), true)}
      </group>
      
      {/* Player's "equipment" */}
      <group position={[0, 0, -1]}>
        {/* Hands holding */}
        <mesh position={[-0.1, 0, 0]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.05, 0.08, 0.05]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
        
        <mesh position={[0.1, 0, 0]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.05, 0.08, 0.05]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
        
        {/* The "equipment" */}
        <mesh position={[0, 0, 0.1]}>
          <cylinderGeometry args={[0.03, 0.03, 0.15, 8]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
        
        {/* Tip (projectile origin) */}
        <mesh position={[0, 0, 0.2]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
