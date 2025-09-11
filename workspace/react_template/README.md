# SLY (Sound Like Yourself) - SaaS Landing Page

SLY is an AI writing assistant that writes like you. This repository contains the full production-ready SaaS website for SLY, including landing page, pricing, Stripe payment integration, and user onboarding.

## 🚀 Features

- Responsive landing page with optimized SEO
- Stripe payment integration for subscription plans
- User onboarding flow with writing sample analysis
- Serverless API functions for backend operations
- Optimized for deployment on Netlify or Vercel

## 🛠️ Tech Stack

- React with Vite
- Tailwind CSS
- React Router DOM
- Stripe for payments
- Serverless functions

## 🔧 Environment Setup

Create a `.env` file in the root directory based on `.env.example`:



### Required Environment Variables

- `VITE_STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key
- `STRIPE_SECRET_KEY`: Your Stripe secret key (for serverless functions)
- `STRIPE_WEBHOOK_SECRET`: Secret for verifying Stripe webhook events
- `VITE_SITE_URL`: Production URL of your site

## 📦 Installation



## 🏗️ Building for Production



This will generate a `dist` directory with the production build.

## 🚀 Deployment Instructions

### Deploying to Netlify

1. **Connect your repository to Netlify**
   - Sign in to Netlify
   - Click "New site from Git"
   - Choose your repository

2. **Configure build settings**
   - Build command: `pnpm run build`
   - Publish directory: `dist`

3. **Set environment variables**
   - Go to Site settings > Build & deploy > Environment
   - Add all variables from your `.env` file

4. **Configure Netlify Functions** (for Stripe integration)
   - Create a `netlify.toml` file in your project root:
   ```toml
   [build]
     functions = "api"

   [dev]
     functions = "api"
   ```

### Deploying to Vercel

1. **Connect your repository to Vercel**
   - Sign in to Vercel
   - Click "New Project" 
   - Import your repository

2. **Configure build settings**
   - Framework Preset: Vite
   - Build Command: `pnpm run build`
   - Output Directory: `dist`

3. **Set environment variables**
   - Go to Settings > Environment Variables
   - Add all variables from your `.env` file

4. **Deploy**
   - Vercel will automatically detect the `vercel.json` configuration
   - API routes in the `/api` directory will be deployed as serverless functions

## 📊 Analytics and SEO

This project is set up with:
- Google Analytics integration (or Plausible Analytics as a privacy-friendly alternative)
- Optimized metadata and Open Graph tags
- Sitemap and robots.txt for search engines
- Web app manifest for PWA support

## 🔒 Security Considerations

- Stripe keys are properly handled via environment variables
- Payment processing happens server-side in secure functions
- Input validation prevents common security issues

## 📝 License

[MIT](LICENSE)