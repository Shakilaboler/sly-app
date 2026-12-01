import { useState } from 'react';

import Button from './Button';
import Icon from './Icon';
import { ApiError, startCheckout } from '../lib/api-client';
import {
  type BillingInterval,
  PLANS,
  type Plan,
  type PlanId,
  YEARLY_DISCOUNT,
  isPaidPlan,
  periodPrice,
} from '../lib/plans';

interface PricingProps {
  onJoin: (plan?: PlanId) => void;
  /** Sends the browser to Stripe. Injected in tests. */
  redirect?: (url: string) => void;
}

export default function Pricing({ onJoin, redirect = (url) => window.location.assign(url) }: PricingProps) {
  const [interval, setBilling] = useState<BillingInterval>('month');
  const [pendingPlan, setPendingPlan] = useState<PlanId | null>(null);
  const [error, setError] = useState<{ plan: PlanId; message: string } | null>(null);

  async function choose(plan: Plan) {
    setError(null);
    if (!isPaidPlan(plan.id)) {
      onJoin(plan.id);
      return;
    }
    setPendingPlan(plan.id);
    try {
      redirect(await startCheckout(plan.id, interval));
    } catch (caught) {
      setError({
        plan: plan.id,
        message: caught instanceof ApiError ? caught.message : 'Checkout could not start. Please try again.',
      });
      setPendingPlan(null);
    }
  }

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 id="pricing-title" className="mb-3 text-3xl font-bold text-brand md:text-4xl">
            Simple pricing
          </h2>
          <p className="text-muted">Start free. Upgrade or cancel any time.</p>

          <fieldset className="mx-auto mt-6 inline-flex rounded-full bg-white p-1 ring-1 ring-brand/20">
            <legend className="sr-only">Billing period</legend>
            {(['month', 'year'] as const).map((option) => (
              <label
                key={option}
                className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold has-focus-visible:outline-3 has-focus-visible:outline-brand ${
                  interval === option ? 'bg-brand text-white' : 'text-brand'
                }`}
              >
                <input
                  type="radio"
                  name="billing"
                  value={option}
                  checked={interval === option}
                  onChange={() => setBilling(option)}
                  className="sr-only"
                />
                {option === 'month' ? 'Monthly' : `Yearly (save ${YEARLY_DISCOUNT * 100}%)`}
              </label>
            ))}
          </fieldset>
        </div>

        <ul className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = periodPrice(plan, interval);
            const busy = pendingPlan === plan.id;
            return (
              <li
                key={plan.id}
                className={`flex flex-col rounded-2xl bg-white p-6 ${
                  plan.popular ? 'shadow-xl ring-2 ring-brand' : 'shadow-sm ring-1 ring-brand/10'
                }`}
              >
                {plan.popular && (
                  <p className="mb-3 self-start rounded-full bg-sun px-3 py-1 text-xs font-bold text-brand">
                    Most popular
                  </p>
                )}
                <h3 className="text-2xl font-bold text-brand">{plan.name}</h3>
                <p className="mb-4 text-muted">{plan.tagline}</p>
                <p className="mb-6">
                  <span className="text-4xl font-extrabold">${price}</span>
                  {price > 0 && (
                    <span className="text-muted"> / {interval === 'month' ? 'month' : 'year'}</span>
                  )}
                </p>
                <ul className="mb-6 flex-1 space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className="flex items-center gap-2">
                      <Icon
                        name={feature.included ? 'check' : 'cross'}
                        className={`h-5 w-5 shrink-0 ${feature.included ? 'text-green-700' : 'text-gray-400'}`}
                      />
                      <span className={feature.included ? '' : 'text-muted line-through'}>
                        <span className="sr-only">{feature.included ? 'Included: ' : 'Not included: '}</span>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.popular ? 'primary' : 'secondary'}
                  fullWidth
                  disabled={busy}
                  aria-busy={busy}
                  onClick={() => void choose(plan)}
                >
                  {busy ? 'Opening checkout...' : plan.id === 'free' ? 'Start free' : `Choose ${plan.name}`}
                </Button>
                {error?.plan === plan.id && (
                  <div role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-800">
                    <p>{error.message}</p>
                    <button
                      type="button"
                      className="mt-1 font-semibold text-brand underline"
                      onClick={() => onJoin(plan.id)}
                    >
                      Join early access instead
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted">
          <Icon name="lock" className="h-4 w-4" />
          Payments are handled by Stripe. SLY never sees your card number.
        </p>
      </div>
    </section>
  );
}
