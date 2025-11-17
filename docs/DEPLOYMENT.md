# Deployment Guide

This project includes CI/CD pipelines that automatically build, test, and deploy your application.

## CI Pipeline

The CI pipeline (`ci.yml`) runs on every push and pull request to the main branch. It:
- Lints the code
- Runs tests
- Builds the application
- Uploads build artifacts

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest and most suitable platform for React + Vite applications.

**Note:** The Vercel deployment workflow (`deploy.yml`) is included but will be skipped until you configure the required secrets. The CI pipeline will still run to validate your code.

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

Once configured, the deployment workflow (`deploy.yml`) will automatically:
- Deploy preview builds for every PR
- Deploy to production on pushes to main
- Comment PR preview URLs automatically

#### Manual Deployment:

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Option 2: Netlify

#### Setup:

1. Create a [Netlify](https://netlify.com) account
2. Connect your GitHub repository
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add environment variables in Netlify dashboard:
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
