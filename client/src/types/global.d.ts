import * as THREE from 'three';

declare global {
  interface Window {
    createImpact?: (
      position: THREE.Vector3, 
      weaponType: 'super_soaker' | 'grenade_launcher' | 'sniper'
    ) => void;
    debugProjectiles?: () => any;
  }
}

export {};