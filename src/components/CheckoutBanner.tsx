import { useState } from 'react';

type Status = 'success' | 'cancelled' | null;

function readStatus(search: string): Status {
  const value = new URLSearchParams(search).get('checkout');
  return value === 'success' || value === 'cancelled' ? value : null;
}

/** Shown after Stripe sends the visitor back to the site. */
export default function CheckoutBanner({ search = window.location.search }: { search?: string }) {
  const [status, setStatus] = useState<Status>(() => readStatus(search));
  if (!status) return null;

  const dismiss = () => {
    setStatus(null);
    // Clean the address bar so a refresh does not show the message again.
    window.history.replaceState(null, '', window.location.pathname + window.location.hash);
  };

  return (
    <div
      role="status"
      className={`px-4 py-3 ${status === 'success' ? 'bg-green-100 text-green-900' : 'bg-sun/40 text-ink'}`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <p>
          {status === 'success'
            ? 'Thank you. Your payment went through. Check your email for the receipt.'
            : 'Checkout was cancelled. You have not been charged.'}
        </p>
        <button type="button" onClick={dismiss} className="rounded-md px-2 py-1 font-semibold underline">
          Dismiss
        </button>
      </div>
    </div>
  );
}
