'use client';

import React, { Suspense, useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, ContactShadows, OrbitControls } from '@react-three/drei';
import { MeshPhongMaterial } from 'three';

// Preload the model
useGLTF.preload('/models/gltf/graces-draco2.glb');

// Interactive statue model - allows rotation and interaction
function InteractiveGracesModel() {
  const { scene } = useGLTF('/models/gltf/graces-draco2.glb');
  const meshRef = useRef<any>();
  
  React.useEffect(() => {
    // Clone the scene to avoid conflicts with the main statue
    const clonedScene = scene.clone();
    
    // Apply material modifications
    clonedScene.traverse((obj: any) => {
      if (obj.isMesh) {
        const oldMaterial = obj.material;
        obj.material = new MeshPhongMaterial({
          shininess: 45,
          color: oldMaterial.color || 0xffffff,
          map: oldMaterial.map || null,
          normalMap: oldMaterial.normalMap || null,
          transparent: oldMaterial.transparent || false,
          opacity: oldMaterial.opacity || 1
        });
      }
    });
    
    // Set scale and position for the interactive statue
    clonedScene.scale.set(0.8, 0.8, 0.8);
    clonedScene.position.set(0, -1.2, 0);
    
    if (meshRef.current) {
      meshRef.current.clear();
      meshRef.current.add(clonedScene);
    }
  }, [scene]);

  // Subtle rotation animation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return <group ref={meshRef} />;
}

// Animated lights with mouse tracking - same as main statue
function AnimatedLights() {
  const lightRef = useRef<any>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  
  useFrame((state, delta) => {
    if (lightRef.current) {
      const parallaxX = cursor.x;
      const parallaxY = cursor.y;
      
      // Same parallax calculations as main statue
      lightRef.current.position.y -= (parallaxY * 9 + lightRef.current.position.y - 2) * delta;
      lightRef.current.position.x += (parallaxX * 8 - lightRef.current.position.x) * 2 * delta;
      lightRef.current.intensity = 2.7;
    }
  });

  // Mouse tracking - responds to mouse position over the interactive statue area
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Get the interactive statue container bounds
      const container = document.querySelector('.interactive-statue-container');
      if (container) {
        const rect = container.getBoundingClientRect();
        // Check if mouse is within the interactive statue area
        if (event.clientX >= rect.left && event.clientX <= rect.right &&
            event.clientY >= rect.top && event.clientY <= rect.bottom) {
          // Calculate relative position within the statue container
          setCursor({
            x: (event.clientX - rect.left) / rect.width - 0.5,
            y: (event.clientY - rect.top) / rect.height - 0.5
          });
        }
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <ambientLight intensity={0.08} />
      <directionalLight 
        position={[-100, 0, -100]} 
        intensity={0.08}
        color="#435c72"
        castShadow 
      />
      <pointLight 
        ref={lightRef}
        position={[30, 3, 1.8]} 
        intensity={2.7}
        distance={6}
        decay={2}
        color="#88b2d9"
      />
    </>
  );
}

export default function InteractiveStatue() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="interactive-statue-container">
      <Canvas
        camera={{ 
          position: [0, 0, 5], 
          fov: 45,
          near: 0.1,
          far: 1000 
        }}
        className="interactive-canvas"
        gl={{ 
          antialias: true, 
          alpha: true,
          preserveDrawingBuffer: true 
        }}
        onCreated={() => setIsLoading(false)}
      >
        <AnimatedLights />
        
        <Suspense fallback={null}>
          <InteractiveGracesModel />
          <ContactShadows 
            position={[0, -1.8, 0]} 
            opacity={0.2}
            scale={15} 
            blur={2.5}
            color="#000000"
          />
        </Suspense>
        
        <OrbitControls 
          enablePan={false}
          enableZoom={false}
          enableRotate={true}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI - Math.PI / 6}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />
      </Canvas>
      
      {isLoading && (
        <div className="interactive-loading">
          <div className="loading-spinner"></div>
          <p>Loading Interactive Statue...</p>
        </div>
      )}
    </div>
  );
}
