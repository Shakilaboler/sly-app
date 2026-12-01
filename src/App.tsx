import { useCallback, useState } from 'react';

import CheckoutBanner from './components/CheckoutBanner';
import EarlyAccessDialog from './components/EarlyAccessDialog';
import Faq from './components/Faq';
import Features from './components/Features';
import FinalCta from './components/FinalCta';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import NotFound from './components/NotFound';
import Pricing from './components/Pricing';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import UseCases from './components/UseCases';
import type { PlanId } from './lib/plans';

interface AppProps {
  /** Current path. Injected in tests. */
  path?: string;
}

export default function App({ path = window.location.pathname }: AppProps) {
  const [dialogPlan, setDialogPlan] = useState<PlanId | null>(null);
  const openEarlyAccess = useCallback((plan: PlanId = 'free') => setDialogPlan(plan), []);
  const closeEarlyAccess = useCallback(() => setDialogPlan(null), []);

  // The site has one page. Anything else gets a friendly 404.
  if (path !== '/' && path !== '/index.html') {
    return <NotFound />;
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-white px-4 py-2 font-semibold text-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      <SiteHeader onJoin={openEarlyAccess} />
      <CheckoutBanner />
      <main id="main" tabIndex={-1}>
        <Hero onJoin={openEarlyAccess} />
        <Features />
        <HowItWorks />
        <UseCases />
        <Pricing onJoin={openEarlyAccess} />
        <Faq />
        <FinalCta onJoin={openEarlyAccess} />
      </main>
      <SiteFooter />
      <EarlyAccessDialog plan={dialogPlan} onClose={closeEarlyAccess} />
    </>
  );
}
