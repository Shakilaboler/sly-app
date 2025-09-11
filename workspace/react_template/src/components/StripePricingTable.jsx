import React, { useState, useEffect } from 'react';
import Button from './Button';
import { initiateCheckout, STRIPE_PLANS } from '../utils/stripe';

const PlanFeature = ({ included, text }) => (
  <div className="flex items-center py-2">
    <div className="mr-2 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full">
      {included ? (
        <span className="text-green-500">✅</span>
      ) : (
        <span className="text-red-500">❌</span>
      )}
    </div>
    <span className="text-sm">{text}</span>
  </div>
);

const PricingCard = ({ 
  plan, 
  price, 
  features, 
  isMostPopular, 
  buttonText, 
  interval,
  priceId,
  onSelectPlan,
  isProcessing
}) => {
  return (
    <div className={`flex flex-col rounded-lg border ${isMostPopular ? 'border-[#4A1C78] shadow-xl' : 'border-gray-200 shadow-md'}`}>
      {isMostPopular && (
        <div className="rounded-t-lg bg-[#4A1C78] py-1 text-center text-white">
          <p className="text-sm font-medium">Most Popular</p>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-1 text-2xl font-bold text-[#4A1C78]">{plan}</h3>
        <div className="mb-4 flex items-baseline">
          <span className="text-3xl font-semibold">${price}</span>
          {price > 0 && <span className="ml-1 text-gray-500">/{interval === 'year' ? 'year' : 'mo'}</span>}
          {price > 0 && interval === 'year' && <span className="ml-2 rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-800">Save 20%</span>}
        </div>
        
        <div className="mb-6 flex-1">
          {features.map((feature, idx) => (
            <PlanFeature key={idx} included={feature.included} text={feature.text} />
          ))}
        </div>
        
        <Button 
          primary={isMostPopular} 
          secondary={!isMostPopular} 
          fullWidth
          onClick={() => onSelectPlan(plan.toLowerCase())}
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing...' : buttonText}
        </Button>
      </div>
    </div>
  );
};

const StripePricingTable = () => {
  const [billingInterval, setBillingInterval] = useState('month');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingPlan, setProcessingPlan] = useState(null);
  
  // Calculate annual savings percentage
  const annualSavingsPercent = 20;
  
  // Get plan data based on billing interval
  const getPlanData = () => {
    return Object.entries(STRIPE_PLANS).map(([key, plan]) => ({
      ...plan,
      price: billingInterval === 'year' ? plan.price * 12 * (1 - annualSavingsPercent / 100) : plan.price,
    }));
  };

  // Handle plan selection
  const handleSelectPlan = async (planId) => {
    // If it's a free plan, just open the signup modal
    if (planId === 'free') {
      document.getElementById('signup-modal').showModal();
      return;
    }

    // For paid plans, initiate Stripe checkout
    try {
      setIsProcessing(true);
      setProcessingPlan(planId);

      // Track analytics event
      if (window.gtag) {
        window.gtag('event', 'checkout_initiated', {
          'event_category': 'ecommerce',
          'event_label': `${planId}_${billingInterval}`,
          'value': STRIPE_PLANS[planId].price
        });
      }

      // Initiate checkout for the selected plan
      await initiateCheckout(planId);
      
      // This will redirect to Stripe, so the code below may not execute
      setIsProcessing(false);
      setProcessingPlan(null);
    } catch (error) {
      console.error('Checkout error:', error);
      setIsProcessing(false);
      setProcessingPlan(null);
      
      // Display error message (in a real app, you'd use a toast or alert component)
      alert(`Unable to process checkout: ${error.message}`);
    }
  };

  const pricingData = getPlanData();

  return (
    <section id="pricing" className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-[#4A1C78] md:text-4xl">Simple, Transparent Pricing</h2>
          <p className="mx-auto max-w-2xl text-gray-600">Choose a plan that works for you, upgrade or downgrade anytime.</p>
          
          {/* Billing interval toggle */}
          <div className="mx-auto mt-6 max-w-xs">
            <div className="flex items-center justify-center rounded-lg bg-gray-100 p-1">
              <button
                onClick={() => setBillingInterval('month')}
                className={`w-1/2 rounded-md py-2 text-sm ${
                  billingInterval === 'month' 
                    ? 'bg-white font-medium text-[#4A1C78] shadow-sm' 
                    : 'bg-transparent text-gray-500'
                }`}
                aria-pressed={billingInterval === 'month'}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingInterval('year')}
                className={`w-1/2 rounded-md py-2 text-sm ${
                  billingInterval === 'year' 
                    ? 'bg-white font-medium text-[#4A1C78] shadow-sm' 
                    : 'bg-transparent text-gray-500'
                }`}
                aria-pressed={billingInterval === 'year'}
              >
                Yearly <span className="text-green-500">-20%</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {pricingData.map((plan) => (
            <PricingCard
              key={plan.name}
              plan={plan.name}
              price={plan.price}
              features={plan.features}
              buttonText={plan.price > 0 ? `Subscribe to ${plan.name}` : 'Start Free Trial'}
              isMostPopular={plan.popular === true}
              interval={billingInterval}
              priceId={plan.priceId}
              onSelectPlan={handleSelectPlan}
              isProcessing={isProcessing && processingPlan === plan.name.toLowerCase()}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            All plans include core SLY features. <a href="#" className="text-[#4A1C78] underline">Compare all features</a>
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <span className="inline-flex items-center">
              <svg className="mr-2 h-5 w-5 text-[#4A1C78]" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-gray-600">Secure Payments</span>
            </span>
            <span className="inline-flex items-center">
              <svg className="mr-2 h-5 w-5 text-[#4A1C78]" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-gray-600">No Hidden Fees</span>
            </span>
            <span className="inline-flex items-center">
              <svg className="mr-2 h-5 w-5 text-[#4A1C78]" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-gray-600">Cancel Anytime</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StripePricingTable;