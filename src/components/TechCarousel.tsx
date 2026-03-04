"use client";

import React from 'react';

const technologies = [
  { name: 'Internet of Things', logo: '/iot.png' },
  { name: 'Artificial Intelligence', logo: '/AI.png' },
  { name: 'Robotics', logo: '/robot.png' },
  { name: '3D Modelling', logo: '/3d.png' },
  { name: 'Website', logo: '/website.png' },
  { name: 'Mobile App', logo: '/mobile.png' },
  { name: 'Augmented Reality', logo: '/AR.png' },
];

// Helper to repeat array n times
const repeatArray = (arr: any[], times: number): any[] => {
  let result: any[] = [];
  for (let i = 0; i < times; i++) {
    result = result.concat(arr);
  }
  return result;
};

export default function TechCarousel() {
  return (
    <div className="overflow-hidden relative w-full py-8">
      {/* full width carousel */}
      <div>
        <div className="flex animate-slide whitespace-nowrap gap-4 md:gap-6">
          {repeatArray(technologies, 4).map((tech, index) => (
            <div
              key={index}
              className="glassmorphism-card flex flex-col items-center justify-center min-w-[140px] md:min-w-[200px] p-4 md:p-6 rounded-xl transition-all duration-300 hover:scale-110 hover:bg-orange-500 hover:shadow-[0_0_30px_rgba(249,115,22,0.8)] cursor-pointer"
            >
              <img src={tech.logo} alt={tech.name} className="w-20 h-20 mb-4" />
              <span className="text-white font-semibold text-lg">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .glassmorphism-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        @keyframes slide {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-slide {
          animation: slide 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
