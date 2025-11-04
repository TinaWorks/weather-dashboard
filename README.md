# Weather Dashboard

A modern, professional weather dashboard built with React for working professionals. Get real-time weather data powered by the OpenMeteo API.

## Features

- 🌤️ Real-time weather data
- 📍 Location search with autocomplete
- 🎯 Current location detection
- 📊 7-day weather forecast
- 🌡️ Detailed weather metrics (temperature, humidity, wind speed, etc.)
- 💼 Clean, professional design optimized for busy professionals
- 📱 Responsive design for desktop and mobile

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build

```bash
npm run build
```

## API

This application uses the free [OpenMeteo API](https://open-meteo.com/) - no API key required!

## Tech Stack

- React 18
- Vite
- Lucide React (icons)
- OpenMeteo API

## Deployment to Netlify

This project is ready for Netlify deployment with the included `netlify.toml` configuration.

### Manual Deployment via GitHub

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Weather Dashboard"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Netlify:**
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub account and select your repository
   - Netlify will auto-detect the build settings from `netlify.toml`
   - Click "Deploy site"

### Build Settings (Auto-configured)

The `netlify.toml` file includes:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** 18
- SPA redirect rules
- Security headers
- Cache optimization for static assets

### Environment Variables

No environment variables are required! The OpenMeteo API is completely free and doesn't need an API key.

### Custom Domain (Optional)

After deployment, you can add a custom domain in Netlify's domain settings.
