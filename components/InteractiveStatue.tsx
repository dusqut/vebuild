'use client';

import React, { Suspense, useState, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, ContactShadows } from '@react-three/drei';
import { MeshPhongMaterial, Vector3, Color } from 'three';
import * as TWEEN from '@tweenjs/tween.js';
import WebGLErrorBoundary from './WebGLErrorBoundary';

// Camera Animation Hook
function CameraAnimator({ targetPosition, targetRotation }: { 
  targetPosition: [number, number, number]; 
  targetRotation: [number, number, number] 
}) {
  const { camera } = useThree();
  useEffect(() => {    // Animate camera position
    new TWEEN.Tween(camera.position)
      .to(new Vector3(...targetPosition), 1800)
      .easing(TWEEN.Easing.Quadratic.InOut)
      .start();

    // Animate camera rotation
    new TWEEN.Tween(camera.rotation)
      .to({ x: targetRotation[0], y: targetRotation[1], z: targetRotation[2] }, 1800)
      .easing(TWEEN.Easing.Quadratic.InOut)
      .start();
  }, [targetPosition, targetRotation, camera]);  useFrame(() => {
    TWEEN.update();
  });

  return null;
}

// DO NOT preload the model here to avoid conflicts
// useGLTF.preload('/models/gltf/graces-draco2.glb');

// Interactive statue model - matches original implementation exactly
function InteractiveGracesModel() {
  const { scene } = useGLTF('/models/gltf/graces-draco2.glb');
  const clonedSceneRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);
    useEffect(() => {
    if (!scene) {
      console.log('InteractiveGracesModel: Scene not yet loaded');
      return;
    }
    
    console.log('InteractiveGracesModel: Starting to load...');
    try {
      // Clone the scene to avoid conflicts with ThreeJSClient component
      const clonedScene = scene.clone();
      clonedScene.name = 'InteractiveStatueScene'; // Add unique name
      clonedSceneRef.current = clonedScene;
      
      // Apply material modifications exactly like original - replace with MeshPhongMaterial
      clonedScene.traverse((obj: any) => {
        if (obj.isMesh) {
          const oldMaterial = obj.material;
          // Create new MeshPhongMaterial with same properties but lower shininess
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

      // Set the proper scale and position to match original - no rotation animation
      clonedScene.scale.set(1.3, 1.3, 1.3);
      clonedScene.position.set(0, -1.8, 0);
        console.log('InteractiveGracesModel: Model loaded and positioned successfully');
      setIsReady(true);
    } catch (err) {
      console.error('InteractiveGracesModel: Error processing model:', err);
    }
    
    return () => {
      // Cleanup cloned scene
      if (clonedSceneRef.current) {
        clonedSceneRef.current.traverse((obj: any) => {
          if (obj.isMesh) {
            if (obj.material.dispose) obj.material.dispose();
            if (obj.geometry.dispose) obj.geometry.dispose();
          }        });
      }
    };
  }, [scene]);

  // Return the cloned model only when ready
  return isReady && clonedSceneRef.current ? <primitive object={clonedSceneRef.current} /> : null;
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

export default function InteractiveStatue({ selectedService }: { selectedService: 'design' | 'development' | 'innovation' }) {
  const [isLoading, setIsLoading] = useState(true);
  const [cameraPosition, setCameraPosition] = useState<[number, number, number]>([1.9, 2.7, 2.7]);
  const [cameraRotation, setCameraRotation] = useState<[number, number, number]>([0, 1.1, 0]);
  const [shouldBeVisible, setShouldBeVisible] = useState(false);
  
  // Debug log to ensure component is rendering
  useEffect(() => {
    console.log('InteractiveStatue component mounted with service:', selectedService);
  }, [selectedService]);

  // Check if second statue should be visible based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const firstSectionHeight = window.innerHeight + 20;
      
      // Show second statue when scrolled past 50% of first section
      const visible = scrollY >= firstSectionHeight * 0.5;
      console.log('Second statue visibility:', { scrollY, firstSectionHeight, visible });
      setShouldBeVisible(visible);
    };

    // Initial check
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle service selection - match original implementation exactly
  useEffect(() => {
    console.log('Switching to service:', selectedService);
    let position: [number, number, number];
    let rotation: [number, number, number];
      switch (selectedService) {
      case 'design':
        // Right Grace - EXACT original values
        position = [1.9, 2.7, 2.7];
        rotation = [0, 1.1, 0];
        break;
      case 'development':
        // Center Grace - EXACT original values  
        position = [0.95, 3.4, 3.4];
        rotation = [0, 0.1, 0];
        break;
      case 'innovation':
        // Left Grace - EXACT original values
        position = [-0.95, 2.7, 3.4];
        rotation = [0, -0.5, 0];
        break;
      default:
        position = [1.9, 2.7, 2.7];
        rotation = [0, 1.1, 0];
    }
    
    setCameraPosition(position);
    setCameraRotation(rotation);  }, [selectedService]);

  // Only render when visible
  if (!shouldBeVisible) {
    return null;
  }  return (
    <div style={{ 
      position: 'absolute', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100%',
      zIndex: 1 // Behind the text content (z-index: 2)
    }}>
      
      <WebGLErrorBoundary
        fallback={
          <div className="webgl-error" style={{ height: '100%' }}>
            <div className="webgl-error-content">
              <h2>Interactive View Unavailable</h2>
              <p>Your browser doesn't support WebGL, which is needed for this interactive view.</p>
            </div>
          </div>
        }
      >
        <Canvas
          camera={{ 
            position: cameraPosition, 
            fov: 35,
            near: 0.1,
            far: 1000 
          }}
          className="interactive-canvas"        
          style={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%', 
            height: '100%', 
            display: 'block',
            pointerEvents: 'none' // Allow touch and scroll to pass through freely
          }}
          gl={{ 
            antialias: true, 
            alpha: false,
            preserveDrawingBuffer: true,
            outputColorSpace: 'srgb',
            powerPreference: 'high-performance',
            failIfMajorPerformanceCaveat: false // Allow WebGL to run in software mode if hardware acceleration isn't available
          }}onCreated={(state) => {
          console.log('InteractiveStatue Canvas created successfully');
          console.log('Canvas state:', state);
          setIsLoading(false);
          state.scene.background = new Color('#141414');
          state.camera.rotation.set(...cameraRotation);
          console.log('Camera set to:', cameraPosition, cameraRotation);
        }}
      >        <CameraAnimator targetPosition={cameraPosition} targetRotation={cameraRotation} />
        <AnimatedLights />
        
        <Suspense fallback={null}>
          <InteractiveGracesModel />
          <ContactShadows 
            position={[0, -1.8, 0]} 
            opacity={0.15}
            scale={10} 
            blur={2.0}
            color="#000000"
          />        </Suspense>
      </Canvas>
      </WebGLErrorBoundary>
      
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'rgba(0,0,0,0.8)',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          zIndex: 10
        }}>
          <div className="loading-spinner"></div>
          <p>Loading Interactive Statue...</p>
        </div>
      )}
    </div>
  );
}
