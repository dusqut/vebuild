'use client';

import dynamic from 'next/dynamic';
import ErrorBoundary from '../components/ErrorBoundary';

const ThreeJSClient = dynamic(() => import('../components/ThreeJSClient'), {
  ssr: false,
});

const InteractiveStatue = dynamic(() => import('../components/InteractiveStatue'), {
  ssr: false,
});

export default function Home() {
  return (
    <ErrorBoundary>
      <div className="page">
        <div className="first">
          <ThreeJSClient />
        </div>
        
        <div className="second">
          <div className="second-container">
            <h1>Classical Beauty</h1>
            <p>
              The Three Graces, known in Greek mythology as the Charites, represent the goddesses of charm, beauty, and creativity. 
              These divine sisters embody the classical ideals of grace and elegance that have inspired artists for millennia.
            </p>
            <p>
              Created during the height of classical sculpture, this masterpiece captures the eternal dance of beauty, 
              demonstrating the timeless appeal of mythological subjects in art.
            </p>
          </div>
        </div>
          <div className="third">
          <div className="third-container">
            <div className="third-content">
              <h1>Interactive Experience</h1>
              <p>
                This interactive 3D experience brings classical sculpture into the digital age, allowing you to explore 
                each grace in detail and learn about their individual characteristics and mythological significance.
              </p>
              <p>
                Use your mouse or touch to rotate and zoom the sculpture. Discover the intricate details that make 
                this masterpiece a timeless work of art.
              </p>
              <div className="footer">
                <p>Experience the beauty of classical art through modern technology</p>
              </div>
            </div>
            <div className="third-statue">
              <InteractiveStatue />
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
