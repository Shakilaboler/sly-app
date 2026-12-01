import Icon, { type IconName } from './Icon';

const FEATURES: { icon: IconName; title: string; description: string }[] = [
  {
    icon: 'pen',
    title: 'Train your voice',
    description: 'Add past writing. SLY learns your tone, rhythm and favorite phrases.',
  },
  {
    icon: 'refresh',
    title: 'Write or rewrite anything',
    description: 'Start a new draft or turn stiff text into something that sounds like you.',
  },
  {
    icon: 'target',
    title: 'Stay consistent',
    description: 'Emails, posts and updates keep the same voice from one day to the next.',
  },
  {
    icon: 'users',
    title: 'For people and teams',
    description: 'Keep a personal voice, or share one team voice across everyone who writes.',
  },
];

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="bg-white px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 id="features-title" className="mb-10 text-center text-3xl font-bold text-brand md:text-4xl">
          What SLY does
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="rounded-2xl bg-cream p-6">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-sun">
                <Icon name={feature.icon} />
              </span>
              <h3 className="mb-2 text-xl font-semibold text-brand">{feature.title}</h3>
              <p className="text-muted">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
