// src/components/CtaSection.jsx
import React from 'react';
import Button from './Button';

const CtaSection = () => {
  return (
    <section id="try-it-free" className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
          <div className="md:w-1/2">
            <h2 className="mb-4 text-3xl font-bold text-[#4A1C78] md:text-4xl">
              Try SLY Free — No credit card needed
            </h2>
            <p className="mb-6 text-lg text-gray-600">
              Test how well it captures your tone in under 60 seconds.
            </p>
            <Button 
              primary 
              aria-label="Get started with SLY free trial"
              onClick={() => document.getElementById('signup-modal').showModal()}
            >
              Get Started Now
            </Button>
          </div>
          
          <div className="relative w-full md:w-2/5">
            <div className="overflow-hidden rounded-lg border border-gray-200 shadow-xl">
              <img 
                src="/assets/images/sly-interface.png" 
                alt="SLY interface screenshot" 
                className="w-full"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://placehold.co/800x450/FAF5F0/4A1C78?text=SLY+Interface";
                }}
              />
            </div>
            <div className="absolute -bottom-3 -right-3 rounded-lg bg-[#FFCC66] p-4 shadow-lg">
              <p className="font-bold text-[#4A1C78]">AI that captures your unique voice</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;