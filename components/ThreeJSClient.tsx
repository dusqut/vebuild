'use client';

import React, { Suspense, useState, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, ContactShadows, PerspectiveCamera } from '@react-three/drei';
import { Group, Vector3, Color, MeshPhongMaterial } from 'three';
import * as TWEEN from '@tweenjs/tween.js';

// Initialize Draco decoder path
if (typeof window !== 'undefined') {
  useGLTF.setDecoderPath('/draco/');
}

function GracesModel() {
  const { scene } = useGLTF('/models/gltf/graces-draco2.glb');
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
  }, [scene]);
  
  return <primitive object={scene} scale={1} position={[0, -1, 0]} />;
}

function CameraController({ selectedGrace, onIntroComplete }: { selectedGrace: string | null, onIntroComplete: () => void }) {
  const { camera } = useThree();
  const cameraGroupRef = useRef<Group>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [introPlayed, setIntroPlayed] = useState(false);

  // Camera positions for each grace
  const cameraPositions = {
    aglaea: { position: new Vector3(1.9, 2.7, 2.7), rotation: { y: 1.1 } },
    thalia: { position: new Vector3(-0.9, 3.1, 2.6), rotation: { y: -0.1 } },
    euphrosyne: { position: new Vector3(-0.4, 2.7, 1.9), rotation: { y: -0.6 } }
  };
  useFrame((state, delta) => {
    // Update TWEEN animations
    TWEEN.update();

    // Camera parallax matching original:
    // cameraGroup.position.z -= (parallaxY/3 + cameraGroup.position.z) * 2 * deltaTime
    // cameraGroup.position.x += (parallaxX/3 - cameraGroup.position.x) * 2 * deltaTime
    if (cameraGroupRef.current) {
      const parallaxX = cursor.x;
      const parallaxY = cursor.y;
      
      cameraGroupRef.current.position.z -= (parallaxY / 3 + cameraGroupRef.current.position.z) * 2 * delta;
      cameraGroupRef.current.position.x += (parallaxX / 3 - cameraGroupRef.current.position.x) * 2 * delta;
    }
  });

  // Intro animation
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

  useEffect(() => {
    if (selectedGrace && selectedGrace in cameraPositions && introPlayed) {
      const { position, rotation } = cameraPositions[selectedGrace as keyof typeof cameraPositions];
      
      // Animate camera to grace position
      new TWEEN.Tween(camera.position)
        .to(position, 1800)
        .easing(TWEEN.Easing.Quadratic.InOut)
        .start();
        
      new TWEEN.Tween(camera.rotation)
        .to(rotation, 1800)
        .easing(TWEEN.Easing.Quadratic.InOut)
        .start();
    }
  }, [selectedGrace, camera, introPlayed]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setCursor({
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5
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
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);  return (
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
        <GracesModel />        <ContactShadows 
          position={[0, -1, 0]} 
          opacity={0.8} 
          scale={10} 
          blur={2}
          color="#000000"
        />
      </Suspense>
      
      <OrbitControls 
        enablePan={false}
        enableZoom={true}
        minDistance={3}
        maxDistance={15}
      />
    </>
  );
}

export default function ThreeJSClient() {
  const [selectedGrace, setSelectedGrace] = useState<string | null>(null);
  const [introComplete, setIntroComplete] = useState(false);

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
  return (
    <div className="relative w-full h-screen" style={{ 
      background: 'radial-gradient(circle at center center, #171717 0%, #050505 58%)'
    }}>
      <Canvas 
        camera={{ position: [0, 2, 5], fov: 35 }}
        shadows
        gl={{ 
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true,
          outputColorSpace: 'srgb',
          powerPreference: 'high-performance'
        }}
      >
        <Scene selectedGrace={selectedGrace} onIntroComplete={() => setIntroComplete(true)} />
      </Canvas>
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">        <header className={`relative z-10 p-6 transition-all duration-1000 ${introComplete ? 'opacity-100 header-fade-in' : 'opacity-0'}`}>
          <h1 className="text-white text-2xl font-serif font-bold">The Three Graces</h1>
          <p className="text-white/70 text-sm mt-2">Interactive 3D Experience</p>
        </header>
        
        {/* Grace Selection Panel */}
        <div className={`absolute top-1/2 right-6 transform -translate-y-1/2 pointer-events-auto transition-all duration-1000 ${introComplete ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <div className="space-y-3">            {graces.map((grace) => (
              <button
                key={grace.name}
                onClick={() => setSelectedGrace(selectedGrace === grace.name ? null : grace.name)}
                className={`grace-button magnetic-button block w-40 p-3 text-left rounded-lg transition-all duration-300 ${
                  selectedGrace === grace.name
                    ? 'active text-white'
                    : 'text-white/80'
                }`}
              >
                <span>
                  <div className="font-serif text-sm font-semibold">{grace.title}</div>
                  <div className="text-xs text-white/60">{grace.subtitle}</div>
                </span>
              </button>
            ))}
          </div>
        </div>        {/* Info Panel */}
        {selectedGrace && (
          <div className="absolute bottom-6 left-6 max-w-md pointer-events-auto">
            <div className="info-panel rounded-lg p-6 text-white">
              <button
                onClick={() => setSelectedGrace(null)}
                className="absolute top-3 right-3 text-white/60 hover:text-white text-xl transition-colors duration-200"
              >
                ×
              </button>
              {graces.map((grace) => 
                selectedGrace === grace.name && (
                  <div key={grace.name}>
                    <h3 className="text-xl font-serif font-bold mb-1">{grace.title}</h3>
                    <p className="text-sm text-white/70 mb-3 font-semibold">{grace.subtitle}</p>
                    <p className="text-sm leading-relaxed">{grace.description}</p>
                  </div>
                )
              )}
            </div>
          </div>
        )}
        <div className={`absolute bottom-6 right-6 text-white/50 text-xs text-right transition-opacity duration-1000 ${introComplete ? 'opacity-100' : 'opacity-0'}`}>
          <p>Use mouse to orbit • Scroll to zoom</p>
          <p>Click graces to learn more</p>
        </div>
      </div>
    </div>
  );
}
