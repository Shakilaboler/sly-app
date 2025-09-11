import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-4">
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-[#4A1C78]" aria-label="404 - Page Not Found">
          404 – Page Not Found
        </h1>
        <p className="mt-4 text-gray-500">
          That page doesn't exist. Let's get you back{' '}
          <Link to="/" className="underline text-[#FFCC66] hover:text-[#4A1C78] transition-colors" aria-label="Return to homepage">
            home
          </Link>.
        </p>
        <div className="mt-8">
          <svg className="mx-auto h-24 w-24" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 3L30 9V21L18 33L6 21V9L18 3Z" fill="#4A1C78" stroke="#FFCC66" strokeWidth="2"/>
            <circle cx="13" cy="15" r="2" fill="#FFCC66"/>
            <circle cx="23" cy="15" r="2" fill="#FFCC66"/>
            <path d="M13 25C15.5 22 20.5 22 23 25" stroke="#FFCC66" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="mt-8">
          <Link 
            to="/" 
            className="px-6 py-3 bg-[#4A1C78] text-white rounded-lg hover:bg-opacity-90 transition-all"
            aria-label="Return to SLY homepage"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;