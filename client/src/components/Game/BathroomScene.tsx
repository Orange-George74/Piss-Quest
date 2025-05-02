import React from 'react';
import * as THREE from 'three';

// Ultra-simplified bathroom scene - just a tiled wall and a white urinal
const BathroomScene: React.FC = () => {
  console.log("Rendering basic tiled wall and urinal");
  
  return (
    <group>
      {/* Bright lighting */}
      <ambientLight intensity={1.0} />
      <directionalLight position={[0, 1, 0]} intensity={1.5} />
      
      {/* Floor */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <planeGeometry args={[5, 5]} />
        <meshBasicMaterial color="#a0a0a0" />
      </mesh>
      
      {/* Tiled wall - just a plane with grid pattern */}
      <mesh position={[0, 1, -2]}>
        <planeGeometry args={[4, 4]} />
        <meshBasicMaterial color="#e8e8e8" />
      </mesh>
      
      {/* Grid lines for tiles */}
      <lineSegments position={[0, 1, -1.99]}>
        <edgesGeometry args={[new THREE.PlaneGeometry(4, 4, 8, 8)]} />
        <lineBasicMaterial color="#bbbbbb" />
      </lineSegments>
      
      {/* Simple white urinal - just a box */}
      <mesh position={[0, 0.5, -1.8]}>
        <boxGeometry args={[0.8, 1.2, 0.5]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
};

export default BathroomScene;
