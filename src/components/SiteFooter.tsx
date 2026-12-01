export default function SiteFooter() {
  return (
    <footer className="bg-white px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <img src="/assets/images/sly-logo.png" alt="" width={30} height={40} className="h-8 w-auto" />
          <p className="text-sm text-muted">&copy; {new Date().getFullYear()} SLY by Spearhead Link LLC</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-6 text-sm">
            <li>
              <a href="#features" className="text-brand hover:underline">
                Features
              </a>
            </li>
            <li>
              <a href="#pricing" className="text-brand hover:underline">
                Pricing
              </a>
            </li>
            <li>
              <a href="#faq" className="text-brand hover:underline">
                FAQ
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
