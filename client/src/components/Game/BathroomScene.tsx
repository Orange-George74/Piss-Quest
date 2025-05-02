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
      
      {/* Square Urinal - Based on latest reference image */}
      <group position={[0, 0.3, -1.0]}>
        {/* Main urinal body - rectangular with angled front */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.7, 0.9, 0.6]} />
          <meshStandardMaterial color="#f8f8f8" roughness={0.1} />
        </mesh>
        
        {/* Front angled face - to give the rectangular urinal its distinctive shape */}
        <mesh position={[0, 0, 0.1]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.65, 0.85, 0.6]} />
          <meshStandardMaterial color="#f8f8f8" roughness={0.1} />
        </mesh>
        
        {/* Inner cavity - rectangular cutout */}
        <mesh position={[0, 0, 0.2]}>
          <boxGeometry args={[0.5, 0.7, 0.5]} />
          <meshStandardMaterial color="#f0f0f0" side={THREE.BackSide} roughness={0.15} />
        </mesh>
        
        {/* Bottom drain outlet - conical shape */}
        <mesh position={[0, -0.45, 0.2]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.06, 0.15, 16]} />
          <meshStandardMaterial color="#f0f0f0" roughness={0.1} />
        </mesh>
        
        {/* Bottom drain opening */}
        <mesh position={[0, -0.52, 0.2]} rotation={[0, 0, 0]}>
          <circleGeometry args={[0.06, 24]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        
        {/* Flush mechanism - pipe at top */}
        <mesh position={[0, 0.5, -0.15]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.2, 8]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} />
        </mesh>
        
        {/* Flush knob */}
        <mesh position={[0, 0.5, -0.05]} rotation={[0, 0, 0]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} />
        </mesh>
        
        {/* Slight water at bottom of urinal */}
        <mesh position={[0, -0.4, 0.2]} rotation={[0, 0, 0]}>
          <circleGeometry args={[0.15, 32]} />
          <meshStandardMaterial color="#f1e9b9" transparent opacity={0.6} />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
