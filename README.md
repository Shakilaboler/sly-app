# SLY: Sound Like Yourself

Marketing site and pricing page for SLY, a writing product that learns your tone from your own
writing. Visitors can read about the product, try a free voice snapshot, join the early access list
and subscribe through Stripe Checkout.

Built with React, TypeScript, Vite and Tailwind CSS, with serverless API functions for Vercel.

Author: Shakila Boler

![SLY landing page hero with the headline Writing that sounds like you](docs/screenshots/hero.png)

## Features

- Responsive landing page: hero, features, how it works, use cases, pricing, FAQ.
- Pricing with monthly and yearly billing. Paid plans open Stripe Checkout.
- Early access form with a voice snapshot. It measures sentence length, tone and go-to words of a
  writing sample right in the browser. The sample is never uploaded.
- Clear messages when checkout returns, when it is cancelled and when something goes wrong.

## Version 2 upgrade

Version 1 (2025) was generated with a site builder and committed as is. It built, but the payment
flow could not work, the page made claims it could not back up, and the repo held a lot of builder
output. Version 2 is a rewrite with the same brand, colors and plans.

### Security

- **Server-side prices.** The old checkout API charged whatever Stripe Price ID the browser sent. Now
  the browser only names a plan and billing period. The server looks up the price from environment
  variables.
- **No Host header trust.** Stripe return links were built from the request `Host` header, which a
  caller can forge. They now come from the `SITE_URL` setting.
- **Webhook signatures.** The webhook reads the raw body and checks the Stripe signature before
  trusting anything. It fails closed if the signing secret is missing.
- **No leaks.** API errors no longer echo internal or Stripe messages, and logs hold only event ids,
  not customer data.
- **Input checks.** Every API validates its input, limits body size and accepts only `POST`.
- **Security headers.** `vercel.json` adds a Content Security Policy, `X-Frame-Options`,
  `nosniff`, a referrer policy and a permissions policy.
- **No placeholder trackers.** Removed Google Analytics and Mixpanel snippets that loaded with fake
  IDs on every visit.
- **Secrets.** Stripe keys and price IDs come from the environment. See `.env.example`. No real key
  was ever committed.
- **Dependencies.** `npm audit` went from 28 known vulnerabilities (2 critical, 18 high) to 0.

### Bugs fixed

- The checkout API imported `stripe` and `micro`, but neither was installed, so every payment
  request failed.
- Choosing yearly billing showed the yearly price but still charged the monthly plan.
- After payment, Stripe sent people to `/dashboard` and `/pricing`, which did not exist.
- The shared `Button` dropped `type` and `disabled`. The "Preview" button inside the form submitted
  the form, and buttons could be pressed again while busy.
- The Hero scroll helper pointed at an element id that did not exist.
- Missing images (`writing-scene.png`, `sly-interface.png`, avatars) fell back to a third-party
  placeholder service.
- `robots.txt`, `sitemap.xml` and `manifest.json` sat outside `public/`, so they were never served.
  The sitemap also listed pages that did not exist.
- The social preview image had its headline cut off. It was regenerated.

### Honest content

- Removed testimonials from people who were not real users.
- Removed "Trusted by" logos of companies such as Google, Slack and Notion, and security badges
  (PCI, GDPR, SSL, Norton, McAfee) that the product had not earned. Unearned endorsements and badges
  can mislead buyers and break FTC rules.
- Replaced a fake sign-up flow that said "Account created" and "We sent a verification code" when
  nothing was sent. The new early access form only says you are on the list after the server
  confirms it.
- Replaced a mock "writing analysis" that showed the same made-up percentages for every sample with
  the real voice snapshot.

### Upgrades

- React 18 to React 19, Vite 5 to Vite 8, Tailwind CSS 3 to Tailwind CSS 4.
- JavaScript to strict TypeScript for the site and the API.
- Removed unused packages: MUI, Emotion, Supabase, Express, CORS, dotenv, `canvas`, React Router
  and the Stripe browser SDK. The bundle has three runtime dependencies.
- Removed builder output from the repo: `workspace/`, `.storage/`, `build/`, `dist/`, a template
  config, an encrypted builder file and a second lockfile.

### Accessibility and mobile

- Skip link, one `h1`, labelled landmarks and sections, real form labels with linked error
  messages.
- The dialog uses native `<dialog>`, so focus stays inside, Escape closes it and focus returns.
- The billing toggle is a real radio group. Feature lists say "Included" or "Not included" to
  screen readers instead of relying on color.
- Text and buttons meet WCAG AA contrast. The old yellow links on white did not.
- Emoji icons replaced with SVG icons. Works from 320 px phones up. Respects reduced motion.

### Quality

- 46 tests with Vitest and Testing Library: API handlers (including real Stripe signature checks),
  pricing, the early access dialog, the voice snapshot, validation and the 404 page.
- ESLint with TypeScript, React Hooks and `jsx-a11y` strict rules. Prettier for formatting.
- GitHub Actions runs lint, format check, type check and build, and tests on every push and pull
  request.

## Screenshots

| Pricing                                  | Early access and voice snapshot                         | Phone                                 |
| ---------------------------------------- | ------------------------------------------------------- | ------------------------------------- |
| ![Pricing](docs/screenshots/pricing.png) | ![Early access form](docs/screenshots/early-access.png) | ![Phone](docs/screenshots/mobile.png) |

The pricing screenshot shows the message a visitor sees when Stripe is not set up yet.

## Setup

You need Node.js 22.12 or later (Node 24 recommended).

```bash
npm ci
cp .env.example .env.local   # fill in values for the API functions
```

| Variable                                        | What it is                                                         |
| ----------------------------------------------- | ------------------------------------------------------------------ |
| `SITE_URL`                                      | Public address of the site. Stripe returns visitors here.          |
| `STRIPE_SECRET_KEY`                             | Stripe secret key. Use a test mode key until launch.               |
| `STRIPE_WEBHOOK_SECRET`                         | Signing secret for the `/api/stripe-webhook` endpoint.             |
| `STRIPE_PRICE_CREATOR_MONTHLY` and the 3 others | Stripe Price IDs for each plan and billing period.                 |
| `EARLY_ACCESS_WEBHOOK_URL`                      | An https endpoint you control that receives early access sign-ups. |

Without these values the site still runs. Checkout and early access show a friendly "not set up
yet" message.

## Run

```bash
npm run dev       # site only, http://localhost:5173
npx vercel dev    # site and API functions together, http://localhost:3000
```

## Test

```bash
npm test              # all tests, runs once
npm run lint          # ESLint
npm run format:check  # Prettier
npm run build         # type check and production build in dist/
```

## Deploy

Import the repo in Vercel. `vercel.json` sets the build, the SPA fallback, the API functions and
the security headers. Add the environment variables above, then create a Stripe webhook that points
at `https://<your-domain>/api/stripe-webhook` with these events: `checkout.session.completed` and
`customer.subscription.created`, `.updated` and `.deleted`.

## Project structure

```text
api/
  _lib/http.ts                  shared request and response helpers
  create-checkout-session.ts    Stripe Checkout for paid plans
  stripe-webhook.ts             signed Stripe events
  early-access.ts               early access sign-ups
src/
  components/                   page sections, pricing, dialog
  lib/                          plans, validation, voice snapshot, API client
tests/api/                      API handler tests
```

## License

MIT
