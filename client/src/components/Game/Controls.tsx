import React, { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import * as THREE from 'three';
import { nanoid } from 'nanoid';

import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';
import { useAudio } from '../../lib/stores/useAudio';
import { GAME_CONSTANTS, ROOM_LAYOUT } from '../../lib/constants';
import { checkTargetHit, generateProjectileVelocity, isProjectileOutOfBounds, updateProjectile } from '../../lib/utils/physics';
import { Projectile } from '../../lib/types';

const Controls: React.FC = () => {
  const { camera } = useThree();
  const { 
    isRefilling, decrementSquirt, addScore, bonusActive, bonusPosition 
  } = useGameState();
  const { swayAmount, updateSwayEffect, increaseDrunkenness } = usePlayerState();
  const { playHit, playSuccess } = useAudio();
  
  // Track projectiles
  const [projectiles, setProjectiles] = useState<Projectile[]>([]);
  const canShoot = useRef(true);
  
  // Get keyboard controls
  const shoot = useKeyboardControls((state) => state.shoot);
  
  // Handle shooting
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
  
  // Update camera rotation and projectiles
  useFrame((state, delta) => {
    // Update drunkenness over time
    increaseDrunkenness(delta);
    
    // Apply sway effect to camera
    updateSwayEffect(delta);
    
    // Camera follows player's drunken sway
    camera.rotation.x = THREE.MathUtils.lerp(
      camera.rotation.x, 
      Math.sin(state.clock.getElapsedTime() * 0.5) * swayAmount,
      delta * 2
    );
    
    camera.rotation.z = THREE.MathUtils.lerp(
      camera.rotation.z, 
      Math.sin(state.clock.getElapsedTime() * 0.7) * swayAmount * 0.5, 
      delta * 2
    );
    
    // Handle spacebar/keyboard shoot
    if (shoot && canShoot.current && !isRefilling) {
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
        // Update each projectile position
        const updatedProjectiles = prevProjectiles.map(proj => updateProjectile(proj, delta));
        
        // Check for collisions with target
        updatedProjectiles.forEach(proj => {
          const hitResult = checkTargetHit(
            proj.position, 
            ROOM_LAYOUT.URINAL_POSITION,
            bonusActive,
            bonusPosition
          );
          
          if (hitResult.hit) {
            // Calculate score based on hit type
            let points = GAME_CONSTANTS.REGULAR_HIT_SCORE;
            
            if (hitResult.isBullseye) {
              points = GAME_CONSTANTS.BULLSEYE_SCORE;
              playSuccess();
              console.log('Bullseye hit!');
            } else if (hitResult.isBonus) {
              points = GAME_CONSTANTS.BONUS_SCORE;
              playSuccess();
              console.log('Bonus hit!');
            } else {
              playHit();
              console.log('Target hit!');
            }
            
            // Add points
            addScore(points);
            
            // Remove this projectile
            setProjectiles(prev => prev.filter(p => p.id !== proj.id));
          }
        });
        
        // Remove projectiles that are out of bounds
        return updatedProjectiles.filter(proj => !isProjectileOutOfBounds(proj.position));
      });
    }
  });
  
  // Handle shooting a projectile
  const shootProjectile = () => {
    if (isRefilling) return;
    
    // Create direction vector pointing forward from camera
    const direction = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    
    // Create a velocity with some randomness due to drunkenness
    const velocity = generateProjectileVelocity(direction, swayAmount);
    
    // Create new projectile
    const newProjectile: Projectile = {
      id: nanoid(),
      position: new THREE.Vector3().copy(camera.position),
      velocity: velocity,
      createdAt: Date.now()
    };
    
    // Add to projectiles array
    setProjectiles(prev => [...prev, newProjectile]);
    
    // Decrement squirt count and start refill timer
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
          <sphereGeometry args={[GAME_CONSTANTS.PROJECTILE_SIZE, 8, 8]} />
          <meshStandardMaterial 
            color={usePlayerState.getState().streamColor} 
            emissive={usePlayerState.getState().streamColor}
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </>
  );
};

export default Controls;
