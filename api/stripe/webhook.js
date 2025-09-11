// api/stripe/webhook.js
import Stripe from 'stripe';
import { buffer } from 'micro';
import { createError, json } from '../_utils/response.js';

// Disable body parser to get raw body for signature verification
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return createError(res, 405, 'Method Not Allowed');
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    return createError(res, 500, 'Webhook secret not configured');
  }

  try {
    const buf = await buffer(req);
    const signature = req.headers['stripe-signature'];

    // Verify webhook signature
    let event;
    try {
      event = stripe.webhooks.constructEvent(
        buf.toString(),
        signature,
        webhookSecret
      );
    } catch (err) {
      console.error(`Webhook signature verification failed:`, err.message);
      return createError(res, 400, `Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object);
        break;
      case 'customer.subscription.created':
        await handleSubscriptionCreated(event.data.object);
        break;
      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object);
        break;
      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object);
        break;
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return json(res, { received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return createError(res, 500, `Webhook Error: ${error.message}`);
  }
}

// Webhook handlers
async function handleCheckoutSessionCompleted(session) {
  console.log('Checkout session completed:', session);
  // In a real implementation, you'd update your database here
  // e.g., create user account, update subscription status, etc.
}

async function handleSubscriptionCreated(subscription) {
  console.log('Subscription created:', subscription);
  // Update subscription status in database
}

async function handleSubscriptionUpdated(subscription) {
  console.log('Subscription updated:', subscription);
  // Update subscription status in database
}

async function handleSubscriptionDeleted(subscription) {
  console.log('Subscription deleted:', subscription);
  // Update subscription status in database
}