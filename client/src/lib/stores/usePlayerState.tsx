import { create } from 'zustand';
import * as THREE from 'three';
import { PlayerState, WeaponType } from '../types';
import { CHARACTER_OPTIONS, SWAY_CONSTANTS } from '../constants';

// Create a player state store
export const usePlayerState = create<PlayerState>((set, get) => ({
  // Default character options
  skinColor: CHARACTER_OPTIONS.SKIN_COLORS[0].color,
  streamColor: CHARACTER_OPTIONS.STREAM_COLORS[0].color,
  weaponType: "super_soaker" as WeaponType,
  
  // Sway effect parameters
  swayAmount: SWAY_CONSTANTS.BASE_SWAY_AMPLITUDE,
  swaySpeed: SWAY_CONSTANTS.BASE_SWAY_SPEED,
  
  // Camera rotation (for swaying effect)
  cameraRotation: new THREE.Euler(0, 0, 0, 'YXZ'),
  
  // Setters for character customization
  setSkinColor: (color: string) => set({ skinColor: color }),
  setStreamColor: (color: string) => set({ streamColor: color }),
  setWeaponType: (type: WeaponType) => set({ weaponType: type }),
  
  // Update camera rotation for the drunken sway effect
  updateSwayEffect: (delta: number) => {
    const { swayAmount, swaySpeed } = get();
    const time = performance.now() * 0.001 * swaySpeed;
    
    // Create sine wave movements for natural swaying
    const swayX = Math.sin(time * 0.5) * swayAmount;
    const swayY = Math.sin(time * 0.3) * swayAmount * 0.5;
    const swayZ = Math.cos(time * 0.7) * swayAmount * 0.3;
    
    const newRotation = new THREE.Euler(
      swayX,
      swayY,
      swayZ,
      'YXZ'
    );
    
    set({ cameraRotation: newRotation });
  },
  
  // Increase drunkenness over time
  increaseDrunkenness: (delta: number) => {
    const { swayAmount, swaySpeed } = get();
    
    // Gradually increase sway amount and speed
    const newSwayAmount = Math.min(
      swayAmount + (SWAY_CONSTANTS.SWAY_PROGRESSION_RATE * delta * 0.5),
      SWAY_CONSTANTS.MAX_SWAY_AMPLITUDE
    );
    
    const newSwaySpeed = Math.min(
      swaySpeed + (SWAY_CONSTANTS.SWAY_PROGRESSION_RATE * delta),
      SWAY_CONSTANTS.MAX_SWAY_SPEED
    );
    
    set({
      swayAmount: newSwayAmount,
      swaySpeed: newSwaySpeed
    });
  },
  
  // Update camera rotation directly
  updateCameraRotation: (euler: THREE.Euler) => set({ cameraRotation: euler })
}));
