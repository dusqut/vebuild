'use client'

import { useState, Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './Scene'
import UI from './UI'
import LoadingScreen from './LoadingScreen'

export default function ThreeJSClient() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedGrace, setSelectedGrace] = useState<string | null>(null)
  const [cameraPosition, setCameraPosition] = useState<[number, number, number] | undefined>()
  const [mounted, setMounted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleGraceSelect = (grace: string) => {
    setSelectedGrace(grace)
    // Set camera positions for each grace with slight variations for better viewing
    switch (grace) {
      case 'aglaea':
        setCameraPosition([3, 1.5, 5])
        break
      case 'thalia':
        setCameraPosition([0, 1.5, 5])
        break
      case 'euphrosyne':
        setCameraPosition([-3, 1.5, 5])
        break
      default:
        setCameraPosition(undefined)
    }
  }

  const handleCloseInfo = () => {
    setSelectedGrace(null)
    setCameraPosition(undefined)
  }

  const handleLoadingComplete = () => {
    setIsLoading(false)
    setError(null)
  }

  const handleError = (error: Error) => {
    console.error('3D Scene Error:', error)
    setError('Failed to load 3D model. Please check your connection and try again.')
    setIsLoading(false)
  }

  if (!mounted) {
    return (
      <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-gray-900 to-black">
        <LoadingScreen />
      </div>
    )
  }

  if (error) {
    return (
      <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
        <div className="text-center text-white p-8">
          <h2 className="text-2xl font-serif mb-4">Loading Error</h2>
          <p className="text-lg mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-gray-900 to-black">
      {isLoading && <LoadingScreen />}
        <Canvas
        camera={{ position: [0, 2, 8], fov: 50 }}
        onCreated={handleLoadingComplete}
        className="absolute inset-0"
        gl={{ antialias: true, alpha: false }}
        dpr={Math.min(window.devicePixelRatio, 2)}
      >
        <Suspense fallback={null}>
          <Scene cameraPosition={cameraPosition} />
        </Suspense>
      </Canvas>

      <UI 
        selectedGrace={selectedGrace}
        onGraceSelect={handleGraceSelect}
        onCloseInfo={handleCloseInfo}
      />
    </div>
  )
}
