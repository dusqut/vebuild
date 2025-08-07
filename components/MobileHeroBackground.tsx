'use client';

import { useEffect, useState } from 'react';

const MobileHeroBackground = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // This component returns null since the background is handled by CSS
  // It's just used to prevent Three.js from loading on mobile
  return null;
};

export default MobileHeroBackground;
