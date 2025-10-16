import React, { useState } from 'react';

const companies = [
  { name: 'HealthTech Solutions', logo: 'HTS' },
  { name: 'MedCore Systems', logo: 'MCS' },
  { name: 'CarePlus Network', logo: 'CPN' },
  { name: 'DigitalHealth Pro', logo: 'DHP' },
  { name: 'WellCare Alliance', logo: 'WCA' },
  { name: 'MedStream', logo: 'MS' },
  { name: 'HealthBridge', logo: 'HB' },
  { name: 'VitalConnect', logo: 'VC' }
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
                w-32 h-32 mx-auto rounded-2xl flex items-center justify-center
                transition-all duration-500 transform-gpu
                ${activeIndex === index 
                  ? 'bg-primary text-primary-foreground shadow-2xl rotate-y-180' 
                  : 'bg-muted hover:bg-muted/80 shadow-md'
                }
              `}>
                <div className={`
                  font-bold text-xl transition-all duration-500
                  ${activeIndex === index ? 'scale-125' : ''}
                `}>
                  {company.logo}
                </div>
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