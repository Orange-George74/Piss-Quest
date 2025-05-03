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
    // Apply crosshair sway in both menu and playing state
    updateSwayEffect(delta);
    
    // Increase drunkenness only during gameplay
    if (gamePhase === 'playing') {
      increaseDrunkenness(delta);
    }
    
    // Apply crosshair movement directly - much more exaggerated for visibility!
    const crosshair = document.getElementById('dynamic-crosshair');
    if (crosshair) {
      const time = performance.now() * 0.001;
      
      // Create an extremely erratic, drunk-like motion with multiple sine waves - much wider range
      const fastSway = Math.sin(time * 2.2) * 30;
      const slowSway = Math.sin(time * 0.7) * 50;
      const mediumSway = Math.cos(time * 1.5) * 40;
      
      // Apply a multi-frequency random movement with much larger range
      // Using a multiplier of 6 to make it very extreme and cover much more area
      const moveX = (fastSway + slowSway + mediumSway) * (swayAmount * 6);
      const moveY = (Math.cos(time * 2.5) * 35 + Math.sin(time * 0.8) * 60) * (swayAmount * 6);
      
      // Log for debugging
      console.log(`Crosshair sway: x=${moveX.toFixed(1)}, y=${moveY.toFixed(1)}, swayAmount=${swayAmount.toFixed(2)}`);
      
      // Apply the movement with a smooth transition
      crosshair.style.transition = 'transform 0.05s ease-out';
      crosshair.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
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
              addScore(GAME_CONSTANTS.OUTER_RING_SCORE); // Using outer ring score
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
    
    // Get target element to check if we hit within the target
    const targetContainerElement = document.querySelector('.target-container');
    const targetRect = targetContainerElement?.getBoundingClientRect();
    
    // Determine if we hit inside the target at all
    const isInsideTarget = targetRect && 
      crosshairRect.left + crosshairRect.width/2 >= targetRect.left &&
      crosshairRect.left + crosshairRect.width/2 <= targetRect.right &&
      crosshairRect.top + crosshairRect.height/2 >= targetRect.top &&
      crosshairRect.top + crosshairRect.height/2 <= targetRect.bottom;
    
    // Determine hit type based on distance from center
    const distanceFromCenter = hitPosition.length();
    let hitType = 'miss';
    let points = GAME_CONSTANTS.MISS_SCORE; // Default to 0 for a miss
    
    // Only score points if we hit inside the target
    if (isInsideTarget) {
      // Bullseye hit (center red circle)
      if (distanceFromCenter < 0.1) {
        hitType = 'bullseye';
        points = GAME_CONSTANTS.BULLSEYE_SCORE;
        playSuccess(); // Bullseye sound
      } 
      // Inner ring hit
      else if (distanceFromCenter < 0.2) {
        hitType = 'inner';
        points = GAME_CONSTANTS.INNER_RING_SCORE;
        playHit(); // Regular hit sound
      }
      // Middle ring hit
      else if (distanceFromCenter < 0.4) {
        hitType = 'middle';
        points = GAME_CONSTANTS.MIDDLE_RING_SCORE;
        playHit(); // Regular hit sound
      }
      // Outer ring hit
      else if (distanceFromCenter < 0.6) {
        hitType = 'outer';
        points = GAME_CONSTANTS.OUTER_RING_SCORE;
        playHit(); // Regular hit sound
      }
      // Still inside target but outside the rings
      else {
        hitType = 'paper';
        points = GAME_CONSTANTS.OUTER_RING_SCORE; // Same as outer ring
        playHit(); // Regular hit sound
      }
    } else {
      // Miss - no points, but still make a splash
      console.log("Missed the target");
      playHit(); // Regular hit sound but at lower volume
    }
    
    // Record the hit using our store function (only if we scored points)
    if (points > 0) {
      recordHit(hitPosition, weaponType);
    }
    
    // Show a simple score indicator without funny comments during gameplay
    const scoreIndicator = document.createElement('div');
    scoreIndicator.className = 'score-indicator';
    
    // Just show points for hits (no comments)
    let message = `+${points}`;
    let color = '#FFD700'; // Default gold
    
    if (hitType === 'miss') {
      // For misses, just indicate no points
      message = ""; // No message
      // No need to show anything for misses
      scoreIndicator.style.display = 'none';
    } else if (hitType === 'bullseye') {
      message = `+${points}`;
      color = '#FF4500'; // Orange-red for bullseye
    } else if (hitType === 'inner') {
      message = `+${points}`;
      color = '#FFA500'; // Orange for inner ring
    } else if (hitType === 'middle') {
      message = `+${points}`;
      color = '#FFCC00'; // Yellow-orange for middle ring
    } else if (hitType === 'outer' || hitType === 'paper') {
      message = `+${points}`;
      color = '#FFFF00'; // Yellow for outer ring
    }
    
    // Style the indicator
    scoreIndicator.style.position = 'fixed';
    scoreIndicator.style.left = '50%'; 
    scoreIndicator.style.top = '30%';
    scoreIndicator.style.transform = 'translate(-50%, -50%)';
    scoreIndicator.style.color = color;
    scoreIndicator.style.fontSize = '36px';
    scoreIndicator.style.fontWeight = 'bold';
    scoreIndicator.style.textShadow = '0 0 10px rgba(0,0,0,0.8)';
    scoreIndicator.style.zIndex = '1000';
    scoreIndicator.style.opacity = '1';
    scoreIndicator.style.transition = 'all 1s ease-out';
    scoreIndicator.innerText = message;
    
    // Add to DOM
    document.body.appendChild(scoreIndicator);
    
    // Animate and remove
    setTimeout(() => {
      scoreIndicator.style.opacity = '0';
      scoreIndicator.style.transform = 'translate(-50%, -100px)';
      setTimeout(() => {
        scoreIndicator.remove();
      }, 1000);
    }, 500);
    
    console.log(`Shot fired! Hit position: ${hitPosition.x.toFixed(2)}, ${hitPosition.y.toFixed(2)}`);
    
    // Always create splashes regardless of where the hit lands
    // Size based on weapon type - MUCH larger for better visibility
    let splashSize = '40px'; // Default medium for super_soaker
    if (weaponType === 'grenade_launcher') {
      splashSize = '60px'; // Large splash
    } else if (weaponType === 'sniper') {
      splashSize = '25px'; // Small splash
    }
    
    // Create a fixed position splash at the exact position where crosshair points
    const viewportX = ((normalizedX + 1) / 2) * window.innerWidth;
    const viewportY = ((1 - normalizedY) / 2) * window.innerHeight;
    
    // Create splash element for anywhere the player hits
    const wallSplash = document.createElement('div');
    wallSplash.className = 'wall-splash'; // Add class for easier cleanup later
    
    // Style for wall splash
    wallSplash.style.position = 'fixed';
    wallSplash.style.left = `${viewportX}px`;
    wallSplash.style.top = `${viewportY}px`;
    wallSplash.style.width = splashSize;
    wallSplash.style.height = splashSize;
    wallSplash.style.borderRadius = '50%';
    wallSplash.style.backgroundColor = '#FFFF00'; // Bright yellow
    wallSplash.style.transform = 'translate(-50%, -50%)';
    wallSplash.style.opacity = '0.9';
    wallSplash.style.zIndex = '50'; // Lower z-index so it appears behind UI elements
    wallSplash.style.boxShadow = '0 0 10px #FFFF00, 0 0 5px #FFFF00'; // Glow effect
    wallSplash.style.border = '2px solid #FFD700'; // Gold border
    
    // Add to body - splashes stick to any surface
    document.body.appendChild(wallSplash);
    
    // If we hit in the target area, also add a splash to the target container for better visuals
    if (targetContainerElement && isInsideTarget) {
      // Position within the target (converted from -1,1 to percent)
      const posX = ((normalizedX + 1) / 2) * 100;
      const posY = ((1 - normalizedY) / 2) * 100;
      
      // Create splash for target area
      const targetSplash = document.createElement('div');
      targetSplash.className = 'target-splash'; // Add class for easier cleanup later
      
      // Style the target splash with enhanced glow
      targetSplash.style.position = 'absolute';
      targetSplash.style.left = `${posX}%`;
      targetSplash.style.top = `${posY}%`;
      targetSplash.style.width = splashSize;
      targetSplash.style.height = splashSize;
      targetSplash.style.borderRadius = '50%';
      targetSplash.style.backgroundColor = '#FFFF00'; // Bright yellow
      targetSplash.style.transform = 'translate(-50%, -50%)';
      targetSplash.style.opacity = '1';
      targetSplash.style.zIndex = '200';
      targetSplash.style.boxShadow = '0 0 20px #FFFF00, 0 0 10px #FFFF00'; // Very strong glow
      targetSplash.style.border = '2px solid #FFD700'; // Gold border
      
      // Add to target container
      targetContainerElement.appendChild(targetSplash);
    }
    
    // No removal timeout - splashes stay permanently until game end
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
