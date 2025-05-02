import React from 'react';
import * as THREE from 'three';

// Bathroom scene with urinal and target, viewed from above
const BathroomScene: React.FC = () => {
  console.log("Rendering top-down urinal view");
  
  return (
    <group rotation={[-0.1, 0, 0]}>
      {/* Enhanced lighting - increased intensity */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[0, 5, 5]} intensity={1.8} />
      <hemisphereLight intensity={1.0} />
      
      {/* Add a spot light aimed at the urinal - reduced intensity */}
      <spotLight 
        position={[0, 1.5, 0]} 
        intensity={0.8} 
        angle={0.5} 
        penumbra={0.5} 
        target-position={[0, 0.65, -1.0]}
        castShadow
      />
      
      {/* Full height bathroom walls - tiled */}
      <group>
        {/* Back wall (large and extends to top of screen) - even darker for better contrast */}
        <mesh position={[0, 2, -2]} receiveShadow>
          <planeGeometry args={[5, 6]} />
          <meshStandardMaterial color="#707070" />
        </mesh>
        
        {/* Floor */}
        <mesh position={[0, -0.5, 0]} rotation={[-Math.PI/2, 0, 0]}>
          <planeGeometry args={[5, 4]} />
          <meshStandardMaterial color="#d0d0d0" />
        </mesh>
        
        {/* Ceiling */}
        <mesh position={[0, 4.5, 0]} rotation={[Math.PI/2, 0, 0]}>
          <planeGeometry args={[5, 4]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        {/* Left wall */}
        <mesh position={[-2.5, 2, 0]} rotation={[0, Math.PI/2, 0]} receiveShadow>
          <planeGeometry args={[4, 6]} />
          <meshStandardMaterial color="#e8e8e8" />
        </mesh>
        
        {/* Right wall */}
        <mesh position={[2.5, 2, 0]} rotation={[0, -Math.PI/2, 0]} receiveShadow>
          <planeGeometry args={[4, 6]} />
          <meshStandardMaterial color="#e8e8e8" />
        </mesh>
        
        {/* Tile grid for back wall - horizontal lines */}
        {Array(12).fill(0).map((_, i) => (
          <mesh key={`h-${i}`} position={[0, i * 0.5, -1.99]}>
            <boxGeometry args={[5, 0.01, 0.01]} />
            <meshBasicMaterial color="#444444" />
          </mesh>
        ))}
        
        {/* Tile grid for back wall - vertical lines */}
        {Array(11).fill(0).map((_, i) => (
          <mesh key={`v-${i}`} position={[-2.5 + i * 0.5, 2, -1.99]}>
            <boxGeometry args={[0.01, 6, 0.01]} />
            <meshBasicMaterial color="#444444" />
          </mesh>
        ))}
      </group>
      
      {/* Simple Oval Urinal - Based on reference image */}
      <group position={[0, 0.3, -1.0]}>
        {/* Main outer shell - egg shape */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          <meshStandardMaterial color="#ffffff" roughness={0.1} />
        </mesh>
        
        {/* Inner cavity */}
        <mesh position={[0, 0, 0.1]}>
          <sphereGeometry args={[0.4, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#f5f5f5" side={THREE.BackSide} roughness={0.1} />
        </mesh>
        
        {/* Rim/edge */}
        <mesh position={[0, 0, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.42, 0.04, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#ffffff" roughness={0.1} />
        </mesh>
        
        {/* Base/bottom part - flatter */}
        <mesh position={[0, -0.4, 0.1]} rotation={[Math.PI/8, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.15, 0.2, 32]} />
          <meshStandardMaterial color="#ffffff" roughness={0.1} />
        </mesh>
        
        {/* Bottom drain */}
        <mesh position={[0, -0.4, 0.15]} rotation={[Math.PI/8, 0, 0]}>
          <circleGeometry args={[0.08, 24]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        
        {/* Simple flush pipe at top */}
        <mesh position={[0, 0.45, -0.1]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.2, 8]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.7} />
        </mesh>
        
        {/* Small puddle at bottom */}
        <mesh position={[0, -0.38, 0.18]} rotation={[Math.PI/8, 0, 0]}>
          <circleGeometry args={[0.15, 32]} />
          <meshStandardMaterial color="#f1e9b9" transparent opacity={0.7} />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
