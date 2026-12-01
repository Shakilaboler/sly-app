// Plan data shared by the pricing page and the checkout API.
// Prices shown here are display values. Stripe is the source of truth for what is charged.

export type PlanId = 'free' | 'creator' | 'pro';
export type PaidPlanId = Exclude<PlanId, 'free'>;
export type BillingInterval = 'month' | 'year';

export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  features: PlanFeature[];
  popular?: boolean;
}

/** Yearly billing costs this share less than paying monthly for 12 months. */
export const YEARLY_DISCOUNT = 0.2;

export const PLANS: readonly Plan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Try SLY on your own writing.',
    monthlyPrice: 0,
    features: [
      { text: '10 drafts per month', included: true },
      { text: 'Basic rewrite tool', included: true },
      { text: 'Voice profile', included: false },
      { text: 'Team workspace', included: false },
      { text: 'Email support', included: true },
    ],
  },
  {
    id: 'creator',
    name: 'Creator',
    tagline: 'For people who write every day.',
    monthlyPrice: 15,
    popular: true,
    features: [
      { text: 'Unlimited drafts', included: true },
      { text: 'Full rewrite tool', included: true },
      { text: '1 voice profile', included: true },
      { text: 'Team workspace', included: false },
      { text: 'Priority support', included: true },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For teams that share one voice.',
    monthlyPrice: 30,
    features: [
      { text: 'Unlimited drafts', included: true },
      { text: 'Rewrite tool with style feedback', included: true },
      { text: 'Multiple voice profiles', included: true },
      { text: 'Team workspace', included: true },
      { text: 'Priority support', included: true },
    ],
  },
];

export function isPaidPlan(value: unknown): value is PaidPlanId {
  return value === 'creator' || value === 'pro';
}

export function isBillingInterval(value: unknown): value is BillingInterval {
  return value === 'month' || value === 'year';
}

/** Price for one billing period, in whole dollars. */
export function periodPrice(plan: Plan, interval: BillingInterval): number {
  if (interval === 'month') return plan.monthlyPrice;
  return Math.round(plan.monthlyPrice * 12 * (1 - YEARLY_DISCOUNT));
}

/**
 * Environment variable that holds the Stripe Price ID for a plan.
 * Price IDs live in the environment so test mode and live mode never get mixed up.
 */
export function priceEnvKey(plan: PaidPlanId, interval: BillingInterval): string {
  return `STRIPE_PRICE_${plan.toUpperCase()}_${interval === 'month' ? 'MONTHLY' : 'YEARLY'}`;
}
