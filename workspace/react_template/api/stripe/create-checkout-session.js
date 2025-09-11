// api/stripe/create-checkout-session.js
import Stripe from 'stripe';
import { createError, json } from '../_utils/response.js';

// Set your domain based on the request
const getDomainUrl = (req) => {
  const host = req.headers.host || process.env.SITE_URL;
  const protocol = host.includes('localhost') ? 'http' : 'https';
  return `${protocol}://${host}`;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return createError(res, 405, 'Method Not Allowed');
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const { priceId, planName, customerId } = req.body;

    // Validate required params
    if (!priceId) {
      return createError(res, 400, 'Missing required parameter: priceId');
    }

    const domainUrl = getDomainUrl(req);
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      customer: customerId || undefined, // Use existing customer if available
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      metadata: {
        planName,
      },
      customer_email: customerId ? undefined : req.body.email,
      success_url: `${domainUrl}/dashboard?session_id={CHECKOUT_SESSION_ID}&success=true&plan=${planName}`,
      cancel_url: `${domainUrl}/pricing?canceled=true`,
      allow_promotion_codes: true,
    });

    return json(res, { sessionId: checkoutSession.id, url: checkoutSession.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return createError(
      res, 
      500, 
      'An error occurred while creating the checkout session.'
    );
  }
}