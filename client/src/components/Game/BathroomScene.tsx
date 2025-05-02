import React, { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useLoader, useFrame } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

// Bathroom scene with urinal view matching the reference image
const BathroomScene: React.FC = () => {
  console.log("Rendering urinal view");
  
  // Reference for animation
  const streamRef = useRef<THREE.Group>(null);
  
  // Simple urinal geometry using primitive shapes - large to match reference
  const createSimpleUrinal = () => {
    return (
      <group position={[0, 0, -1]} scale={[2, 2, 2]}>
        {/* Main urinal body - tapered shape */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.35, 1.0, 32, 1, true, 0, Math.PI]} />
          <meshStandardMaterial color="#f8f8f8" roughness={0.1} side={THREE.DoubleSide} />
        </mesh>
        
        {/* Top edge */}
        <mesh position={[0, 0.5, 0]} rotation={[Math.PI/2, 0, 0]}>
          <ringGeometry args={[0.2, 0.24, 32, 1, 0, Math.PI]} />
          <meshStandardMaterial color="#f8f8f8" roughness={0.1} side={THREE.DoubleSide} />
        </mesh>
        
        {/* Bottom part */}
        <mesh position={[0, -0.5, 0]} rotation={[Math.PI/2, 0, 0]}>
          <ringGeometry args={[0.34, 0.37, 32, 1, 0, Math.PI]} />
          <meshStandardMaterial color="#e8e8e8" roughness={0.1} side={THREE.DoubleSide} />
        </mesh>
        
        {/* Inside bowl/cavity */}
        <mesh position={[0, 0, 0.03]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.32, 0.95, 32, 1, true, 0, Math.PI]} />
          <meshStandardMaterial color="#f8f8f8" roughness={0.1} side={THREE.BackSide} />
        </mesh>
        
        {/* Drain circle */}
        <mesh position={[0, -0.35, 0.05]} rotation={[Math.PI/2, 0, 0]}>
          <circleGeometry args={[0.07, 32]} />
          <meshStandardMaterial color="#cccccc" />
        </mesh>
        
        {/* Drain hole */}
        <mesh position={[0, -0.35, 0.051]} rotation={[Math.PI/2, 0, 0]}>
          <circleGeometry args={[0.02, 32]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        
        {/* Flush pipe at top */}
        <mesh position={[0, 0.6, -0.05]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.2, 8]} />
          <meshStandardMaterial color="#dedede" roughness={0.3} />
        </mesh>
        
        {/* Flush handle */}
        <mesh position={[0, 0.6, 0]} rotation={[0, 0, 0]}>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshStandardMaterial color="#dedede" roughness={0.3} />
        </mesh>
      </group>
    );
  };
  
  // Create stream points for the animation
  useEffect(() => {
    // Create droplets for the stream
    if (streamRef.current) {
      // Clear existing elements
      while (streamRef.current.children.length > 0) {
        streamRef.current.remove(streamRef.current.children[0]);
      }
      
      // Create several droplets in different positions
      for (let i = 0; i < 15; i++) {
        const x = (Math.random() - 0.5) * 0.15;
        const y = -Math.random() * 1.2 + 0.3; // Position between top and urinal
        const z = -0.98 + (Math.random() - 0.5) * 0.15;
        
        const size = 0.04 + Math.random() * 0.03;
        const droplet = new THREE.Mesh(
          new THREE.SphereGeometry(size, 8, 8),
          new THREE.MeshStandardMaterial({
            color: '#f1e9b9',
            transparent: true,
            opacity: 0.7
          })
        );
        
        droplet.position.set(x, y, z);
        droplet.userData.speed = 0.01 + Math.random() * 0.02;
        droplet.userData.originalX = x;
        droplet.userData.originalZ = z;
        streamRef.current.add(droplet);
      }
    }
  }, []);
  
  // Animate the droplets
  useFrame((state) => {
    if (streamRef.current) {
      const time = state.clock.getElapsedTime();
      
      streamRef.current.children.forEach((child) => {
        const droplet = child as THREE.Mesh;
        // Move downward
        droplet.position.y -= droplet.userData.speed;
        
        // Add slight wobble
        droplet.position.x = droplet.userData.originalX + Math.sin(time * 5 + droplet.position.y * 10) * 0.01;
        droplet.position.z = droplet.userData.originalZ + Math.cos(time * 4 + droplet.position.y * 10) * 0.01;
        
        // Reset position if reached bottom
        if (droplet.position.y < -1.0) {
          droplet.position.y = 0.3;
          // Create splash effect by adjusting opacity
          const material = droplet.material as THREE.MeshStandardMaterial;
          material.opacity = 0.7;
        } else if (droplet.position.y < -0.8) {
          // Fade out as it reaches the bottom/urinal
          const material = droplet.material as THREE.MeshStandardMaterial;
          material.opacity = 0.7 * ((-1.0 - droplet.position.y) / -0.2);
        }
      });
    }
  });
  
  return (
    <group>
      {/* Lighting */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[1, 2, 1]} intensity={1.0} />
      <hemisphereLight intensity={0.7} color="#ffffff" groundColor="#3a8eb9" />
      
      {/* Blue tiled bathroom walls and floor */}
      <group>
        {/* Back wall */}
        <mesh position={[0, 0, -1.5]} receiveShadow>
          <planeGeometry args={[5, 5]} />
          <meshStandardMaterial color="#3a8eb9" />
        </mesh>
        
        {/* Floor */}
        <mesh position={[0, -1.2, 0]} rotation={[-Math.PI/2, 0, 0]} receiveShadow>
          <planeGeometry args={[5, 5]} />
          <meshStandardMaterial color="#3a8eb9" />
        </mesh>
        
        {/* Tile grout lines - horizontal on back wall */}
        {Array(10).fill(0).map((_, i) => (
          <mesh key={`h-${i}`} position={[0, (i - 5) * 0.5 + 0.25, -1.49]}>
            <boxGeometry args={[5, 0.015, 0.01]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
        
        {/* Tile grout lines - vertical on back wall */}
        {Array(10).fill(0).map((_, i) => (
          <mesh key={`v-${i}`} position={[(i - 5) * 0.5 + 0.25, 0, -1.49]}>
            <boxGeometry args={[0.015, 5, 0.01]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
        
        {/* Floor tile grout lines - horizontal */}
        {Array(10).fill(0).map((_, i) => (
          <mesh key={`fh-${i}`} position={[0, -1.19, (i - 5) * 0.5 + 0.25]} rotation={[-Math.PI/2, 0, 0]}>
            <boxGeometry args={[5, 0.015, 0.01]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
        
        {/* Floor tile grout lines - vertical */}
        {Array(10).fill(0).map((_, i) => (
          <mesh key={`fv-${i}`} position={[(i - 5) * 0.5 + 0.25, -1.19, 0]} rotation={[-Math.PI/2, 0, 0]}>
            <boxGeometry args={[0.015, 5, 0.01]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
      </group>
      
      {/* Simple urinal using primitive shapes */}
      {createSimpleUrinal()}
      
      {/* Stream of droplets */}
      <group ref={streamRef} />
      
      {/* Puddle at the bottom of the urinal */}
      <mesh position={[0, -1.18, -1.0]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.5, 32]} />
        <meshStandardMaterial color="#f1e9b9" transparent opacity={0.25} />
      </mesh>
    </group>
  );
};

export default BathroomScene;
