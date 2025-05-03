import * as THREE from 'three';
import { GamePhase } from './constants';

// Game state interface
export interface HitSplash {
  position: THREE.Vector2; // Position on target (x, y coordinates)
  size: number; // Size of the splash
  timestamp: number; // When the hit occurred
  color: string; // Color of the splash
}

export interface GameState {
  gamePhase: GamePhase;
  score: number;
  squirtsLeft: number;
  isRefilling: boolean;
  refillProgress: number;
  bonusActive: boolean;
  bonusPosition: THREE.Vector2;
  bonusTimer: number;
  finalScore: number;
  finalTitle: string;
  finalMessage: string;
  hitSplashes: HitSplash[]; // Array of hit splashes on the target
  
  // Actions
  startGame: () => void;
  setGamePhase: (phase: GamePhase) => void;
  decrementSquirt: () => void;
  startRefill: () => void;
  updateRefill: (delta: number) => void;
  addScore: (points: number) => void;
  spawnBonus: () => void;
  updateBonusTimer: (delta: number) => void;
  recordHit: (position: THREE.Vector2, weaponType: WeaponType) => void; // Record a hit on the target
  endGame: () => void;
  resetGame: () => void;
}

// Weapon type
export type WeaponType = "super_soaker" | "grenade_launcher" | "sniper";

// Player state interface
export interface PlayerState {
  skinColor: string;
  streamColor: string;
  weaponType: WeaponType;
  swayAmount: number;
  swaySpeed: number;
  cameraRotation: THREE.Euler;
  crosshairPosition: THREE.Vector2; // Current position of the crosshair (affected by sway)
  drunkenness: number; // How drunk the player is (0-1)
  
  // Actions
  setSkinColor: (color: string) => void;
  setStreamColor: (color: string) => void;
  setWeaponType: (type: WeaponType) => void;
  updateSwayEffect: (delta: number) => void;
  increaseDrunkenness: (delta: number) => void;
  updateCameraRotation: (euler: THREE.Euler) => void;
}

// Projectile state
export interface Projectile {
  id: string;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  createdAt: number;
}

// Hit result
export interface HitResult {
  hit: boolean;
  isBullseye: boolean;
  isBonus: boolean;
  position?: THREE.Vector3;
}
