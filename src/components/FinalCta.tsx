import Button from './Button';
import type { PlanId } from '../lib/plans';

export default function FinalCta({ onJoin }: { onJoin: (plan?: PlanId) => void }) {
  return (
    <section aria-labelledby="cta-title" className="bg-brand px-4 py-16 text-center text-white">
      <h2 id="cta-title" className="mb-4 text-3xl font-bold md:text-4xl">
        Start writing like yourself today
      </h2>
      <p className="mx-auto mb-8 max-w-xl text-lg text-white/90">
        Get started in under a minute. No credit card needed for the free plan.
      </p>
      <Button size="lg" onClick={() => onJoin('free')}>
        Get early access
      </Button>
    </section>
  );
}
