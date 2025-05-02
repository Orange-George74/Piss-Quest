import React from 'react';
import * as THREE from 'three';

// Ultra-simplified bathroom scene - just a tiled wall and a white urinal
// First-person perspective
const BathroomScene: React.FC = () => {
  console.log("Rendering first-person bathroom view");
  
  return (
    <group>
      {/* Bright lighting */}
      <ambientLight intensity={1.0} />
      <directionalLight position={[0, 1, 0]} intensity={1.5} />
      
      {/* Tiled wall directly in front */}
      <mesh position={[0, 1.5, -1.5]}>
        <planeGeometry args={[3, 3]} />
        <meshBasicMaterial color="#d9d9d9" />
      </mesh>
      
      {/* Grid lines for tiles - placed just in front of the wall */}
      <lineSegments position={[0, 1.5, -1.49]}>
        <edgesGeometry args={[new THREE.PlaneGeometry(3, 3, 6, 6)]} />
        <lineBasicMaterial color="#a0a0a0" />
      </lineSegments>
      
      {/* Simple white urinal - positioned to be visible from first-person view */}
      <group position={[0, 1.1, -1.3]}>
        {/* Main urinal body */}
        <mesh>
          <boxGeometry args={[0.7, 1.0, 0.4]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        
        {/* Inner bowl - slight indent */}
        <mesh position={[0, -0.15, 0.05]}>
          <boxGeometry args={[0.5, 0.6, 0.1]} />
          <meshBasicMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Drain at the bottom */}
        <mesh position={[0, -0.45, 0.05]} rotation={[-Math.PI/2, 0, 0]}>
          <circleGeometry args={[0.1, 16]} />
          <meshBasicMaterial color="#333333" />
        </mesh>
        
        {/* Target */}
        <mesh position={[0, 0, -0.21]}>
          <planeGeometry args={[0.4, 0.4]} />
          <meshBasicMaterial color="#d4a76a" />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
