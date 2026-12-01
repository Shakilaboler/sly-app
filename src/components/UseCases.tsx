const USE_CASES = [
  {
    title: 'Professionals',
    text: 'Clear emails and status updates in your own voice, written in less time.',
  },
  {
    title: 'Content creators',
    text: 'Newsletters and posts that still sound like you on busy weeks.',
  },
  {
    title: 'Students',
    text: 'Practice expressing your ideas clearly. Always follow your school rules on writing tools.',
  },
  {
    title: 'Teams',
    text: 'One shared tone across every message your team sends.',
  },
];

export default function UseCases() {
  return (
    <section aria-labelledby="use-cases-title" className="bg-white px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 id="use-cases-title" className="mb-10 text-center text-3xl font-bold text-brand md:text-4xl">
          Who SLY is for
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {USE_CASES.map((item) => (
            <li key={item.title} className="rounded-2xl bg-cream p-6">
              <h3 className="mb-2 text-xl font-semibold text-brand">{item.title}</h3>
              <p className="text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
