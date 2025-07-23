'use client'

import React, { useEffect, useState } from 'react';

interface WebGLErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * A component that checks for WebGL support and displays a fallback UI if WebGL is not available.
 * This prevents the "Error creating WebGL context" message and provides a better user experience.
 */
export default function WebGLErrorBoundary({ children, fallback }: WebGLErrorBoundaryProps) {
  const [hasWebGLSupport, setHasWebGLSupport] = useState<boolean | null>(true); // Default to true instead of null

  useEffect(() => {
    // Function to detect WebGL support with better reliability
    const checkWebGLSupport = (): boolean => {
      try {
        // Try to create temporary canvas and get WebGL context
        const canvas = document.createElement('canvas');
        
        // Try multiple approaches to get WebGL context
        const gl = 
          canvas.getContext('webgl2') || 
          canvas.getContext('webgl') || 
          canvas.getContext('experimental-webgl');
        
        if (!gl || !(gl instanceof WebGLRenderingContext || gl instanceof WebGL2RenderingContext)) {
          return false;
        }

        // Additional check: try to create a basic shader program
        const vertexShader = gl.createShader(gl.VERTEX_SHADER);
        if (!vertexShader) {
          return false;
        }

        // Clean up
        gl.deleteShader(vertexShader);
        
        return true;
      } catch (e) {
        console.warn('WebGL detection failed, falling back gracefully:', e);
        // Instead of returning false, assume WebGL is available and let Canvas handle the error
        return true;
      }
    };

    // Set the support status - default to true to prevent unnecessary fallbacks
    setHasWebGLSupport(checkWebGLSupport());
  }, []);

  // Don't show loading anymore - just proceed with rendering
  // if (hasWebGLSupport === null) {
  //   return <div className="webgl-loading">Loading...</div>;
  // }

  // If WebGL is not supported, show the fallback UI
  if (!hasWebGLSupport) {
    return fallback ? (
      <>
        {fallback}
      </>
    ) : (
      <div className="webgl-error">
        <div className="webgl-error-content">
          <h2>3D Content Unavailable</h2>
          <p>Your browser or device doesn't support WebGL, which is required for our 3D content.</p>
          <p>To see our 3D content, please try:</p>
          <ul>
            <li>Updating your browser to the latest version</li>
            <li>Using a different browser like Chrome or Firefox</li>
            <li>Enabling hardware acceleration in your browser settings</li>
            <li>Using a device with WebGL support</li>
          </ul>
          <div className="webgl-error-buttons">
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // If WebGL is supported, render the children
  return <>{children}</>;
}
