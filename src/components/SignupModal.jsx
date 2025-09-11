// src/components/SignupModal.jsx
import React, { useState } from 'react';
import Button from './Button';

const SignupModal = () => {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    writingSample: '',
    plan: 'free',
    verificationCode: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [showVerification, setShowVerification] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Track analytics event
    if (window.gtag) {
      window.gtag('event', showVerification ? 'verification_submit' : 'signup_submit', {
        'event_category': 'engagement',
        'event_label': formData.plan
      });
    }
    
    // Track with Mixpanel if available
    if (window.mixpanel) {
      window.mixpanel.track(showVerification ? 'Verification Submitted' : 'Signup Form Submitted', {
        plan: formData.plan,
        hasWritingSample: formData.writingSample.length > 0
      });
    }
    
    if (showVerification) {
      // Validate verification code
      const newErrors = {};
      if (!formData.verificationCode) {
        newErrors.verificationCode = 'Verification code is required';
      } else if (formData.verificationCode.length !== 6 || !/^\d+$/.test(formData.verificationCode)) {
        newErrors.verificationCode = 'Please enter a valid 6-digit code';
      }
      
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      
      // Submit verification code
      setIsSubmitting(true);
      
      // Simulate API verification
      setTimeout(() => {
        console.log('Verification submitted:', formData);
        setIsSubmitting(false);
        setSubmitSuccess(true);
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
          setFormData({
            email: '',
            name: '',
            writingSample: '',
            plan: 'free',
            verificationCode: ''
          });
          setShowVerification(false);
          document.getElementById('signup-modal').close();
        }, 3000);
      }, 1500);
      
    } else {
      // Validate initial form
      const newErrors = {};
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
      }
      
      if (!formData.name) {
        newErrors.name = 'Name is required';
      }
      
      if (!formData.writingSample) {
        newErrors.writingSample = 'Please provide a writing sample';
      } else if (formData.writingSample.length < 50) {
        newErrors.writingSample = 'Please provide at least 50 characters';
      }
      
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      
      // Submit form data
      setIsSubmitting(true);
      
      // Simulate API call
      setTimeout(() => {
        console.log('Form submitted:', formData);
        setIsSubmitting(false);
        setShowVerification(true);
      }, 1500);
    }
  };

  const closeModal = () => {
    document.getElementById('signup-modal').close();
  };

  return (
    <dialog id="signup-modal" className="w-full max-w-md rounded-lg p-0 backdrop:bg-black backdrop:bg-opacity-50" role="dialog" aria-labelledby="signup-modal-title" aria-modal="true">
      <div className="relative rounded-lg bg-white p-6 shadow-xl">
        {/* Close button */}
        <button
          onClick={closeModal}
          className="absolute right-4 top-4 rounded-full p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-6 text-center">
          <h2 id="signup-modal-title" className="text-2xl font-bold text-[#4A1C78]">Get Started with SLY</h2>
          <p className="text-gray-600">Experience the AI that writes like you</p>
        </div>

        {submitSuccess ? (
          <div className="rounded-md bg-green-50 p-4 text-center">
            <div className="text-xl font-medium text-green-800">✓ Success!</div>
            <p className="text-green-700">
              Account created! You can now start using SLY's AI writing tools.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {showVerification ? (
              <div>
                <div className="mb-4 rounded-md bg-blue-50 p-4 text-center">
                  <p className="text-blue-700">
                    We've sent a verification code to <strong>{formData.email}</strong>
                  </p>
                </div>
                
                <div>
                  <label htmlFor="verificationCode" className="block font-medium text-gray-700">
                    Enter Verification Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="verificationCode"
                    name="verificationCode"
                    value={formData.verificationCode}
                    onChange={handleChange}
                    className={`mt-1 block w-full rounded-md border ${
                      errors.verificationCode ? 'border-red-500' : 'border-gray-300'
                    } px-3 py-2 shadow-sm focus:border-[#4A1C78] focus:outline-none focus:ring-1 focus:ring-[#4A1C78]`}
                    placeholder="6-digit code"
                    maxLength="6"
                    aria-required="true"
                    aria-describedby="verification-error"
                    aria-invalid={errors.verificationCode ? 'true' : 'false'}
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                  />
                  {errors.verificationCode && (
                    <p id="verification-error" className="mt-1 text-sm text-red-500">{errors.verificationCode}</p>
                  )}
                  <p className="mt-2 text-xs text-gray-500">
                    Didn't receive a code? <button type="button" className="text-[#4A1C78] underline" onClick={() => console.log('Resend code')} aria-label="Resend verification code to your email">Resend code</button>
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <label htmlFor="email" className="block font-medium text-gray-700">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`mt-1 block w-full rounded-md border ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    } px-3 py-2 shadow-sm focus:border-[#4A1C78] focus:outline-none focus:ring-1 focus:ring-[#4A1C78]`}
                    placeholder="you@example.com"
                    aria-required="true"
                    aria-describedby="email-error"
                    aria-invalid={errors.email ? 'true' : 'false'}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="name" className="block font-medium text-gray-700">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`mt-1 block w-full rounded-md border ${
                      errors.name ? 'border-red-500' : 'border-gray-300'
                    } px-3 py-2 shadow-sm focus:border-[#4A1C78] focus:outline-none focus:ring-1 focus:ring-[#4A1C78]`}
                    placeholder="Your full name"
                    aria-required="true"
                    aria-describedby="name-error"
                    aria-invalid={errors.name ? 'true' : 'false'}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="writingSample" className="block font-medium text-gray-700">
                    Writing Sample <span className="text-red-500">*</span>
                    <span className="ml-1 text-xs text-gray-500">
                      (We'll use this to learn your style)
                    </span>
                  </label>
                  <textarea
                    id="writingSample"
                    name="writingSample"
                    value={formData.writingSample}
                    onChange={handleChange}
                    rows={4}
                    className={`mt-1 block w-full rounded-md border ${
                      errors.writingSample ? 'border-red-500' : 'border-gray-300'
                    } px-3 py-2 shadow-sm focus:border-[#4A1C78] focus:outline-none focus:ring-1 focus:ring-[#4A1C78]`}
                    placeholder="Paste a sample of your writing here (email, blog post, etc.)"
                    aria-required="true"
                    aria-describedby="writing-sample-error writing-sample-hint"
                    aria-invalid={errors.writingSample ? 'true' : 'false'}
                  />
                  {errors.writingSample ? (
                    <p id="writing-sample-error" className="mt-1 text-sm text-red-500">{errors.writingSample}</p>
                  ) : (
                    <p id="writing-sample-hint" className="mt-1 text-xs text-gray-500">
                      Min. 50 characters. The more you provide, the better we can match your style.
                    </p>
                  )}
                </div>

                <div role="radiogroup" aria-labelledby="plan-group-label">
                  <label id="plan-group-label" className="block font-medium text-gray-700">
                    Select Plan
                  </label>
                  <div className="mt-2 space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        id="plan-free"
                        name="plan"
                        value="free"
                        checked={formData.plan === 'free'}
                        onChange={handleChange}
                        className="h-4 w-4 text-[#4A1C78] focus:ring-[#4A1C78]"
                        aria-describedby="free-plan-description"
                      />
                      <span id="free-plan-description" className="ml-2 text-gray-700">Free Trial</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        id="plan-pro"
                        name="plan"
                        value="pro"
                        checked={formData.plan === 'pro'}
                        onChange={handleChange}
                        className="h-4 w-4 text-[#4A1C78] focus:ring-[#4A1C78]"
                        aria-describedby="pro-plan-description"
                      />
                      <span id="pro-plan-description" className="ml-2 text-gray-700">Pro Plan ($12/month)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        id="plan-team"
                        name="plan"
                        value="team"
                        checked={formData.plan === 'team'}
                        onChange={handleChange}
                        className="h-4 w-4 text-[#4A1C78] focus:ring-[#4A1C78]"
                        aria-describedby="team-plan-description"
                      />
                      <span id="team-plan-description" className="ml-2 text-gray-700">Team Plan ($29/month)</span>
                    </label>
                  </div>
                </div>
              </>
            )}

            <div className="text-center">
              <Button
                primary
                fullWidth
                type="submit"
                disabled={isSubmitting}
                aria-label={isSubmitting ? 'Processing your submission' : (showVerification ? 'Verify code and create your account' : 'Submit signup information')}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : (showVerification ? 'Verify & Create Account' : 'Get Started')}
              </Button>
              <p className="mt-2 text-xs text-gray-500">
                By signing up, you agree to our <a href="#" className="text-[#4A1C78] hover:underline" aria-label="Terms of Service, opens in new tab" target="_blank" rel="noopener noreferrer">Terms of Service</a> and <a href="#" className="text-[#4A1C78] hover:underline" aria-label="Privacy Policy, opens in new tab" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
              </p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
};

export default SignupModal;