import * as THREE from 'three';
import { HitResult, Projectile } from '../types';
import { GAME_CONSTANTS } from '../constants';

// Calculate projectile trajectory
export function updateProjectile(projectile: Projectile, delta: number): Projectile {
  const newPosition = projectile.position.clone().add(
    projectile.velocity.clone().multiplyScalar(delta)
  );
  
  return {
    ...projectile,
    position: newPosition
  };
}

// Check if projectile is out of bounds
export function isProjectileOutOfBounds(position: THREE.Vector3): boolean {
  // Assuming the target is at z=-2 and we should discard anything that goes too far
  return position.z < -3 || Math.abs(position.x) > 2 || Math.abs(position.y) > 2;
}

// Check if projectile hits the target
export function checkTargetHit(
  projectilePosition: THREE.Vector3,
  targetPosition: THREE.Vector3,
  bonusActive: boolean,
  bonusPosition: THREE.Vector2
): HitResult {
  // Target is on the wall, so check if Z coordinate is close enough
  if (Math.abs(projectilePosition.z - targetPosition.z) > 0.1) {
    return { hit: false, isBullseye: false, isBonus: false };
  }
  
  // Calculate distance from center of target in XY plane
  const dx = projectilePosition.x - targetPosition.x;
  const dy = projectilePosition.y - targetPosition.y;
  const distanceFromCenter = Math.sqrt(dx * dx + dy * dy);
  
  // Check if it's within the target radius
  if (distanceFromCenter <= GAME_CONSTANTS.TARGET_SIZE) {
    // Check if it's a bullseye hit
    const isBullseye = distanceFromCenter <= GAME_CONSTANTS.BULLSEYE_SIZE;
    
    // Check if it hits the bonus (if active)
    let isBonus = false;
    if (bonusActive) {
      const bonusX = targetPosition.x + bonusPosition.x * GAME_CONSTANTS.TARGET_SIZE;
      const bonusY = targetPosition.y + bonusPosition.y * GAME_CONSTANTS.TARGET_SIZE;
      
      const dBonusX = projectilePosition.x - bonusX;
      const dBonusY = projectilePosition.y - bonusY;
      const distanceFromBonus = Math.sqrt(dBonusX * dBonusX + dBonusY * dBonusY);
      
      isBonus = distanceFromBonus <= 0.05;
    }
    
    return {
      hit: true,
      isBullseye,
      isBonus,
      position: new THREE.Vector3(
        targetPosition.x + dx,
        targetPosition.y + dy,
        targetPosition.z
      )
    };
  }
  
  return { hit: false, isBullseye: false, isBonus: false };
}

// Generate initial velocity for projectile with some spread due to drunkenness
export function generateProjectileVelocity(
  direction: THREE.Vector3,
  swayAmount: number
): THREE.Vector3 {
  // Apply slight randomization based on current drunkenness level
  const spread = swayAmount * 2; // More spread with higher sway
  const randomX = (Math.random() - 0.5) * spread;
  const randomY = (Math.random() - 0.5) * spread;
  
  // Create a new direction with some spread
  const spreadDirection = direction.clone().add(new THREE.Vector3(randomX, randomY, 0));
  
  // Normalize and scale by projectile speed
  return spreadDirection.normalize().multiplyScalar(GAME_CONSTANTS.PROJECTILE_SPEED);
}
