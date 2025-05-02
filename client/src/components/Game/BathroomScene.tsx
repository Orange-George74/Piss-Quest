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
      
      {/* Urinal (oval-shaped) */}
      <group position={[0, 0.65, -1.0]}>
        {/* Main urinal body - more oval shape */}
        <mesh rotation={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.7, 0.6]} />
          <meshStandardMaterial color="#e0e0e0" roughness={0.3} />
        </mesh>
        
        {/* Wall-mounted plate on top of urinal */}
        <mesh position={[0, 0.35, -0.15]} rotation={[0, 0, 0]}>
          <boxGeometry args={[1.2, 0.05, 0.35]} />
          <meshStandardMaterial color="#d8d8d8" roughness={0.4} />
        </mesh>
        
        {/* Urinal inner bowl - curved shape - less bright */}
        <mesh position={[0, -0.1, 0.05]} rotation={[Math.PI/12, 0, 0]}>
          <sphereGeometry args={[0.52, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#d5d5d5" roughness={0.3} metalness={0.05} />
        </mesh>
        
        {/* Rim/edge of urinal - for better definition */}
        <mesh position={[0, 0, 0.28]} rotation={[-Math.PI/12, 0, 0]}>
          <torusGeometry args={[0.52, 0.05, 16, 32, Math.PI * 1.5]} />
          <meshStandardMaterial color="#d0d0d0" roughness={0.3} />
        </mesh>
        
        {/* Yellowish water/liquid in the urinal */}
        <mesh position={[0, -0.15, 0.15]} rotation={[-Math.PI/3, 0, 0]}>
          <circleGeometry args={[0.4, 32]} />
          <meshStandardMaterial color="#f1e9b9" transparent opacity={0.8} />
        </mesh>
        
        {/* Drain at the bottom */}
        <mesh position={[0, -0.27, 0.25]} rotation={[-Math.PI/3, 0, 0]}>
          <circleGeometry args={[0.08, 24]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        
        {/* Flush pipe coming from top */}
        <mesh position={[0, 0.6, -0.25]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.5, 8]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} />
        </mesh>
        
        {/* Flush valve */}
        <mesh position={[0, 0.35, -0.25]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} />
        </mesh>
        
        {/* Target (cardboard with bullseye) */}
        <group position={[0, 0, -0.32]}>
          {/* Cardboard backing */}
          <mesh>
            <boxGeometry args={[0.45, 0.45, 0.02]} />
            <meshStandardMaterial color="#e0c097" />
          </mesh>
          
          {/* Bullseye circles */}
          {[0.2, 0.16, 0.12, 0.08, 0.04].map((radius, idx) => (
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
