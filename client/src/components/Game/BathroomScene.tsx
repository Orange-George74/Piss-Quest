import React from 'react';
import * as THREE from 'three';
import { GAME_CONSTANTS } from '../../lib/constants';

// Very simple scene with just a few basic elements
const BathroomScene: React.FC = () => {
  console.log("Rendering simplified bathroom scene with target");
  
  return (
    <group>
      {/* Basic lighting */}
      <ambientLight intensity={1.0} />
      <directionalLight position={[0, 1, 0]} intensity={0.8} />
      
      {/* Ceiling - simple gray plane */}
      <mesh position={[0, 2, 0]} rotation={[Math.PI/2, 0, 0]}>
        <planeGeometry args={[5, 5]} />
        <meshBasicMaterial color="#c0c0c0" />
      </mesh>
      
      {/* Floor - simple gray plane */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <planeGeometry args={[5, 5]} />
        <meshBasicMaterial color="#a0a0a0" />
      </mesh>
      
      {/* Wall with target */}
      <mesh position={[0, 1, -3]}>
        <planeGeometry args={[3, 2]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      
      {/* Target - simple brown square with bullseye */}
      <group position={[0, 1, -2.99]}>
        {/* Cardboard backing */}
        <mesh>
          <planeGeometry args={[0.5, 0.5]} />
          <meshBasicMaterial color="#d4a76a" />
        </mesh>
        
        {/* Bullseye center */}
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[0.05, 16]} />
          <meshBasicMaterial color="black" />
        </mesh>
        
        {/* First ring */}
        <mesh position={[0, 0, 0.01]}>
          <ringGeometry args={[0.05, 0.1, 16]} />
          <meshBasicMaterial color="black" />
        </mesh>
        
        {/* Second ring */}
        <mesh position={[0, 0, 0.01]}>
          <ringGeometry args={[0.15, 0.2, 16]} />
          <meshBasicMaterial color="black" />
        </mesh>
      </group>
      
      {/* Simple hands and equipment */}
      <group position={[0, 0.5, -1]}>
        <mesh>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshBasicMaterial color="#FFD6B0" />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
