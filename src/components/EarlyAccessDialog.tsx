import { type FormEvent, useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react';

import Button from './Button';
import { ApiError, joinEarlyAccess } from '../lib/api-client';
import { PLANS, type PlanId } from '../lib/plans';
import {
  type EarlyAccessErrors,
  MAX_EMAIL_LENGTH,
  MAX_NAME_LENGTH,
  validateEarlyAccess,
} from '../lib/validation';
import { MIN_SAMPLE_LENGTH, analyzeWriting } from '../lib/voice-snapshot';

interface EarlyAccessDialogProps {
  /** The plan the visitor picked. Null keeps the dialog closed. */
  plan: PlanId | null;
  onClose: () => void;
  submit?: typeof joinEarlyAccess;
}

type Status = 'idle' | 'sending' | 'done';

const inputClass =
  'mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-ink focus:border-brand';

export default function EarlyAccessDialog({
  plan,
  onClose,
  submit = joinEarlyAccess,
}: EarlyAccessDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sample, setSample] = useState('');
  const [errors, setErrors] = useState<EarlyAccessErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');

  const deferredSample = useDeferredValue(sample);
  const snapshot = useMemo(() => analyzeWriting(deferredSample), [deferredSample]);
  const planName = PLANS.find((p) => p.id === plan)?.name ?? 'Free';

  // Native <dialog> gives a focus trap, Escape to close and focus return for free.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (plan && !dialog.open) {
      setStatus('idle');
      setServerError('');
      setErrors({});
      dialog.showModal();
    } else if (!plan && dialog.open) {
      dialog.close();
    }
  }, [plan]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateEarlyAccess({ name, email });
    setErrors(found);
    setServerError('');
    if (found.name || found.email) {
      dialogRef.current?.querySelector<HTMLInputElement>(found.name ? '#ea-name' : '#ea-email')?.focus();
      return;
    }
    setStatus('sending');
    try {
      await submit({ name, email, plan: plan ?? 'free' });
      setStatus('done');
    } catch (caught) {
      setServerError(caught instanceof ApiError ? caught.message : 'Something went wrong. Please try again.');
      setStatus('idle');
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-white p-0 text-ink shadow-2xl"
    >
      <div className="max-h-[85vh] overflow-y-auto p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-2xl font-bold text-brand">
              Get early access
            </h2>
            <p className="text-muted">Plan: {planName}</p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-full p-2 text-muted hover:bg-gray-100"
            aria-label="Close"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {status === 'done' ? (
          <div role="status" className="rounded-xl bg-green-50 p-4 text-green-900">
            <p className="font-semibold">You are on the list.</p>
            <p>We will email {email.trim()} when your spot opens.</p>
          </div>
        ) : (
          <form noValidate onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
            <div>
              <label htmlFor="ea-name" className="font-medium">
                Name
              </label>
              <input
                id="ea-name"
                autoComplete="name"
                maxLength={MAX_NAME_LENGTH}
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? 'ea-name-error' : undefined}
                className={inputClass}
              />
              {errors.name && (
                <p id="ea-name-error" className="mt-1 text-sm text-red-700">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="ea-email" className="font-medium">
                Email
              </label>
              <input
                id="ea-email"
                type="email"
                autoComplete="email"
                maxLength={MAX_EMAIL_LENGTH}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? 'ea-email-error' : undefined}
                className={inputClass}
              />
              {errors.email && (
                <p id="ea-email-error" className="mt-1 text-sm text-red-700">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="ea-sample" className="font-medium">
                Writing sample <span className="font-normal text-muted">(optional)</span>
              </label>
              <textarea
                id="ea-sample"
                rows={4}
                value={sample}
                onChange={(event) => setSample(event.target.value)}
                aria-describedby="ea-sample-hint"
                className={inputClass}
              />
              <p id="ea-sample-hint" className="mt-1 text-sm text-muted">
                Paste {MIN_SAMPLE_LENGTH}+ characters to see your voice snapshot. It is measured in this
                browser and is not sent anywhere.
              </p>
            </div>

            {snapshot && (
              <section aria-label="Voice snapshot" className="rounded-xl bg-brand-soft p-4 text-sm">
                <h3 className="mb-2 font-semibold text-brand">Your voice snapshot</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-1">
                  <dt className="text-muted">Words</dt>
                  <dd>{snapshot.words}</dd>
                  <dt className="text-muted">Words per sentence</dt>
                  <dd>{snapshot.averageSentenceLength}</dd>
                  <dt className="text-muted">Contractions</dt>
                  <dd>{snapshot.contractionRate}%</dd>
                  {snapshot.signatureWords.length > 0 && (
                    <>
                      <dt className="text-muted">Go-to words</dt>
                      <dd>{snapshot.signatureWords.join(', ')}</dd>
                    </>
                  )}
                </dl>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {snapshot.traits.map((trait) => (
                    <li key={trait} className="rounded-full bg-white px-3 py-1 font-medium text-brand">
                      {trait}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {serverError && (
              <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
                {serverError}
              </p>
            )}

            <Button
              type="submit"
              variant="dark"
              fullWidth
              disabled={status === 'sending'}
              aria-busy={status === 'sending'}
            >
              {status === 'sending' ? 'Joining...' : 'Join the early access list'}
            </Button>
            <p className="text-xs text-muted">We only use your email to tell you when SLY is ready.</p>
          </form>
        )}
      </div>
    </dialog>
  );
}
