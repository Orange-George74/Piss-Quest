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
  weaponType?: 'super_soaker' | 'grenade_launcher' | 'sniper';
  size?: number; // Projectile size
}

const Controls: React.FC = () => {
  const { camera } = useThree();
  const { 
    decrementSquirt, 
    addScore, 
    isRefilling, 
    bonusActive, 
    bonusPosition 
  } = useGameState();
  const { 
    streamColor, 
    swayAmount, 
    swaySpeed, 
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
        console.log("Mouse clicked - shooting projectile!");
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
    // Make projectiles available globally for debugging
    window.debugProjectiles = () => {
      console.log("Current projectiles:", projectiles);
      return projectiles;
    };
    
    // Apply drunken sway effect to camera
    const time = state.clock.getElapsedTime();
    
    // Calculate sway using sine waves with different frequencies for natural motion
    const swayX = Math.sin(time * 0.8) * 0.03 + Math.sin(time * 1.2) * 0.01;
    const swayY = Math.cos(time * 0.7) * 0.02 + Math.cos(time * 1.3) * 0.015;
    
    // Apply sway to camera rotation (with limits)
    camera.rotation.x = swayY * swayAmount * 2; // Pitch (up/down)
    camera.rotation.y = swayX * swayAmount * 2; // Yaw (left/right)
    camera.rotation.z = 0; // Keep roll stable
    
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
      console.log("Updating projectiles, current count:", projectiles.length);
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
            
            // Create impact effect at hit position
            if (typeof window.createImpact === 'function') {
              window.createImpact(
                new THREE.Vector3(newPos.x, newPos.y, newPos.z - 0.01), // Slightly in front of surface
                proj.weaponType || 'super_soaker'
              );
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
    
    console.log("shootProjectile function called!");
    
    // Get the current weapon type from player state
    const { weaponType } = usePlayerState.getState();
    console.log("Current weapon type:", weaponType);
    
    // Calculate projectile direction with some randomness from sway
    const directionZ = -1; // Always shoot forward
    const swayFactor = swayAmount * 5; // Apply sway effect to shots
    
    // Base offset for all weapons affected by sway
    const baseRandomX = (Math.random() - 0.5) * swayFactor;
    const baseRandomY = (Math.random() - 0.5) * swayFactor;
    
    // Handle different weapon types
    switch (weaponType) {
      case 'super_soaker': 
        // Super Soaker - multiple small projectiles in rapid succession
        for (let i = 0; i < 3; i++) {
          // Add slight variation to each projectile
          const spreadX = baseRandomX + (Math.random() - 0.5) * 0.1;
          const spreadY = baseRandomY + (Math.random() - 0.5) * 0.1;
          
          // Create velocity with spread pattern
          const velocity = new THREE.Vector3(
            spreadX, 
            spreadY, 
            directionZ
          ).normalize().multiplyScalar(5 + Math.random() * 2); // Varied speed
          
          // Small projectile - increase size for better visibility
          const newProjectile: Projectile = {
            id: nanoid(),
            position: new THREE.Vector3(0, 0.3, 1.1),
            velocity: velocity,
            createdAt: Date.now() + (i * 100), // Stagger creation times
            weaponType: 'super_soaker',
            size: 0.05 // Increased size for better visibility
          };
          
          // Add with slight delay to create machine gun effect
          setTimeout(() => {
            console.log("Adding super soaker projectile:", newProjectile);
            setProjectiles(prev => {
              console.log("Current projectiles:", prev.length);
              return [...prev, newProjectile];
            });
          }, i * 100);
        }
        break;
        
      case 'grenade_launcher':
        // Grenade Launcher - one large, slower projectile
        const grenadeVelocity = new THREE.Vector3(
          baseRandomX * 0.8, // Less affected by sway
          baseRandomY * 0.8,
          directionZ
        ).normalize().multiplyScalar(4); // Slower
        
        // Large projectile - increase size for better visibility
        const grenadeProjectile: Projectile = {
          id: nanoid(),
          position: new THREE.Vector3(0, 0.3, 1.1),
          velocity: grenadeVelocity,
          createdAt: Date.now(),
          weaponType: 'grenade_launcher',
          size: 0.15 // Made much larger for better visibility
        };
        
        console.log("Adding grenade projectile:", grenadeProjectile);
        setProjectiles(prev => {
          console.log("Current projectiles before grenade:", prev.length);
          return [...prev, grenadeProjectile];
        });
        break;
        
      case 'sniper':
      default:
        // Sniper - one precise, fast projectile
        const sniperVelocity = new THREE.Vector3(
          baseRandomX * 0.5, // Much less affected by sway
          baseRandomY * 0.5,
          directionZ
        ).normalize().multiplyScalar(7); // Faster
        
        // Small, precise projectile - increase size for better visibility
        const sniperProjectile: Projectile = {
          id: nanoid(),
          position: new THREE.Vector3(0, 0.3, 1.1),
          velocity: sniperVelocity,
          createdAt: Date.now(),
          weaponType: 'sniper',
          size: 0.07 // Increased size for better visibility
        };
        
        console.log("Adding sniper projectile:", sniperProjectile);
        setProjectiles(prev => {
          console.log("Current projectiles before sniper:", prev.length);
          return [...prev, sniperProjectile];
        });
        break;
    }
    
    // Decrement squirt count
    decrementSquirt();
    
    console.log('Shot fired with', weaponType);
  };
  
  // Render all active projectiles
  console.log("Rendering projectiles, count:", projectiles.length);
  
  // Debug output for the first projectile
  if (projectiles.length > 0) {
    console.log("First projectile position:", projectiles[0].position);
  }
  
  return (
    <>
      {/* Add a debug light specifically to light up projectiles */}
      <pointLight position={[0, 0.5, 0]} intensity={5} color="#ffffff" />
      
      {/* Always render a debug sphere to confirm Controls component is rendering */}
      <mesh position={[0, 0, -0.5]} visible={projectiles.length === 0}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="red" emissive="red" emissiveIntensity={0.5} />
      </mesh>
      
      {projectiles.map(projectile => {
        // Determine projectile size based on weapon type
        const size = projectile.size || 0.03;
        
        // Determine projectile shape based on weapon type
        const segments = projectile.weaponType === 'grenade_launcher' ? 12 : 8;
        
        // Shape is different for the sniper
        const isElongated = projectile.weaponType === 'sniper';
        
        return isElongated ? (
          // Sniper - elongated projectile (capsule-like)
          <group
            key={projectile.id}
            position={projectile.position}
            rotation={[0, 0, Math.PI / 2]} // Rotate to align with direction
          >
            <mesh castShadow>
              <cylinderGeometry args={[size * 0.5, size * 0.5, size * 4, 8]} />
              <meshStandardMaterial 
                color={streamColor || "#FFFFFF"}
                emissive={streamColor || "#FFFFFF"}
                emissiveIntensity={1.0}
              />
            </mesh>
          </group>
        ) : (
          // Regular spherical projectile for others
          <mesh 
            key={projectile.id}
            position={projectile.position}
            castShadow
          >
            <sphereGeometry args={[size, segments, segments]} />
            <meshStandardMaterial 
              color={streamColor || "#FFFFFF"} 
              emissive={streamColor || "#FFFFFF"}
              emissiveIntensity={1.0}
            />
          </mesh>
        );
      })}
    </>
  );
};

export default Controls;
