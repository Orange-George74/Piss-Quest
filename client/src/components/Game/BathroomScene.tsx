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
      
      {/* Realistic Wall-Mounted Urinal - Based on reference photo */}
      <group position={[0, 0.5, -1.0]}>
        {/* Main urinal body - classic teardrop/shield shape */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          {/* Using specialized geometry to create a teardrop shield shape */}
          <cylinderGeometry args={[0.6, 0.45, 1.2, 32, 4, false, 0, Math.PI]} />
          <meshStandardMaterial color="#f0f0f0" roughness={0.05} />
        </mesh>
        
        {/* Urinal outer edge/rim */}
        <mesh position={[0, 0, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.6, 0.06, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#ffffff" roughness={0.05} />
        </mesh>
        
        {/* Inner bowl of urinal - concave */}
        <mesh position={[0, -0.06, 0.07]}>
          <cylinderGeometry args={[0.55, 0.3, 1.1, 32, 4, false, 0, Math.PI]} />
          <meshStandardMaterial color="#f8f8f8" roughness={0.05} side={THREE.BackSide} />
        </mesh>
        
        {/* Bottom curved part (narrower) */}
        <mesh position={[0, -0.6, 0.22]} rotation={[Math.PI/8, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.15, 0.3, 32, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#f5f5f5" roughness={0.1} />
        </mesh>
        
        {/* Bottom drain */}
        <mesh position={[0, -0.7, 0.27]} rotation={[Math.PI/8, 0, 0]}>
          <circleGeometry args={[0.1, 24]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        
        {/* Horizontal support bar (from the reference) */}
        <mesh position={[0, 0.2, 0.1]} rotation={[0, 0, Math.PI/2]}>
          <cylinderGeometry args={[0.04, 0.04, 1.4, 8]} />
          <meshStandardMaterial color="#f5f5f5" roughness={0.1} />
        </mesh>
        
        {/* Vertical flush pipe coming from top center */}
        <mesh position={[0, 0.6, -0.1]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.6, 8]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.7} />
        </mesh>
        
        {/* Flush handle/valve */}
        <mesh position={[0, 0.3, -0.1]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.7} />
        </mesh>
        
        {/* Slight yellowish water/liquid at bottom */}
        <mesh position={[0, -0.65, 0.25]} rotation={[Math.PI/8, 0, 0]}>
          <circleGeometry args={[0.2, 32]} />
          <meshStandardMaterial color="#f1e9b9" transparent opacity={0.8} />
        </mesh>
        
        {/* Target (cardboard with bullseye) - based on reference image */}
        <group position={[0, -0.1, 0.2]} rotation={[-Math.PI/5, 0, 0]}>
          {/* Cardboard backing */}
          <mesh>
            <boxGeometry args={[0.45, 0.45, 0.01]} />
            <meshStandardMaterial color="#d2a97b" />
          </mesh>
          
          {/* "WINNER" text effect using a second cardboard layer */}
          <mesh position={[0, 0.13, 0.006]}>
            <boxGeometry args={[0.35, 0.08, 0.002]} />
            <meshBasicMaterial color="#222222" />
          </mesh>
          
          {/* Bullseye circles - based on reference image */}
          {[0.16, 0.12, 0.08, 0.04].map((radius, idx) => (
            <mesh key={idx} position={[0, 0, 0.006]}>
              <ringGeometry args={[radius - 0.01, radius, 32]} />
              <meshBasicMaterial color="black" />
            </mesh>
          ))}
          
          {/* Center dot */}
          <mesh position={[0, 0, 0.006]}>
            <circleGeometry args={[0.01, 32]} />
            <meshBasicMaterial color="black" />
          </mesh>
          
          {/* Crosshair lines */}
          <mesh position={[0, 0, 0.006]} rotation={[0, 0, Math.PI/4]}>
            <boxGeometry args={[0.35, 0.003, 0.001]} />
            <meshBasicMaterial color="black" />
          </mesh>
          <mesh position={[0, 0, 0.006]} rotation={[0, 0, -Math.PI/4]}>
            <boxGeometry args={[0.35, 0.003, 0.001]} />
            <meshBasicMaterial color="black" />
          </mesh>
        </group>
      </group>
    </group>
  );
};

export default BathroomScene;
