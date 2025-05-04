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
          
          // Check for hitting the urinal - targets are positioned at [0, -0.10, -0.50]
          // and with larger hit area to better match the visible target
          if (newPos.z < -0.4 && Math.abs(newPos.x) < 0.6 && newPos.y > -0.3 && newPos.y < 0.3) {
            // Determine hit type - target center is at [0, -0.10, -0.50] as defined in BathroomScene.tsx
            const distFromCenter = Math.sqrt(
              Math.pow(newPos.x, 2) + Math.pow(newPos.y + 0.10, 2) + Math.pow(newPos.z + 0.50, 2)
            );
            
            console.log(`Hit distance from center: ${distFromCenter.toFixed(3)}`);
            
            // Simple scoring system with 5 levels: 100, 75, 50, 25, 10
            // Matches the same distances as the other hit detection system
            
            // RED CENTER ZONE (includes bullseye and red area) - 100 points
            if (distFromCenter < 0.03) {
              addScore(GAME_CONSTANTS.BULLSEYE_SCORE);
              playSuccess();
              console.log('RED CENTER ZONE HIT! +100 points');
            } 
            // YELLOW RING - FIRST BLACK LINE (75 points)
            else if (distFromCenter < 0.06) {
              addScore(GAME_CONSTANTS.INNER_RING_SCORE);
              playHit();
              console.log('First black line hit! +75 points');
            }
            // BLUE RING - SECOND BLACK LINE (50 points)
            else if (distFromCenter < 0.11) {
              addScore(GAME_CONSTANTS.MIDDLE_RING_SCORE);
              playHit();
              console.log('Second black line hit! +50 points');
            }
            // BETWEEN BLUE AND RED OUTER RING (25 points)
            else if (distFromCenter < 0.15) {
              addScore(GAME_CONSTANTS.OUTER_RING_SCORE);
              playHit();
              console.log('Between 2nd and 3rd line hit! +25 points');
            }
            // RED OUTER RING (10 points)
            else if (distFromCenter < 0.18) {
              addScore(GAME_CONSTANTS.PAPER_SCORE);
              playHit();
              console.log('Outside third black line! +10 points');
            }
            // Paper hit (anywhere else on the urinal - 10 points)
            else {
              addScore(GAME_CONSTANTS.PAPER_SCORE);
              playHit();
              console.log('Paper hit! +10 points');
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
    
    // Log the distance for debugging
    console.log(`Distance from center: ${distanceFromCenter.toFixed(3)}`);
    
    // Only score points if we hit inside the target
    if (isInsideTarget) {
      // Simple scoring system with 5 levels: 100, 75, 50, 25, 10
      // Distance is relative to center in the normalized coordinate system
      
      // RED CENTER ZONE (100 points)
      if (distanceFromCenter < 0.03) {
        hitType = 'bullseye';
        points = GAME_CONSTANTS.BULLSEYE_SCORE;
        playSuccess(); // Bullseye sound
        console.log("RED CENTER ZONE HIT! +100 points");
      } 
      // YELLOW RING - FIRST BLACK LINE (75 points)
      else if (distanceFromCenter < 0.06) {
        hitType = 'inner';
        points = GAME_CONSTANTS.INNER_RING_SCORE;
        playHit(); // Regular hit sound
        console.log("First black line hit! +75 points");
      }
      // BLUE RING - SECOND BLACK LINE (50 points)
      else if (distanceFromCenter < 0.11) {
        hitType = 'middle';
        points = GAME_CONSTANTS.MIDDLE_RING_SCORE;
        playHit(); // Regular hit sound
        console.log("Second black line hit! +50 points");
      }
      // BETWEEN BLUE AND RED OUTER RING (25 points)
      else if (distanceFromCenter < 0.15) {
        hitType = 'outer';
        points = GAME_CONSTANTS.OUTER_RING_SCORE;
        playHit(); // Regular hit sound
        console.log("Between 2nd and 3rd line hit! +25 points");
      }
      // RED OUTER RING (10 points)
      else if (distanceFromCenter < 0.18) {
        hitType = 'paper';
        points = GAME_CONSTANTS.PAPER_SCORE;
        playHit(); // Regular hit sound
        console.log("Outside third black line! +10 points");
      }
      // Paper hit (anywhere on the target but outside rings - 10 points)
      else {
        hitType = 'paper';
        points = GAME_CONSTANTS.PAPER_SCORE;
        playHit(); // Regular hit sound
        console.log("Paper hit! +10 points");
      }
    } else {
      // Miss - no points, but still make a splash
      console.log("Missed the target");
      playHit(); // Regular hit sound but at lower volume
    }
    
    // Always decrement squirts when shooting, regardless of hitting the target or not
    // This ensures the player has limited shots even if they miss the target
    decrementSquirt();
    
    // Add points to score if we hit the target
    if (isInsideTarget && points > 0) {
      // Add points to the score
      addScore(points);
      console.log(`Added ${points} points to score for a ${hitType} hit`);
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
      // Add a special indicator for bullseye
      scoreIndicator.style.filter = 'drop-shadow(0 0 10px gold)';
    } else if (hitType === 'inner') {
      message = `+${points}`;
      color = '#FFA500'; // Orange for inner ring
    } else if (hitType === 'middle') {
      message = `+${points}`;
      color = '#FFCC00'; // Yellow-orange for middle ring
    } else if (hitType === 'outer') {
      message = `+${points}`;
      color = '#FFFF00'; // Yellow for outer ring
    } else if (hitType === 'paper') {
      // Paper hit is worth 10 points
      message = `+${points}`;
      color = '#CCCC00'; // Darker yellow for paper/edge hits
    }
    
    // Style the indicator - with improved color scheme and visibility
    scoreIndicator.style.position = 'fixed';
    scoreIndicator.style.left = '50%'; 
    scoreIndicator.style.top = '30%';
    scoreIndicator.style.transform = 'translate(-50%, -50%)';
    // Red color with black outline for more dramatic effect and action feel
    scoreIndicator.style.color = '#FF0000'; // Bright red regardless of hit type
    scoreIndicator.style.fontSize = '43px'; // 20% larger than original 36px
    scoreIndicator.style.fontWeight = 'bold';
    scoreIndicator.style.textShadow = '3px 3px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000'; // Black outline
    scoreIndicator.style.zIndex = '1000';
    scoreIndicator.style.opacity = '1';
    scoreIndicator.style.transition = 'all 0.7s ease-out';
    scoreIndicator.style.padding = '5px 15px'; // Add padding for better visibility
    scoreIndicator.style.backgroundColor = 'rgba(0,0,0,0.5)'; // Darker semi-transparent background
    scoreIndicator.style.borderRadius = '10px'; // Rounded corners
    scoreIndicator.style.border = '2px solid black'; // Black border for more contrast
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
    
    // Create a single splash at the exact position where crosshair points
    const viewportX = ((normalizedX + 1) / 2) * window.innerWidth;
    const viewportY = ((1 - normalizedY) / 2) * window.innerHeight;
    
    // Create a single splash element for anywhere the player hits
    const splash = document.createElement('div');
    splash.className = 'splash'; // Add class for easier cleanup later
    
    // Style for the splash
    splash.style.position = 'fixed';
    splash.style.left = `${viewportX}px`;
    splash.style.top = `${viewportY}px`;
    splash.style.width = splashSize;
    splash.style.height = splashSize;
    splash.style.borderRadius = '50%';
    splash.style.backgroundColor = '#FFFF00'; // Bright yellow
    splash.style.transform = 'translate(-50%, -50%)';
    splash.style.opacity = '0.9';
    splash.style.zIndex = '50'; // Lower z-index so it appears behind UI elements
    splash.style.boxShadow = '0 0 10px #FFFF00, 0 0 5px #FFFF00'; // Glow effect
    splash.style.border = '2px solid #FFD700'; // Gold border
    
    // Increase the brightness and opacity for target hits
    if (isInsideTarget) {
      splash.style.opacity = '1';
      splash.style.boxShadow = '0 0 20px #FFFF00, 0 0 10px #FFFF00'; // Stronger glow for target hits
      splash.style.zIndex = '200'; // Higher z-index for target hits
    }
    
    // Add to body - splash sticks to any surface (target, urinal or wall)
    document.body.appendChild(splash);
    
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
