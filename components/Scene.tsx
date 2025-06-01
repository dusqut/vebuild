'use client'

import { useRef, useEffect } from 'react'
import { useFrame, useLoader, useThree } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import * as THREE from 'three'
import { Tween, Group, update } from '@tweenjs/tween.js'

interface SceneProps {
  cameraPosition?: [number, number, number]
  cameraRotation?: [number, number, number]
}

export default function Scene({ cameraPosition, cameraRotation }: SceneProps) {
  const meshRef = useRef<THREE.Group>(null)
  const { camera, controls } = useThree()
  const currentTween = useRef<Tween<any> | null>(null)
  
  const gltf = useLoader(GLTFLoader, '/models/gltf/graces-draco2.glb', (loader) => {
    const dracoLoader = new DRACOLoader()
    dracoLoader.setDecoderPath('/draco/')
    dracoLoader.setDecoderConfig({ type: 'js' })
    loader.setDRACOLoader(dracoLoader)
  })

  // Smooth camera transition effect
  useEffect(() => {
    if (cameraPosition && camera) {
      // Stop any existing tween
      if (currentTween.current) {
        currentTween.current.stop()
      }

      const startPosition = {
        x: camera.position.x,
        y: camera.position.y,
        z: camera.position.z
      }
      
      const targetPosition = {
        x: cameraPosition[0],
        y: cameraPosition[1],
        z: cameraPosition[2]
      }

      // Create smooth transition
      currentTween.current = new Tween(startPosition)
        .to(targetPosition, 1500) // 1.5 second transition
        .easing((t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1) // Cubic ease-in-out
        .onUpdate((position) => {
          camera.position.set(position.x, position.y, position.z)
          
          // Make camera look at the center of the scene
          camera.lookAt(0, 0, 0)
          
          // Update controls if they exist
          if (controls && 'target' in controls) {
            (controls as any).target.set(0, 0, 0)
            ;(controls as any).update()
          }
        })
        .start()

      // Disable orbit controls during animation
      if (controls && 'enabled' in controls) {
        ;(controls as any).enabled = false
        
        // Re-enable after animation
        setTimeout(() => {
          if (controls && 'enabled' in controls) {
            ;(controls as any).enabled = true
          }
        }, 1500)
      }
    } else if (!cameraPosition && camera) {
      // Return to default position
      if (currentTween.current) {
        currentTween.current.stop()
      }

      const startPosition = {
        x: camera.position.x,
        y: camera.position.y,
        z: camera.position.z
      }
      
      const targetPosition = {
        x: 0,
        y: 2,
        z: 8
      }

      currentTween.current = new Tween(startPosition)
        .to(targetPosition, 1500)
        .easing((t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1)
        .onUpdate((position) => {
          camera.position.set(position.x, position.y, position.z)
          camera.lookAt(0, 0, 0)
          
          if (controls && 'target' in controls) {
            (controls as any).target.set(0, 0, 0)
            ;(controls as any).update()
          }
        })
        .start()

      // Re-enable orbit controls
      if (controls && 'enabled' in controls) {
        ;(controls as any).enabled = false
        setTimeout(() => {
          if (controls && 'enabled' in controls) {
            ;(controls as any).enabled = true
          }
        }, 1500)
      }
    }
  }, [cameraPosition, camera, controls])

  useEffect(() => {
    if (gltf.scene) {
      gltf.scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.material = new THREE.MeshPhongMaterial({
            shininess: 45 
          })
        }
      })
    }
  }, [gltf])

  useFrame((state, delta) => {
    // Update TWEEN animations
    update()
    
    // Auto-rotate when no specific camera position is set
    if (meshRef.current && !cameraPosition) {
      meshRef.current.rotation.y += 0.005
    }
  })
  return (
    <>
      {/* @ts-ignore */}
      <ambientLight intensity={0.4} />
      {/* @ts-ignore */}
      <directionalLight
        position={[-100, 0, -100]}
        intensity={0.08}
        color={0x435c72}
      />      {/* @ts-ignore */}
      <pointLight
        position={[30, 3, 1.8]}
        intensity={2.7}
        distance={4}
        decay={3}
        color={0x88b2d9}
      />
        {/* @ts-ignore */}
      <group ref={meshRef}>
        {/* @ts-ignore */}
        <primitive object={gltf.scene} scale={[1, 1, 1]} />
        {/* @ts-ignore */}
      </group>

      {/* @ts-ignore */}
      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.75}
        scale={10}
        blur={2.5}
        far={4}
      />

      {/* @ts-ignore */}
      <Environment preset="city" />
      
      {!cameraPosition && (
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          enableRotate={true}
          minDistance={3}
          maxDistance={15}
        />
      )}
    </>
  )
}
