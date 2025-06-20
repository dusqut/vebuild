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
  const [hasWebGLSupport, setHasWebGLSupport] = useState<boolean | null>(null);

  useEffect(() => {
    // Function to detect WebGL support
    const checkWebGLSupport = (): boolean => {
      try {
        // Try to create temporary canvas and get WebGL context
        const canvas = document.createElement('canvas');
        const gl = 
          canvas.getContext('webgl') || 
          canvas.getContext('experimental-webgl') ||
          canvas.getContext('webgl2');
        
        return !!gl;
      } catch (e) {
        console.error('Error detecting WebGL support:', e);
        return false;
      }
    };

    // Set the support status
    setHasWebGLSupport(checkWebGLSupport());
  }, []);

  // Show loading while detecting WebGL support
  if (hasWebGLSupport === null) {
    return <div className="webgl-loading">Loading...</div>;
  }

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
