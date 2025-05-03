import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import * as THREE from 'three';
import { nanoid } from 'nanoid';

import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';
import { useAudio } from '../../lib/stores/useAudio';
import { GAME_CONSTANTS } from '../../lib/constants';

// Projectile interface - better typing
interface Projectile {
  id: string;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  createdAt: number;
  remove?: boolean;
}

const Controls: React.FC = () => {
  const { camera } = useThree();
  const { 
    decrementSquirt, 
    addScore, 
    isRefilling, 
    bonusActive, 
    bonusPosition,
    recordHit
  } = useGameState();
  const { 
    streamColor,
    weaponType,
    swayAmount, 
    swaySpeed,
    crosshairPosition, 
    updateSwayEffect, 
    increaseDrunkenness 
  } = usePlayerState();
  const { playHit, playSuccess } = useAudio();
  
  // Track projectiles
  const [projectiles, setProjectiles] = useState<Projectile[]>([]);
  const canShoot = useRef(true);
  
  // Get keyboard controls
  const shoot = useKeyboardControls((state) => state.shoot);
  
  // Handle mouse click shooting
  useEffect(() => {
    const handleMouseDown = () => {
      if (canShoot.current && !isRefilling) {
        shootProjectile();
      }
    };
    
    window.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, [isRefilling]);
  
  // Update camera and projectiles
  useFrame((state, delta) => {
    // Disabled for now - will add back later:
    // increaseDrunkenness(delta);
    
    // Keep camera stable
    camera.rotation.x = 0;
    camera.rotation.z = 0;
    
    // Handle keyboard shooting
    if (shoot && canShoot.current && !isRefilling) {
      shootProjectile();
      canShoot.current = false;
      
      // Reset can shoot state after a short delay
      setTimeout(() => {
        canShoot.current = true;
      }, 200);
    }
    
    // Update projectiles
    if (projectiles.length > 0) {
      setProjectiles(prevProjectiles => {
        return prevProjectiles.map(proj => {
          // Update position based on velocity and delta time
          const newPos = proj.position.clone().add(
            proj.velocity.clone().multiplyScalar(delta)
          );
          
          // Check for hitting the urinal - new position is at [0, 0.65, -1.0]
          if (newPos.z < -0.7 && Math.abs(newPos.x) < 0.6 && newPos.y > 0.3 && newPos.y < 1.0) {
            // Determine hit type - target is at [0, 0.65, -1.32]
            const distFromCenter = Math.sqrt(
              Math.pow(newPos.x, 2) + Math.pow(newPos.y - 0.65, 2) + Math.pow(newPos.z + 1.32, 2)
            );
            
            // Bullseye hit (center white dot)
            if (distFromCenter < 0.05) {
              addScore(GAME_CONSTANTS.BULLSEYE_SCORE);
              playSuccess();
              console.log('Bullseye hit!');
            } 
            // Bonus hit
            else if (bonusActive && Math.abs(newPos.x - bonusPosition.x) < 0.1 && 
                     Math.abs(newPos.y - bonusPosition.y) < 0.1) {
              addScore(GAME_CONSTANTS.BONUS_SCORE);
              playSuccess();
              console.log('Bonus target hit!');
            } 
            // Regular hit (anywhere on the urinal)
            else {
              addScore(GAME_CONSTANTS.REGULAR_HIT_SCORE);
              playHit();
              console.log('Target hit!');
            }
            
            // Remove this projectile on any hit
            return { ...proj, remove: true };
          }
          
          // Remove if out of bounds or too old
          if (newPos.z < -4 || newPos.y < -1 || newPos.y > 3 || Math.abs(newPos.x) > 3 || 
              Date.now() - proj.createdAt > 5000) {
            return { ...proj, remove: true };
          }
          
          // Otherwise, keep the projectile with updated position
          return {
            ...proj,
            position: newPos,
            remove: false
          };
        }).filter(p => !p.remove);
      });
    }
  });
  
  // Shoot a projectile from player position
  const shootProjectile = () => {
    if (isRefilling) return;
    
    // Calculate projectile direction with some randomness from sway
    const directionZ = -1; // Always shoot forward
    const swayFactor = swayAmount * 5; // Apply sway effect to shots
    
    // Random offset based on drunkenness
    const randomX = (Math.random() - 0.5) * swayFactor;
    const randomY = (Math.random() - 0.5) * swayFactor;
    
    // Create velocity vector with randomness
    const velocity = new THREE.Vector3(
      randomX, 
      randomY, 
      directionZ
    ).normalize().multiplyScalar(5); // Speed factor
    
    // Create new projectile
    const newProjectile: Projectile = {
      id: nanoid(),
      position: new THREE.Vector3(0, 0.3, 1.1), // Positioned to shoot at the simple urinal
      velocity: velocity,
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
          castShadow
        >
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial 
            color={streamColor || "#F9F6EE"}
            emissive={streamColor || "#F9F6EE"}
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </>
  );
};

export default Controls;
