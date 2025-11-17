# Deployment Workflows

This directory contains example deployment workflows that you can enable when ready.

## Important: Deployment workflows are disabled by default

To prevent workflow failures and long-running jobs when secrets are not configured, the deployment workflows are provided as examples with `.example` extensions.

## How to Enable Deployment

### Option 1: Vercel Deployment

1. Set up Vercel secrets in your repository (Settings → Secrets and variables → Actions):
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`

2. Rename `deploy.yml.example` to `deploy-vercel.yml`

3. The workflow will automatically deploy to Vercel on every push and PR

### Option 2: Netlify Deployment

1. Set up Netlify secrets in your repository:
   - `NETLIFY_AUTH_TOKEN`
   - `NETLIFY_SITE_ID`

2. Create a new file `deploy-netlify.yml` based on the Netlify job in `deploy.yml.example`

3. The workflow will automatically deploy to Netlify

### Option 3: GitHub Pages

Use the existing `deploy-github-pages.yml.example` - see instructions in that file.

## Why are deployment workflows disabled?

Deployment workflows that check for missing secrets can cause:
- Long-running or hanging jobs (20+ minutes)
- Unnecessary workflow failures
- Confusion when secrets aren't configured

By keeping them as examples, you can enable them only when you're ready to deploy.
