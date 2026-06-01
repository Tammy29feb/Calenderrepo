# Vercel Deployment Guide

## Required Environment Variables

Add these environment variables in your Vercel dashboard:

### Database
- `DATABASE_URL` - Your PostgreSQL connection string

### Authentication
- `NEXTAUTH_SECRET` - Random secret key
- `NEXTAUTH_URL` - Your Vercel app URL (https://your-app.vercel.app)
- `GITHUB_ID` - GitHub OAuth client ID
- `GITHUB_SECRET` - GitHub OAuth client secret
- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` - Google OAuth client secret

### Nylas Calendar
- `NYLAS_API_SECERT_KEY` - Your Nylas API key
- `NYLAS_API_URI` - https://api.nylas.com
- `NYLAS_CLIEND_ID` - Your Nylas client ID

### Stripe Payments
- `STRIPE_SECERT_KEY` - Your Stripe secret key
- `STRIPE_PRICE_ID` - Your Stripe price ID

### UploadThing
- `UPLOADTHING_SECRET` - Your UploadThing secret
- `UPLOADTHING_APP_ID` - Your UploadThing app ID

### Public URL
- `NEXT_PUBLIC_URL` - Your Vercel app URL

## Build Command
Make sure your build command is: `npm run build`

## Output Directory
Leave empty (default: .next)

## Install Command
Leave empty (default: npm install)
