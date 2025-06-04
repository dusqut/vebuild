'use client';

import { useEffect, useCallback, useState, useRef } from 'react';

export const useWebsitePreview = () => {
  const [isMobile, setIsMobile] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Enhanced mobile detection specifically for "Our Projects" section
  const detectMobile = useCallback(() => {
    const screenCheck = window.innerWidth <= 768;
    const userAgentCheck = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const touchCheck = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // Additional check for hover capability
    const hoverCheck = window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    
    return screenCheck || userAgentCheck || (touchCheck && hoverCheck);
  }, []);

  useEffect(() => {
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
          
          // Add mobile-specific click handler
          (newLink as HTMLElement).addEventListener('click', (e) => {
            e.preventDefault();
            const href = (newLink as HTMLAnchorElement).href;
            // Add small delay for touch feedback
            setTimeout(() => {
              window.open(href, '_blank', 'noopener,noreferrer');
            }, 150);
          });
        });
        
        return;
      }

      // Desktop functionality - enhanced popup handling
      const handleIframeLoad = (iframe: HTMLIFrameElement) => {
        const loadingMessage = iframe.parentElement?.querySelector('.loading-message') as HTMLElement;
        if (loadingMessage) {
          loadingMessage.style.display = 'none';
        }
      };

      const iframes = document.querySelectorAll('.third .website-preview-popup iframe, .third-content .website-preview-popup iframe');
      
      iframes.forEach((iframe) => {
        const iframeElement = iframe as HTMLIFrameElement;
        
        // Set up event listeners
        iframeElement.addEventListener('load', () => {
          setTimeout(() => handleIframeLoad(iframeElement), 1000);
        });
        
        // Fallback timeout to hide loading message
        setTimeout(() => {
          const loadingMessage = iframeElement.parentElement?.querySelector('.loading-message') as HTMLElement;
          if (loadingMessage && loadingMessage.style.display !== 'none') {
            loadingMessage.style.display = 'none';
          }
        }, 5000);
      });

      // Enhanced hover and click handling for desktop
      const handleProjectClick = (event: Event) => {
        event.preventDefault();
        event.stopPropagation();
        const link = event.currentTarget as HTMLAnchorElement;
        const listItem = link.closest('li');
        const popup = listItem?.querySelector('.website-preview-popup') as HTMLElement;
        
        if (popup) {
          // Toggle the popup state
          if (popup.classList.contains('active')) {
            popup.classList.remove('active');
          } else {
            // Close any other open popups first
            document.querySelectorAll('.third .website-preview-popup.active, .third-content .website-preview-popup.active').forEach((activePopup) => {
              activePopup.classList.remove('active');
            });
            // Show current popup
            popup.classList.add('active');
          }
        }
      };

      const handleClosePopup = (event: Event) => {
        event.preventDefault();
        event.stopPropagation();
        const closeBtn = event.currentTarget as HTMLElement;
        const popup = closeBtn.closest('.website-preview-popup') as HTMLElement;
        if (popup) {
          popup.classList.remove('active');
        }
      };

      // Add click listeners to project links (desktop only)
      const projectLinks = document.querySelectorAll('.third-content li a');
      projectLinks.forEach((link) => {
        link.addEventListener('click', handleProjectClick);
      });

      // Add close button listeners
      const closeButtons = document.querySelectorAll('.third .website-preview-popup .close-btn, .third-content .website-preview-popup .close-btn');
      closeButtons.forEach((btn) => {
        btn.addEventListener('click', handleClosePopup);
      });

      // Close popup with Escape key
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          document.querySelectorAll('.third .website-preview-popup.active, .third-content .website-preview-popup.active').forEach((popup) => {
            popup.classList.remove('active');
          });
        }
      };
      
      document.addEventListener('keydown', handleKeyDown);

      // Close popup when clicking outside
      const handleBackdropClick = (event: Event) => {
        const target = event.target as HTMLElement;
        if (target.classList.contains('website-preview-popup') && target.classList.contains('active')) {
          target.classList.remove('active');
        }
      };
      
      document.addEventListener('click', handleBackdropClick);

      // Cleanup function
      return () => {
        projectLinks.forEach((link) => {
          link.removeEventListener('click', handleProjectClick);
        });
        
        closeButtons.forEach((btn) => {
          btn.removeEventListener('click', handleClosePopup);
        });
        
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('click', handleBackdropClick);
      };
    };

    // Handle window resize with debouncing
    const handleResize = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        const newIsMobile = detectMobile();
        setIsMobile(newIsMobile);
        
        if (newIsMobile) {
          // Hide all active popups when switching to mobile
          const activePopups = document.querySelectorAll('.third .website-preview-popup.active, .third-content .website-preview-popup.active');
          activePopups.forEach(popup => {
            popup.classList.remove('active');
            (popup as HTMLElement).style.display = 'none';
          });
        }
      }, 250);
    };

    // Initialize with a small delay to ensure DOM is ready
    const initTimer = setTimeout(initializePreview, 100);
    
    // Add resize listener
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    
    return () => {
      clearTimeout(initTimer);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [detectMobile]);

  return { isMobile };
};
