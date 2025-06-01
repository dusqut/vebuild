// React Three Fiber type extensions
import { extend } from '@react-three/fiber'
import * as THREE from 'three'

// Extend React Three Fiber with Three.js objects
extend(THREE)

declare global {
  namespace JSX {
    interface IntrinsicElements {
      // Three.js intrinsic elements
      [elemName: string]: any
    }
  }
}

export {}
