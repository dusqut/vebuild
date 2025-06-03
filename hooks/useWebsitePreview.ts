'use client';

import { useEffect } from 'react';

export const useWebsitePreview = () => {
  useEffect(() => {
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

    // Add hover delay for better UX
    const projectItems = document.querySelectorAll('.third-content li');
    projectItems.forEach((item) => {
      let hoverTimeout: NodeJS.Timeout;
      
      item.addEventListener('mouseenter', () => {
        hoverTimeout = setTimeout(() => {
          const popup = item.querySelector('.website-preview-popup') as HTMLElement;
          if (popup) {
            popup.style.transitionDelay = '0.3s';
          }
        }, 300);
      });
      
      item.addEventListener('mouseleave', () => {
        clearTimeout(hoverTimeout);
        const popup = item.querySelector('.website-preview-popup') as HTMLElement;
        if (popup) {
          popup.style.transitionDelay = '0s';
        }
      });
    });

    return () => {
      iframes.forEach((iframe) => {
        const iframeElement = iframe as HTMLIFrameElement;
        iframeElement.removeEventListener('load', () => handleIframeLoad(iframeElement));
      });
    };
  }, []);
};
