import React, { useMemo } from 'react';
import * as THREE from 'three';
import { GAME_CONSTANTS, ROOM_LAYOUT } from '../../lib/constants';
import { useGameState } from '../../lib/stores/useGameState';

const BathroomScene: React.FC = () => {
  console.log("Rendering detailed bathroom scene with urinal and target");
  
  // Create a reusable tile for the wall
  const Tile: React.FC<{ position: [number, number, number] }> = ({ position }) => {
    // Add slight variation to the tile color for realism
    const tileColor = useMemo(() => {
      const variation = Math.random() * 0.1 - 0.05;
      return new THREE.Color(0.9 + variation, 0.9 + variation, 0.85 + variation);
    }, []);
    
    return (
      <mesh position={position} receiveShadow>
        <boxGeometry args={[0.5, 0.5, 0.05]} />
        <meshStandardMaterial 
          color={tileColor} 
          roughness={0.2}
        />
        {/* Grout between tiles */}
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(0.5, 0.5, 0.05)]} />
          <lineBasicMaterial color="#999999" linewidth={1} />
        </lineSegments>
      </mesh>
    );
  };
  
  // Create an array of tile positions for the wall
  const wallTiles = useMemo(() => {
    const tiles = [];
    const wallWidth = 3;
    const wallHeight = 3;
    const tileSize = 0.5;
    
    for (let x = -wallWidth/2; x < wallWidth/2; x += tileSize) {
      for (let y = 0; y < wallHeight; y += tileSize) {
        tiles.push([x, y, -1.5]);
      }
    }
    return tiles;
  }, []);
  
  // Get current game state for the bonus target
  const { bonusActive, bonusPosition } = useGameState();
  
  return (
    <group>
      {/* Enhanced lighting for better visual appeal */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[1, 2, 1]} intensity={0.8} castShadow />
      <pointLight position={[0, 2, 0]} intensity={0.5} />
      
      {/* Ceiling */}
      <mesh position={[0, ROOM_LAYOUT.WALL_HEIGHT, 0]} rotation={[Math.PI/2, 0, 0]}>
        <planeGeometry args={[ROOM_LAYOUT.ROOM_WIDTH, ROOM_LAYOUT.ROOM_DEPTH]} />
        <meshStandardMaterial color="#e0e0e0" />
      </mesh>
      
      {/* Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI/2, 0, 0]} receiveShadow>
        <planeGeometry args={[ROOM_LAYOUT.ROOM_WIDTH, ROOM_LAYOUT.ROOM_DEPTH]} />
        <meshStandardMaterial color={ROOM_LAYOUT.FLOOR_COLOR} roughness={0.8} />
      </mesh>
      
      {/* Side walls */}
      <mesh position={[-ROOM_LAYOUT.ROOM_WIDTH/2, ROOM_LAYOUT.WALL_HEIGHT/2, 0]} rotation={[0, Math.PI/2, 0]}>
        <planeGeometry args={[ROOM_LAYOUT.ROOM_DEPTH, ROOM_LAYOUT.WALL_HEIGHT]} />
        <meshStandardMaterial color={ROOM_LAYOUT.WALL_COLOR} />
      </mesh>
      
      <mesh position={[ROOM_LAYOUT.ROOM_WIDTH/2, ROOM_LAYOUT.WALL_HEIGHT/2, 0]} rotation={[0, -Math.PI/2, 0]}>
        <planeGeometry args={[ROOM_LAYOUT.ROOM_DEPTH, ROOM_LAYOUT.WALL_HEIGHT]} />
        <meshStandardMaterial color={ROOM_LAYOUT.WALL_COLOR} />
      </mesh>
      
      {/* Back wall with tiles */}
      {wallTiles.map((position, index) => (
        <Tile key={index} position={position as [number, number, number]} />
      ))}
      
      {/* Urinal */}
      <group position={[0, 0.8, -1.3]}>
        {/* Main urinal body */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.7, 0.8, 0.4]} />
          <meshStandardMaterial 
            color="white" 
            roughness={0.1}
            metalness={0.1}
          />
        </mesh>
        
        {/* Inner bowl with curved shape */}
        <mesh position={[0, -0.05, 0.05]}>
          <cylinderGeometry args={[0.25, 0.15, 0.5, 32, 1, true]} />
          <meshStandardMaterial 
            color="white" 
            roughness={0.05}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* Drain */}
        <mesh position={[0, -0.35, 0.05]} rotation={[-Math.PI/2, 0, 0]}>
          <circleGeometry args={[0.08, 16]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        
        {/* Flush handle/button */}
        <group position={[0, 0.3, 0.21]}>
          <mesh rotation={[Math.PI/2, 0, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.05, 16]} />
            <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
        
        {/* Target with concentric bullseye on the back wall inside urinal */}
        <group position={[0, 0, -0.15]}>
          {/* Cardboard backing */}
          <mesh position={[0, 0, -0.05]}>
            <boxGeometry args={[0.4, 0.4, 0.01]} />
            <meshStandardMaterial color="#d4a76a" />
          </mesh>
          
          {/* "WINNER" text */}
          <mesh position={[0, 0.12, -0.04]} rotation={[0, 0, 0]}>
            <planeGeometry args={[0.35, 0.1]} />
            <meshStandardMaterial color="#000000" transparent opacity={0.9} />
          </mesh>
          
          {/* Bullseye center */}
          <mesh position={[0, 0, -0.04]}>
            <circleGeometry args={[0.03, 32]} />
            <meshStandardMaterial color="black" />
          </mesh>
          
          {/* First ring */}
          <mesh position={[0, 0, -0.04]}>
            <ringGeometry args={[0.03, 0.08, 32]} />
            <meshStandardMaterial color="black" />
          </mesh>
          
          {/* Second ring */}
          <mesh position={[0, 0, -0.04]}>
            <ringGeometry args={[0.08, 0.13, 32]} />
            <meshStandardMaterial color="black" />
          </mesh>
          
          {/* Third ring */}
          <mesh position={[0, 0, -0.04]}>
            <ringGeometry args={[0.13, 0.18, 32]} />
            <meshStandardMaterial color="black" />
          </mesh>
          
          {/* Bonus indicator (visible when bonus is active) */}
          {bonusActive && (
            <mesh 
              position={[
                bonusPosition.x * 0.18, 
                bonusPosition.y * 0.18, 
                -0.03
              ]}
            >
              <circleGeometry args={[0.02, 16]} />
              <meshStandardMaterial 
                color="#FFD700"
                emissive="#FFD700"
                emissiveIntensity={0.8}
              />
            </mesh>
          )}
        </group>
      </group>
      
      {/* Simple hands at the bottom of the screen */}
      <group position={[0, 0.5, -0.5]}>
        <mesh>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial color="#FFD6B0" />
        </mesh>
      </group>
    </group>
  );
};

export default BathroomScene;
