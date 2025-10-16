"use client";
import React, { useState } from 'react';

const companies = [
  { name: 'HealthTech Solutions', logo: '/Untitled_logo_2_free-file (1).jpg'},
  { name: 'MedCore Systems', logo: '/Untitled_logo_3_free-file.jpg' },
  { name: 'CarePlus Network', logo: '/Untitled_logo_4_free-file.jpg' },
  { name: 'DigitalHealth Pro', logo: '/Untitled_logo_5_free-file.jpg' },
  { name: 'WellCare Alliance', logo: '/Untitled_logo_8_free-file.jpg' },
  { name: 'MedStream', logo: '/Untitled_logo_9_free-file.jpg' },
  { name: 'HealthBridge', logo: '/Untitled_logo_10_free-file.jpg' },
  { name: 'VitalConnect', logo: '/Untitled_logo_11_free-file.jpg' }
];

export function TrustedCompaniesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl mb-4">
            Trusted by Leading Healthcare Companies
          </h2>
          <p className="text-xl text-muted-foreground">
            Partnering with industry leaders to provide the best healthcare solutions
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {companies.map((company, index) => (
            <div
              key={index}
              className={`relative cursor-pointer transition-all duration-300 ${
                activeIndex === index ? 'scale-110 z-10' : 'hover:scale-105'
              }`}
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            >
              <div className={`
                w-32 h-32 mx-auto rounded-2xl overflow-hidden
                transition-all duration-500 transform-gpu
                ${activeIndex === index
                  ? 'shadow-2xl rotate-y-180'
                  : 'shadow-md'
                }
              `}>
                <img
                  src={company.logo}
                  alt={company.name}
                  className={`
                    w-full h-full object-cover transition-all duration-500
                    ${activeIndex === index ? 'scale-125' : ''}
                  `}
                />
              </div>
              
              {activeIndex === index && (
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-40">
                  <div className="bg-background border rounded-lg p-3 shadow-lg text-center">
                    <div className="text-sm font-medium">{company.name}</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <style>{`
          .rotate-y-180 {
            transform: rotateY(180deg);
          }
        `}</style>
      </div>
    </section>
  );
}