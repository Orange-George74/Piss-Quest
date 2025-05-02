import React from 'react';
import * as THREE from 'three';
import { GAME_CONSTANTS } from '../../lib/constants';

// Function to create a realistic urinal based on reference images
const createUrinal = (position: THREE.Vector3, hasTarget: boolean = false) => {
  return (
    <group position={position}>
      {/* Main outer urinal bowl shape - white ceramic */}
      <mesh rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.5, 0.7, 24, 1, true, Math.PI*0.25, Math.PI*1.5]} />
        <meshStandardMaterial color="white" side={THREE.DoubleSide} roughness={0.2} />
      </mesh>
      
      {/* Inner bowl */}
      <mesh rotation={[0, 0, 0]} position={[0, 0, 0.02]}>
        <cylinderGeometry args={[0.38, 0.48, 0.69, 24, 1, true, Math.PI*0.25, Math.PI*1.5]} />
        <meshStandardMaterial color="#fffdf0" side={THREE.DoubleSide} roughness={0.1} />
      </mesh>
      
      {/* Bottom flat part */}
      <mesh position={[0, -0.35, 0.15]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.5, 32, 0, Math.PI*1.5]} />
        <meshStandardMaterial color="white" roughness={0.2} />
      </mesh>
      
      {/* Drain hole */}
      <mesh position={[0, -0.35, 0.2]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.08, 32]} />
        <meshStandardMaterial color="#222222" roughness={1.0} />
      </mesh>
      
      {/* Flush pipe at top */}
      <mesh position={[0, 0.4, -0.05]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Flush button/valve */}
      <mesh position={[0, 0.55, -0.05]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.1, 16]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Target */}
      {hasTarget && (
        <group position={[0, 0, 0.2]}>
          {/* Cardboard backing */}
          <mesh>
            <boxGeometry args={[0.4, 0.4, 0.01]} />
            <meshStandardMaterial color="#d4a76a" roughness={0.9} />
          </mesh>
          
          {/* Target rings */}
          {Array.from({ length: 5 }).map((_, i) => (
            <mesh key={`ring-${i}`} position={[0, 0, 0.006]}>
              <ringGeometry args={[0.04 + i*0.04, 0.04 + i*0.04 + 0.01, 32]} />
              <meshStandardMaterial color="black" />
            </mesh>
          ))}
          
          {/* Bullseye center */}
          <mesh position={[0, 0, 0.006]}>
            <circleGeometry args={[0.04, 32]} />
            <meshStandardMaterial color="black" />
          </mesh>
          
          {/* WINNER text */}
          <mesh position={[0, 0.15, 0.006]}>
            <boxGeometry args={[0.25, 0.05, 0.001]} />
            <meshStandardMaterial color="black" />
          </mesh>
          
          {/* Crosshair lines */}
          <mesh position={[0, 0, 0.007]} rotation={[0, 0, 0]}>
            <boxGeometry args={[0.4, 0.01, 0.001]} />
            <meshStandardMaterial color="black" />
          </mesh>
          
          <mesh position={[0, 0, 0.007]} rotation={[0, 0, Math.PI/2]}>
            <boxGeometry args={[0.4, 0.01, 0.001]} />
            <meshStandardMaterial color="black" />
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
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 2, 0]} intensity={0.7} color="#ffffff" />
      
      {/* Ceiling grid - as shown in the reference screenshot */}
      <group position={[0, 2.5, 0]}>
        {/* Main ceiling */}
        <mesh rotation={[Math.PI/2, 0, 0]}>
          <planeGeometry args={[5, 5]} />
          <meshStandardMaterial color="#c5c5c5" />
        </mesh>
        
        {/* Ceiling grid - horizontal lines */}
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh key={`ch-line-${i}`} position={[0, 0, -2.5 + i]} rotation={[Math.PI/2, 0, 0]}>
            <boxGeometry args={[5, 0.03, 0.03]} />
            <meshStandardMaterial color="#a0a0a0" />
          </mesh>
        ))}
        
        {/* Ceiling grid - vertical lines */}
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh key={`cv-line-${i}`} position={[-2.5 + i, 0, 0]} rotation={[Math.PI/2, 0, Math.PI/2]}>
            <boxGeometry args={[5, 0.03, 0.03]} />
            <meshStandardMaterial color="#a0a0a0" />
          </mesh>
        ))}
        
        {/* Crosshair dot in ceiling center (as seen in reference) */}
        <mesh position={[0, -0.02, 0]} rotation={[Math.PI/2, 0, 0]}>
          <circleGeometry args={[0.02, 16]} />
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
        </mesh>
      </group>
      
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
      
      {/* Single urinal in front of player - positioned to match the reference screenshot */}
      <group position={[0, 0.8, -4]} rotation={[0, Math.PI, 0]}>
        {createUrinal(new THREE.Vector3(0, 0, 0), true)}
      </group>
      
      {/* Player's "equipment" */}
      <group position={[0, 0.5, -1.8]}>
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
