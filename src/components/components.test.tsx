import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import App from '../App';
import { ApiError } from '../lib/api-client';
import CheckoutBanner from './CheckoutBanner';
import EarlyAccessDialog from './EarlyAccessDialog';
import Pricing from './Pricing';

describe('App', () => {
  it('renders the landing page with one h1 and every section', () => {
    render(<App path="/" />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    for (const name of ['What SLY does', 'How it works', 'Who SLY is for', 'Simple pricing', 'Questions']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument();
    }
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main');
  });

  it('shows a 404 page for unknown paths', () => {
    render(<App path="/dashboard" />);
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });

  it('opens the early access dialog from the hero', async () => {
    const user = userEvent.setup();
    render(<App path="/" />);
    await user.click(screen.getAllByRole('button', { name: 'Start free' })[0]!);
    expect(screen.getByRole('dialog', { name: 'Get early access' })).toHaveAttribute('open');
  });
});

describe('Pricing', () => {
  it('switches between monthly and yearly prices', async () => {
    const user = userEvent.setup();
    render(<Pricing onJoin={vi.fn()} />);
    expect(screen.getByText('$15')).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: /Yearly/ }));
    expect(screen.getByText('$144')).toBeInTheDocument();
    expect(screen.getByText('$288')).toBeInTheDocument();
  });

  it('sends paid plans to Stripe Checkout', async () => {
    const user = userEvent.setup();
    const redirect = vi.fn();
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(Response.json({ url: 'https://checkout.stripe.com/c/pay/cs_1' }));
    render(<Pricing onJoin={vi.fn()} redirect={redirect} />);
    await user.click(screen.getByRole('radio', { name: /Yearly/ }));
    await user.click(screen.getByRole('button', { name: 'Choose Creator' }));
    expect(redirect).toHaveBeenCalledWith('https://checkout.stripe.com/c/pay/cs_1');
    expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
      plan: 'creator',
      interval: 'year',
    });
    fetchMock.mockRestore();
  });

  it('shows checkout errors next to the plan and offers early access', async () => {
    const user = userEvent.setup();
    const onJoin = vi.fn();
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(Response.json({ error: 'Checkout is not set up yet.' }, { status: 503 }));
    render(<Pricing onJoin={onJoin} redirect={vi.fn()} />);
    await user.click(screen.getByRole('button', { name: 'Choose Pro' }));
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Checkout is not set up yet.');
    await user.click(within(alert).getByRole('button', { name: 'Join early access instead' }));
    expect(onJoin).toHaveBeenCalledWith('pro');
    expect(screen.getByRole('button', { name: 'Choose Pro' })).toBeEnabled();
    fetchMock.mockRestore();
  });

  it('sends the free plan to the early access form', async () => {
    const user = userEvent.setup();
    const onJoin = vi.fn();
    render(<Pricing onJoin={onJoin} />);
    await user.click(screen.getAllByRole('button', { name: 'Start free' })[0]!);
    expect(onJoin).toHaveBeenCalledWith('free');
  });
});

describe('EarlyAccessDialog', () => {
  it('validates fields before sending', async () => {
    const user = userEvent.setup();
    const submit = vi.fn();
    render(<EarlyAccessDialog plan="free" onClose={vi.fn()} submit={submit} />);
    await user.click(screen.getByRole('button', { name: 'Join the early access list' }));
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
    expect(submit).not.toHaveBeenCalled();
  });

  it('sends name, email and plan but never the writing sample', async () => {
    const user = userEvent.setup();
    const submit = vi.fn().mockResolvedValue(undefined);
    render(<EarlyAccessDialog plan="creator" onClose={vi.fn()} submit={submit} />);
    await user.type(screen.getByLabelText('Name'), 'Shakila');
    await user.type(screen.getByLabelText('Email'), 'shakila@example.com');
    await user.type(
      screen.getByLabelText(/Writing sample/),
      'A private sample that should stay in the browser forever.',
    );
    await user.click(screen.getByRole('button', { name: 'Join the early access list' }));
    expect(submit).toHaveBeenCalledWith({ name: 'Shakila', email: 'shakila@example.com', plan: 'creator' });
    expect(await screen.findByText('You are on the list.')).toBeInTheDocument();
  });

  it('shows a voice snapshot for a long enough sample', async () => {
    const user = userEvent.setup();
    render(<EarlyAccessDialog plan="free" onClose={vi.fn()} />);
    await user.type(
      screen.getByLabelText(/Writing sample/),
      "Hey team! We're nearly there. I can't believe how fast this went!",
    );
    const snapshot = await screen.findByRole('region', { name: 'Voice snapshot' });
    expect(snapshot).toHaveTextContent('Conversational tone');
  });

  it('shows server errors', async () => {
    const user = userEvent.setup();
    const submit = vi.fn().mockRejectedValue(new ApiError('Early access sign-up is not open yet.'));
    render(<EarlyAccessDialog plan="free" onClose={vi.fn()} submit={submit} />);
    await user.type(screen.getByLabelText('Name'), 'Shakila');
    await user.type(screen.getByLabelText('Email'), 'shakila@example.com');
    await user.click(screen.getByRole('button', { name: 'Join the early access list' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('not open yet');
  });

  it('closes with the close button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<EarlyAccessDialog plan="free" onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalled();
  });
});

describe('CheckoutBanner', () => {
  it('confirms a successful checkout', () => {
    render(<CheckoutBanner search="?checkout=success&session_id=cs_1" />);
    expect(screen.getByRole('status')).toHaveTextContent('payment went through');
  });

  it('explains a cancelled checkout and can be dismissed', async () => {
    const user = userEvent.setup();
    render(<CheckoutBanner search="?checkout=cancelled" />);
    expect(screen.getByRole('status')).toHaveTextContent('not been charged');
    await user.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('stays hidden otherwise', () => {
    render(<CheckoutBanner search="?checkout=hacked" />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
