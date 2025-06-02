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

// Fixed statue component - this never moves, matches original scene.add(gltf.scene)
function GracesModel() {
  const { scene } = useGLTF('/models/gltf/graces-draco2.glb');
  const clonedSceneRef = useRef<any>(null);
    useEffect(() => {
    // Clone the scene to avoid conflicts with InteractiveStatue component
    const clonedScene = scene.clone();
    clonedScene.name = 'MainStatueScene'; // Add unique name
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
        // Dispose old material to prevent memory leaks
        if (oldMaterial.dispose) {
          oldMaterial.dispose();
        }
      }    });    // Set the proper scale and position to match original - STATUE STAYS FIXED AT CENTER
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

// Camera controller that manages ONLY the camera group movement (matches original cameraGroup structure)
function CameraController({ selectedGrace, onIntroComplete }: { selectedGrace: string | null, onIntroComplete: () => void }) {
  const { camera, scene } = useThree();
  const cameraGroupRef = useRef<Group>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [introPlayed, setIntroPlayed] = useState(false);

  // Camera positions for each grace - adjusted for new camera distance
  const cameraPositions = {
    aglaea: { position: new Vector3(3.8, 5.4, 5.4), target: new Vector3(0, 0, 0) },
    thalia: { position: new Vector3(-1.8, 6.2, 5.2), target: new Vector3(0, 0, 0) },
    euphrosyne: { position: new Vector3(-0.8, 5.4, 3.8), target: new Vector3(0, 0, 0) }
  };

  // Set up camera group structure like original: cameraGroup.add(camera), scene.add(cameraGroup)
  useEffect(() => {
    if (cameraGroupRef.current) {
      // Add camera to the camera group (this is the key structure from original)
      cameraGroupRef.current.add(camera);
    }
    
    return () => {
      // Clean up: remove camera from group when unmounting
      if (cameraGroupRef.current) {
        cameraGroupRef.current.remove(camera);
      }
    };
  }, [camera]);

  useFrame((state, delta) => {
    // Update TWEEN animations
    TWEEN.update();

    // EXACT parallax implementation from original lines 209-212:
    // cameraGroup.position.z -= (parallaxY/3 + cameraGroup.position.z) * 2 * deltaTime
    // cameraGroup.position.x += (parallaxX/3 - cameraGroup.position.x) * 2 * deltaTime
    if (cameraGroupRef.current && introPlayed) {
      const parallaxX = cursor.x;
      const parallaxY = cursor.y;
      
      // Apply EXACT original parallax calculations to camera GROUP (not individual camera)
      cameraGroupRef.current.position.z -= (parallaxY/3 + cameraGroupRef.current.position.z) * 2 * delta;
      cameraGroupRef.current.position.x += (parallaxX/3 - cameraGroupRef.current.position.x) * 2 * delta;
    }
  });  // Intro animation - EXACT from original but with better framing
  useEffect(() => {
    if (!introPlayed) {
      // Set initial position and animate to final position - exact original values
      camera.position.set(0, 4, 2.7);
      
      // Original intro animation: camera.position.set(0,4,2.7) to { x: 0, y: 2.4, z: 8.8}
      new TWEEN.Tween(camera.position)
        .to({ x: 0, y: 2.4, z: 12 }, 3500) // Using z:12 for better statue framing
        .easing(TWEEN.Easing.Quadratic.InOut)
        .start()
        .onComplete(() => {
          setIntroPlayed(true);
          onIntroComplete();
        });
    }
  }, [camera, introPlayed, onIntroComplete]);

  // Grace selection animation (these use different camera - camera2 in original)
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
      // Return to default position - match the new intro final position
      new TWEEN.Tween(camera.position)
        .to({ x: 0, y: 2.4, z: 12 }, 1800) // Updated to match new intro position
        .easing(TWEEN.Easing.Quadratic.InOut)
        .start()
        .onComplete(() => {
          camera.lookAt(0, 0, 0);
        });
    }
  }, [selectedGrace, camera, introPlayed]);

  // Mouse tracking - EXACT original cursor calculation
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

  // Return camera group - this is what moves with parallax (matches original scene.add(cameraGroup))
  return <group ref={cameraGroupRef} />;
}

// Animated lights - EXACT parallax implementation from original
function AnimatedLights() {
  const lightRef = useRef<any>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  
  useFrame((state, delta) => {
    if (lightRef.current) {
      const parallaxX = cursor.x;
      const parallaxY = cursor.y;
      
      // EXACT original parallax calculations from lines 206-207:
      // fillLight.position.y -= ( parallaxY *9 + fillLight.position.y -2) * deltaTime
      // fillLight.position.x += (parallaxX *8 - fillLight.position.x) * 2 * deltaTime
      lightRef.current.position.y -= (parallaxY * 9 + lightRef.current.position.y - 2) * delta;
      lightRef.current.position.x += (parallaxX * 8 - lightRef.current.position.x) * 2 * delta;
        // Original doesn't have dynamic intensity - keep it constant at original level
      lightRef.current.intensity = 2.7;
    }
  });

  // Mouse tracking - EXACT original cursor calculation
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
    <>      {/* Original lighting intensity - exact original values */}
      <directionalLight 
        position={[-100, 0, -100]} 
        intensity={0.08} // Restored to original value
        color="#435c72"
        castShadow 
      />      <pointLight 
        ref={lightRef}
        position={[30, 3, 1.8]} 
        intensity={2.7} // Restored to original value
        distance={6} // Increased coverage area
        decay={2} // Reduced decay for better spread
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
  const { scene } = useThree();
  
  useEffect(() => {
    // Set scene background to very dark - exact original
    scene.background = new Color('#000000');
  }, [scene]);

  return (
    <>
      <AnimatedLights />
      <CameraController selectedGrace={selectedGrace} onIntroComplete={onIntroComplete} />
      <Suspense fallback={<LoadingFallback />}>
        {/* FIXED statue - added directly to scene, never moves (matches original scene.add(gltf.scene)) */}
        <GracesModel />
        <ContactShadows 
          position={[0, -2, 0]} 
          opacity={0.2} // Reduced shadow opacity for darker appearance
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
  const [isVisible, setIsVisible] = useState(true);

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
    },    { 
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
  }, []);  // Handle scroll-based visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // First section height = calc(100vh - 80px) + 100px margin = 100vh + 20px
      const firstSectionHeight = window.innerHeight + 20;
      
      // Hide the first statue when scrolled past 50% of the first section for cleaner transition
      const shouldBeVisible = scrollY < firstSectionHeight * 0.5;
      console.log('First statue visibility:', { scrollY, firstSectionHeight, shouldBeVisible });
      setIsVisible(shouldBeVisible);
    };

    // Initial check
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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
      )}      {/* FIXED 3D CANVAS - positioned like a picture, never moves with scroll */}      <div id="canvas-container" style={{ 
        position: 'fixed', 
        zIndex: isVisible ? 5 : -1, // Negative z-index when hidden to ensure it's behind everything
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' : 'none',
        transition: 'opacity 0.5s ease'
      }}>
        <Canvas 
          className="webgl"
          camera={{ position: [0, 2, 12], fov: 35 }} // Updated initial camera position
          shadows
          dpr={[1, 2]}
          performance={{ min: 0.5 }}
          gl={{ 
            antialias: true,
            alpha: false, // Changed to false for darker background
            preserveDrawingBuffer: true,
            outputColorSpace: 'srgb',
            powerPreference: 'high-performance',
            stencil: false,
            depth: true
          }}
          scene={{ background: new Color('#000000') }} // Set scene background to black
        >
          <Scene selectedGrace={selectedGrace} onIntroComplete={() => setIntroComplete(true)} />
        </Canvas>        {/* Header - exact replica from original */}
        <header className={introComplete ? 'show' : ''}>
          <div className="subtitle">Dreams become reality</div>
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
