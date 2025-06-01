'use client';

import dynamic from 'next/dynamic';
import ErrorBoundary from '../components/ErrorBoundary';

const ThreeJSClient = dynamic(() => import('../components/ThreeJSClient'), {
  ssr: false,
  loading: () => (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-gray-900 to-black">
      <div className="loading-screen">
        <div className="spinner"></div>
        <p className="mt-4 text-white text-sm">Loading Three Graces...</p>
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
