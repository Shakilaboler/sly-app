// api/_utils/stripe-prices.js
/**
 * Stripe product and price configurations for SLY plans
 */

// Plan price IDs - replace with actual Stripe price IDs in production
export const STRIPE_PRICE_IDS = {
  // Free plan doesn't have a price ID as it's free
  FREE: null,
  
  // Creator plan - $15/month
  CREATOR: {
    MONTHLY: 'price_1Oi5hnLzCgMPSeuvZF5J5azX', // Replace with actual price ID
    ANNUAL: 'price_1Oi5hnLzCgMPSeuvLwPvQsXY', // Replace with actual price ID
  },
  
  // Pro plan - $30/month
  PRO: {
    MONTHLY: 'price_1Oi5ioLzCgMPSeuvfbjVX3Pq', // Replace with actual price ID
    ANNUAL: 'price_1Oi5ioLzCgMPSeuvR6sXmNLq', // Replace with actual price ID
  },
};

// Plan feature configurations
export const PLAN_FEATURES = {
  FREE: [
    { included: false, text: 'Voice Profile' },
    { included: true, text: '10 Generations/month' },
    { included: true, text: 'Basic Rewrite Tool' },
    { included: false, text: 'Team Support' },
    { included: true, text: 'Email Support' },
  ],
  
  CREATOR: [
    { included: true, text: '1 Voice Profile' },
    { included: true, text: 'Unlimited Generations' },
    { included: true, text: 'Full Access Rewrite Tool' },
    { included: false, text: 'Team Support' },
    { included: true, text: 'Priority Support' },
  ],
  
  PRO: [
    { included: true, text: 'Multiple Voice Profiles' },
    { included: true, text: 'Unlimited Generations' },
    { included: true, text: 'Full + Style Feedback' },
    { included: true, text: 'Team Support' },
    { included: true, text: 'Priority + Slack Support' },
  ],
};

// Get full plan details by plan ID and billing interval
export const getPlanDetails = (planId, interval = 'month') => {
  const plans = {
    free: {
      id: 'free',
      name: 'Free',
      description: 'For personal use',
      price: 0,
      priceId: null,
      features: PLAN_FEATURES.FREE,
      cta: 'Start Free',
      popular: false,
    },
    creator: {
      id: 'creator',
      name: 'Creator',
      description: 'For professionals',
      price: interval === 'year' ? 144 : 15, // 12 months at 20% discount
      priceId: interval === 'year' 
        ? STRIPE_PRICE_IDS.CREATOR.ANNUAL 
        : STRIPE_PRICE_IDS.CREATOR.MONTHLY,
      interval: interval,
      features: PLAN_FEATURES.CREATOR,
      cta: 'Start With Creator',
      popular: true,
    },
    pro: {
      id: 'pro',
      name: 'Pro',
      description: 'For teams',
      price: interval === 'year' ? 288 : 30, // 12 months at 20% discount
      priceId: interval === 'year' 
        ? STRIPE_PRICE_IDS.PRO.ANNUAL 
        : STRIPE_PRICE_IDS.PRO.MONTHLY,
      interval: interval,
      features: PLAN_FEATURES.PRO,
      cta: 'Start With Pro',
      popular: false,
    },
  };
  
  return plans[planId] || plans.free;
};

// Helper to get all plans as an array
export const getAllPlans = (interval = 'month') => {
  return ['free', 'creator', 'pro'].map(id => getPlanDetails(id, interval));
};