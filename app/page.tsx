'use client';

import dynamic from 'next/dynamic';
import ErrorBoundary from '../components/ErrorBoundary';

const ThreeJSClient = dynamic(() => import('../components/ThreeJSClient'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full h-screen bg-gradient-to-b from-gray-900 to-black">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white mb-4"></div>
        <div className="text-white text-sm">Loading Three Graces...</div>
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <ErrorBoundary>
      <ThreeJSClient />
    </ErrorBoundary>
  );
}
