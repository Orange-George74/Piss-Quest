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
  
  // Create a pee stream animation
  const streamRef = useRef<THREE.Group>(null);
  
  // Create and animate the stream
  useEffect(() => {
    const streamPoints = [];
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.25, 0.3),  // Starting from player position
      new THREE.Vector3(0, -0.3, 0.1),   // Curve downward
      new THREE.Vector3(0, -0.35, -0.3), // Curve toward urinal
      new THREE.Vector3(0, -0.38, -0.5), // Ending in urinal
    ]);
    
    // Create points along the curve
    const numPoints = 15;
    for (let i = 0; i <= numPoints; i++) {
      streamPoints.push(curve.getPoint(i / numPoints));
    }
    
    // Create spheres for the stream
    if (streamRef.current) {
      // Clear any existing children
      while (streamRef.current.children.length > 0) {
        streamRef.current.remove(streamRef.current.children[0]);
      }
      
      // Add new stream elements
      streamPoints.forEach((point, i) => {
        const size = 0.018 - (i * 0.001); // Gradually smaller
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(size, 8, 8),
          new THREE.MeshStandardMaterial({
            color: '#f1e9b9',
            transparent: true,
            opacity: 0.9 - (i / numPoints) * 0.3
          })
        );
        sphere.position.copy(point);
        sphere.userData.originalPosition = point.clone();
        sphere.userData.randomOffset = Math.random() * 10;
        streamRef.current?.add(sphere);
      });
    }
  }, []);
  
  // Update stream animation
  const streamAnimation = (time: number) => {
    if (streamRef.current) {
      // Apply wobble to each droplet in the stream
      streamRef.current.children.forEach((child, i) => {
        if (i > 2) { // Don't animate the first few segments close to the "source"
          const mesh = child as THREE.Mesh;
          const wobbleAmount = 0.002 + (i * 0.0002); // More wobble further from source
          const wobbleSpeed = 10 + (i * 0.5);
          
          // Get original position
          const original = mesh.userData.originalPosition as THREE.Vector3;
          if (original) {
            const offset = mesh.userData.randomOffset || 0;
            
            // Apply the wobble
            mesh.position.x = original.x + Math.sin(time * wobbleSpeed + offset) * wobbleAmount * i;
            mesh.position.z = original.z + Math.cos(time * wobbleSpeed + offset + 1.5) * wobbleAmount * i;
          }
        }
      });
    }
  };
  
  // Use frame loop for animation
  useEffect(() => {
    let frameId: number;
    let startTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const elapsed = (now - startTime) / 1000;
      streamAnimation(elapsed);
      frameId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      cancelAnimationFrame(frameId);
    };
  }, []);
  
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
        position={[0, 0, -0.7]} 
        rotation={[0, Math.PI, 0]}
      />
      
      {/* Fallback urinal if model fails to load */}
      {modelError && (
        <group position={[0, 0, -0.7]}>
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
        </group>
      )}
      
      {/* Player's feet/shoes visible at bottom of view */}
      <group position={[0, -0.58, 0.3]}>
        {/* Left shoe */}
        <mesh position={[-0.1, 0, 0]} rotation={[0, 0.2, 0]}>
          <boxGeometry args={[0.1, 0.05, 0.2]} />
          <meshStandardMaterial color="#854D0E" /> {/* Brown shoe color */}
        </mesh>
        
        {/* Right shoe */}
        <mesh position={[0.1, 0, 0]} rotation={[0, -0.2, 0]}>
          <boxGeometry args={[0.1, 0.05, 0.2]} />
          <meshStandardMaterial color="#854D0E" /> {/* Brown shoe color */}
        </mesh>
      </group>
      
      {/* Player's hand visible at bottom-right */}
      <group position={[0.25, -0.3, 0.3]}>
        <mesh>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color="#FFCBA4" /> {/* Skin color */}
        </mesh>
      </group>
      
      {/* Pee stream animation */}
      <group ref={streamRef} />
      
      {/* Small puddle at bottom of urinal */}
      <mesh position={[0, -0.36, -0.65]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.12, 32]} />
        <meshStandardMaterial color="#f1e9b9" transparent opacity={0.4} />
      </mesh>
    </group>
  );
};

export default BathroomScene;
