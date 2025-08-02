/**
 * Three.js Memory Management Utilities
 * Provides comprehensive cleanup and monitoring for Three.js resources
 */

import { Object3D, Material, BufferGeometry, Texture, Mesh } from 'three';

export class ThreeMemoryManager {
  private static instance: ThreeMemoryManager;
  private materials = new Set<Material>();
  private textures = new Set<Texture>();
  private geometries = new Set<BufferGeometry>();
  private animations = new Set<number>();

  static getInstance(): ThreeMemoryManager {
    if (!ThreeMemoryManager.instance) {
      ThreeMemoryManager.instance = new ThreeMemoryManager();
    }
    return ThreeMemoryManager.instance;
  }

  // Register resources for tracking
  registerMaterial(material: Material): Material {
    this.materials.add(material);
    return material;
  }

  registerTexture(texture: Texture): Texture {
    this.textures.add(texture);
    return texture;
  }

  registerGeometry(geometry: BufferGeometry): BufferGeometry {
    this.geometries.add(geometry);
    return geometry;
  }

  registerAnimation(id: number): number {
    this.animations.add(id);
    return id;
  }

  // Cleanup specific resources
  disposeMaterial(material: Material): void {
    try {
      material.dispose();
      this.materials.delete(material);
    } catch (error) {
      console.warn('Error disposing material:', error);
    }
  }

  disposeTexture(texture: Texture): void {
    try {
      texture.dispose();
      this.textures.delete(texture);
    } catch (error) {
      console.warn('Error disposing texture:', error);
    }
  }

  disposeGeometry(geometry: BufferGeometry): void {
    try {
      geometry.dispose();
      this.geometries.delete(geometry);
    } catch (error) {
      console.warn('Error disposing geometry:', error);
    }
  }

  cancelAnimation(id: number): void {
    try {
      cancelAnimationFrame(id);
      this.animations.delete(id);
    } catch (error) {
      console.warn('Error canceling animation:', error);
    }
  }

  // Recursive cleanup for Object3D hierarchies
  disposeObject3D(object: Object3D): void {
    try {
      object.traverse((child) => {
        if (child instanceof Mesh) {
          // Dispose geometry
          if (child.geometry) {
            this.disposeGeometry(child.geometry);
          }

          // Dispose materials (handle both single and array)
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach(material => this.disposeMaterial(material));
            } else {
              this.disposeMaterial(child.material);
            }
          }
        }
      });

      // Remove from parent
      if (object.parent) {
        object.parent.remove(object);
      }

      // Clear the object
      object.clear();
    } catch (error) {
      console.warn('Error disposing Object3D:', error);
    }
  }

  // Cleanup all tracked resources
  disposeAll(): void {
    console.log('Disposing all Three.js resources...');

    // Cancel all animations
    this.animations.forEach(id => {
      try {
        cancelAnimationFrame(id);
      } catch (error) {
        console.warn('Error canceling animation frame:', error);
      }
    });
    this.animations.clear();

    // Dispose all materials
    this.materials.forEach(material => {
      try {
        material.dispose();
      } catch (error) {
        console.warn('Error disposing material:', error);
      }
    });
    this.materials.clear();

    // Dispose all textures
    this.textures.forEach(texture => {
      try {
        texture.dispose();
      } catch (error) {
        console.warn('Error disposing texture:', error);
      }
    });
    this.textures.clear();

    // Dispose all geometries
    this.geometries.forEach(geometry => {
      try {
        geometry.dispose();
      } catch (error) {
        console.warn('Error disposing geometry:', error);
      }
    });
    this.geometries.clear();

    console.log('Three.js resource disposal complete');
  }

  // Get memory usage stats
  getStats(): {
    materials: number;
    textures: number;
    geometries: number;
    animations: number;
  } {
    return {
      materials: this.materials.size,
      textures: this.textures.size,
      geometries: this.geometries.size,
      animations: this.animations.size
    };
  }

  // Log current memory usage
  logStats(): void {
    const stats = this.getStats();
    console.log('Three.js Memory Stats:', stats);
  }
}

// Utility function for WebGL context monitoring
export class WebGLContextMonitor {
  private static instance: WebGLContextMonitor;
  private contextLostListeners = new Set<() => void>();
  private contextRestoredListeners = new Set<() => void>();
  private isContextLost = false;

  static getInstance(): WebGLContextMonitor {
    if (!WebGLContextMonitor.instance) {
      WebGLContextMonitor.instance = new WebGLContextMonitor();
    }
    return WebGLContextMonitor.instance;
  }

  setupContextMonitoring(canvas: HTMLCanvasElement): void {
    canvas.addEventListener('webglcontextlost', this.handleContextLost.bind(this));
    canvas.addEventListener('webglcontextrestored', this.handleContextRestored.bind(this));
  }

  private handleContextLost(event: Event): void {
    event.preventDefault();
    this.isContextLost = true;
    console.warn('WebGL context lost');
    
    this.contextLostListeners.forEach(listener => {
      try {
        listener();
      } catch (error) {
        console.error('Error in context lost listener:', error);
      }
    });
  }

  private handleContextRestored(): void {
    this.isContextLost = false;
    console.log('WebGL context restored');
    
    this.contextRestoredListeners.forEach(listener => {
      try {
        listener();
      } catch (error) {
        console.error('Error in context restored listener:', error);
      }
    });
  }

  onContextLost(callback: () => void): () => void {
    this.contextLostListeners.add(callback);
    return () => this.contextLostListeners.delete(callback);
  }

  onContextRestored(callback: () => void): () => void {
    this.contextRestoredListeners.add(callback);
    return () => this.contextRestoredListeners.delete(callback);
  }

  getContextStatus(): { isLost: boolean } {
    return { isLost: this.isContextLost };
  }
}

// Export convenience functions
export const memoryManager = ThreeMemoryManager.getInstance();
export const contextMonitor = WebGLContextMonitor.getInstance();

// Cleanup helper for React components
export const useThreeCleanup = () => {
  return {
    registerMaterial: memoryManager.registerMaterial.bind(memoryManager),
    registerTexture: memoryManager.registerTexture.bind(memoryManager),
    registerGeometry: memoryManager.registerGeometry.bind(memoryManager),
    registerAnimation: memoryManager.registerAnimation.bind(memoryManager),
    disposeAll: memoryManager.disposeAll.bind(memoryManager),
    disposeObject3D: memoryManager.disposeObject3D.bind(memoryManager),
    logStats: memoryManager.logStats.bind(memoryManager)
  };
};
