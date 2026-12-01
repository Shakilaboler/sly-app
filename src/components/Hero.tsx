import Button from './Button';
import type { PlanId } from '../lib/plans';

export default function Hero({ onJoin }: { onJoin: (plan?: PlanId) => void }) {
  return (
    <section aria-labelledby="hero-title" className="px-4 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-3 font-semibold tracking-wide text-brand uppercase">Writing tool</p>
          <h1 id="hero-title" className="mb-5 text-4xl leading-tight font-extrabold md:text-5xl lg:text-6xl">
            Writing that sounds like <span className="text-brand">you</span>
          </h1>
          <p className="mb-8 text-lg text-muted md:text-xl">
            SLY learns your tone and phrasing from your own writing. Then it helps you draft emails, posts and
            updates that still sound like you.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" onClick={() => onJoin('free')}>
              Start free
            </Button>
            <a
              href="#how-it-works"
              className="inline-flex min-h-13 items-center rounded-full border-2 border-brand bg-white px-8 py-3 text-lg font-bold text-brand hover:bg-brand-soft"
            >
              See how it works
            </a>
          </div>
        </div>

        <figure className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-brand/10">
          <figcaption className="mb-4 text-sm font-semibold text-muted">Example</figcaption>
          <div className="space-y-4">
            <div className="rounded-xl bg-cream p-4">
              <p className="mb-1 text-xs font-bold tracking-wide text-muted uppercase">Generic draft</p>
              <p>
                I wanted to reach out regarding the project timeline and provide an update on our progress.
              </p>
            </div>
            <div className="rounded-xl bg-brand p-4 text-white">
              <p className="mb-1 text-xs font-bold tracking-wide text-sun uppercase">In your voice</p>
              <p>Quick update on the timeline: we're on track, and I'll have the draft to you by Friday.</p>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
