import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';
import { WeaponType } from '../../lib/types';
import { CHARACTER_OPTIONS } from '../../lib/constants';

const Character: React.FC = () => {
  const { camera } = useThree();
  const { gamePhase } = useGameState();
  const { skinColor, streamColor, cameraRotation, weaponType } = usePlayerState();
  
  // References for hand models
  const leftHandRef = useRef<THREE.Group>(null);
  const rightHandRef = useRef<THREE.Group>(null);
  const playerModelRef = useRef<THREE.Group>(null);
  
  // Get selected weapon data
  const weaponData = CHARACTER_OPTIONS.WEAPON_TYPES.find(w => w.id === weaponType);
  
  // Update character position and rotation to follow camera
  useFrame((state, delta) => {
    if (gamePhase !== 'playing') return;
    
    if (playerModelRef.current) {
      // Position the player model slightly below and in front of the camera
      playerModelRef.current.position.set(
        camera.position.x,
        camera.position.y - 0.2,
        camera.position.z
      );
      
      // Apply camera rotation to player model
      playerModelRef.current.rotation.copy(cameraRotation);
    }
  });
  
  // Render different weapon models based on the type
  const renderWeapon = () => {
    const baseColor = skinColor; // Use player's selected skin color
    
    switch(weaponType) {
      case 'super_soaker':
        return (
          <group position={[0, 0, 0.3]}>
            {/* Base shaft - average length, slightly thicker */}
            <mesh position={[0, 0, 0.01]} castShadow>
              <cylinderGeometry args={[0.04, 0.038, 0.25, 16]} />
              <meshStandardMaterial color={baseColor} />
            </mesh>
            
            {/* Head of the equipment */}
            <mesh position={[0, 0, 0.14]} castShadow>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial color={baseColor} />
            </mesh>
            
            {/* Testicle area */}
            <group position={[0, 0, -0.12]}>
              <mesh position={[-0.045, 0, 0]} castShadow>
                <sphereGeometry args={[0.045, 16, 16]} />
                <meshStandardMaterial color={baseColor} />
              </mesh>
              <mesh position={[0.045, 0, 0]} castShadow>
                <sphereGeometry args={[0.045, 16, 16]} />
                <meshStandardMaterial color={baseColor} />
              </mesh>
            </group>
          </group>
        );
        
      case 'grenade_launcher':
        return (
          <group position={[0, 0, 0.3]}>
            {/* Thicker, muscular shaft */}
            <mesh position={[0, 0, 0.01]} castShadow>
              <cylinderGeometry args={[0.05, 0.05, 0.25, 16]} />
              <meshStandardMaterial color={baseColor} />
            </mesh>
            
            {/* Larger head */}
            <mesh position={[0, 0, 0.14]} castShadow>
              <sphereGeometry args={[0.055, 16, 16]} />
              <meshStandardMaterial color={baseColor} />
            </mesh>
            
            {/* Larger testicle area */}
            <group position={[0, 0, -0.12]}>
              <mesh position={[-0.055, 0, 0]} castShadow>
                <sphereGeometry args={[0.055, 16, 16]} />
                <meshStandardMaterial color={baseColor} />
              </mesh>
              <mesh position={[0.055, 0, 0]} castShadow>
                <sphereGeometry args={[0.055, 16, 16]} />
                <meshStandardMaterial color={baseColor} />
              </mesh>
            </group>
          </group>
        );
        
      case 'sniper':
        return (
          <group position={[0, 0, 0.35]}>
            {/* Thin, long shaft */}
            <mesh position={[0, 0, 0.02]} castShadow>
              <cylinderGeometry args={[0.03, 0.028, 0.32, 16]} />
              <meshStandardMaterial color={baseColor} />
            </mesh>
            
            {/* Smaller head */}
            <mesh position={[0, 0, 0.2]} castShadow>
              <sphereGeometry args={[0.035, 16, 16]} />
              <meshStandardMaterial color={baseColor} />
            </mesh>
            
            {/* Smaller testicle area */}
            <group position={[0, 0, -0.15]}>
              <mesh position={[-0.035, 0, 0]} castShadow>
                <sphereGeometry args={[0.035, 16, 16]} />
                <meshStandardMaterial color={baseColor} />
              </mesh>
              <mesh position={[0.035, 0, 0]} castShadow>
                <sphereGeometry args={[0.035, 16, 16]} />
                <meshStandardMaterial color={baseColor} />
              </mesh>
            </group>
          </group>
        );
    }
  };
  
  return (
    <group ref={playerModelRef}>
      {/* Both hands holding the "equipment" - positioned at bottom of screen */}
      <group 
        position={[0, -0.65, 0]} // Lower in the view, closer to camera
        rotation={[0.7, 0, 0]} // More tilted down to point at urinal
      >
        {/* Left hand */}
        <group 
          ref={leftHandRef}
          position={[-0.12, 0, 0.2]}
          rotation={[0.3, 0.2, 0]}
        >
          <mesh castShadow>
            <boxGeometry args={[0.06, 0.12, 0.06]} />
            <meshStandardMaterial color="#FFD6B0" /> {/* Universal hand color */}
          </mesh>
          {/* Thumb */}
          <mesh position={[-0.035, 0, 0.03]} rotation={[0, 0, 0.3]} castShadow>
            <boxGeometry args={[0.03, 0.07, 0.03]} />
            <meshStandardMaterial color="#FFD6B0" />
          </mesh>
        </group>
        
        {/* Right hand */}
        <group 
          ref={rightHandRef}
          position={[0.12, 0, 0.2]}
          rotation={[0.3, -0.2, 0]}
        >
          <mesh castShadow>
            <boxGeometry args={[0.06, 0.12, 0.06]} />
            <meshStandardMaterial color="#FFD6B0" /> {/* Universal hand color */}
          </mesh>
          {/* Thumb */}
          <mesh position={[0.035, 0, 0.03]} rotation={[0, 0, -0.3]} castShadow>
            <boxGeometry args={[0.03, 0.07, 0.03]} />
            <meshStandardMaterial color="#FFD6B0" />
          </mesh>
        </group>
        
        {/* Weapon based on selected type */}
        {renderWeapon()}
        
        {/* Stream emission point */}
        <mesh position={[0, 0, 0.12]} visible={false}>
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshBasicMaterial color={streamColor} />
        </mesh>
      </group>
    </group>
  );
};

export default Character;
