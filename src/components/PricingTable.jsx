// src/components/PricingTable.jsx
import React, { useState } from 'react';
import Button from './Button';

const PlanFeature = ({ included, text }) => (
  <div className="flex items-center py-2">
    <div className="mr-2 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full">
      {included ? (
        <svg className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      ) : (
        <svg className="h-4 w-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
      )}
    </div>
    <span className="text-sm">{text}</span>
  </div>
);

const PricingCard = ({ plan, price, features, isMostPopular, buttonText }) => {
  return (
    <div className={`flex flex-col rounded-lg bg-white/90 border transition-all duration-300 hover:scale-105 ${isMostPopular ? 'border-2 border-[#4A1C78] shadow-xl' : 'border border-gray-200 shadow-md hover:shadow-lg'}`}>
      {isMostPopular && (
        <div className="rounded-t-lg bg-gradient-to-r from-[#4A1C78] to-[#6B3E96] py-1.5 text-center text-white">
          <p className="text-sm font-medium tracking-wider">Most Popular</p>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-1 text-2xl font-bold text-[#4A1C78]">{plan}</h3>
        <div className="mb-4 flex items-baseline">
          <span className="text-3xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-[#4A1C78] to-[#6B3E96]">${price}</span>
          {price > 0 && <span className="ml-1 text-gray-500">/mo</span>}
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
          onClick={() => document.getElementById('signup-modal').showModal()}
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
};

const PricingTable = () => {
  const pricingData = [
    {
      plan: 'Free',
      price: 0,
      features: [
        { included: false, text: 'Voice Profile' },
        { included: true, text: '5 Generations/month' },
        { included: true, text: 'Basic Rewrite Tool' },
        { included: false, text: 'Team Support' },
        { included: true, text: 'Email Support' },
      ],
      buttonText: 'Start Free',
      isMostPopular: false
    },
    {
      plan: 'Creator',
      price: 15,
      features: [
        { included: true, text: '1 Voice Profile' },
        { included: true, text: 'Unlimited Generations' },
        { included: true, text: 'Full Access Rewrite Tool' },
        { included: false, text: 'Team Support' },
        { included: true, text: 'Priority Support' },
      ],
      buttonText: 'Start With Creator',
      isMostPopular: true
    },
    {
      plan: 'Pro',
      price: 30,
      features: [
        { included: true, text: 'Multiple Voice Profiles' },
        { included: true, text: 'Unlimited Generations' },
        { included: true, text: 'Full + Style Feedback' },
        { included: true, text: 'Team Support' },
        { included: true, text: 'Priority + Slack Support' },
      ],
      buttonText: 'Start With Pro',
      isMostPopular: false
    }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-[#4A1C78] md:text-4xl">Simple, Transparent Pricing</h2>
          <p className="mx-auto max-w-2xl text-gray-600">Choose a plan that works for you, upgrade or downgrade anytime.</p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {pricingData.map((plan, index) => (
            <PricingCard
              key={index}
              plan={plan.plan}
              price={plan.price}
              features={plan.features}
              buttonText={plan.buttonText}
              isMostPopular={plan.isMostPopular}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">All plans include core SLY features. <a href="#" className="text-[#4A1C78] underline">Compare all features</a></p>
        </div>
      </div>
    </section>
  );
};

export default PricingTable;