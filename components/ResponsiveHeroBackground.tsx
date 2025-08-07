'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const ThreeJSClient = dynamic(() => import('./ThreeJSClient'), {
  ssr: false,
  loading: () => <div></div>
});

const ResponsiveHeroBackground = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Don't render anything until mounted to avoid hydration mismatch
  if (!mounted) {
    return <div></div>;
  }

  // On mobile, return null since background is handled by CSS
  // On desktop, render the Three.js component
  return isMobile ? null : <ThreeJSClient key="main-statue" />;
};

export default ResponsiveHeroBackground;
