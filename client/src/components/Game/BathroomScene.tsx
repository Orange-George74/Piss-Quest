import React from 'react';
import * as THREE from 'three';

// Bathroom scene with urinal and target, viewed from above
const BathroomScene: React.FC = () => {
  console.log("Rendering top-down urinal view");
  
  return (
    <group rotation={[0, 0, 0]}>
      {/* Enhanced lighting - increased intensity */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[0, 5, 5]} intensity={2.0} />
      <hemisphereLight intensity={1.0} />
      
      {/* Tiled walls - background */}
      <group position={[0, 0, 0]}>
        {/* Back wall with tiles */}
        <mesh position={[0, 0, -0.8]} receiveShadow>
          <planeGeometry args={[2.5, 1.8]} />
          <meshStandardMaterial color="#e8e8e8" />
        </mesh>
        
        {/* Tile grid pattern */}
        <group position={[0, 0, -0.79]}>
          {/* Horizontal lines */}
          {[-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75].map((y, i) => (
            <mesh key={`h-${i}`} position={[0, y, 0]}>
              <boxGeometry args={[2.5, 0.01, 0.01]} />
              <meshBasicMaterial color="#999999" />
            </mesh>
          ))}
          
          {/* Vertical lines */}
          {[-1.25, -1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1, 1.25].map((x, i) => (
            <mesh key={`v-${i}`} position={[x, 0, 0]}>
              <boxGeometry args={[0.01, 1.8, 0.01]} />
              <meshBasicMaterial color="#999999" />
            </mesh>
          ))}
        </group>
        
        {/* Side walls */}
        <mesh position={[-1.25, 0, -0.4]} rotation={[0, Math.PI/2, 0]} receiveShadow>
          <planeGeometry args={[0.8, 1.8]} />
          <meshStandardMaterial color="#e8e8e8" />
        </mesh>
        
        <mesh position={[1.25, 0, -0.4]} rotation={[0, -Math.PI/2, 0]} receiveShadow>
          <planeGeometry args={[0.8, 1.8]} />
          <meshStandardMaterial color="#e8e8e8" />
        </mesh>
      </group>
      
      {/* Urinal with target */}
      <group position={[0, -0.3, 0.1]}>
        {/* Main urinal body - more oval shape */}
        <mesh castShadow receiveShadow rotation={[Math.PI/2, 0, 0]}>
          <torusGeometry args={[0.5, 0.3, 16, 16, Math.PI]} />
          <meshStandardMaterial color="white" roughness={0.1} />
        </mesh>
        
        {/* Yellowish water in the urinal */}
        <mesh position={[0, -0.05, 0]} rotation={[-Math.PI/2, 0, 0]}>
          <circleGeometry args={[0.45, 32]} />
          <meshStandardMaterial color="#f1e9b9" transparent opacity={0.8} />
        </mesh>
        
        {/* Back wall of urinal */}
        <mesh position={[0, 0, -0.3]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.9, 0.8, 0.02]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Sides of urinal */}
        <mesh position={[-0.45, 0, -0.15]} rotation={[0, Math.PI/2, 0]}>
          <planeGeometry args={[0.3, 0.8]} />
          <meshStandardMaterial color="white" />
        </mesh>
        
        <mesh position={[0.45, 0, -0.15]} rotation={[0, -Math.PI/2, 0]}>
          <planeGeometry args={[0.3, 0.8]} />
          <meshStandardMaterial color="white" />
        </mesh>
        
        {/* Drain at the bottom */}
        <mesh position={[0, 0, 0.1]} rotation={[-Math.PI/2, 0, 0]}>
          <circleGeometry args={[0.1, 24]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        
        {/* Flush pipe */}
        <mesh position={[0, 0.6, -0.31]} rotation={[0, 0, Math.PI/2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.2, 8]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} />
        </mesh>
        
        {/* Target (cardboard with bullseye) */}
        <group position={[0, 0.1, -0.31]}>
          {/* Cardboard backing */}
          <mesh>
            <boxGeometry args={[0.4, 0.4, 0.02]} />
            <meshStandardMaterial color="#e0c097" />
          </mesh>
          
          {/* Bullseye circles */}
          {[0.18, 0.15, 0.12, 0.09, 0.06, 0.03].map((radius, idx) => (
            <mesh key={idx} position={[0, 0, 0.011]}>
              <ringGeometry args={[radius - 0.02, radius, 32]} />
              <meshBasicMaterial color="black" />
            </mesh>
          ))}
          
          {/* Center dot */}
          <mesh position={[0, 0, 0.011]}>
            <circleGeometry args={[0.015, 32]} />
            <meshBasicMaterial color="black" />
          </mesh>
        </group>
      </group>
    </group>
  );
};

export default BathroomScene;
