import React from 'react';
import * as THREE from 'three';

// Bathroom scene with urinal and target, viewed from above
const BathroomScene: React.FC = () => {
  console.log("Rendering top-down urinal view");
  
  return (
    <group rotation={[-0.1, 0, 0]}>
      {/* Enhanced 3D lighting with more contrast */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[1, 2, 3]} intensity={1.5} castShadow />
      <directionalLight position={[-2, 1, 1]} intensity={0.7} />
      <hemisphereLight intensity={0.6} />
      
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
      
      {/* Square Urinal - Enhanced 3D with less brightness */}
      <group position={[0, 0.3, -1.0]}>
        {/* Main urinal body - rectangular with better shape */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.7, 0.9, 0.65]} />
          <meshStandardMaterial color="#e5e5e5" roughness={0.25} metalness={0.05} />
        </mesh>
        
        {/* Side edges for better definition - left */}
        <mesh position={[-0.35, 0, 0.15]} castShadow>
          <boxGeometry args={[0.05, 0.9, 0.35]} />
          <meshStandardMaterial color="#d8d8d8" roughness={0.3} />
        </mesh>
        
        {/* Side edges for better definition - right */}
        <mesh position={[0.35, 0, 0.15]} castShadow>
          <boxGeometry args={[0.05, 0.9, 0.35]} />
          <meshStandardMaterial color="#d8d8d8" roughness={0.3} />
        </mesh>
        
        {/* Top edge */}
        <mesh position={[0, 0.45, 0.15]} castShadow>
          <boxGeometry args={[0.7, 0.05, 0.35]} />
          <meshStandardMaterial color="#dadada" roughness={0.3} />
        </mesh>
        
        {/* Front angled face - sloped for better 3D appearance */}
        <mesh position={[0, 0, 0.2]} rotation={[0.25, 0, 0]}>
          <boxGeometry args={[0.65, 0.85, 0.4]} />
          <meshStandardMaterial color="#e0e0e0" roughness={0.25} />
        </mesh>
        
        {/* Inner cavity - deeper with shadow */}
        <mesh position={[0, 0, 0.25]}>
          <boxGeometry args={[0.55, 0.75, 0.45]} />
          <meshStandardMaterial color="#d0d0d0" side={THREE.BackSide} roughness={0.35} metalness={0.05} />
        </mesh>
        
        {/* Additional depth shadowing for inner bowl */}
        <mesh position={[0, 0, 0.27]} rotation={[0.1, 0, 0]}>
          <boxGeometry args={[0.53, 0.73, 0.35]} />
          <meshStandardMaterial color="#c8c8c8" side={THREE.BackSide} roughness={0.4} />
        </mesh>
        
        {/* Bottom tapered section */}
        <mesh position={[0, -0.45, 0.25]} rotation={[0.1, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.1, 0.2, 16]} />
          <meshStandardMaterial color="#d5d5d5" roughness={0.3} />
        </mesh>
        
        {/* Bottom drain outlet - conical shape */}
        <mesh position={[0, -0.55, 0.25]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.07, 0.15, 16]} />
          <meshStandardMaterial color="#c8c8c8" roughness={0.25} />
        </mesh>
        
        {/* Bottom drain opening */}
        <mesh position={[0, -0.62, 0.25]} rotation={[0, 0, 0]}>
          <circleGeometry args={[0.065, 24]} />
          <meshStandardMaterial color="#444444" />
        </mesh>
        
        {/* Flush mechanism - pipe at top */}
        <mesh position={[0, 0.5, -0.15]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.25, 8]} />
          <meshStandardMaterial color="#b0b0b0" metalness={0.6} roughness={0.2} />
        </mesh>
        
        {/* Flush knob */}
        <mesh position={[0, 0.5, -0.05]} rotation={[0, 0, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color="#b8b8b8" metalness={0.7} roughness={0.1} />
        </mesh>
        
        {/* Slight water at bottom of urinal */}
        <mesh position={[0, -0.5, 0.28]} rotation={[0.1, 0, 0]}>
          <circleGeometry args={[0.17, 32]} />
          <meshStandardMaterial color="#ece5c7" transparent opacity={0.7} />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
