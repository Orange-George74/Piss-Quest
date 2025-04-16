import React from 'react';
import * as THREE from 'three';
import { ROOM_LAYOUT } from '../../lib/constants';

// Simplified bathroom scene for debugging
const BathroomScene: React.FC = () => {
  console.log("Rendering simplified bathroom scene");
  
  return (
    <group>
      {/* Simple lighting */}
      <ambientLight intensity={0.8} />
      <directionalLight 
        position={[1, 2, 3]} 
        intensity={1}
      />
      
      {/* Floor */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0, 0]}
      >
        <planeGeometry args={[5, 5]} />
        <meshStandardMaterial color="#8899aa" />
      </mesh>
      
      {/* Back wall */}
      <mesh position={[0, 1.5, -2.5]}>
        <boxGeometry args={[5, 3, 0.1]} />
        <meshStandardMaterial color="#aabbcc" />
      </mesh>
      
      {/* Target */}
      <mesh position={[0, 1.2, -2.4]}>
        <circleGeometry args={[0.3, 32]} />
        <meshStandardMaterial color="red" />
      </mesh>
      
      {/* Simple character */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </group>
  );
};

export default BathroomScene;
