// src/components/Hero.jsx
import React from 'react';
import Button from './Button';

const Hero = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing-section').scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToHowItWorks = () => {
    document.getElementById('try-it-free').scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section className="bg-[#FAF5F0] pt-6 pb-16 md:pb-24">
      {/* Navigation Header with Logo */}
      <div className="container mx-auto px-4 mb-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="/assets/images/Purp-Logo.png" 
              alt="SLY Logo" 
              className="h-10 w-auto mr-3"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/40x40/4A1C78/FFFFFF?text=SLY";
              }}
            />
            <div className="flex items-baseline">
              <div className="text-xl font-bold text-[#4A1C78]">SLY</div>
              <div className="ml-2 text-sm hidden md:block text-gray-600">— Sound Like Yourself</div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-[#4A1C78] hover:text-[#6B3E96] font-medium hidden md:block" aria-label="About SLY">About</a>
            <a href="#" className="text-[#4A1C78] hover:text-[#6B3E96] font-medium hidden md:block" aria-label="SLY Blog">Blog</a>
            <Button 
              secondary
              onClick={() => {
                document.getElementById('signup-modal').showModal();
                // Track with analytics
                if (window.gtag) {
                  window.gtag('event', 'nav_login_click', {
                    'event_category': 'engagement',
                    'event_label': 'navigation'
                  });
                }
                if (window.mixpanel) {
                  window.mixpanel.track('Navigation Login Clicked');
                }
              }}
              className="text-sm px-4 py-1"
              ariaLabel="Log in to your SLY account"
            >
              Login
            </Button>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-16 md:flex-row md:justify-between">
          <div className="md:w-1/2">
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              The AI writing tool that actually sounds like <span className="text-[#4A1C78]">you</span>
            </h1>
            <p className="mb-8 text-lg text-gray-700 md:text-xl">
              SLY helps you write emails, posts, and content in your own voice using AI trained on your writing.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                primary 
                onClick={() => {
                  document.getElementById('signup-modal').showModal();
                  // Track with Google Analytics
                  if (window.gtag) {
                    window.gtag('event', 'hero_cta_click', {
                      'event_category': 'engagement',
                      'event_label': 'primary_button'
                    });
                  }
                  // Track with Mixpanel if available
                  if (window.mixpanel) {
                    window.mixpanel.track('Hero CTA Clicked');
                  }
                }}
                aria-label="Start free with SLY"
              >
                Start Free
              </Button>
              <Button 
                secondary
                onClick={scrollToHowItWorks}
                aria-label="Learn how SLY works"
              >
                See How It Works
              </Button>
            </div>
          </div>
          
          <div className="relative md:w-2/5">
            <div className="relative h-72 w-full overflow-hidden rounded-lg shadow-xl md:h-80 lg:h-96">
              <img 
                src="/assets/images/writing-scene.png" 
                alt="Person writing with SLY" 
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://placehold.co/600x400/FAF5F0/4A1C78?text=SLY+Writing+Scene";
                }}
              />
              
              <div className="absolute bottom-6 left-0 w-full text-center">
                <div className="inline-block rounded-full bg-white bg-opacity-90 px-4 py-2 font-semibold text-[#4A1C78] shadow-lg">
                  <span className="font-bold">Sound Like Yourself</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;