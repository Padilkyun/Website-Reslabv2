'use client';

import React, { useEffect } from 'react';

interface ModelViewerProps {
  src: string;
  alt: string;
}

const ModelViewer: React.FC<ModelViewerProps> = ({ src, alt }) => {
  useEffect(() => {
    // Load model-viewer script from CDN
    const script = document.createElement('script');
    script.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
    script.type = 'module';
    script.async = true;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return React.createElement('model-viewer', {
    src,
    alt,
    'auto-rotate': true,
    'camera-controls': true,
    ar: true,
    'shadow-intensity': '1',
    'touch-action': 'pan-y',
    style: { width: '100%', height: '100%' }
  });
};

export default ModelViewer;
