const QUESTIONS = [
  {
    q: 'Is SLY available now?',
    a: 'SLY is in early access. Join the list and we will email you when your spot opens.',
  },
  {
    q: 'What happens to my writing samples?',
    a: 'The voice snapshot on this site runs in your browser and does not upload your sample. When SLY launches, your samples are used only to build your own voice profile.',
  },
  {
    q: 'Can I cancel?',
    a: 'Yes. Paid plans are monthly or yearly subscriptions through Stripe, and you can cancel any time.',
  },
  {
    q: 'Does SLY work for teams?',
    a: 'Yes. The Pro plan lets a team share one voice profile so every message sounds consistent.',
  },
];

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <h2 id="faq-title" className="mb-8 text-center text-3xl font-bold text-brand md:text-4xl">
          Questions
        </h2>
        <div className="space-y-3">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group rounded-xl bg-cream p-5">
              <summary className="cursor-pointer list-none text-lg font-semibold marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span aria-hidden="true" className="text-brand transition-transform group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
