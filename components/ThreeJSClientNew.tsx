'use client';

import React, { Suspense, useState, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, ContactShadows } from '@react-three/drei';
import { Group, Vector3, Color, MeshPhongMaterial } from 'three';
import * as TWEEN from '@tweenjs/tween.js';

// Initialize Draco decoder path and preload model
if (typeof window !== 'undefined') {
  useGLTF.setDecoderPath('/draco/');
}

// Preload the model for better performance
useGLTF.preload('/models/gltf/graces-draco2.glb');

function GracesModel() {
  const { scene } = useGLTF('/models/gltf/graces-draco2.glb');
  const groupRef = useRef<Group>(null);
  
  useEffect(() => {
    
    // Apply material modifications exactly like original - replace with MeshPhongMaterial
    scene.traverse((obj: any) => {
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
        // Dispose old material to prevent memory leaks
        if (oldMaterial.dispose) {
          oldMaterial.dispose();
        }
      }
    });

    // Set the proper scale and position to match original
    if (groupRef.current) {
      groupRef.current.scale.set(1.2, 1.2, 1.2);      groupRef.current.position.set(0, -1.2, 0);
    }
  }, [scene]);
  
  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

function CameraController({ selectedGrace, onIntroComplete }: { selectedGrace: string | null, onIntroComplete: () => void }) {
  const { camera } = useThree();
  const cameraGroupRef = useRef<Group>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [introPlayed, setIntroPlayed] = useState(false);

  // Camera positions for each grace - exact from original
  const cameraPositions = {
    aglaea: { position: new Vector3(1.9, 2.7, 2.7), target: new Vector3(0, 0, 0) },
    thalia: { position: new Vector3(-0.9, 3.1, 2.6), target: new Vector3(0, 0, 0) },
    euphrosyne: { position: new Vector3(-0.4, 2.7, 1.9), target: new Vector3(0, 0, 0) }
  };

  useFrame((state, delta) => {
    // Update TWEEN animations
    TWEEN.update();

    // Camera parallax matching original - NO ORBITING, just parallax movement:
    // cameraGroup.position.z -= (parallaxY/3 + cameraGroup.position.z) * 2 * deltaTime
    // cameraGroup.position.x += (parallaxX/3 - cameraGroup.position.x) * 2 * deltaTime
    if (cameraGroupRef.current && introPlayed) {
      const parallaxX = cursor.x;
      const parallaxY = cursor.y;
      
      // Apply subtle parallax effect to camera position
      const targetX = parallaxX * 0.5;
      const targetY = parallaxY * 0.3;
      
      camera.position.x += (targetX - camera.position.x) * delta * 2;
      camera.position.y += (targetY - camera.position.y) * delta * 2;
    }
  });

  // Intro animation - exact from original
  useEffect(() => {
    if (!introPlayed) {
      // Set initial position and animate to final position
      camera.position.set(0, 4, 2.7);
      
      new TWEEN.Tween(camera.position)
        .to({ x: 0, y: 2.4, z: 8.8 }, 3500)
        .easing(TWEEN.Easing.Quadratic.InOut)
        .start()
        .onComplete(() => {
          setIntroPlayed(true);
          onIntroComplete();
        });
    }
  }, [camera, introPlayed, onIntroComplete]);

  // Grace selection animation
  useEffect(() => {
    if (selectedGrace && selectedGrace in cameraPositions && introPlayed) {
      const { position, target } = cameraPositions[selectedGrace as keyof typeof cameraPositions];
      
      // Animate camera to grace position - using lookAt like original
      new TWEEN.Tween(camera.position)
        .to(position, 1800)
        .easing(TWEEN.Easing.Quadratic.InOut)
        .start()
        .onComplete(() => {
          camera.lookAt(target);
        });
    } else if (!selectedGrace && introPlayed) {
      // Return to default position
      new TWEEN.Tween(camera.position)
        .to({ x: 0, y: 2.4, z: 8.8 }, 1800)
        .easing(TWEEN.Easing.Quadratic.InOut)
        .start()
        .onComplete(() => {
          camera.lookAt(0, 0, 0);
        });
    }
  }, [selectedGrace, camera, introPlayed]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setCursor({
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <group ref={cameraGroupRef}>
      {/* Camera group for parallax effect */}
    </group>
  );
}

function AnimatedLights() {
  const lightRef = useRef<any>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  
  useFrame((state, delta) => {
    if (lightRef.current) {
      const parallaxX = cursor.x;
      const parallaxY = cursor.y;
      
      // Match original parallax calculations exactly:
      // fillLight.position.y -= ( parallaxY *9 + fillLight.position.y -2) * deltaTime
      // fillLight.position.x += (parallaxX *8 - fillLight.position.x) * 2 * deltaTime
      lightRef.current.position.y -= (parallaxY * 9 + lightRef.current.position.y - 2) * delta;
      lightRef.current.position.x += (parallaxX * 8 - lightRef.current.position.x) * 2 * delta;
      
      // Original doesn't have dynamic intensity - keep it constant at 2.7
      lightRef.current.intensity = 2.7;
    }
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setCursor({
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Removed ambient light to match original - only directional and point lights */}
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
        distance={4}
        decay={3}
        color="#88b2d9"
      />
    </>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="#666" />
    </mesh>
  );
}

function Scene({ selectedGrace, onIntroComplete }: { selectedGrace: string | null, onIntroComplete: () => void }) {
  return (
    <>
      <AnimatedLights />
      <CameraController selectedGrace={selectedGrace} onIntroComplete={onIntroComplete} />
      <Suspense fallback={<LoadingFallback />}>
        <GracesModel />
        <ContactShadows 
          position={[0, -2, 0]} 
          opacity={0.4} 
          scale={15} 
          blur={2.5}
          color="#000000"
        />
      </Suspense>
      {/* NO OrbitControls - original uses custom parallax only */}
    </>
  );
}

export default function ThreeJSClient() {
  const [selectedGrace, setSelectedGrace] = useState<string | null>(null);
  const [introComplete, setIntroComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  const graces = [
    { 
      name: 'aglaea', 
      title: 'Aglaea', 
      subtitle: 'Grace of Beauty', 
      description: 'She was venerated as the goddess of beauty, splendor, glory, magnificence, and adornment. She is the youngest of the Charites according to Hesiod. Aglaea is one of three daughters of Zeus and either the Oceanid Eurynome, or of Eunomia, the goddess of good order and lawful conduct.' 
    },
    { 
      name: 'thalia', 
      title: 'Thalia', 
      subtitle: 'Grace of Good Cheer', 
      description: 'Thalia, in Greek religion, one of the nine Muses, patron of comedy; also, according to the Greek poet Hesiod, a Grace (one of a group of goddesses of fertility). She is the mother of the Corybantes, celebrants of the Great Mother of the Gods, Cybele, the father being Apollo, a god related to music and dance. In her hands she carried the comic mask and the shepherd\'s staff.' 
    },
    { 
      name: 'euphrosyne', 
      title: 'Euphrosyne', 
      subtitle: 'Grace of Mirth', 
      description: 'Euphrosyne is a Goddess of Good Cheer, Joy and Mirth. Her name is the female version of a Greek word euphrosynos, which means "merriment". The Greek poet Pindar states that these goddesses were created to fill the world with pleasant moments and good will. Usually the Charites attended the goddess of beauty Aphrodite.' 
    }
  ];

  // Handle loading completion - simulate the original loading experience
  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 second loading time

    return () => clearTimeout(loadingTimer);
  }, []);

  return (
    <>
      {/* Loading Screen - exact replica from original */}
      {loading && (
        <div id="loading-screen">
          <div className="loading-spinner">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
          <div className="loading-text">Loading Three Graces</div>
        </div>
      )}

      <div id="canvas-container">
        <Canvas 
          className="webgl"
          camera={{ position: [0, 2, 5], fov: 35 }}
          shadows
          dpr={[1, 2]}
          performance={{ min: 0.5 }}
          gl={{ 
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true,
            outputColorSpace: 'srgb',
            powerPreference: 'high-performance',
            stencil: false,
            depth: true
          }}
        >
          <Scene selectedGrace={selectedGrace} onIntroComplete={() => setIntroComplete(true)} />
        </Canvas>

        {/* Header - exact replica from original */}
        <header className={introComplete ? 'show' : ''}>
          <div className="logo">The Three Graces</div>
          <div className="subtitle">Interactive 3D Experience</div>
        </header>
        
        {/* Navigation - exact replica from original */}
        <div className={`nav-container ${introComplete ? 'show' : ''}`}>
          <div className="grace-nav">
            {graces.map((grace) => (
              <button
                key={grace.name}
                onClick={() => setSelectedGrace(selectedGrace === grace.name ? null : grace.name)}
                className={`grace-btn magnetic ${
                  selectedGrace === grace.name ? 'active' : ''
                }`}
              >
                <div className="title">{grace.title}</div>
                <div className="subtitle">{grace.subtitle}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Info Panel - exact replica from original */}
        <div className={`info-panel ${selectedGrace ? 'show' : ''}`}>
          <button
            className="close-btn"
            onClick={() => setSelectedGrace(null)}
          >
            ×
          </button>
          {graces.map((grace) => 
            selectedGrace === grace.name && (
              <div key={grace.name}>
                <h3>{grace.title}</h3>
                <div className="grace-subtitle">{grace.subtitle}</div>
                <p>{grace.description}</p>
              </div>
            )
          )}
        </div>

        {/* Controls Hint - exact replica from original */}
        <div className={`controls-hint ${introComplete ? 'show' : ''}`}>
          Move mouse to explore<br />
          Click graces to learn more
        </div>
      </div>
    </>
  );
}
