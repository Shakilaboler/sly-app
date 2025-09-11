// src/utils/stripe.js
import { loadStripe } from '@stripe/stripe-js';
import { getEnv } from './environment';

// Create a singleton to share a single Stripe instance across the app
let stripePromise;

// Initialize Stripe with the publishable key
export const getStripe = () => {
  if (!stripePromise) {
    const key = getEnv('VITE_STRIPE_PUBLISHABLE_KEY');
    if (!key) {
      console.error('Stripe publishable key is not set in environment variables');
      return null;
    }
    stripePromise = loadStripe(key);
  }
  return stripePromise;
};

// Maps plan names to Stripe price IDs for quick lookup
export const STRIPE_PLANS = {
  free: {
    name: 'Free',
    price: 0,
    priceId: null, // Free plan doesn't have a price ID
    features: [
      { text: '10 Generations/month', included: true },
      { text: 'Basic Rewrite Tool', included: true },
      { text: 'Voice Profile', included: false },
      { text: 'Team Support', included: false },
      { text: 'Email Support', included: true },
    ],
  },
  creator: {
    name: 'Creator',
    price: 15,
    priceId: 'price_1Oi5hnLzCgMPSeuvZF5J5azX', // Replace with actual Stripe price ID
    features: [
      { text: 'Unlimited Generations', included: true },
      { text: 'Full Access Rewrite Tool', included: true },
      { text: '1 Voice Profile', included: true },
      { text: 'Team Support', included: false },
      { text: 'Priority Support', included: true },
    ],
    popular: true,
  },
  pro: {
    name: 'Pro',
    price: 30,
    priceId: 'price_1Oi5ioLzCgMPSeuvfbjVX3Pq', // Replace with actual Stripe price ID
    features: [
      { text: 'Unlimited Generations', included: true },
      { text: 'Full + Style Feedback', included: true },
      { text: 'Multiple Voice Profiles', included: true },
      { text: 'Team Support', included: true },
      { text: 'Priority + Slack Support', included: true },
    ],
  },
};

// Helper function to initiate Stripe checkout for a specific plan
export const initiateCheckout = async (planType, email = null, customerId = null) => {
  const plan = STRIPE_PLANS[planType];
  
  if (!plan || !plan.priceId) {
    if (planType === 'free') {
      // For free plan, just proceed with signup without payment
      return { success: true, free: true };
    }
    throw new Error('Invalid plan selected');
  }

  try {
    const response = await fetch('/api/stripe/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        priceId: plan.priceId,
        planName: plan.name,
        email,
        customerId,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create checkout session');
    }

    const { url, sessionId } = await response.json();
    
    // Store session ID in localStorage for retrieval after redirect
    localStorage.setItem('checkoutSessionId', sessionId);
    
    // Redirect to Stripe Checkout
    window.location.href = url;
    return { success: true, sessionId, redirected: true };
  } catch (error) {
    console.error('Checkout error:', error);
    throw error;
  }
};