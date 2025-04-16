import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { ROOM_LAYOUT } from '../../lib/constants';
import UrinalTarget from './UrinalTarget';
import Character from './Character';

const BathroomScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  // Use wood texture for basic elements
  const woodTexture = useTexture("/textures/wood.jpg");
  woodTexture.repeat.set(4, 4);
  woodTexture.wrapS = woodTexture.wrapT = THREE.RepeatWrapping;
  
  // Use tile texture for bathroom floor/walls
  const tilesTexture = useTexture("/textures/bathroom_tiles.svg");
  tilesTexture.repeat.set(10, 10); 
  tilesTexture.wrapS = tilesTexture.wrapT = THREE.RepeatWrapping;
  
  // Update scene
  useFrame((state, delta) => {
    if (groupRef.current) {
      // Any ambient animations can go here
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ambient light for general illumination */}
      <ambientLight intensity={0.5} />
      
      {/* Main light source - overhead light */}
      <pointLight 
        position={[0, 2.5, 0]} 
        intensity={1} 
        color="#ffffff" 
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      {/* Floor */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0, 0]} 
        receiveShadow
      >
        <planeGeometry args={[ROOM_LAYOUT.ROOM_WIDTH, ROOM_LAYOUT.ROOM_DEPTH]} />
        <meshStandardMaterial 
          map={tilesTexture} 
          color={ROOM_LAYOUT.FLOOR_COLOR}
        />
      </mesh>
      
      {/* Walls */}
      {/* Back wall with urinal */}
      <mesh position={[0, ROOM_LAYOUT.WALL_HEIGHT / 2, -ROOM_LAYOUT.ROOM_DEPTH / 2]} receiveShadow>
        <boxGeometry args={[ROOM_LAYOUT.ROOM_WIDTH, ROOM_LAYOUT.WALL_HEIGHT, 0.1]} />
        <meshStandardMaterial 
          map={tilesTexture} 
          color={ROOM_LAYOUT.WALL_COLOR}
        />
      </mesh>
      
      {/* Left wall */}
      <mesh position={[-ROOM_LAYOUT.ROOM_WIDTH / 2, ROOM_LAYOUT.WALL_HEIGHT / 2, 0]} receiveShadow>
        <boxGeometry args={[0.1, ROOM_LAYOUT.WALL_HEIGHT, ROOM_LAYOUT.ROOM_DEPTH]} />
        <meshStandardMaterial 
          map={tilesTexture} 
          color={ROOM_LAYOUT.WALL_COLOR}
        />
      </mesh>
      
      {/* Right wall */}
      <mesh position={[ROOM_LAYOUT.ROOM_WIDTH / 2, ROOM_LAYOUT.WALL_HEIGHT / 2, 0]} receiveShadow>
        <boxGeometry args={[0.1, ROOM_LAYOUT.WALL_HEIGHT, ROOM_LAYOUT.ROOM_DEPTH]} />
        <meshStandardMaterial 
          map={tilesTexture} 
          color={ROOM_LAYOUT.WALL_COLOR}
        />
      </mesh>
      
      {/* Ceiling */}
      <mesh position={[0, ROOM_LAYOUT.WALL_HEIGHT, 0]} receiveShadow>
        <planeGeometry args={[ROOM_LAYOUT.ROOM_WIDTH, ROOM_LAYOUT.ROOM_DEPTH]} />
        <meshStandardMaterial color="#e0e0e0" />
      </mesh>
      
      {/* Urinal with target */}
      <UrinalTarget position={ROOM_LAYOUT.URINAL_POSITION} />
      
      {/* Character hands/model */}
      <Character />
    </group>
  );
};

export default BathroomScene;
