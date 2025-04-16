import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { GAME_CONSTANTS } from '../../lib/constants';

interface ProjectileProps {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  onHit?: (position: THREE.Vector3) => void;
  color: string;
}

// Individual projectile component with its own physics
const Projectile: React.FC<ProjectileProps> = ({ position, velocity, onHit, color }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialPosition = useRef(position.clone());
  const currentVelocity = useRef(velocity.clone());
  
  // Apply physics to the projectile
  useFrame((_, delta) => {
    if (meshRef.current) {
      // Update position based on velocity
      const nextPosition = meshRef.current.position.clone().add(
        currentVelocity.current.clone().multiplyScalar(delta)
      );
      
      // Gravity effect (optional, for arc trajectory)
      currentVelocity.current.y -= 0.01 * delta;
      
      // Update mesh position
      meshRef.current.position.copy(nextPosition);
      
      // Check for hit or out of bounds logic would go here
      // This is handled by the parent Controls component
    }
  });
  
  return (
    <mesh 
      ref={meshRef}
      position={position}
      castShadow
    >
      <sphereGeometry args={[GAME_CONSTANTS.PROJECTILE_SIZE, 8, 8]} />
      <meshStandardMaterial 
        color={color} 
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
};

export default Projectile;
