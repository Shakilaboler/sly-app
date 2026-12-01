import Button from './Button';
import type { PlanId } from '../lib/plans';

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export default function SiteHeader({ onJoin }: { onJoin: (plan?: PlanId) => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-brand/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#main" className="flex items-center gap-3 rounded-md text-brand no-underline">
          <img src="/assets/images/sly-logo.png" alt="" width={36} height={48} className="h-10 w-auto" />
          <span className="text-xl font-extrabold">SLY</span>
          <span className="hidden text-sm text-muted sm:inline">Sound Like Yourself</span>
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-6">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="font-medium text-brand hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Button variant="dark" onClick={() => onJoin('free')}>
          Get early access
        </Button>
      </div>
    </header>
  );
}
