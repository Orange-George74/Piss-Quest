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
    
    // Calculate raw crosshair position with chaotic movement
    // Using higher multiplier for more dramatic movement
    const rawCrosshairX = Math.sin(time * 0.7) * swayAmount * 250; 
    const rawCrosshairY = Math.cos(time * 0.9) * swayAmount * 250;
    
    // Get viewport dimensions for strict constraining to screen bounds
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Calculate max allowed movement to keep crosshair fully on screen
    // Note: 40px is crosshair size (accounting for a 40x40px crosshair element)
    const maxScreenX = (viewportWidth / 2) - 40; 
    const maxScreenY = (viewportHeight / 2) - 40;
    
    // We'll use the smaller of the screen-based or target-based constraints
    let maxX = maxScreenX;
    let maxY = maxScreenY;
    
    // Find the target element to limit movement to its vicinity
    const targetElement = document.querySelector('.target-container');
    
    // If we have the target element, use its size as an additional constraint
    if (targetElement instanceof HTMLElement) {
      const rect = targetElement.getBoundingClientRect();
      // Set target-based offsets to 1.5x the target width/height
      const targetMaxX = rect.width * 1.5;
      const targetMaxY = rect.height * 1.5;
      
      // Use whichever constraint is smaller (screen edge or target vicinity)
      maxX = Math.min(maxScreenX, targetMaxX);
      maxY = Math.min(maxScreenY, targetMaxY);
    }
    
    // Constrain the crosshair movement to stay on screen
    const crosshairX = Math.max(-maxX, Math.min(maxX, rawCrosshairX));
    const crosshairY = Math.max(-maxY, Math.min(maxY, rawCrosshairY));
    
    // Move the DOM element directly
    const crosshair = document.getElementById('dynamic-crosshair');
    if (crosshair) {
      // Apply the movement with a smooth transition
      // Use transform3d for better performance on mobile
      crosshair.style.transform = `translate3d(calc(-50% + ${crosshairX}px), calc(-50% + ${crosshairY}px), 0)`;
      
      // Ensure the transition is smooth but not too slow
      crosshair.style.transition = 'transform 0.05s ease-out';
      
      // Debug the position
      console.log(`Crosshair sway: x=${(window.innerWidth/2 + crosshairX).toFixed(1)}, y=${(window.innerHeight/2 + crosshairY).toFixed(1)}, swayAmount=${swayAmount.toFixed(2)}`);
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
