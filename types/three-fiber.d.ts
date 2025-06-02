import { extend } from '@react-three/fiber'
import { 
  Mesh, 
  Group, 
  AmbientLight, 
  DirectionalLight, 
  PointLight,
  Object3D
} from 'three'

extend({ 
  Mesh, 
  Group, 
  AmbientLight, 
  DirectionalLight, 
  PointLight,
  Object3D
})

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any
      mesh: any
      ambientLight: any
      directionalLight: any
      pointLight: any
      primitive: any
    }
  }
}
