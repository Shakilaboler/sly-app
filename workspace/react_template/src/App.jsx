// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Features from './components/Features';
import CtaSection from './components/CtaSection';
import StripePricingTable from './components/StripePricingTable'; // Updated pricing table with Stripe
import UseCases from './components/UseCases';
import Testimonials from './components/Testimonials';
import TrustSection from './components/TrustSection';
import PartnerLogoMarquee from './components/PartnerLogoMarquee';
import EnhancedSignupModal from './components/EnhancedSignupModal'; // Enhanced signup with AI
import Footer from './components/Footer';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <div className="min-h-screen font-['Inter'] bg-[#FAF5F0] text-[#333]">
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <PartnerLogoMarquee />
              <Features />
              <CtaSection />
              <UseCases />
              <StripePricingTable />
              <Testimonials />
              <TrustSection />
              <div className="sticky bottom-0 z-50 bg-[#4A1C78] py-4 md:relative md:z-0 md:bg-transparent md:py-0">
                <div className="container mx-auto px-4 text-center md:hidden">
                  <button 
                    onClick={() => {
                      document.getElementById('signup-modal').showModal();
                      // Track modal open with Google Analytics
                      if (window.gtag) {
                        window.gtag('event', 'mobile_cta_click', {
                          'event_category': 'engagement',
                          'event_label': 'sticky_button'
                        });
                      }
                      // Track with Mixpanel if available
                      if (window.mixpanel) {
                        window.mixpanel.track('Mobile CTA Clicked');
                      }
                    }}
                    className="rounded-full bg-[#FFCC66] px-8 py-3 font-bold text-[#4A1C78] shadow-lg transition-all hover:bg-opacity-80"
                  >
                    Start Free
                  </button>
                </div>
              </div>
              <EnhancedSignupModal />
              <Footer />
            </>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;