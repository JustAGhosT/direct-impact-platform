# Deployment Guide

This project includes a CI pipeline and optional deployment workflows.

## CI Pipeline

The CI pipeline (`ci.yml`) runs automatically on every push and pull request to the main branch. It:
- Lints the code
- Runs tests
- Builds the application
- Uploads build artifacts
- Completes in under 10 minutes (timeout protection enabled)

## Deployment Workflows (Optional)

**Important:** Deployment workflows are disabled by default to prevent long-running jobs when secrets are not configured. They are provided as example files with `.example` extensions in `.github/workflows/`.

To enable deployment, configure your chosen platform's secrets first, then rename/enable the appropriate workflow file. See `.github/workflows/README.md` for details.

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest and most suitable platform for React + Vite applications.

#### Setup:

1. Create a [Vercel](https://vercel.com) account
2. Install Vercel CLI: `npm i -g vercel`
3. Run `vercel` in your project directory and follow the prompts
4. Get your organization and project IDs from `.vercel/project.json`
5. Get your Vercel token from Vercel dashboard (Settings → Tokens)
6. Add these secrets to your GitHub repository (Settings → Secrets and variables → Actions):
   - `VERCEL_ORG_ID` - Your Vercel organization ID
   - `VERCEL_PROJECT_ID` - Your Vercel project ID
   - `VERCEL_TOKEN` - Your Vercel authentication token

Once configured, the deployment workflow will automatically:
- Deploy preview builds for every PR to Vercel
- Deploy to production on pushes to main
- Comment PR preview URLs automatically

#### Manual Deployment:

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Option 2: Netlify (Automatic Fallback)

Netlify is used as an automatic fallback when Vercel is not configured.

#### Setup for Automatic Deployment:

1. Create a [Netlify](https://netlify.com) account
2. Create a new site (you can start with manual deployment or connect via UI)
3. Get your Netlify Site ID from Site settings → General → Site details → Site ID
4. Get your Netlify Auth Token from User settings → Applications → Personal access tokens
5. Add these secrets to your GitHub repository (Settings → Secrets and variables → Actions):
   - `NETLIFY_AUTH_TOKEN` - Your Netlify personal access token
   - `NETLIFY_SITE_ID` - Your Netlify site ID
6. Optional: Add environment variables as GitHub secrets:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

Once configured, if Vercel secrets are NOT present, the workflow will automatically:
- Deploy preview builds for every PR to Netlify
- Deploy to production on pushes to main
- Comment PR preview URLs automatically

#### Manual Netlify Setup (Alternative):

1. Connect your GitHub repository via Netlify UI
2. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Add environment variables in Netlify dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

Netlify will automatically deploy on every push to main and create deploy previews for PRs.

### Option 3: GitHub Pages

#### Setup:

1. Go to repository Settings → Pages
2. Set Source to "GitHub Actions"
3. Rename `.github/workflows/deploy-github-pages.yml.example` to `.github/workflows/deploy-github-pages.yml`
4. Remove or comment out the Vercel deployment workflow
5. Add environment variables as repository secrets:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

Your site will be available at `https://<username>.github.io/<repository-name>/`

**Note:** If your app uses client-side routing, you may need to:
- Add a `404.html` that redirects to `index.html`
- Or configure a custom base URL in `vite.config.ts`

## Environment Variables

All deployment platforms need these environment variables:

- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key

Add them in your deployment platform's dashboard or as GitHub secrets.

## Supabase Configuration

Don't forget to configure your Supabase project:

1. Go to your Supabase project dashboard
2. Navigate to Authentication → URL Configuration
3. Add your deployment URL to the allowed redirect URLs
4. Add your deployment URL to the Site URL

## Troubleshooting

### Build fails with missing environment variables
- Ensure all required environment variables are set in your deployment platform
- Check that variable names start with `VITE_` prefix

### 404 errors on page refresh
- For Vercel: Add a `vercel.json` with rewrites
- For Netlify: Add a `_redirects` file in the public directory
- For GitHub Pages: Configure base URL in vite.config.ts

### Preview deployments not appearing on PRs
- Verify GitHub Actions has required permissions
- Check that secrets are available to PR workflows
- Review workflow logs for errors
