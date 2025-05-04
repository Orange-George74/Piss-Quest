import React, { useRef } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three/src/loaders/TextureLoader.js';
import * as THREE from 'three';
import { OrbitControls } from '@react-three/drei';

/**
 * A simplified version of the bathroom scene for use as a menu background
 * This creates visual consistency between the menu and gameplay
 */
const BathroomScene: React.FC = () => {
  // Load graffiti textures
  const graffitiTextures = [
    useLoader(TextureLoader, '/images/graffiti/1.png'),
    useLoader(TextureLoader, '/images/graffiti/2.png'),
    useLoader(TextureLoader, '/images/graffiti/3.png'),
    useLoader(TextureLoader, '/images/graffiti/4.png'),
    useLoader(TextureLoader, '/images/graffiti/5.png'),
    useLoader(TextureLoader, '/images/graffiti/6.png'),
  ];
  
  // Load our new graffiti images
  const manGraffiti = useLoader(TextureLoader, '/images/man.png');
  const toiletGraffiti = useLoader(TextureLoader, '/images/toilet.png');
  
  // Load beer bottle textures
  const beerTextures = [
    useLoader(TextureLoader, '/images/props/beer-1.png'),
    useLoader(TextureLoader, '/images/props/beer-2.png'),
    useLoader(TextureLoader, '/images/props/beer-3.png'),
  ];

  return (
    <group>
      {/* Simplified lighting for the menu background */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[1, 3, 1]} intensity={1.2} />
      
      {/* Bathroom walls and floor with blue tiles just like in game */}
      <group>
        {/* Back wall with blue tiling */}
        <mesh position={[0, 0.8, -0.8]} receiveShadow>
          <planeGeometry args={[3, 2.5]} />
          <meshStandardMaterial color="#3a8eb9" /> {/* Blue color from gameplay */}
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
        
        {/* Graffiti on walls - same placement as in game */}
        
        {/* Graffiti 1 - "INTERN WAS HERE" orange splash */}
        <mesh position={[-0.6, 0.4, -0.78]} rotation={[0, 0, -0.05]}>
          <planeGeometry args={[0.3, 0.2]} />
          <meshBasicMaterial 
            map={graffitiTextures[0]} 
            transparent={true} 
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* Graffiti 2 - "MACHINE GUN ZOEY" */}
        <mesh position={[0.65, 0.65, -0.75]} rotation={[0, 0, 0.05]}>
          <planeGeometry args={[0.60, 0.30]} />
          <meshBasicMaterial 
            map={graffitiTextures[1]} 
            transparent={true} 
            depthWrite={false}
            side={THREE.DoubleSide}
            opacity={1.0}
            color={"#ffffff"}
          />
        </mesh>
        
        {/* Graffiti 3 - "WTF AM I DOING..." */}
        <mesh position={[0, 0.35, -0.75]} rotation={[0, 0, 0]}>
          <planeGeometry args={[0.8, 0.5]} />
          <meshBasicMaterial 
            map={graffitiTextures[2]} 
            transparent={true} 
            depthWrite={false}
            side={THREE.DoubleSide}
            opacity={1.0}
            color={"#ffffff"}
          />
        </mesh>
        
        {/* Graffiti 4 - "Smile" */}
        <mesh position={[0.5, 0.4, -0.78]} rotation={[0, 0, 0]}>
          <planeGeometry args={[0.288, 0.288]} />
          <meshBasicMaterial 
            map={graffitiTextures[3]} 
            transparent={true} 
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* Graffiti 5 - "G74" */}
        <mesh position={[-0.55, 0.1, -0.78]} rotation={[0, 0, 0.1]}>
          <planeGeometry args={[0.1, 0.07]} />
          <meshBasicMaterial 
            map={graffitiTextures[4]} 
            transparent={true} 
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* Graffiti 6 - "MY HARDEST HIT" */}
        <mesh position={[-0.5, 0.8, -0.77]} rotation={[0, 0, 0]}>
          <planeGeometry args={[0.36, 0.24]} />
          <meshBasicMaterial 
            map={graffitiTextures[5]} 
            transparent={true} 
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* New Graffiti - Man image - left of the smiley graffiti */}
        <mesh position={[-0.8, 0.5, -0.77]} rotation={[0, 0, 0]}>
          <planeGeometry args={[0.35, 0.35]} />
          <meshBasicMaterial 
            map={manGraffiti} 
            transparent={true} 
            depthWrite={false}
            side={THREE.DoubleSide}
            opacity={1.0}
          />
        </mesh>
        
        {/* New Graffiti - Toilet image - right of the "INTERN WAS HERE" graffiti */}
        <mesh position={[0.8, 0.35, -0.77]} rotation={[0, 0, 0]}>
          <planeGeometry args={[0.35, 0.5]} />
          <meshBasicMaterial 
            map={toiletGraffiti} 
            transparent={true} 
            depthWrite={false}
            side={THREE.DoubleSide}
            opacity={1.0}
          />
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
        
        {/* Beer bottles - showing the "after a few beers" theme */}
        
        {/* Standing beer bottles - row of bottles */}
        <mesh position={[-1.1, -0.45, -0.2]} rotation={[0, 0.2, 0]}>
          <planeGeometry args={[0.125, 0.25]} />
          <meshBasicMaterial 
            map={beerTextures[0]} 
            transparent={true}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        <mesh position={[-0.8, -0.45, -0.25]} rotation={[0, 0.1, 0]}>
          <planeGeometry args={[0.125, 0.25]} />
          <meshBasicMaterial 
            map={beerTextures[0]} 
            transparent={true}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        <mesh position={[-0.5, -0.45, -0.3]} rotation={[0, -0.1, 0]}>
          <planeGeometry args={[0.125, 0.25]} />
          <meshBasicMaterial 
            map={beerTextures[0]} 
            transparent={true}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        <mesh position={[-0.2, -0.45, -0.28]} rotation={[0, 0.15, 0]}>
          <planeGeometry args={[0.125, 0.25]} />
          <meshBasicMaterial 
            map={beerTextures[0]} 
            transparent={true}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* Removed fallen and spilled bottles */}
      </group>
    </group>
  );
};

// The component that will be used in the menu
const BathroomBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 1], fov: 60 }}
        gl={{ 
          antialias: true,
          alpha: true
        }}
        style={{ background: 'transparent' }}
      >
        <React.Suspense fallback={null}>
          <BathroomScene />
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            enableRotate={false}
            autoRotate={false}
          />
        </React.Suspense>
      </Canvas>
    </div>
  );
};

export default BathroomBackground;