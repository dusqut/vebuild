'use client';

import React, { Suspense, useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, ContactShadows, OrbitControls } from '@react-three/drei';
import { MeshPhongMaterial } from 'three';

// DO NOT preload the model here to avoid conflicts
// useGLTF.preload('/models/gltf/graces-draco2.glb');

// Interactive statue model - loads a fresh instance
function InteractiveGracesModel() {
  const groupRef = useRef<any>();
  const gltf = useGLTF('/models/gltf/graces-draco2.glb');
  const [clonedScene, setClonedScene] = useState<any>(null);
  React.useEffect(() => {
    if (gltf?.scene) {
      // Create a deep clone of the scene to avoid conflicts
      const clone = gltf.scene.clone(true);
      
      // Apply materials to the cloned scene
      clone.traverse((obj: any) => {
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
      
      setClonedScene(clone);
    }
  }, [gltf.scene]);
  // Subtle rotation animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  if (!clonedScene) {
    return (
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="red" />
      </mesh>
    );
  }
  return (
    <group 
      ref={groupRef} 
      scale={[2,2,2]} 
      position={[1.5, -3.2, 0.5]}
      rotation={[-Math.PI / 8, Math.PI / 4, 0]} // [x, y, z] rotation in radians
    >
      <primitive object={clonedScene} />
    </group>
  );
}

// Animated lights with mouse tracking - exact same as main statue
function AnimatedLights() {
  const lightRef = useRef<any>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  
  useFrame((state, delta) => {
    if (lightRef.current) {
      const parallaxX = cursor.x;
      const parallaxY = cursor.y;
      
      // EXACT original parallax calculations from main statue
      lightRef.current.position.y -= (parallaxY * 9 + lightRef.current.position.y - 2) * delta;
      lightRef.current.position.x += (parallaxX * 8 - lightRef.current.position.x) * 2 * delta;
      lightRef.current.intensity = 2.7;
    }
  });

  // Mouse tracking - EXACT original cursor calculation (global window tracking)
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // EXACT original calculations: cursor.x = event.clientX / window.innerWidth -0.5
      setCursor({
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Original lighting intensity - exact original values */}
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
    <div className="interactive-statue-container">      <Canvas
        camera={{ 
          position: [0, 0, 6], 
          fov: 50,
          near: 0.1,
          far: 1000 
        }}
        className="interactive-canvas"
        style={{ width: '100%', height: '100%', display: 'block' }}
        gl={{ 
          antialias: true, 
          alpha: true,
          preserveDrawingBuffer: true 
        }}        onCreated={() => setIsLoading(false)}
      >
        <AnimatedLights />        <Suspense fallback={null}>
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
          enableRotate={false}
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
