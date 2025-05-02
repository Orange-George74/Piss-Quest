import React, { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useLoader } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

// Bathroom scene with urinal, first-person view
const BathroomScene: React.FC = () => {
  console.log("Rendering first-person urinal view");
  
  // Reference for the urinal model
  const urinalRef = useRef<THREE.Group>(null);
  
  // Try to load the urinal model
  const [modelError, setModelError] = useState<string | null>(null);
  const urinalModel = useLoader(OBJLoader, '/models/Urinal.obj', 
    undefined, 
    (error: any) => {
      console.error("Failed to load urinal model:", error);
      setModelError(error.toString());
    }
  );
  
  // Set up the urinal model when it loads
  useEffect(() => {
    if (urinalModel && urinalRef.current) {
      console.log("Urinal model loaded successfully");
      
      // Apply materials to the model
      urinalModel.traverse((child: any) => {
        if (child instanceof THREE.Mesh) {
          child.material = new THREE.MeshStandardMaterial({ 
            color: '#ffffff',
            roughness: 0.2,
            metalness: 0.1
          });
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      
      // Scale and position the model appropriately
      urinalModel.scale.set(0.01, 0.01, 0.01);
      
      // Add the model to the ref
      urinalRef.current.add(urinalModel.clone());
    }
  }, [urinalModel]);
  
  return (
    // First-person view - no rotation to simulate looking straight ahead
    <group>
      {/* Enhanced lighting */}
      <ambientLight intensity={1.0} />
      <directionalLight position={[1, 3, 1]} intensity={1.2} />
      <hemisphereLight intensity={0.8} />
      
      {/* Add a spot light aimed at the urinal */}
      <spotLight 
        position={[0, 1.7, 0]} 
        intensity={0.6} 
        angle={0.5} 
        penumbra={0.5} 
        target-position={[0, 0.4, -0.7]}
        castShadow
      />
      
      {/* Bathroom walls and floor with blue tiles to match reference image */}
      <group>
        {/* Back wall with blue tiling */}
        <mesh position={[0, 0.8, -0.8]} receiveShadow>
          <planeGeometry args={[3, 2.5]} />
          <meshStandardMaterial color="#3a8eb9" /> {/* Blue color from reference */}
        </mesh>
        
        {/* Floor with blue tiles */}
        <mesh position={[0, -0.6, 0]} rotation={[-Math.PI/2, 0, 0]}>
          <planeGeometry args={[3, 3]} />
          <meshStandardMaterial color="#3a8eb9" />
        </mesh>
        
        {/* Left wall */}
        <mesh position={[-1.5, 0.8, 0]} rotation={[0, Math.PI/2, 0]} receiveShadow>
          <planeGeometry args={[3, 2.5]} />
          <meshStandardMaterial color="#3a8eb9" />
        </mesh>
        
        {/* Right wall */}
        <mesh position={[1.5, 0.8, 0]} rotation={[0, -Math.PI/2, 0]} receiveShadow>
          <planeGeometry args={[3, 2.5]} />
          <meshStandardMaterial color="#3a8eb9" />
        </mesh>
        
        {/* Tile grout lines - horizontal on back wall */}
        {Array(10).fill(0).map((_, i) => (
          <mesh key={`h-${i}`} position={[0, i * 0.25, -0.79]}>
            <boxGeometry args={[3, 0.004, 0.001]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
        
        {/* Tile grout lines - vertical on back wall */}
        {Array(13).fill(0).map((_, i) => (
          <mesh key={`v-${i}`} position={[-1.5 + i * 0.25, 0.8, -0.79]}>
            <boxGeometry args={[0.004, 2.5, 0.001]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
        
        {/* Floor tile grout lines - horizontal */}
        {Array(10).fill(0).map((_, i) => (
          <mesh key={`fh-${i}`} position={[0, -0.599, -1.5 + i * 0.25]} rotation={[-Math.PI/2, 0, 0]}>
            <boxGeometry args={[3, 0.004, 0.001]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
        
        {/* Floor tile grout lines - vertical */}
        {Array(13).fill(0).map((_, i) => (
          <mesh key={`fv-${i}`} position={[-1.5 + i * 0.25, -0.599, 0]} rotation={[-Math.PI/2, 0, 0]}>
            <boxGeometry args={[0.004, 3, 0.001]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
      </group>
      
      {/* Urinal Model positioned at the right height for first-person view */}
      <group 
        ref={urinalRef} 
        position={[0, 0, -0.5]} 
        rotation={[0, Math.PI, 0]}
      />
      
      {/* Fallback urinal if model fails to load */}
      {modelError && (
        <group position={[0, 0, -0.5]}>
          {/* Main urinal body */}
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.6, 0.7, 0.4]} />
            <meshStandardMaterial color="#ffffff" roughness={0.1} />
          </mesh>
          
          {/* Curved inner part */}
          <mesh position={[0, 0, 0.1]} rotation={[0.2, 0, 0]}>
            <boxGeometry args={[0.5, 0.65, 0.4]} />
            <meshStandardMaterial color="#ffffff" roughness={0.1} />
          </mesh>
          
          {/* Inner cavity */}
          <mesh position={[0, 0, 0.15]}>
            <boxGeometry args={[0.4, 0.5, 0.35]} />
            <meshStandardMaterial color="#f8f8f8" side={THREE.BackSide} roughness={0.15} />
          </mesh>
          
          {/* Drain */}
          <mesh position={[0, -0.25, 0.15]}>
            <circleGeometry args={[0.05, 24]} />
            <meshStandardMaterial color="#333333" />
          </mesh>
          
          {/* Target on back wall of the fallback urinal */}
          <group>
            {/* Spotlight for target */}
            <spotLight
              position={[0, 0.3, 0.5]}
              angle={0.6}
              penumbra={0.5}
              intensity={5}
              distance={1}
              color={"#ffffff"}
              castShadow={false}
            />
            
            {/* White background */}
            <mesh position={[0, 0, -0.19]} rotation={[0, 0, 0]}>
              <circleGeometry args={[0.14, 32]} />
              <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
            
            {/* Red ring */}
            <mesh position={[0, 0, -0.18]} rotation={[0, 0, 0]}>
              <ringGeometry args={[0.10, 0.13, 32]} />
              <meshStandardMaterial color="#ff0000" side={THREE.DoubleSide} />
            </mesh>
            
            {/* Blue ring */}
            <mesh position={[0, 0, -0.17]} rotation={[0, 0, 0]}>
              <ringGeometry args={[0.07, 0.09, 32]} />
              <meshStandardMaterial color="#0000ff" side={THREE.DoubleSide} />
            </mesh>
            
            {/* Yellow center ring */}
            <mesh position={[0, 0, -0.16]} rotation={[0, 0, 0]}>
              <ringGeometry args={[0.03, 0.06, 32]} />
              <meshStandardMaterial color="#ffff00" side={THREE.DoubleSide} />
            </mesh>
            
            {/* Black bullseye */}
            <mesh position={[0, 0, -0.15]} rotation={[0, 0, 0]}>
              <circleGeometry args={[0.025, 32]} />
              <meshStandardMaterial color="#000000" side={THREE.DoubleSide} />
            </mesh>
          </group>
        </group>
      )}
      
      {/* Bullseye target created directly */}
      
      {/* Simple bullseye target drawn on the urinal */}
      {urinalModel && (
        <group>
          {/* Enhanced light for visibility */}
          <spotLight
            position={[0, 0.3, 0.2]}
            angle={0.6}
            penumbra={0.5}
            intensity={5}
            distance={1}
            color={"#ffffff"}
            castShadow={false}
          />
          
          {/* Simple decal on the urinal back */}
          <mesh position={[0, -0.13, -0.47]} rotation={[0, 0, 0]}>
            <circleGeometry args={[0.14, 32]} />
            <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} />
          </mesh>
          
          {/* Red ring */}
          <mesh position={[0, -0.13, -0.46]} rotation={[0, 0, 0]}>
            <ringGeometry args={[0.10, 0.13, 32]} />
            <meshStandardMaterial color="#ff0000" side={THREE.DoubleSide} />
          </mesh>
          
          {/* Blue ring */}
          <mesh position={[0, -0.13, -0.45]} rotation={[0, 0, 0]}>
            <ringGeometry args={[0.07, 0.09, 32]} />
            <meshStandardMaterial color="#0000ff" side={THREE.DoubleSide} />
          </mesh>
          
          {/* Yellow center ring */}
          <mesh position={[0, -0.13, -0.44]} rotation={[0, 0, 0]}>
            <ringGeometry args={[0.03, 0.06, 32]} />
            <meshStandardMaterial color="#ffff00" side={THREE.DoubleSide} />
          </mesh>
          
          {/* Black bullseye */}
          <mesh position={[0, -0.13, -0.43]} rotation={[0, 0, 0]}>
            <circleGeometry args={[0.025, 32]} />
            <meshStandardMaterial color="#000000" side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}
      
      {/* Small puddle at bottom of urinal */}
      <mesh position={[0, -0.36, -0.45]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.12, 32]} />
        <meshStandardMaterial color="#f1e9b9" transparent opacity={0.4} />
      </mesh>
    </group>
  );
};

export default BathroomScene;