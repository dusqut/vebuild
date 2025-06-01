'use client';

import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="#666" />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={1} 
      />
      <pointLight position={[-5, 5, -5]} intensity={0.3} />
      
      {/* Placeholder sculptures representing the Three Graces */}
      <group position={[0, -1, 0]}>
        {/* Aglaea - Grace of Beauty */}
        <mesh position={[-1.5, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 2]} />
          <meshStandardMaterial color="#ffb6c1" />
        </mesh>
        
        {/* Thalia - Grace of Good Cheer */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 2]} />
          <meshStandardMaterial color="#98fb98" />
        </mesh>
        
        {/* Euphrosyne - Grace of Mirth */}
        <mesh position={[1.5, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 2]} />
          <meshStandardMaterial color="#87ceeb" />
        </mesh>
      </group>
      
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

  const graces = [
    { name: 'aglaea', title: 'Aglaea', subtitle: 'Grace of Beauty', description: 'The youngest of the three Graces, Aglaea embodies radiance, splendor, and beauty.' },
    { name: 'thalia', title: 'Thalia', subtitle: 'Grace of Good Cheer', description: 'Thalia represents festivity, rich banquets, and the joy of life.' },
    { name: 'euphrosyne', title: 'Euphrosyne', subtitle: 'Grace of Mirth', description: 'Euphrosyne brings joy, mirth, and merriment to both gods and mortals.' }
  ];

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-gray-900 to-black">
      <Canvas 
        camera={{ position: [0, 2, 5], fov: 50 }}
        gl={{ antialias: true }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <Scene />
        </Suspense>
      </Canvas>
      
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <header className="relative z-10 p-6">
          <h1 className="text-white text-2xl font-serif">The Three Graces</h1>
          <p className="text-white/70 text-sm mt-2">Interactive 3D Experience</p>
        </header>
        
        {/* Grace Selection Panel */}
        <div className="absolute top-1/2 right-6 transform -translate-y-1/2 pointer-events-auto">
          <div className="space-y-3">
            {graces.map((grace) => (
              <button
                key={grace.name}
                onClick={() => setSelectedGrace(selectedGrace === grace.name ? null : grace.name)}
                className={`block w-40 p-3 text-left rounded-lg border transition-all duration-300 ${
                  selectedGrace === grace.name
                    ? 'bg-white/20 border-white/50 text-white'
                    : 'bg-black/30 border-white/20 text-white/80 hover:bg-white/10'
                }`}
              >
                <div className="font-serif text-sm font-semibold">{grace.title}</div>
                <div className="text-xs text-white/60">{grace.subtitle}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Info Panel */}
        {selectedGrace && (
          <div className="absolute bottom-6 left-6 max-w-md pointer-events-auto">
            <div className="bg-black/50 backdrop-blur-sm border border-white/20 rounded-lg p-6 text-white">
              <button
                onClick={() => setSelectedGrace(null)}
                className="absolute top-3 right-3 text-white/60 hover:text-white text-xl"
              >
                ×
              </button>
              {graces.map((grace) => 
                selectedGrace === grace.name && (
                  <div key={grace.name}>
                    <h3 className="text-xl font-serif font-semibold mb-1">{grace.title}</h3>
                    <p className="text-sm text-white/70 mb-3">{grace.subtitle}</p>
                    <p className="text-sm leading-relaxed">{grace.description}</p>
                  </div>
                )
              )}
            </div>
          </div>
        )}
        
        <div className="absolute bottom-6 right-6 text-white/50 text-xs text-right">
          <p>Use mouse to orbit • Scroll to zoom</p>
          <p>Click graces to learn more</p>
        </div>
      </div>
    </div>
  );
}
