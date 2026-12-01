export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <img src="/assets/images/sly-logo.png" alt="" width={90} height={119} />
      <h1 className="text-3xl font-bold text-brand">Page not found</h1>
      <p className="text-muted">That page does not exist.</p>
      <a href="/" className="rounded-full bg-brand px-6 py-3 font-bold text-white hover:bg-brand-dark">
        Back to the home page
      </a>
    </main>
  );
}
