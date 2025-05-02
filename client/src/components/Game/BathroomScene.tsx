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
      
      {/* Standard Wall-Mounted Urinal - Redesigned to match reference */}
      <group position={[0, 0.65, -1.0]}>
        {/* Back wall mounting plate */}
        <mesh position={[0, 0, -0.25]} castShadow receiveShadow>
          <boxGeometry args={[1.0, 1.2, 0.05]} />
          <meshStandardMaterial color="#e8e8e8" roughness={0.2} />
        </mesh>
        
        {/* Main urinal body - more realistic curved shape */}
        <mesh position={[0, -0.15, 0.1]} castShadow receiveShadow>
          <cylinderGeometry args={[0.5, 0.4, 0.8, 32, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#e8e8e8" roughness={0.1} />
        </mesh>
        
        {/* Front top rim of the urinal */}
        <mesh position={[0, 0.25, 0.1]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.5, 0.05, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#e0e0e0" roughness={0.2} />
        </mesh>
        
        {/* Two side edges of the urinal */}
        <mesh position={[-0.5, -0.15, 0.1]} rotation={[0, 0, Math.PI/2]}>
          <cylinderGeometry args={[0.05, 0.05, 0.8, 8]} />
          <meshStandardMaterial color="#e0e0e0" roughness={0.2} />
        </mesh>
        <mesh position={[0.5, -0.15, 0.1]} rotation={[0, 0, Math.PI/2]}>
          <cylinderGeometry args={[0.05, 0.05, 0.8, 8]} />
          <meshStandardMaterial color="#e0e0e0" roughness={0.2} />
        </mesh>
        
        {/* Bottom curved part of the urinal */}
        <mesh position={[0, -0.55, 0.25]} rotation={[Math.PI/3, 0, 0]}>
          <cylinderGeometry args={[0.5, 0.1, 0.3, 32, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#e0e0e0" roughness={0.15} />
        </mesh>
        
        {/* Interior bowl with smooth gradient - white porcelain */}
        <mesh position={[0, -0.15, 0.12]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.48, 0.38, 0.78, 32, 1, true, 0, Math.PI]} />
          <meshStandardMaterial color="#d8d8d8" roughness={0.2} metalness={0.05} side={THREE.BackSide} />
        </mesh>
        
        {/* Yellowish water/liquid in the urinal */}
        <mesh position={[0, -0.5, 0.3]} rotation={[-Math.PI/6, 0, 0]}>
          <circleGeometry args={[0.25, 32]} />
          <meshStandardMaterial color="#f1e9b9" transparent opacity={0.8} />
        </mesh>
        
        {/* Drain at the bottom */}
        <mesh position={[0, -0.53, 0.32]} rotation={[-Math.PI/6, 0, 0]}>
          <circleGeometry args={[0.06, 24]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        
        {/* Flush pipe coming from top */}
        <mesh position={[0, 0.65, -0.22]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.5, 8]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} />
        </mesh>
        
        {/* Flush valve */}
        <mesh position={[0, 0.4, -0.22]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} />
        </mesh>
        
        {/* Target (cardboard with bullseye) - repositioned for better visibility */}
        <group position={[0, -0.15, 0.15]} rotation={[-Math.PI/6, 0, 0]}>
          {/* Cardboard backing */}
          <mesh>
            <boxGeometry args={[0.4, 0.4, 0.015]} />
            <meshStandardMaterial color="#e0c097" />
          </mesh>
          
          {/* Bullseye circles */}
          {[0.18, 0.14, 0.1, 0.06, 0.03].map((radius, idx) => (
            <mesh key={idx} position={[0, 0, 0.009]}>
              <ringGeometry args={[radius - 0.015, radius, 32]} />
              <meshBasicMaterial color="black" />
            </mesh>
          ))}
          
          {/* Center dot */}
          <mesh position={[0, 0, 0.009]}>
            <circleGeometry args={[0.015, 32]} />
            <meshBasicMaterial color="black" />
          </mesh>
        </group>
      </group>
    </group>
  );
};

export default BathroomScene;
