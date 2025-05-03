import React, { useState, useEffect } from 'react';
import * as THREE from 'three';
import { nanoid } from 'nanoid';

import SplashEffect from './SplashEffect';
import { usePlayerState } from '../../lib/stores/usePlayerState';

export interface Impact {
  id: string;
  position: THREE.Vector3;
  createdAt: number;
  size: number;
  type: 'small' | 'medium' | 'large';
  weaponType: 'super_soaker' | 'grenade_launcher' | 'sniper';
}

const ImpactManager: React.FC = () => {
  const [impacts, setImpacts] = useState<Impact[]>([]);
  const { streamColor } = usePlayerState();
  
  // Function to create an impact at the specified position
  const createImpact = (position: THREE.Vector3, weaponType: 'super_soaker' | 'grenade_launcher' | 'sniper') => {
    // Determine splash size based on weapon type
    let size = 0.02;
    let type: 'small' | 'medium' | 'large' = 'small';
    
    if (weaponType === 'grenade_launcher') {
      size = 0.05;
      type = 'large';
    } else if (weaponType === 'sniper') {
      size = 0.015;
      type = 'small';
    } else {
      size = 0.025;
      type = 'medium';
    }
    
    const newImpact: Impact = {
      id: nanoid(),
      position,
      createdAt: Date.now(),
      size,
      type,
      weaponType
    };
    
    setImpacts(prev => [...prev, newImpact]);
  };
  
  // Expose the createImpact function to the window for other components to use
  useEffect(() => {
    // @ts-ignore - Add to window object for other components to access
    window.createImpact = createImpact;
    
    return () => {
      // @ts-ignore - Clean up
      delete window.createImpact;
    };
  }, []);
  
  // Remove an impact when its animation completes
  const removeImpact = (id: string) => {
    setImpacts(prev => prev.filter(impact => impact.id !== id));
  };
  
  return (
    <>
      {impacts.map(impact => (
        <SplashEffect
          key={impact.id}
          position={impact.position}
          color={streamColor}
          size={impact.size}
          type={impact.type}
          onComplete={() => removeImpact(impact.id)}
        />
      ))}
    </>
  );
};

export default ImpactManager;