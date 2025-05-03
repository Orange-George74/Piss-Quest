import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SplashEffectProps {
  position: THREE.Vector3;
  color: string;
  size: number;
  type: 'small' | 'medium' | 'large';
  onComplete: () => void;
}

const SplashEffect: React.FC<SplashEffectProps> = ({ 
  position, 
  color, 
  size,
  type,
  onComplete
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [particles, setParticles] = useState<Array<{
    id: number;
    position: THREE.Vector3;
    initialVelocity: THREE.Vector3;
    size: number;
  }>>([]);
  
  const startTime = useRef(Date.now());
  const duration = useRef(type === 'large' ? 1000 : type === 'medium' ? 800 : 600);
  
  // Generate splash particles
  useEffect(() => {
    const particleCount = type === 'large' ? 8 : type === 'medium' ? 6 : 4;
    const newParticles = [];
    
    for (let i = 0; i < particleCount; i++) {
      // Random direction for particle
      const angle = (i / particleCount) * Math.PI * 2;
      const randomSpread = Math.random() * 0.3;
      
      // Calculate velocity vector
      const velocityX = Math.cos(angle) * (0.2 + randomSpread);
      const velocityY = Math.sin(angle) * (0.2 + randomSpread);
      const velocityZ = Math.random() * 0.05; // Small forward component
      
      newParticles.push({
        id: i,
        position: new THREE.Vector3(0, 0, 0), // Will be relative to group position
        initialVelocity: new THREE.Vector3(velocityX, velocityY, velocityZ),
        size: (Math.random() * 0.3 + 0.7) * size * 0.5,
      });
    }
    
    setParticles(newParticles);
    startTime.current = Date.now();
  }, []);
  
  // Animate particles
  useFrame(() => {
    const elapsed = Date.now() - startTime.current;
    const progress = Math.min(elapsed / duration.current, 1);
    
    // Update each particle's position
    if (groupRef.current) {
      particles.forEach((particle, i) => {
        const childMesh = groupRef.current?.children[i] as THREE.Mesh;
        
        if (childMesh) {
          // Move based on velocity and apply gravity
          const gravity = -0.01 * progress * progress;
          
          childMesh.position.x = particle.initialVelocity.x * progress;
          childMesh.position.y = particle.initialVelocity.y * progress + gravity;
          childMesh.position.z = particle.initialVelocity.z * progress;
          
          // Fade out at the end
          const opacity = 1 - progress;
          (childMesh.material as THREE.MeshBasicMaterial).opacity = opacity;
          
          // Scale down slightly
          const scale = 1 - (progress * 0.3);
          childMesh.scale.set(scale, scale, scale);
        }
      });
    }
    
    // Remove splash when animation is complete
    if (progress >= 1) {
      onComplete();
    }
  });
  
  return (
    <group ref={groupRef} position={position}>
      {particles.map((particle) => (
        <mesh key={particle.id} position={particle.position}>
          <sphereGeometry args={[particle.size, 8, 8]} />
          <meshBasicMaterial 
            color={color} 
            transparent={true} 
            opacity={1}
          />
        </mesh>
      ))}
    </group>
  );
};

export default SplashEffect;