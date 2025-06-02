'use client';

import React, { Suspense, useState, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, ContactShadows } from '@react-three/drei';
import { MeshPhongMaterial, Vector3 } from 'three';
import * as TWEEN from '@tweenjs/tween.js';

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
  
  useEffect(() => {
    // Clone the scene to avoid conflicts with ThreeJSClient component
    const clonedScene = scene.clone();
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
    
    return () => {
      // Cleanup cloned scene
      if (clonedSceneRef.current) {
        clonedSceneRef.current.traverse((obj: any) => {
          if (obj.isMesh) {
            if (obj.material.dispose) obj.material.dispose();
            if (obj.geometry.dispose) obj.geometry.dispose();
          }
        });
      }
    };
  }, [scene]);

  // Return the cloned model
  return clonedSceneRef.current ? <primitive object={clonedSceneRef.current} /> : null;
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

export default function InteractiveStatue({ selectedGoddess }: { selectedGoddess: 'aglaea' | 'thalia' | 'euphre' }) {
  const [isLoading, setIsLoading] = useState(true);
  const [cameraPosition, setCameraPosition] = useState<[number, number, number]>([1.9, 2.7, 2.7]);
  const [cameraRotation, setCameraRotation] = useState<[number, number, number]>([0, 1.1, 0]);

  // Handle goddess selection - match original implementation exactly
  useEffect(() => {
    let position: [number, number, number];
    let rotation: [number, number, number];
    
    switch (selectedGoddess) {
      case 'aglaea':
        // Right Grace - EXACT original values
        position = [1.9, 2.7, 2.7];
        rotation = [0, 1.1, 0];
        break;
      case 'thalia':
        // Center Grace - EXACT original values  
        position = [0.95, 3.4, 3.4];
        rotation = [0, 0.1, 0];
        break;
      case 'euphre':
        // Left Grace - EXACT original values
        position = [-0.95, 2.7, 3.4];
        rotation = [0, -0.5, 0];
        break;
      default:
        position = [1.9, 2.7, 2.7];
        rotation = [0, 1.1, 0];
    }
    
    setCameraPosition(position);
    setCameraRotation(rotation);
  }, [selectedGoddess]);
  useEffect(() => {
    const handleGoddessClick = (goddessId: string, content: string, position: [number, number, number], rotation: [number, number, number]) => {
      // Update content - using 'content' id like original
      const contentElement = document.getElementById('content');
      if (contentElement) {
        contentElement.textContent = content;
      }

      // Update active state - remove goddess-item class names
      document.querySelectorAll('.second-container > ul > li').forEach(item => item.classList.remove('active'));
      document.getElementById(goddessId)?.classList.add('active');

      // Update camera
      setCameraPosition(position);
      setCameraRotation(rotation);
    };

    // Add event listeners - match original exactly
    const aglaeaElement = document.getElementById('aglaea');
    const thaliaElement = document.getElementById('thalia');
    const euphreElement = document.getElementById('euphre');

    const aglaeaHandler = () => handleGoddessClick(
      'aglaea',
      'She was venerated as the goddess of beauty, splendor, glory, magnificence, and adornment. She is the youngest of the Charites according to Hesiod. Aglaea is one of three daughters of Zeus and either the Oceanid Eurynome, or of Eunomia, the goddess of good order and lawful conduct.',
      [1.9, 2.7, 2.7],
      [0, 1.1, 0]
    );

    const thaliaHandler = () => handleGoddessClick(
      'thalia',
      'Thalia, in Greek religion, one of the nine Muses, patron of comedy; also, according to the Greek poet Hesiod, a Grace (one of a group of goddesses of fertility). She is the mother of the Corybantes, celebrants of the Great Mother of the Gods, Cybele, the father being Apollo, a god related to music and dance. In her hands she carried the comic mask and the shepherd\'s staff.',
      [-0.9, 3.1, 2.6],
      [0, -0.1, 0]
    );

    const euphreHandler = () => handleGoddessClick(
      'euphre',
      'Euphrosyne is a Goddess of Good Cheer, Joy and Mirth. Her name is the female version of a Greek word euphrosynos, which means "merriment". The Greek poet Pindar states that these goddesses were created to fill the world with pleasant moments and good will. Usually the Charites attended the goddess of beauty Aphrodite.',
      [-0.4, 2.7, 1.9],
      [0, -0.6, 0]
    );

    aglaeaElement?.addEventListener('click', aglaeaHandler);
    thaliaElement?.addEventListener('click', thaliaHandler);
    euphreElement?.addEventListener('click', euphreHandler);

    return () => {
      aglaeaElement?.removeEventListener('click', aglaeaHandler);
      thaliaElement?.removeEventListener('click', thaliaHandler);
      euphreElement?.removeEventListener('click', euphreHandler);
    };
  }, []);  return (
    <>
      <Canvas
        camera={{ 
          position: cameraPosition, 
          fov: 35,
          near: 0.1,
          far: 1000 
        }}
        className="interactive-canvas"
        style={{ width: '100%', height: '100%', display: 'block' }}
        gl={{ 
          antialias: true, 
          alpha: true,
          preserveDrawingBuffer: true 
        }}
        onCreated={(state) => {
          setIsLoading(false);
          state.camera.rotation.set(...cameraRotation);
        }}
      >
        <CameraAnimator targetPosition={cameraPosition} targetRotation={cameraRotation} />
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
      
      {isLoading && (
        <div className="interactive-loading">
          <div className="loading-spinner"></div>
          <p>Loading Interactive Statue...</p>
        </div>
      )}
    </>
  );
}
