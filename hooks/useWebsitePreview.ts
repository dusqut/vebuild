'use client';

import { useEffect } from 'react';

export const useWebsitePreview = () => {
  useEffect(() => {
    // Delay to ensure DOM is ready
    const initializePreview = () => {
      const handleIframeLoad = (iframe: HTMLIFrameElement) => {
        const loadingMessage = iframe.parentElement?.querySelector('.loading-message') as HTMLElement;
        if (loadingMessage) {
          loadingMessage.style.display = 'none';
        }
      };

      const iframes = document.querySelectorAll('.website-preview-popup iframe');
      
      iframes.forEach((iframe) => {
        const iframeElement = iframe as HTMLIFrameElement;
        
        // Set up event listeners
        iframeElement.addEventListener('load', () => {
          setTimeout(() => handleIframeLoad(iframeElement), 1000);
        });
        
        // Fallback timeout to hide loading message regardless of load status
        setTimeout(() => {
          const loadingMessage = iframeElement.parentElement?.querySelector('.loading-message') as HTMLElement;
          if (loadingMessage && loadingMessage.style.display !== 'none') {
            loadingMessage.style.display = 'none';
          }
        }, 5000);
      });

      // Handle click events to toggle popups (keep them open when clicked)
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
            document.querySelectorAll('.website-preview-popup.active').forEach((activePopup) => {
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

      // Add hover functionality for list items
      const handleMouseEnter = (event: Event) => {
        const listItem = event.currentTarget as HTMLElement;
        const popup = listItem.querySelector('.website-preview-popup') as HTMLElement;
        if (popup && !popup.classList.contains('active')) {
          // Hover effect is handled by CSS
        }
      };

      const handleMouseLeave = (event: Event) => {
        const listItem = event.currentTarget as HTMLElement;
        const popup = listItem.querySelector('.website-preview-popup') as HTMLElement;
        if (popup && !popup.classList.contains('active')) {
          // Hover effect is handled by CSS
        }
      };

      // Add click listeners to project links
      const projectLinks = document.querySelectorAll('.third-content li a');
      projectLinks.forEach((link) => {
        link.addEventListener('click', handleProjectClick);
      });

      // Add hover listeners to list items (for desktop)
      const projectItems = document.querySelectorAll('.third-content li');
      projectItems.forEach((item) => {
        item.addEventListener('mouseenter', handleMouseEnter);
        item.addEventListener('mouseleave', handleMouseLeave);
      });

      // Add close button listeners with better event handling
      const closeButtons = document.querySelectorAll('.website-preview-popup .close-btn');
      closeButtons.forEach((btn) => {
        // Remove any existing listeners to prevent duplicates
        btn.removeEventListener('click', handleClosePopup);
        // Add new listener
        btn.addEventListener('click', handleClosePopup);
        
        // Also add touch event for mobile
        btn.addEventListener('touchstart', handleClosePopup);
      });

      // Close popup with Escape key
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          document.querySelectorAll('.website-preview-popup.active').forEach((popup) => {
            popup.classList.remove('active');
          });
        }
      };
      
      document.addEventListener('keydown', handleKeyDown);

      // Close popup when clicking outside (mobile backdrop)
      const handleBackdropClick = (event: Event) => {
        const target = event.target as HTMLElement;
        if (target.classList.contains('website-preview-popup') && target.classList.contains('active')) {
          target.classList.remove('active');
        }
      };
      
      document.addEventListener('click', handleBackdropClick);

      return () => {
        iframes.forEach((iframe) => {
          const iframeElement = iframe as HTMLIFrameElement;
          iframeElement.removeEventListener('load', () => handleIframeLoad(iframeElement));
        });
        
        projectLinks.forEach((link) => {
          link.removeEventListener('click', handleProjectClick);
        });
        
        projectItems.forEach((item) => {
          item.removeEventListener('mouseenter', handleMouseEnter);
          item.removeEventListener('mouseleave', handleMouseLeave);
        });
        
        closeButtons.forEach((btn) => {
          btn.removeEventListener('click', handleClosePopup);
          btn.removeEventListener('touchstart', handleClosePopup);
        });
        
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('click', handleBackdropClick);
      };
    };

    // Initialize with a small delay to ensure DOM is ready
    const timer = setTimeout(initializePreview, 100);
    
    return () => {
      clearTimeout(timer);
    };
  }, []);
};
