const STEPS = [
  { title: 'Share a sample', text: 'Paste a few emails or posts you wrote yourself.' },
  { title: 'Get your voice profile', text: 'SLY maps your sentence length, tone and go-to words.' },
  { title: 'Write with it', text: 'Draft or rewrite text, then edit it like any other draft.' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 id="how-title" className="mb-10 text-center text-3xl font-bold text-brand md:text-4xl">
          How it works
        </h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand/10">
              <span
                className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-sun font-bold text-brand"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
              <p className="text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center text-muted">
          Try the free voice snapshot in the early access form. It runs in your browser.
        </p>
      </div>
    </section>
  );
}
