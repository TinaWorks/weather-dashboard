# Deployment Guide

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- GitHub account
- Netlify account (free tier works great!)

## Files Prepared for Deployment

### ✅ `netlify.toml`
Complete Netlify configuration including:
- Build settings (command, publish directory)
- Node version specification
- SPA redirect rules for client-side routing
- Security headers (X-Frame-Options, CSP, etc.)
- Cache optimization for static assets
- Context-specific builds (production, preview, branch deploys)

### ✅ `.gitignore`
Comprehensive ignore file covering:
- Dependencies (`node_modules/`)
- Build outputs (`dist/`, `build/`)
- Environment files
- Editor configurations
- OS-specific files
- Cache directories
- Netlify local files

### ✅ `_redirects`
Fallback file for SPA routing (backup to netlify.toml redirects)

### ✅ `.nvmrc`
Specifies Node.js version 18 for consistent builds

## Deployment Steps

### Step 1: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: Professional Weather Dashboard"
```

### Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository (e.g., `weather-dashboard`)
3. Don't initialize with README (we already have one)

### Step 3: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/weather-dashboard.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to Netlify

#### Option A: Via Netlify Dashboard (Recommended)

1. Log in to [Netlify](https://app.netlify.com/)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **"Deploy with GitHub"**
4. Authorize Netlify to access your GitHub account
5. Select your `weather-dashboard` repository
6. Netlify will auto-detect settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 18
7. Click **"Deploy site"**

#### Option B: Via Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init

# Follow the prompts to link to your GitHub repo
# Netlify will use the settings from netlify.toml
```

### Step 5: Configure Custom Domain (Optional)

1. In Netlify dashboard, go to **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Follow instructions to configure DNS

## Build Verification

Before deploying, verify the build works locally:

```bash
npm run build
npm run preview
```

This will build the production version and preview it locally.

## Continuous Deployment

Once connected to GitHub:
- Every push to `main` branch triggers a production deploy
- Pull requests create deploy previews
- Branch deploys available for testing

## Environment Variables

**Good news!** This project uses the free OpenMeteo API which doesn't require any API keys or environment variables. No configuration needed!

## Performance Optimizations Included

The `netlify.toml` configuration includes:

- **Static asset caching:** 1 year cache for JS/CSS/assets
- **HTML caching:** No cache for HTML (always fresh)
- **Security headers:** XSS protection, frame options, content type sniffing prevention
- **SPA routing:** Proper redirects for client-side routing
- **Immutable assets:** Vite's content-hashed filenames for optimal caching

## Troubleshooting

### Build Fails

- Check Node version (should be 18+)
- Verify all dependencies are in `package.json`
- Check build logs in Netlify dashboard

### 404 Errors on Routes

- Ensure `netlify.toml` redirects are configured
- Check that `_redirects` file is in the root directory

### Slow Initial Load

- Verify cache headers are applied
- Check network tab for asset loading
- Consider enabling Netlify's asset optimization features

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] Search functionality works
- [ ] Current location feature works (requires HTTPS)
- [ ] 7-day forecast displays properly
- [ ] Responsive design works on mobile
- [ ] All weather data loads from OpenMeteo API
- [ ] No console errors

## Monitoring

Netlify provides:
- Deploy logs
- Function logs (if using serverless functions)
- Analytics (on paid plans)
- Form submissions tracking

## Support

- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Community](https://answers.netlify.com/)
- [OpenMeteo API Docs](https://open-meteo.com/en/docs)

---

**Your weather dashboard is now ready for deployment! 🚀**
