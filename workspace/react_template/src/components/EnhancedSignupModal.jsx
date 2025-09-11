// src/components/EnhancedSignupModal.jsx
import React, { useState, useEffect } from 'react';
import Button from './Button';
import { saveUserData } from '../utils/environment';

const EnhancedSignupModal = () => {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    writingSample: '',
    plan: 'free',
    verificationCode: '',
    tonePreference: 'professional'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiPreview, setAiPreview] = useState(null);

  // Tone options for the user to select
  const toneOptions = [
    { id: 'professional', label: 'Professional', description: 'Clear, concise, business-appropriate' },
    { id: 'casual', label: 'Casual', description: 'Relaxed, conversational, friendly' },
    { id: 'confident', label: 'Confident', description: 'Assertive, authoritative, strong' },
    { id: 'warm', label: 'Warm', description: 'Empathetic, supportive, caring' },
    { id: 'funny', label: 'Funny', description: 'Humorous, light, playful' },
  ];

  useEffect(() => {
    // Analyze writing sample after user stops typing (500ms debounce)
    const timerId = setTimeout(() => {
      if (formData.writingSample && formData.writingSample.length >= 50) {
        analyzeWritingSample();
      }
    }, 500);

    return () => clearTimeout(timerId);
  }, [formData.writingSample]);

  const analyzeWritingSample = async () => {
    if (!formData.writingSample || formData.writingSample.length < 50 || isAnalyzing) {
      return;
    }

    setIsAnalyzing(true);

    try {
      // In a real implementation, this would call an API endpoint
      // For now, we'll use a mock implementation with setTimeout
      setTimeout(() => {
        // Mock analysis result
        const mockTones = [
          { name: 'Professional', confidence: 0.75 },
          { name: 'Confident', confidence: 0.60 },
          { name: 'Casual', confidence: 0.35 },
        ];

        // Detect likely name from text
        const nameMatch = formData.writingSample.match(/(?:I am|I'm|my name is) (\w+)/i);
        const detectedName = nameMatch ? nameMatch[1] : null;

        if (detectedName && !formData.name) {
          setFormData(prev => ({ ...prev, name: detectedName }));
        }

        setAiAnalysis({
          tones: mockTones,
          metrics: {
            wordCount: formData.writingSample.split(/\s+/).length,
            sentenceCount: formData.writingSample.split(/[.!?]+\s/).length,
          }
        });

        setIsAnalyzing(false);
      }, 800);
    } catch (error) {
      console.error('Error analyzing text:', error);
      setIsAnalyzing(false);
    }
  };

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

  const generatePreview = () => {
    if (!formData.writingSample || formData.writingSample.length < 50) {
      return;
    }

    // In a real implementation, this would call an LLM API
    // For now, we'll use predefined examples based on the selected tone
    const tone = formData.tonePreference;
    const userName = formData.name || 'User';
    
    let previewText = '';
    
    switch (tone) {
      case 'professional':
        previewText = `Dear Team,\n\nI wanted to share some thoughts on our recent project milestones. The progress we've made is significant, and I believe we're on track to meet our quarterly objectives.\n\nPlease review the attached report and let me know if you have any questions or need clarification on any points.\n\nBest regards,\n${userName}`;
        break;
      case 'casual':
        previewText = `Hey everyone,\n\nJust wanted to check in about how things are going with the project. I think we're making good progress and should hit our targets without too much stress.\n\nTake a look at what I put together and let me know what you think!\n\nCheers,\n${userName}`;
        break;
      case 'confident':
        previewText = `Team,\n\nI've analyzed our project trajectory and can confirm we will exceed our quarterly goals. The data clearly indicates our strategy is working exceptionally well.\n\nReview the comprehensive analysis I've prepared. I'm available to address any questions you may have.\n\nRegards,\n${userName}`;
        break;
      case 'warm':
        previewText = `Hello everyone,\n\nI hope you're all doing well today. I wanted to share some wonderful news about our project progress. Everyone's hard work is really paying off, and I'm so appreciative of all your contributions.\n\nI've attached a little update for you to look through when you have time. Please don't hesitate to reach out if you need any support or have questions.\n\nWarmly,\n${userName}`;
        break;
      case 'funny':
        previewText = `Hey team,\n\nSurvival update from project-land: we're still alive and kicking! Our metrics are through the roof (unlike my houseplant, RIP).\n\nCheck out the attached report that I definitely didn't finish at 2 AM with questionable amounts of coffee. Feedback welcome, especially if it's positive!\n\nStaying caffeinated,\n${userName}`;
        break;
      default:
        previewText = `Hello,\n\nI wanted to provide an update on our project status. We've made good progress toward our goals this quarter.\n\nPlease review the attached information and let me know if you have questions.\n\nRegards,\n${userName}`;
    }
    
    setAiPreview({
      text: previewText,
      tone: toneOptions.find(t => t.id === tone).label
    });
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
        hasWritingSample: formData.writingSample.length > 0,
        selectedTone: formData.tonePreference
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
        
        // Save user data to local storage
        saveUserData({
          name: formData.name,
          email: formData.email,
          plan: formData.plan,
          tonePreference: formData.tonePreference,
          signupDate: new Date().toISOString(),
        });
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
          setFormData({
            email: '',
            name: '',
            writingSample: '',
            plan: 'free',
            verificationCode: '',
            tonePreference: 'professional'
          });
          setShowVerification(false);
          setAiAnalysis(null);
          setAiPreview(null);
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
      
      // If we have a writing sample but no AI preview yet, generate one
      if (formData.writingSample?.length >= 50 && !aiPreview) {
        generatePreview();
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
                  
                  {isAnalyzing && (
                    <div className="mt-2 text-xs text-[#4A1C78]">
                      <div className="flex items-center">
                        <svg className="h-4 w-4 animate-spin text-[#4A1C78]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span className="ml-2">Analyzing your writing style...</span>
                      </div>
                    </div>
                  )}
                  
                  {aiAnalysis && (
                    <div className="mt-2 rounded-md bg-purple-50 p-2 text-xs">
                      <p className="font-medium text-[#4A1C78]">Writing Analysis:</p>
                      <div className="mt-1">
                        <p>Detected Tones:</p>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {aiAnalysis.tones.map((tone, idx) => (
                            <span key={idx} className="inline-flex items-center rounded-full bg-purple-100 px-2 py-1 text-xs font-medium text-purple-800">
                              {tone.name} ({Math.round(tone.confidence * 100)}%)
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                {formData.writingSample && formData.writingSample.length >= 50 && (
                  <div>
                    <label id="tone-preference-label" className="block font-medium text-gray-700">
                      Select Your Preferred Tone
                    </label>
                    <div className="mt-2 space-y-2" role="radiogroup" aria-labelledby="tone-preference-label">
                      {toneOptions.map((tone) => (
                        <label key={tone.id} className="flex items-center">
                          <input
                            type="radio"
                            name="tonePreference"
                            value={tone.id}
                            checked={formData.tonePreference === tone.id}
                            onChange={handleChange}
                            className="h-4 w-4 text-[#4A1C78] focus:ring-[#4A1C78]"
                            aria-describedby={`tone-${tone.id}-description`}
                          />
                          <span className="ml-2 flex flex-col">
                            <span className="text-sm text-gray-700">{tone.label}</span>
                            <span id={`tone-${tone.id}-description`} className="text-xs text-gray-500">{tone.description}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                    
                    {!aiPreview && (
                      <div className="mt-2 flex justify-center">
                        <Button 
                          secondary 
                          type="button" 
                          className="text-sm"
                          onClick={generatePreview}
                          aria-label="Generate a sample of how SLY would write using your style"
                        >
                          Preview My SLY Style
                        </Button>
                      </div>
                    )}
                    
                    {aiPreview && (
                      <div className="mt-3 rounded-md bg-gray-50 p-3">
                        <p className="mb-2 text-sm font-medium text-gray-700">Here's how SLY would write as you ({aiPreview.tone} tone):</p>
                        <div className="max-h-32 overflow-y-auto rounded border border-gray-200 bg-white p-2 text-sm text-gray-700">
                          {aiPreview.text.split('\n').map((line, i) => (
                            <React.Fragment key={i}>
                              {line}
                              <br />
                            </React.Fragment>
                          ))}
                        </div>
                        <p className="mt-2 text-xs text-gray-500">
                          This is just a preview. SLY will continue to refine your style as you use it.
                        </p>
                      </div>
                    )}
                  </div>
                )}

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
                      <span id="free-plan-description" className="ml-2 text-gray-700">Free Trial (5 generations/month)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        id="plan-creator"
                        name="plan"
                        value="creator"
                        checked={formData.plan === 'creator'}
                        onChange={handleChange}
                        className="h-4 w-4 text-[#4A1C78] focus:ring-[#4A1C78]"
                        aria-describedby="creator-plan-description"
                      />
                      <span id="creator-plan-description" className="ml-2 text-gray-700">Creator Plan ($15/month)</span>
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
                      <span id="pro-plan-description" className="ml-2 text-gray-700">Pro Plan ($30/month)</span>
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

export default EnhancedSignupModal;