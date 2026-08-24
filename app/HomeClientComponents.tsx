'use client';
import dynamic from 'next/dynamic';

export const ThreeJSClient = dynamic(() => import('../components/ThreeJSClient'), {
  ssr: false,
  loading: () => <div></div>
});

export const ResponsiveHeroBackground = dynamic(() => import('../components/ResponsiveHeroBackground'), {
  ssr: false,
  loading: () => <div></div>
});

export const InteractiveStatue = dynamic(() => import('../components/InteractiveStatue'), {
  ssr: false,
  loading: () => <div></div>
});

export const ClientInteractions = dynamic(() => import('./ClientInteractions'), {
  ssr: false,
});
