// src/components/Footer.jsx
import React from 'react';
import Button from './Button';

const Footer = () => {
  return (
    <footer className="bg-white">
      <div className="container mx-auto px-4 py-16">
        {/* Final CTA Section */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-[#4A1C78] md:text-4xl">
            Start writing and Sound like yourself — today
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600">
            Get started in under a minute. No credit card required.
          </p>
          <Button 
            primary 
            size="large"
            onClick={() => document.getElementById('signup-modal').showModal()}
          >
            Start Free
          </Button>
          <div className="mx-auto mt-6 max-w-3xl rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-700">
              <span className="mr-2 text-xl">🔒</span> Your writing is private. SLY never uses your content to train public models. Built responsibly with OpenAI technology.
            </p>
          </div>
        </div>
        
        {/* Navigation and Social Links */}
        <div className="flex flex-col justify-between gap-8 border-t border-gray-200 pt-8 md:flex-row">
          <div>
            <div className="mb-4 flex items-center">
              <div className="mr-2 h-8 w-8">
                <img 
                  src="/assets/images/Purp-Logo.png" 
                  alt="SLY Logo" 
                  className="h-8 w-auto"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/32x32/4A1C78/FFFFFF?text=SLY";
                  }}
                />
              </div>
              <span className="text-xl font-bold text-[#4A1C78]">SLY</span>
            </div>
            <p className="text-sm text-gray-500">© 2025 SLY – Sound like yourself.</p>
          </div>
          
          <div className="flex flex-1 flex-wrap justify-between gap-8 md:gap-4">
            <div>
              <h3 className="mb-3 text-sm font-semibold text-[#4A1C78]">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-600 hover:text-[#4A1C78]">Features</a></li>
                <li><a href="#" className="text-gray-600 hover:text-[#4A1C78]">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="mb-3 text-sm font-semibold text-[#4A1C78]">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-600 hover:text-[#4A1C78]">About</a></li>
                <li><a href="#" className="text-gray-600 hover:text-[#4A1C78]">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="mb-3 text-sm font-semibold text-[#4A1C78]">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-600 hover:text-[#4A1C78]">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-600 hover:text-[#4A1C78]">Terms</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="mb-3 text-sm font-semibold text-[#4A1C78]">Connect</h3>
              <div className="flex space-x-4">
                <a href="https://linkedin.com/company/sly" className="text-gray-500 hover:text-[#4A1C78]" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a href="https://twitter.com/sly" className="text-gray-500 hover:text-[#4A1C78]" aria-label="Twitter/X" target="_blank" rel="noopener noreferrer">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="https://facebook.com/sly" className="text-gray-500 hover:text-[#4A1C78]" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="https://instagram.com/sly" className="text-gray-500 hover:text-[#4A1C78]" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="https://medium.com/@sly" className="text-gray-500 hover:text-[#4A1C78]" aria-label="Medium" target="_blank" rel="noopener noreferrer">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75S24 8.83 24 12z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;