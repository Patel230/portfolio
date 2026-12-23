# Deployment Guide

This document explains how to deploy the portfolio to various platforms.

> Production (`lakshmanp.com`) is served from **Cloudflare Pages**. The
> portfolio builds as a static site with route-specific metadata. Vercel
> (`vercel.json`) and Docker (`nginx.conf`) also serve those pages.

## Cloudflare Pages (Production)

`lakshmanp.com` is the Pages project `lakshman-portfolio`. Merging to `main`
does not publish it.

### Publish by Hand

From an up-to-date `main`, after `npx wrangler login`:

```bash
npm ci && npm run build
npx wrangler pages deploy dist --project-name lakshman-portfolio --branch main
```

### Publish Every Monday

`.github/workflows/publish.yml` publishes `main` every Monday, after the weekly
GitHub stats are merged. You can also start it from the Actions tab. It stays
off until the repository has these two secrets:

```bash
# Create the token in Cloudflare: My Profile > API Tokens > Create Custom Token,
# with the permission Account > Cloudflare Pages > Edit
gh secret set CLOUDFLARE_API_TOKEN

# `npx wrangler whoami` shows the account ID
gh secret set CLOUDFLARE_ACCOUNT_ID
```

### www Address

A small Worker sends `www.lakshmanp.com` to the same page on `lakshmanp.com`.
Deploying it also creates the DNS record and the certificate:

```bash
npx wrangler deploy --config cloudflare/www-redirect/wrangler.jsonc
```

## Vercel (Alternative)

Vercel deployment is supported via `vercel.json` (security headers +
SPA fallback and extensionless HTML routes).

### Automatic Deployment (Git Integration)

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Deploy!

3. **Auto-deploy on push**
   Every push to `main` will trigger a new deployment.

### Manual Deployment (CLI)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   # Preview deployment
   vercel

   # Production deployment
   vercel --prod
   ```

### Custom Domain

1. Go to Project Settings → Domains
2. Add your domain (e.g., `lakshmanp.com`)
3. Follow DNS configuration instructions
4. Enable HTTPS (auto-enabled on Vercel)

## GitHub Pages

The site has to be at the root of a domain, because its pictures and pages are linked from `/`. Use
a repository named `<username>.github.io`, or give the repository a custom domain. A subfolder such
as `<username>.github.io/portfolio/` doesn't work.

### Setup

1. **Create deployment script**
   Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

2. **Install gh-pages**
   ```bash
   npm install -D gh-pages
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## Netlify

### Drag & Drop

1. Run `npm run build`
2. Drag the `dist` folder to [app.netlify.com](https://app.netlify.com)

### Git Integration

1. Connect your GitHub repo on Netlify
2. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

## Docker Deployment

The image is published to GitHub Container Registry as
`ghcr.io/patel230/portfolio`, tagged with the release version (for example
`ghcr.io/patel230/portfolio:v0.5.0`) and the commit SHA. `.github/workflows/docker.yml`
builds and pushes it whenever a `v*` tag is pushed, or when started by hand
from the Actions tab. The `main` branch is not built on every push, so only
versioned releases appear in Packages.

### Pull and Run

```bash
docker run --rm -p 4173:80 ghcr.io/patel230/portfolio:v0.5.0
# then open http://localhost:4173
```

### Build Locally

```bash
docker build -t portfolio .
docker run --rm -p 4173:80 portfolio
```

### Docker Compose

```yaml
services:
  portfolio:
    build: .
    ports:
      - "4173:80"
    restart: unless-stopped
```

## Environment Variables

Create `.env.local` for local development (don't commit this):

```bash
# Analytics (optional)
VITE_ANALYTICS_ID=your_analytics_id

# API Keys (if adding backend features)
VITE_API_URL=your_api_url
```

## Build Configuration

The project uses Vite with these build settings:

- **Target:** ESNext (modern browsers)
- **Minification:** Terser
- **CSS Minification:** Enabled
- **Source Maps:** Disabled in production
- **Chunking:** Manual chunks for vendor libraries

## Performance Optimization

### Before Deployment

1. **Optimize images**
   - Use WebP format when possible
   - Compress images in `/public`
   - Use appropriate sizes (don't use 4000px images for 140px display)

2. **Check bundle size**
   ```bash
   npm run build
   ```
   Review the output file sizes.

3. **Run Lighthouse audit**
   - Open production URL in Chrome
   - DevTools → Lighthouse → Generate report
   - Aim for 90+ scores in all categories

## Troubleshooting Deployment

### Build fails on Vercel

1. Check Node.js version in project settings (use 18+)
2. Ensure `package-lock.json` is committed
3. Check build logs for errors

### 404 errors on refresh (GitHub Pages)

`npm run build` writes a page for each address, and a `404.html` for everything else. Check that
the whole `dist` folder was uploaded.

### Assets not loading

Check that the site is at the root of a domain. In a subfolder, its pictures and pages are not found.

## Rollback

### Vercel
- Go to Deployments tab
- Find previous deployment
- Click "Promote to Production"

### General
- Revert commit: `git revert HEAD`
- Push: `git push origin main`
- Auto-deployment will handle the rest
