import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useLoader } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';

// Bathroom scene with urinal and target, viewed from above
const BathroomScene: React.FC = () => {
  console.log("Rendering top-down urinal view");
  
  // References for animation
  const urinalRef = useRef<THREE.Group>(null);
  const streamRef = useRef<THREE.Group>(null);
  
  // Try to load the urinal model
  const [modelError, setModelError] = useState<string | null>(null);
  const urinalModel = useLoader(OBJLoader, '/models/Urinal.obj', 
    undefined, 
    (error) => {
      console.error("Failed to load urinal model:", error);
      setModelError(error.message);
    }
  );
  
  // Set up the urinal model when it loads
  useEffect(() => {
    if (urinalModel && urinalRef.current) {
      console.log("Urinal model loaded successfully");
      
      // Apply materials to the model
      urinalModel.traverse((child) => {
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
  
  // Create stream points for the peeing animation
  const streamPoints = useMemo(() => {
    // Create a curved path for the stream
    const points: THREE.Vector3[] = [];
    // Start position (at character)
    const startPoint = new THREE.Vector3(0, 1.5, 0);
    // End position (at urinal)
    const endPoint = new THREE.Vector3(0, 0.2, -0.8);
    
    // Create a curve for the stream
    const curve = new THREE.CatmullRomCurve3([
      startPoint,
      new THREE.Vector3(0, 1.3, -0.2),
      new THREE.Vector3(0, 1.0, -0.4),
      new THREE.Vector3(0, 0.7, -0.6),
      endPoint
    ]);
    
    // Sample points along the curve
    const samples = 15;
    for (let i = 0; i <= samples; i++) {
      points.push(curve.getPoint(i / samples));
    }
    
    return points;
  }, []);
  
  // Animate the stream
  useFrame((state, delta) => {
    if (streamRef.current) {
      // Add wobble to the stream for realism
      streamRef.current.children.forEach((child, i) => {
        if (i > 0) { // Skip the first point
          const mesh = child as THREE.Mesh;
          const time = state.clock.elapsedTime;
          const wobbleAmount = 0.01;
          
          // Original position (stored in userData)
          if (!mesh.userData.originalX) {
            mesh.userData.originalX = mesh.position.x;
            mesh.userData.originalZ = mesh.position.z;
          }
          
          // Apply wobble based on time and position in stream
          mesh.position.x = mesh.userData.originalX + Math.sin(time * 10 + i * 1.5) * wobbleAmount * (i / 5);
          mesh.position.z = mesh.userData.originalZ + Math.cos(time * 8 + i * 1.5) * wobbleAmount * (i / 5);
        }
      });
    }
  });
  
  return (
    <group rotation={[-0.1, 0, 0]}>
      {/* Enhanced lighting - increased intensity */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[0, 5, 5]} intensity={1.8} />
      <hemisphereLight intensity={1.0} />
      
      {/* Add a spot light aimed at the urinal - reduced intensity */}
      <spotLight 
        position={[0, 1.5, 0]} 
        intensity={0.8} 
        angle={0.5} 
        penumbra={0.5} 
        target-position={[0, 0.65, -1.0]}
        castShadow
      />
      
      {/* Full height bathroom walls - tiled */}
      <group>
        {/* Back wall (large and extends to top of screen) - even darker for better contrast */}
        <mesh position={[0, 2, -2]} receiveShadow>
          <planeGeometry args={[5, 6]} />
          <meshStandardMaterial color="#707070" />
        </mesh>
        
        {/* Floor */}
        <mesh position={[0, -0.5, 0]} rotation={[-Math.PI/2, 0, 0]}>
          <planeGeometry args={[5, 4]} />
          <meshStandardMaterial color="#d0d0d0" />
        </mesh>
        
        {/* Ceiling */}
        <mesh position={[0, 4.5, 0]} rotation={[Math.PI/2, 0, 0]}>
          <planeGeometry args={[5, 4]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        {/* Left wall */}
        <mesh position={[-2.5, 2, 0]} rotation={[0, Math.PI/2, 0]} receiveShadow>
          <planeGeometry args={[4, 6]} />
          <meshStandardMaterial color="#e8e8e8" />
        </mesh>
        
        {/* Right wall */}
        <mesh position={[2.5, 2, 0]} rotation={[0, -Math.PI/2, 0]} receiveShadow>
          <planeGeometry args={[4, 6]} />
          <meshStandardMaterial color="#e8e8e8" />
        </mesh>
        
        {/* Tile grid for back wall - horizontal lines */}
        {Array(12).fill(0).map((_, i) => (
          <mesh key={`h-${i}`} position={[0, i * 0.5, -1.99]}>
            <boxGeometry args={[5, 0.01, 0.01]} />
            <meshBasicMaterial color="#444444" />
          </mesh>
        ))}
        
        {/* Tile grid for back wall - vertical lines */}
        {Array(11).fill(0).map((_, i) => (
          <mesh key={`v-${i}`} position={[-2.5 + i * 0.5, 2, -1.99]}>
            <boxGeometry args={[0.01, 6, 0.01]} />
            <meshBasicMaterial color="#444444" />
          </mesh>
        ))}
      </group>
      
      {/* Urinal Model from OBJ */}
      <group 
        ref={urinalRef} 
        position={[0, 0.3, -1.0]} 
        rotation={[0, Math.PI, 0]}
      />
      
      {/* Fallback urinal if model fails to load */}
      {modelError && (
        <group position={[0, 0.3, -1.0]}>
          {/* Main urinal body - rectangular with angled front */}
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.7, 0.9, 0.6]} />
            <meshStandardMaterial color="#f8f8f8" roughness={0.1} />
          </mesh>
          
          {/* Front angled face */}
          <mesh position={[0, 0, 0.1]} rotation={[0.2, 0, 0]}>
            <boxGeometry args={[0.65, 0.85, 0.6]} />
            <meshStandardMaterial color="#f8f8f8" roughness={0.1} />
          </mesh>
          
          {/* Inner cavity */}
          <mesh position={[0, 0, 0.2]}>
            <boxGeometry args={[0.5, 0.7, 0.5]} />
            <meshStandardMaterial color="#f0f0f0" side={THREE.BackSide} roughness={0.15} />
          </mesh>
          
          {/* Bottom drain parts */}
          <mesh position={[0, -0.45, 0.2]}>
            <cylinderGeometry args={[0.08, 0.06, 0.15, 16]} />
            <meshStandardMaterial color="#f0f0f0" roughness={0.1} />
          </mesh>
          
          <mesh position={[0, -0.52, 0.2]}>
            <circleGeometry args={[0.06, 24]} />
            <meshStandardMaterial color="#333333" />
          </mesh>
          
          {/* Flush parts */}
          <mesh position={[0, 0.5, -0.15]}>
            <cylinderGeometry args={[0.03, 0.03, 0.2, 8]} />
            <meshStandardMaterial color="#c0c0c0" metalness={0.8} />
          </mesh>
          
          <mesh position={[0, 0.5, -0.05]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color="#c0c0c0" metalness={0.8} />
          </mesh>
        </group>
      )}
      
      {/* Person - simple figure */}
      <group position={[0, 1.0, 0.4]}>
        {/* Body */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.6, 8]} />
          <meshStandardMaterial color="#3a86ff" />
        </mesh>
        
        {/* Head */}
        <mesh position={[0, 0.4, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#ffbe0b" />
        </mesh>
        
        {/* Arms */}
        <mesh position={[0.2, 0.1, -0.1]} rotation={[0, -0.2, -Math.PI/4]}>
          <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
          <meshStandardMaterial color="#3a86ff" />
        </mesh>
        <mesh position={[-0.2, 0.1, -0.1]} rotation={[0, 0.2, Math.PI/4]}>
          <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
          <meshStandardMaterial color="#3a86ff" />
        </mesh>
        
        {/* Legs slightly apart */}
        <mesh position={[0.1, -0.4, 0]} rotation={[0.1, 0, 0.05]}>
          <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
          <meshStandardMaterial color="#3a86ff" />
        </mesh>
        <mesh position={[-0.1, -0.4, 0]} rotation={[0.1, 0, -0.05]}>
          <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
          <meshStandardMaterial color="#3a86ff" />
        </mesh>
      </group>
      
      {/* Pee stream animation */}
      <group ref={streamRef}>
        {streamPoints.map((point, index) => (
          <mesh key={`stream-${index}`} position={point}>
            <sphereGeometry args={[0.025 - index * 0.001, 8, 8]} />
            <meshStandardMaterial 
              color="#f1e9b9" 
              transparent 
              opacity={0.9 - (index / streamPoints.length) * 0.3} 
            />
          </mesh>
        ))}
      </group>
      
      {/* Puddle at bottom of urinal */}
      <mesh position={[0, -0.15, -0.85]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.2, 32]} />
        <meshStandardMaterial color="#f1e9b9" transparent opacity={0.7} />
      </mesh>
    </group>
  );
};

export default BathroomScene;
