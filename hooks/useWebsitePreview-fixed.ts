'use client';

import { useEffect, useCallback, useState, useRef } from 'react';

export const useWebsitePreview = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Enhanced mobile detection specifically for "Our Projects" section
  const detectMobile = useCallback(() => {
    if (typeof window === 'undefined') return false;
    
    const screenCheck = window.innerWidth <= 768;
    const userAgentCheck = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const touchCheck = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // Additional check for hover capability
    const hoverCheck = window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    
    return screenCheck || userAgentCheck || (touchCheck && hoverCheck);
  }, []);

  useEffect(() => {
    // Set client-side flag and mounted flag
    setIsClient(true);
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isClient || !isMounted) return;
    
    // Add a delay to ensure DOM is fully rendered
    const timer = setTimeout(() => {
      // Enhanced mobile detection and initialization
      const initializePreview = () => {
        const mobileDetected = detectMobile();
        setIsMobile(mobileDetected);

        if (mobileDetected) {
          // Mobile-specific initialization
          // Hide all popup elements using CSS display: none
          const popups = document.querySelectorAll('.third .website-preview-popup, .third-content .website-preview-popup');
          popups.forEach(popup => {
            (popup as HTMLElement).style.display = 'none';
          });
          
          // Ensure project links work normally on mobile
          const projectLinks = document.querySelectorAll('.third-content li a');
          projectLinks.forEach((link) => {
            // Remove any existing event listeners that might prevent default behavior
            const newLink = link.cloneNode(true);
            link.parentNode?.replaceChild(newLink, link);
          });
        } else {
          // Desktop preview functionality would go here
          // For now, keeping it simple to avoid hydration issues
          console.log('Desktop preview initialized');
        }
      };

      initializePreview();
    }, 100); // Small delay to ensure DOM is ready

    return () => clearTimeout(timer);
  }, [isClient, isMounted, detectMobile]);

  // Cleanup function
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return { isMobile, isClient, isMounted };
};
