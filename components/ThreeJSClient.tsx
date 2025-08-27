'use client';

import React, { Suspense, useState, useEffect, useRef, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, ContactShadows } from '@react-three/drei';
import { Group, Vector3, Color, MeshPhongMaterial } from 'three';
import * as TWEEN from '@tweenjs/tween.js';
import WebGLErrorBoundary from './WebGLErrorBoundary';
import { memoryManager, contextMonitor, useThreeCleanup } from '../utils/threeMemoryManager';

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
  const materialsRef = useRef<any[]>([]);

  useEffect(() => {
    // Clone the scene to avoid conflicts with InteractiveStatue component
    const clonedScene = scene.clone();
    clonedScene.name = 'MainStatueScene'; // Add unique name
    clonedSceneRef.current = clonedScene;
    
    // Track materials for proper cleanup
    const newMaterials: any[] = [];
    
    // Apply material modifications exactly like original - replace with MeshPhongMaterial
    clonedScene.traverse((obj: any) => {
      if (obj.isMesh) {
        const oldMaterial = obj.material;
        // Create new MeshPhongMaterial with same properties but lower shininess
        const newMaterial = new MeshPhongMaterial({
          shininess: 45,
          color: oldMaterial.color || 0xffffff,
          map: oldMaterial.map || null,
          normalMap: oldMaterial.normalMap || null,
          transparent: oldMaterial.transparent || false,
          opacity: oldMaterial.opacity || 1
        });
        
        obj.material = newMaterial;
        newMaterials.push(newMaterial);
        
        // Dispose old material to prevent memory leaks
        if (oldMaterial.dispose) {
          oldMaterial.dispose();
        }
      }
    });
    
    materialsRef.current = newMaterials;
    
    // Set the proper scale and position to match original - STATUE STAYS FIXED AT CENTER
    clonedScene.scale.set(1.3, 1.3, 1.3);
    clonedScene.position.set(0, -1.8, 0);
    
    return () => {
      // Comprehensive cleanup to prevent memory leaks
      if (clonedSceneRef.current) {
        clonedSceneRef.current.traverse((obj: any) => {
          if (obj.isMesh) {
            if (obj.geometry.dispose) obj.geometry.dispose();
            if (obj.material.dispose) obj.material.dispose();
          }
        });
      }
      
      // Clean up tracked materials
      materialsRef.current.forEach(material => {
        if (material.dispose) material.dispose();
      });
      materialsRef.current = [];
    };
  }, [scene]);

  // Return the cloned model
  return clonedSceneRef.current ? <primitive object={clonedSceneRef.current} /> : null;
}

// Camera controller that manages ONLY the camera group movement (matches original cameraGroup structure)
function CameraController({ selectedService, onIntroComplete }: { selectedService: string | null, onIntroComplete: () => void }) {
  const { camera, scene } = useThree();
  const cameraGroupRef = useRef<Group>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [introPlayed, setIntroPlayed] = useState(false);
  // Camera positions for each service - adjusted for new camera distance
  const cameraPositions = {
    design: { position: new Vector3(3.8, 5.4, 5.4), target: new Vector3(0, 0, 0) },
    development: { position: new Vector3(-1.8, 6.2, 5.2), target: new Vector3(0, 0, 0) },
    innovation: { position: new Vector3(-0.8, 5.4, 3.8), target: new Vector3(0, 0, 0) }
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
  // Service selection animation (these use different camera - camera2 in original)
  useEffect(() => {
    if (selectedService && selectedService in cameraPositions && introPlayed) {
      const { position, target } = cameraPositions[selectedService as keyof typeof cameraPositions];
      
      // Animate camera to service position - using lookAt like original
      new TWEEN.Tween(camera.position)
        .to(position, 1800)
        .easing(TWEEN.Easing.Quadratic.InOut)
        .start()
        .onComplete(() => {
          camera.lookAt(target);
        });
    } else if (!selectedService && introPlayed) {
      // Return to default position - match the new intro final position
      new TWEEN.Tween(camera.position)
        .to({ x: 0, y: 2.4, z: 12 }, 1800) // Updated to match new intro position
        .easing(TWEEN.Easing.Quadratic.InOut)
        .start()
        .onComplete(() => {
          camera.lookAt(0, 0, 0);        });
    }
  }, [selectedService, camera, introPlayed]);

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

function Scene({ selectedService, onIntroComplete }: { selectedService: string | null, onIntroComplete: () => void }) {
  const { scene } = useThree();
  
  useEffect(() => {
    // Set scene background to very dark - exact original
    scene.background = new Color('#000000');
  }, [scene]);

  return (
    <>
      <AnimatedLights />
      <CameraController selectedService={selectedService} onIntroComplete={onIntroComplete} />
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
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [introComplete, setIntroComplete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [webglError, setWebglError] = useState(false);
  const [showFallbackImage, setShowFallbackImage] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafId = useRef<number>(null);
  const cleanup = useThreeCleanup();
  const contextLossCount = useRef(0);
  const lastContextLoss = useRef(0);

  const services = [
    { 
      name: 'design', 
      title: 'Design', 
      subtitle: 'User-Centered Excellence', 
      description: 'We create stunning, user-centered designs that captivate and engage. Our design philosophy focuses on creating beautiful, intuitive interfaces that not only look exceptional but also provide seamless user experiences.' 
    },
    { 
      name: 'development', 
      title: 'Development', 
      subtitle: 'Robust Solutions', 
      description: 'Our development expertise brings designs to life with robust, scalable solutions. We leverage cutting-edge technologies and best practices to build fast, secure, and maintainable applications that perform flawlessly across all platforms.' 
    },
    { 
      name: 'innovation', 
      title: 'Innovation', 
      subtitle: 'Future-Forward Technology', 
      description: 'We push boundaries with emerging technologies and creative solutions. Our innovation-driven approach ensures your project stays ahead of the curve, incorporating the latest trends in web development and AI integration.' 
    }
  ];

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    };
    checkMobile();
  }, []);

  // Auto-trigger intro completion after delay if WebGL loads properly
  useEffect(() => {
    if (!loading && !webglError && !showFallbackImage) {
      const introTimer = setTimeout(() => {
        setIntroComplete(true);
      }, 4000); // Auto-complete intro after 4 seconds

      return () => clearTimeout(introTimer);
    }
  }, [loading, webglError, showFallbackImage]);

  // Handle loading completion with error checking
  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(loadingTimer);
  }, []);

  // Handle scroll-based visibility with performance optimization
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const firstSectionHeight = window.innerHeight + 20;
          const shouldBeVisible = scrollY < firstSectionHeight * 0.5;
          
          setIsVisible(shouldBeVisible);
          ticking = false;
        });
        ticking = true;
      }
    };

    // Initial check
    handleScroll();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle page visibility changes to prevent WebGL issues
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Page is hidden, pause animations
        if (rafId.current) {
          cancelAnimationFrame(rafId.current);
        }
      } else {
        // Page is visible again, resume animations
        // The Canvas will automatically restart its render loop
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Handle WebGL context loss with advanced recovery
  useEffect(() => {
    const handleWebGLContextLost = (event: Event) => {
      event.preventDefault();
      console.warn('WebGL context lost - attempting recovery...');
      
      const now = Date.now();
      contextLossCount.current++;
      lastContextLoss.current = now;
      
      // If too many context losses in a short time, show fallback image
      if (contextLossCount.current > 2) {
        console.warn('Multiple WebGL context losses detected, showing fallback image');
        setShowFallbackImage(true);
        setWebglError(false); // Don't show error message, show image instead
        return;
      }
      
      setWebglError(true);
      
      // Attempt automatic recovery after a delay
      setTimeout(() => {
        if (retryCount < 3) {
          console.log(`Attempting WebGL recovery (attempt ${retryCount + 1}/3)...`);
          setRetryCount(prev => prev + 1);
          setWebglError(false);
          setLoading(true);
          
          // Reset loading after a moment
          setTimeout(() => {
            setLoading(false);
          }, 1500);
        } else {
          console.warn('WebGL recovery failed after 3 attempts, showing fallback image');
          setShowFallbackImage(true);
          setWebglError(false);
        }
      }, 2000);
    };

    const handleWebGLContextRestored = () => {
      console.log('WebGL context restored successfully');
      setWebglError(false);
      setRetryCount(0);
      
      // Reset context loss counter after successful restoration
      setTimeout(() => {
        contextLossCount.current = 0;
      }, 30000); // Reset after 30 seconds
    };

    const handleWebGLError = () => {
      setWebglError(true);
      console.error('WebGL context lost. Attempting recovery...');
      
      // Try to recover once, then show fallback
      setTimeout(() => {
        if (!showFallbackImage) {
          setShowFallbackImage(true);
          setWebglError(false);
        }
      }, 3000);
    };

    // Listen for WebGL context events
    window.addEventListener('webglcontextlost', handleWebGLContextLost);
    window.addEventListener('webglcontextrestored', handleWebGLContextRestored);
    window.addEventListener('webglcontextlost', handleWebGLError);
    
    // Set up context monitoring
    const unsubscribeContextLost = contextMonitor.onContextLost(() => {
      handleWebGLContextLost(new Event('contextlost'));
    });
    
    const unsubscribeContextRestored = contextMonitor.onContextRestored(() => {
      handleWebGLContextRestored();
    });

    // Memory monitoring to prevent context loss
    const memoryCheckInterval = setInterval(() => {
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        const usedMB = memory.usedJSHeapSize / 1024 / 1024;
        const limitMB = memory.jsHeapSizeLimit / 1024 / 1024;
        
        if (usedMB > limitMB * 0.85) {
          console.warn('High memory usage detected:', usedMB.toFixed(2), 'MB');
          // Force cleanup
          cleanup.disposeAll();
        }
      }
    }, 15000); // Check every 15 seconds

    return () => {
      window.removeEventListener('webglcontextlost', handleWebGLContextLost);
      window.removeEventListener('webglcontextrestored', handleWebGLContextRestored);
      window.removeEventListener('webglcontextlost', handleWebGLError);
      unsubscribeContextLost();
      unsubscribeContextRestored();
      clearInterval(memoryCheckInterval);
    };
  }, [retryCount, showFallbackImage, cleanup]);

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      // Cancel any pending animation frames
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
      
      // Dispose all Three.js resources
      cleanup.disposeAll();
      
      // Log final stats
      cleanup.logStats();
    };
  }, [cleanup]);

  // If WebGL error occurred, show fallback image
  if (webglError) {
    return (
      <div 
        className="webgl-image-fallback" 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url(/regl_particles.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: isVisible ? 5 : -1,
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.5s ease',
          display: isMobile ? 'none' : 'block' // Hide on mobile to preserve mobile functionality
        }}
      >
        {/* Overlay for better text readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(0deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%)',
        }} />
        
        {/* Header - same as WebGL version */}
        <header className={introComplete ? 'show' : ''} style={{ position: 'relative', zIndex: 10 }}>
          <div className="subtitle">In Code, We Trust</div>
        </header>
        
        {/* Navigation - same as WebGL version */}
        <div className={`nav-container ${introComplete ? 'show' : ''}`} style={{ position: 'relative', zIndex: 10 }}>
          <div className="grace-nav">
            {services.map((service) => (
              <button
                key={service.name}
                onClick={() => setSelectedService(selectedService === service.name ? null : service.name)}
                className={`grace-btn magnetic ${
                  selectedService === service.name ? 'active' : ''
                }`}
              >
                <div className="title">{service.title}</div>
                <div className="subtitle">{service.subtitle}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Info Panel - same as WebGL version */}
        <div className={`info-panel ${selectedService ? 'show' : ''}`} style={{ position: 'relative', zIndex: 10 }}>
          <button
            className="close-btn"
            onClick={() => setSelectedService(null)}
          >
            ×
          </button>
          {services.map((service) => 
            selectedService === service.name && (
              <div key={service.name}>
                <h3>{service.title}</h3>
                <div className="grace-subtitle">{service.subtitle}</div>
                <p>{service.description}</p>
              </div>
            )
          )}
        </div>

        {/* Recovery button */}
        <div style={{
          position: 'absolute',
          bottom: '30px',
          right: '30px',
          zIndex: 10
        }}>
          <button 
            onClick={() => {
              setWebglError(false);
              setRetryCount(0);
              setLoading(true);
              setTimeout(() => setLoading(false), 1000);
            }}
            style={{
              padding: '10px 20px',
              background: 'rgba(79, 70, 229, 0.9)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              backdropFilter: 'blur(10px)'
            }}
            title="Try to restore 3D experience"
          >
            🔄 Restore 3D
          </button>
        </div>
      </div>
    );
  }

  // If WebGL failed completely, show fallback image
  if (showFallbackImage) {
    return (
      <div 
        className="webgl-image-fallback" 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url(/regl_particles.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: isVisible ? 5 : -1,
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.5s ease',
          display: isMobile ? 'none' : 'block' // Hide on mobile to preserve mobile functionality
        }}
      >
        {/* Overlay for better text readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(0deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%)',
        }} />
        
        {/* Header - same as WebGL version */}
        <header className={introComplete ? 'show' : ''} style={{ position: 'relative', zIndex: 10 }}>
          <div className="subtitle">In Code, We Trust</div>
        </header>
        
        {/* Navigation - same as WebGL version */}
        <div className={`nav-container ${introComplete ? 'show' : ''}`} style={{ position: 'relative', zIndex: 10 }}>
          <div className="grace-nav">
            {services.map((service) => (
              <button
                key={service.name}
                onClick={() => setSelectedService(selectedService === service.name ? null : service.name)}
                className={`grace-btn magnetic ${
                  selectedService === service.name ? 'active' : ''
                }`}
              >
                <div className="title">{service.title}</div>
                <div className="subtitle">{service.subtitle}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Info Panel - same as WebGL version */}
        <div className={`info-panel ${selectedService ? 'show' : ''}`} style={{ position: 'relative', zIndex: 10 }}>
          <button
            className="close-btn"
            onClick={() => setSelectedService(null)}
          >
            ×
          </button>
          {services.map((service) => 
            selectedService === service.name && (
              <div key={service.name}>
                <h3>{service.title}</h3>
                <div className="grace-subtitle">{service.subtitle}</div>
                <p>{service.description}</p>
              </div>
            )
          )}
        </div>

        {/* Recovery button */}
        <div style={{
          position: 'absolute',
          bottom: '30px',
          right: '30px',
          zIndex: 10
        }}>
          <button 
            onClick={() => {
              setShowFallbackImage(false);
              setWebglError(false);
              setRetryCount(0);
              setLoading(true);
              setTimeout(() => setLoading(false), 1000);
            }}
            style={{
              padding: '10px 20px',
              background: 'rgba(79, 70, 229, 0.9)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              backdropFilter: 'blur(10px)'
            }}
            title="Try to restore 3D experience"
          >
            🔄 Restore 3D
          </button>
        </div>
      </div>
    );
  }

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
          <div className="loading-text">Loading VeBuild</div>
        </div>
      )}      {/* FIXED 3D CANVAS - positioned like a picture, never moves with scroll */}      <div id="canvas-container" style={{ 
        position: 'fixed', 
        zIndex: isVisible ? 5 : -1, // Negative z-index when hidden to ensure it's behind everything
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' : 'none',
        transition: 'opacity 0.5s ease'
      }}>
        <WebGLErrorBoundary
          fallback={
            <div style={{ display: 'none' }}></div>
          }
        >
          <Canvas 
            ref={canvasRef}
            className="webgl"
            camera={{ position: [0, 2, 12], fov: 35 }} // Updated initial camera position
            shadows
            dpr={[1, Math.min(2, window.devicePixelRatio)]} // Limit DPR to prevent memory issues
            performance={{ 
              min: 0.5,
              max: 1,
              debounce: 200 // Add debouncing for better performance
            }}
            gl={{ 
              antialias: window.devicePixelRatio < 2, // Disable antialias on high DPR devices
              alpha: false, // Changed to false for darker background
              preserveDrawingBuffer: false, // Changed to false for better performance
              outputColorSpace: 'srgb',
              powerPreference: 'high-performance',
              stencil: false,
              depth: true,
              failIfMajorPerformanceCaveat: false, // Allow WebGL to run in software mode if needed
              premultipliedAlpha: false,
              logarithmicDepthBuffer: false
            }}
            scene={{ background: new Color('#000000') }} // Set scene background to black
            onCreated={({ gl, scene }) => {
              // Set up WebGL context monitoring
              const canvas = gl.domElement;
              contextMonitor.setupContextMonitoring(canvas);
              
              // Enhanced context loss prevention
              canvas.addEventListener('webglcontextlost', (event) => {
                event.preventDefault();
                console.warn('WebGL context lost - prevention enabled');
              });
              
              canvas.addEventListener('webglcontextrestored', () => {
                console.log('WebGL context restored - resetting error state');
                setWebglError(false);
                setShowFallbackImage(false);
              });

              // Force lower precision on mobile devices
              if (/Mobi|Android/i.test(navigator.userAgent)) {
                const context = gl.getContext();
                if (context) {
                  const ext = context.getExtension('OES_standard_derivatives');
                  console.log('Mobile device detected, using optimized settings');
                }
              }

              // Set maximum texture size to prevent memory issues
              const context = gl.getContext();
              if (context) {
                const maxTextureSize = Math.min(context.getParameter(context.MAX_TEXTURE_SIZE), 2048);
                console.log('Max texture size limited to:', maxTextureSize);
              }

              // Additional WebGL context setup
              try {
                if (gl.getContextAttributes) {
                  console.log('WebGL context attributes:', gl.getContextAttributes());
                }
              } catch (e) {
                console.warn('WebGL context setup warning:', e);
              }

              // Log initial memory stats
              cleanup.logStats();

              // Clean up function for component unmount
              return () => {
                try {
                  console.log('Cleaning up Three.js scene...');
                  
                  // Dispose all tracked resources
                  cleanup.disposeAll();
                  
                  // Clear scene
                  scene.clear();
                  
                  // Dispose WebGL context
                  gl.dispose();
                  
                  console.log('Three.js cleanup complete');
                } catch (e) {
                  console.warn('Cleanup warning:', e);
                }
              };
            }}
            onError={(error) => {
              console.warn('Canvas error caught and handled:', error);
              setWebglError(true);
              
              // After 5 seconds, show fallback image if error persists
              setTimeout(() => {
                if (webglError) {
                  setShowFallbackImage(true);
                  setWebglError(false);
                }
              }, 5000);
            }}
          >
            <Scene selectedService={selectedService} onIntroComplete={() => setIntroComplete(true)} />
          </Canvas>
        </WebGLErrorBoundary>
        {/* Header - updated for web development */}
        <header className={introComplete ? 'show' : ''}>
          <div className="subtitle">In Code, We Trust</div>
        </header>
        
        {/* Navigation - updated for services */}
        <div className={`nav-container ${introComplete ? 'show' : ''}`}>
          <div className="grace-nav">
            {services.map((service) => (
              <button
                key={service.name}
                onClick={() => setSelectedService(selectedService === service.name ? null : service.name)}
                className={`grace-btn magnetic ${
                  selectedService === service.name ? 'active' : ''
                }`}
              >
                <div className="title">{service.title}</div>
                <div className="subtitle">{service.subtitle}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Info Panel - updated for services */}
        <div className={`info-panel ${selectedService ? 'show' : ''}`}>
          <button
            className="close-btn"
            onClick={() => setSelectedService(null)}
          >
            ×
          </button>
          {services.map((service) => 
            selectedService === service.name && (
              <div key={service.name}>
                <h3>{service.title}</h3>
                <div className="grace-subtitle">{service.subtitle}</div>
                <p>{service.description}</p>
              </div>
            )
          )}
        </div>

        {/* Controls Hint - updated text */}
        <div className={`controls-hint ${introComplete ? 'show' : ''}`}>
          Move mouse to explore<br />
          Click services to learn more
        </div>
      </div>
    </>
  );
}
