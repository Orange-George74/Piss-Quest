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
      
      {/* Standard Wall-Mounted Urinal - Based on reference photos */}
      <group position={[0, 0.4, -1.0]}>
        {/* Main urinal body - outer shell */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.7, 1.0, 0.5]} />
          <meshStandardMaterial color="#ffffff" roughness={0.05} />
        </mesh>
        
        {/* Front curved part that gives the urinal its rounded shape */}
        <mesh position={[0, 0, 0.25]} castShadow receiveShadow>
          <sphereGeometry args={[0.5, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          <meshStandardMaterial color="#ffffff" roughness={0.05} />
        </mesh>
        
        {/* Inner bowl of urinal - concave */}
        <mesh position={[0, 0, 0.28]}>
          <sphereGeometry args={[0.44, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color="#f8f8f8" roughness={0.05} side={THREE.BackSide} />
        </mesh>
        
        {/* Bottom curved part - creates the gentle curve at the bottom */}
        <mesh position={[0, -0.35, 0.3]} rotation={[Math.PI/5, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.15, 0.3, 32, 1]} />
          <meshStandardMaterial color="#ffffff" roughness={0.05} />
        </mesh>
        
        {/* Bottom drain - black circle */}
        <mesh position={[0, -0.45, 0.35]} rotation={[Math.PI/5, 0, 0]}>
          <circleGeometry args={[0.07, 24]} />
          <meshStandardMaterial color="#111111" />
        </mesh>
        
        {/* Flush pipe at top */}
        <mesh position={[0, 0.5, -0.1]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.2, 16]} />
          <meshStandardMaterial color="#f0f0f0" roughness={0.05} />
        </mesh>
        
        {/* Metal flush connector */}
        <mesh position={[0, 0.5, -0.2]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.2, 8]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.7} />
        </mesh>
        
        {/* Left side small flush button/bolt */}
        <mesh position={[-0.25, 0.1, 0.4]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.7} />
        </mesh>
        
        {/* Right side small flush button/bolt */}
        <mesh position={[0.25, 0.1, 0.4]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.7} />
        </mesh>
        
        {/* Bottom pipe */}
        <mesh position={[0, -0.5, 0.2]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.2, 16]} />
          <meshStandardMaterial color="#f0f0f0" roughness={0.05} />
        </mesh>
        
        {/* Slight yellowish water/liquid at bottom of bowl */}
        <mesh position={[0, -0.38, 0.4]} rotation={[Math.PI/5, 0, 0]}>
          <circleGeometry args={[0.15, 32]} />
          <meshStandardMaterial color="#f1e9b9" transparent opacity={0.6} />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
