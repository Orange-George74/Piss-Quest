import React, { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import * as THREE from 'three';
import { nanoid } from 'nanoid';

import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';
import { useAudio } from '../../lib/stores/useAudio';
import { GAME_CONSTANTS } from '../../lib/constants';

// Super-simplified Controls component
const Controls: React.FC = () => {
  const { camera } = useThree();
  const { decrementSquirt, addScore, isRefilling } = useGameState();
  const { streamColor } = usePlayerState();
  const { playHit } = useAudio();
  
  // Track projectiles
  const [projectiles, setProjectiles] = useState<any[]>([]);
  const canShoot = useRef(true);
  
  // Get keyboard controls
  const shoot = useKeyboardControls((state) => state.shoot);
  
  // Update projectiles and handle shooting
  useFrame((_state, delta) => {
    // Handle spacebar/keyboard shoot
    if (shoot && canShoot.current && !isRefilling && projectiles.length < 10) {
      shootProjectile();
      canShoot.current = false;
      
      // Reset can shoot state after a short delay
      setTimeout(() => {
        canShoot.current = true;
      }, 100);
    }
    
    // Update projectiles
    if (projectiles.length > 0) {
      setProjectiles(prevProjectiles => {
        return prevProjectiles.map(proj => {
          // Simple update - move forward
          const newPos = proj.position.clone().add(
            new THREE.Vector3(0, 0, -1).multiplyScalar(delta * 5)
          );
          
          // Check for hitting the urinal (simplified)
          if (newPos.z < -2) {
            // Hit the target area, add score
            addScore(GAME_CONSTANTS.REGULAR_HIT_SCORE);
            playHit();
            
            // Remove this projectile
            return { ...proj, remove: true };
          }
          
          return { ...proj, position: newPos };
        }).filter(p => !p.remove);
      });
    }
  });
  
  // Handle shooting
  const shootProjectile = () => {
    if (isRefilling) return;
    
    // Create new projectile from camera position
    const newProjectile = {
      id: nanoid(),
      position: new THREE.Vector3(0, 0, 0.5),
      createdAt: Date.now()
    };
    
    // Add to projectiles array
    setProjectiles(prev => [...prev, newProjectile]);
    
    // Decrement squirt count
    decrementSquirt();
    
    console.log('Shot fired!');
  };
  
  // Render all active projectiles
  return (
    <>
      {projectiles.map(projectile => (
        <mesh 
          key={projectile.id}
          position={projectile.position}
        >
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial 
            color={streamColor || "#FFFFFF"}
            emissive={streamColor || "#FFFFFF"}
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </>
  );
};

export default Controls;
