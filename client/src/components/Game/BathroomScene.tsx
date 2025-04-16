import React from 'react';
import * as THREE from 'three';
import { ROOM_LAYOUT } from '../../lib/constants';

const BathroomScene: React.FC = () => {
  console.log("Rendering super simple bathroom scene");
  
  return (
    <group>
      {/* Basic lighting */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[0, 5, 5]} intensity={1} />
      
      {/* Simple floor */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.5, 0]}
      >
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#999999" />
      </mesh>
      
      {/* Urinal (white box) */}
      <mesh position={[0, 0.5, -2]}>
        <boxGeometry args={[0.6, 1, 0.4]} />
        <meshStandardMaterial color="white" />
      </mesh>
      
      {/* Target (red circle) */}
      <mesh position={[0, 0.5, -1.9]}>
        <circleGeometry args={[0.2, 32]} />
        <meshStandardMaterial color="red" />
      </mesh>
      
      {/* Simple player hands */}
      <group position={[0, -0.2, 0]}>
        {/* Simplified penis */}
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
