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
    recordHit,
    gamePhase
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
  
  // Update camera, crosshair, and drunkenness
  useFrame((state, delta) => {
    // Apply drunkenness effect in playing state
    if (gamePhase === 'playing') {
      increaseDrunkenness(delta);
      updateSwayEffect(delta);
    }
    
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
  
  // Shoot at the target based on current crosshair position
  const shootProjectile = () => {
    if (isRefilling) return;
    
    // Get the crosshair element position
    const crosshair = document.getElementById('dynamic-crosshair');
    if (!crosshair) return;
    
    // Get the crosshair position from the DOM element
    const crosshairRect = crosshair.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Calculate normalized position (-1 to 1)
    const normalizedX = ((crosshairRect.left + crosshairRect.width/2) / viewportWidth) * 2 - 1;
    const normalizedY = -((crosshairRect.top + crosshairRect.height/2) / viewportHeight) * 2 + 1;
    
    // Create hit position Vector2
    const hitPosition = new THREE.Vector2(normalizedX, normalizedY);
    
    // Play sound based on hit location (distance from center)
    const distanceFromCenter = hitPosition.length();
    if (distanceFromCenter < 0.1) {
      playSuccess(); // Bullseye
    } else {
      playHit(); // Regular hit
    }
    
    // Record the hit using our new function
    recordHit(hitPosition, weaponType);
    
    console.log(`Shot fired! Hit position: ${hitPosition.x.toFixed(2)}, ${hitPosition.y.toFixed(2)}`);
    
    // Show splash effect on the target where the crosshair is pointing
    const targetElement = document.querySelector('.target-container');
    if (targetElement) {
      const splash = document.createElement('div');
      splash.className = 'splash';
      
      // Size based on weapon type
      let size = '12px'; // Default medium for super_soaker
      if (weaponType === 'grenade_launcher') {
        size = '24px'; // Large splash 
      } else if (weaponType === 'sniper') {
        size = '6px'; // Small splash
      }
      
      // Position within the target (converted from -1,1 to percent)
      const posX = ((normalizedX + 1) / 2) * 100;
      const posY = ((1 - normalizedY) / 2) * 100;
      
      // Set the style
      splash.style.position = 'absolute';
      splash.style.left = `${posX}%`;
      splash.style.top = `${posY}%`;
      splash.style.width = size;
      splash.style.height = size;
      splash.style.borderRadius = '50%';
      splash.style.backgroundColor = streamColor || '#F9F6EE';
      splash.style.transform = 'translate(-50%, -50%)';
      splash.style.opacity = '0.9';
      splash.style.zIndex = '200';
      
      // Add to DOM
      targetElement.appendChild(splash);
      
      // Remove after a while (not needed for persistence)
      setTimeout(() => {
        splash.remove();
      }, 10000);
    }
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
