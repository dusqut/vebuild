'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const InteractiveStatue = dynamic(() => import('../components/InteractiveStatue'), {
  ssr: false,
  loading: () => <div></div>
});

// Default English service data (fallback)
const defaultServiceData = {
  design: "We create stunning, user-centered designs that captivate and engage. Our design philosophy focuses on creating beautiful, intuitive interfaces that not only look exceptional but also provide seamless user experiences. From concept to pixel-perfect execution, we ensure every element serves both form and function.",
  development: "Our development expertise brings designs to life with robust, scalable solutions. We leverage cutting-edge technologies and best practices to build fast, secure, and maintainable applications. From responsive websites to complex web applications, we deliver code that performs flawlessly across all platforms.",
  innovation: "We push boundaries with emerging technologies and creative solutions. Our innovation-driven approach ensures your project stays ahead of the curve, incorporating the latest trends in web development, AI integration, and interactive experiences that set your brand apart from the competition."
};

interface ServiceData {
  design: string;
  development: string;
  innovation: string;
}

interface ClientInteractionsProps {
  serviceData?: ServiceData;
}

export default function ClientInteractions({ serviceData = defaultServiceData }: ClientInteractionsProps) {
  const [selectedService, setSelectedService] = useState<'design' | 'development' | 'innovation'>('design');

  return (
    <div className="second">
      <div className="second-container">
        <ul>
          <li 
            id="design" 
            className={selectedService === 'design' ? 'active' : ''}
            onClick={() => setSelectedService('design')}
          >
            Design
          </li>
          <li 
            id="development" 
            className={selectedService === 'development' ? 'active' : ''}
            onClick={() => setSelectedService('development')}
          >
            Development
          </li>
          <li 
            id="innovation" 
            className={selectedService === 'innovation' ? 'active' : ''}
            onClick={() => setSelectedService('innovation')}
          >
            Innovation
          </li>
        </ul>
        <p id="content">{serviceData[selectedService]}</p>
      </div>
      <div id="canvas-container-details">
        <InteractiveStatue key="interactive-statue" selectedService={selectedService} />
      </div>
    </div>
  );
}
