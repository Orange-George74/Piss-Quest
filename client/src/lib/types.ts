import * as THREE from 'three';
import { GamePhase } from './constants';

// Game state interface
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
  
  // Actions
  startGame: () => void;
  setGamePhase: (phase: GamePhase) => void;
  decrementSquirt: () => void;
  startRefill: () => void;
  updateRefill: (delta: number) => void;
  addScore: (points: number) => void;
  spawnBonus: () => void;
  updateBonusTimer: (delta: number) => void;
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
