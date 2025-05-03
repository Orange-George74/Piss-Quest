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
  
  // Crosshair position (affected by drunk swaying)
  crosshairPosition: new THREE.Vector2(0, 0),
  
  // Drunkenness level (0-1)
  drunkenness: 0,
  
  // Setters for character customization
  setSkinColor: (color: string) => set({ skinColor: color }),
  setStreamColor: (color: string) => set({ streamColor: color }),
  setWeaponType: (type: WeaponType) => set({ weaponType: type }),
  
  // Update camera rotation and crosshair position for the drunken sway effect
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
    
    // Calculate crosshair position (viewport coordinates from -1 to 1)
    // Use different frequencies for more chaotic movement
    const crosshairX = Math.sin(time * 0.7) * swayAmount * 100;
    const crosshairY = Math.cos(time * 0.9) * swayAmount * 100;
    
    // Move the DOM element directly
    const crosshair = document.getElementById('dynamic-crosshair');
    if (crosshair) {
      crosshair.style.transform = `translate(calc(-50% + ${crosshairX}px), calc(-50% + ${crosshairY}px))`;
    }
    
    set({ 
      cameraRotation: newRotation,
      crosshairPosition: new THREE.Vector2(crosshairX, crosshairY)
    });
  },
  
  // Increase drunkenness over time
  increaseDrunkenness: (delta: number) => {
    const { swayAmount, swaySpeed, drunkenness } = get();
    
    // Increase drunkenness level (0-1 scale)
    const newDrunkenness = Math.min(
      drunkenness + (SWAY_CONSTANTS.DRUNKENNESS_RATE * delta),
      1.0
    );
    
    // Use drunkenness to calculate sway amount and speed
    const newSwayAmount = SWAY_CONSTANTS.BASE_SWAY_AMPLITUDE + 
      (SWAY_CONSTANTS.MAX_SWAY_AMPLITUDE - SWAY_CONSTANTS.BASE_SWAY_AMPLITUDE) * newDrunkenness;
    
    const newSwaySpeed = SWAY_CONSTANTS.BASE_SWAY_SPEED + 
      (SWAY_CONSTANTS.MAX_SWAY_SPEED - SWAY_CONSTANTS.BASE_SWAY_SPEED) * newDrunkenness;
    
    set({
      drunkenness: newDrunkenness,
      swayAmount: newSwayAmount,
      swaySpeed: newSwaySpeed
    });
  },
  
  // Update camera rotation directly
  updateCameraRotation: (euler: THREE.Euler) => set({ cameraRotation: euler })
}));
